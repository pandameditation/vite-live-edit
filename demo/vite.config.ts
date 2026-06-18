import { defineConfig } from 'vite';
import liveEdit from 'vite-plugin-live-edit';

export default defineConfig({
  plugins: [liveEdit()],
});
