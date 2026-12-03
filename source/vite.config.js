import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Builds one self-contained page (JS, CSS, font and photo inlined) and writes it to the
// repository root as index.html, which is the file GitHub Pages serves.
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  build: {
    outDir: '..',
    emptyOutDir: false, // never wipe the repository root
    assetsInlineLimit: 100000000,
  },
})
