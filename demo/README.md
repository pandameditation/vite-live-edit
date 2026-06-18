# Aurora Design System — Live Edit Demo

A demo Vite + Lit project showcasing a small design system, with
`vite-plugin-live-edit` pre-installed.

## Components

| Component | Tag | Notes |
|-----------|-----|-------|
| Button | `<ds-button>` | primary / secondary / ghost variants |
| Card | `<ds-card>` | heading + body + footer slot, hover elevation |
| Chip | `<ds-chip>` | default / primary / success / warning / danger, removable |
| Avatar | `<ds-avatar>` | circular, initials or image, status dot, sm/md/lg |
| Dropdown | `<ds-dropdown>` | click-to-open menu with selection |
| Link | `<ds-link>` | internal / external with indicator |
| Showcase | `<ds-showcase>` | the gallery page tying it all together |

Design tokens (colors, spacing, radius, typography) live in
`src/styles/tokens.css`.

## Run

```bash
npm install
npm run dev
```

The plugin is already wired up in `vite.config.ts`:

```ts
import liveEdit from 'vite-plugin-live-edit';

export default defineConfig({
  plugins: [liveEdit()],
});
```

> The plugin is referenced locally via `"vite-plugin-live-edit": "file:.."`.
> If you change the plugin source, rebuild it (`npm run build` in the parent
> directory) and restart this dev server.

## Try the overlay

1. Open the dev server URL.
2. Press **Ctrl** (or **Cmd**) — or click the `✎` badge bottom-right — to toggle the overlay.
3. Hover to highlight elements, click to select.
4. Edit text inline, reorder with arrow keys, or use the tree/style panels.
5. Changes are written straight back into the `.ts` Lit components and `index.html`.
