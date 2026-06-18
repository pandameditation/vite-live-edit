# vite-plugin-live-edit — Architecture

## Overview

A Vite plugin that injects a design overlay into the dev server, enabling visual editing of HTML content, element ordering, and styles — with all changes tracked back and written to the original source files (HTML, Lit/TS components, CSS/SCSS).

## High-Level Architecture

```
┌─────────────────────────────────────────────────────┐
│  Browser (Dev)                                       │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  App (rendered normally by Vite)              │   │
│  │  + data-live-src attributes injected         │   │
│  └──────────────────────────────────────────────┘   │
│                                                      │
│  ┌──────────────────────────────────────────────┐   │
│  │  Overlay (injected by plugin)                 │   │
│  │  - Element selector/highlighter               │   │
│  │  - Contenteditable manager                    │   │
│  │  - Keyboard shortcut handler                  │   │
│  │  - HTML tree panel                            │   │
│  │  - Style panel                                │   │
│  │  - Save controls                             │   │
│  └──────────────────────────────────────────────┘   │
│         │                                            │
│         │ WebSocket                                  │
└─────────┼───────────────────────────────────────────┘
          │
┌─────────┼───────────────────────────────────────────┐
│  Vite Dev Server + Plugin                            │
│         │                                            │
│  ┌──────▼──────────────────────────────────────┐    │
│  │  WS Handler                                  │    │
│  │  - Receives edit commands                    │    │
│  │  - Resolves source locations                 │    │
│  │  - Mutates source files (AST-based)          │    │
│  └──────────────────────────────────────────────┘    │
│                                                      │
│  ┌──────────────────────────────────────────────┐    │
│  │  Transform Hook                               │    │
│  │  - Injects data-live-src="file:line:col"     │    │
│  │  - Injects overlay client script              │    │
│  └──────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────┘
```

## Source Tracking Strategy

### The Core Problem
The browser DOM is the final rendered output of multiple transforms (HTML templates, Lit render(), SCSS compilation). We need to map each DOM element back to its source location.

### Solution: `data-live-src` Injection

During Vite's `transform` hook, the plugin parses each file and injects location attributes:

**HTML files:**
```html
<!-- source: index.html -->
<div class="hero">  →  <div class="hero" data-live-src="src/index.html:5:2">
```

**Lit components (tagged templates):**
```ts
// source: src/my-card.ts, line 24
render() {
  return html`<div class="card">...</div>`;
}
// Transformed to inject data-live-src on each top-level element in the template
```

**CSS/SCSS** (tracked separately):
- CSS rules are mapped via `file:line` in a runtime registry
- SCSS source maps are used to resolve back to `.scss` files

### Source Location Format
```
data-live-src="<relative-path>:<line>:<col>"
data-live-css="<relative-path>:<line>"  (for inline styles mapped to CSS)
```

## Plugin Structure

```
vite-plugin-live-edit/
├── package.json
├── tsconfig.json
├── src/
│   ├── index.ts              # Plugin entry (Vite plugin factory)
│   ├── transform/
│   │   ├── html.ts           # HTML transform (inject data-live-src)
│   │   ├── lit.ts            # Lit tagged template transform
│   │   └── css.ts            # CSS/SCSS source map registry
│   ├── server/
│   │   ├── ws.ts             # WebSocket message handler
│   │   └── mutate.ts         # Source file mutation (AST-based writes)
│   └── client/
│       ├── overlay.ts        # Main overlay entry
│       ├── selector.ts       # Element selection & highlighting
│       ├── editable.ts       # Contenteditable injection & tracking
│       ├── reorder.ts        # Keyboard-based element reordering
│       ├── tree-panel.ts     # HTML tree view panel
│       ├── style-panel.ts    # Contextual style panel
│       └── save.ts           # Save controls & WS communication
└── dist/                     # Built output
```

## WebSocket Protocol

All communication uses JSON messages over Vite's built-in WS (or a dedicated one on a sub-path).

### Client → Server Messages

```ts
// Text content edit
{ type: "edit:text", src: "src/index.html:5:2", content: "New heading text" }

// Element reorder (move within siblings)
{ type: "edit:move", src: "src/index.html:5:2", direction: "up" | "down" }

// Element reparent (change nesting level)
{ type: "edit:reparent", src: "src/index.html:5:2", direction: "out" | "in" }

// HTML mutation (raw HTML replacement for a node)
{ type: "edit:html", src: "src/index.html:5:2", html: "<div class=\"new\">...</div>" }

// Style change
{ type: "edit:style", cssSrc: "src/styles.scss:12", property: "color", value: "red" }

// Cut element
{ type: "edit:cut", src: "src/index.html:5:2" }

// Paste element (relative to target)
{ type: "edit:paste", targetSrc: "src/index.html:8:4", position: "before" | "after" | "child" }

// Save request
{ type: "save", mode: "overwrite" | "new", newPath?: "src/new-file.html" }
```

### Server → Client Messages

```ts
// Confirm edit applied (Vite HMR will handle actual reload)
{ type: "edit:ack", src: "..." }

// Error
{ type: "edit:error", src: "...", message: "..." }

// Source tree data (response to selection)
{ type: "tree:data", tree: { ... } }

// Computed styles for selected element's source
{ type: "style:data", rules: [...] }
```

## Source File Mutation Strategy

### HTML Files
- Parse with `parse5` (lossless/near-lossless HTML parser)
- Locate node by line:col
- Apply mutation (text change, move, delete, reparent)
- Serialize back preserving formatting where possible

### Lit Components
- Parse with TypeScript compiler API or `@babel/parser`
- Find the tagged template literal at the given line
- Parse the template HTML within it
- Apply mutation
- Rewrite the template string in place

### CSS/SCSS
- For CSS: parse with `postcss`, locate rule by line, modify declaration
- For SCSS: parse with `postcss` + `postcss-scss` syntax, modify, let Vite recompile
- Use source maps to map browser-reported CSS locations back to SCSS source

## Client Overlay Design

### Activation
- Overlay is injected only in `serve` mode (never in `build`)
- Small floating toggle button (corner of viewport)
- Pressing **Ctrl/Cmd** toggles element selector mode

### Element Selector Mode
- Mouse hover highlights elements with an outline + tooltip showing tag + source location
- Click selects the element → opens tree panel, shows applicable styles
- Keyboard shortcuts become active on selection:
  - `↑/↓` — reorder within current parent
  - `Shift+↑/Shift+↓` — move out of / above current parent level
  - `Enter` — select first child
  - `Shift+Enter` — select parent
  - `Escape` — deselect

### Contenteditable Mode
- When overlay is active but selector mode is off, all visible static text nodes get `contenteditable="true"`
- On blur or explicit save, changed text is sent to the server
- Only applies to elements with `data-live-src` (trackable)

### Tree Panel
- Shows the subtree around the selected element
- Current element highlighted, parent/siblings/children visible
- Supports:
  - Click to select different element
  - Drag or shortcut to reorder
  - Right-click context menu: cut, copy, paste, edit HTML, delete
  - Inline HTML editing (double-click a node)

### Style Panel
- Shows computed + declared styles for selected element
- Groups by source file
- Editable: click a value to change it
- Changes sent to server for CSS/SCSS mutation

### Save Controls
- "Save" button writes all pending changes to source files
- "Save as..." creates new copies
- Git-tracked files are overwritten in place
- New/untracked files prompt for a path

## Installation / Uninstallation

### Install
```ts
// vite.config.ts
import liveEdit from 'vite-plugin-live-edit';

export default defineConfig({
  plugins: [liveEdit()]
});
```

### Uninstall
- Remove the plugin from `vite.config.ts`
- `npm uninstall vite-plugin-live-edit`
- Zero residual artifacts (no injected files, no modified source)

### Options
```ts
liveEdit({
  // Include/exclude file patterns for source tracking
  include: ['src/**/*.html', 'src/**/*.ts', 'src/**/*.scss'],
  exclude: ['node_modules/**'],
  // Keyboard shortcut to toggle overlay (default: Ctrl/Cmd)
  toggleKey: 'Control',
})
```

## Key Design Decisions

1. **data-live-src injection at transform time** — This is the most reliable way to map DOM → source. It works regardless of how many transforms the code goes through, because we inject at the earliest stage.

2. **WebSocket for edits** — Leverages Vite's existing WS infrastructure. Changes are applied server-side to real files, triggering normal HMR for the feedback loop.

3. **AST-based mutation** — Never regex-replace source files. Use proper parsers (parse5, postcss, TypeScript AST) to make surgical edits that preserve formatting.

4. **Overlay is completely ephemeral** — No build artifacts, no source modifications beyond `data-live-src` (dev-only). The plugin only activates in `serve` mode.

5. **Lit support via template literal parsing** — Treat `html\`...\`` as embedded HTML, parse it separately, and track locations relative to the template start.

## Implementation Phases

1. **Phase 1:** Plugin shell + HTML source tracking + contenteditable text editing
2. **Phase 2:** Element selector + keyboard reordering
3. **Phase 3:** Tree panel + style panel
4. **Phase 4:** Lit component support + SCSS mutation
5. **Phase 5:** Polish, save workflows, docs
