# Local Installation Guide

## From any Vite project, install the plugin using a local path:

```bash
npm install --save-dev /path/to/html-live-edit
```

For example, if the plugin lives at `~/CODE/html-live-edit`:

```bash
npm install --save-dev ~/CODE/html-live-edit
```

Then add it to your `vite.config.ts`:

```ts
import { defineConfig } from 'vite';
import liveEdit from 'vite-plugin-live-edit';

export default defineConfig({
  plugins: [liveEdit()],
});
```

Start your dev server as usual:

```bash
npx vite dev
```

## If you modify the plugin source

After making changes to the plugin, rebuild it:

```bash
cd ~/CODE/html-live-edit
npm run build
```

Your Vite project will pick up the changes on next dev server restart (or use `npm run dev` in the plugin directory to rebuild on save).

## Uninstall

```bash
npm uninstall vite-plugin-live-edit
```

Remove the `liveEdit()` line from `vite.config.ts`. Nothing else to clean up.
