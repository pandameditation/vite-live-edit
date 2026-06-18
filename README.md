# vite-plugin-live-edit

A Vite plugin that injects a design overlay for live HTML/CSS editing with changes tracked back to your source files (HTML, Lit components, CSS/SCSS).

## Install

```bash
npm install vite-plugin-live-edit --save-dev
```

## Setup

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import liveEdit from 'vite-plugin-live-edit';

export default defineConfig({
  plugins: [liveEdit()],
});
```

That's it. The overlay only activates in dev mode (`vite dev`). It has zero effect on production builds.

## Usage

1. **Toggle the overlay:** Press `Ctrl` (or `Cmd` on Mac), or click the floating `✎` badge in the bottom-right corner.

2. **Edit text directly:** When the overlay is active, static text elements become editable. Click, type, blur — the change is written to the source file.

3. **Select elements:** Hover over any element to see it highlighted (blue outline). Click to select (red outline).

4. **Reorder elements** (when an element is selected):
   - `↑` / `↓` — Move the element up/down among siblings
   - `Shift + ↑` — Move element out of its parent (reparent up)
   - `Shift + ↓` — Move element into the next sibling (reparent in)
   - `Enter` — Select first child element
   - `Shift + Enter` — Select parent element
   - `Escape` — Deselect

5. **Tree panel:** Appears when an element is selected. Shows the element's neighborhood in the DOM tree. Use the buttons to move, cut/paste, or edit HTML directly.

6. **Style panel:** Appears below the tree panel. Shows all CSS rules that apply to the selected element. Click any value to edit it inline.

7. **Save:** Changes are written to source files immediately on each edit. The "Save" button in the style panel confirms persistence; "Save as…" lets you write to a new path.

## Options

```ts
liveEdit({
  // File patterns to track (defaults shown)
  include: ['**/*.html', '**/*.ts', '**/*.scss', '**/*.css'],
  exclude: ['node_modules/**'],
})
```

## Uninstall

```bash
npm uninstall vite-plugin-live-edit
```

Then remove the `liveEdit()` call from your `vite.config.ts`. No residual files or modifications are left in your project.

## How It Works

1. **Source tracking:** During Vite's transform phase, the plugin injects `data-live-src="file:line:col"` attributes on all visual elements. This maps every DOM node back to its exact source location.

2. **Client overlay:** A lightweight (~10KB) script injected only during dev that provides the editing UI.

3. **Server-side mutation:** When you make an edit, the client sends a message over Vite's HMR WebSocket. The server locates the element in the source file by its line/col position and surgically modifies the file while preserving formatting.

4. **HMR feedback:** After the source file is modified, Vite's normal HMR picks up the change and updates the browser.

## Supported Source Types

| Type | Edit Support |
|------|-------------|
| Plain HTML | Text, structure, styles |
| Lit `html\`` templates | Text, structure, styles |
| CSS | Property values |
| SCSS | Property values (via source maps) |

## Limitations

- Cross-file cut/paste is not yet supported
- Complex Lit expressions inside `${}` are tracked but not directly editable
- SCSS nesting changes require manual editing
- The overlay UI uses `z-index: 2147483647` — if your app uses extreme z-indexes, there may be overlap
