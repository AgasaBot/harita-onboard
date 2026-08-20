import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// SINGLEFILE=1 produces one self-contained index.html (for hosting the demo
// as a standalone page); the default build keeps normal chunked output.
export default defineConfig({
  plugins: [react(), ...(process.env.SINGLEFILE ? [viteSingleFile()] : [])],
  server: {
    port: 5173,
  },
})
