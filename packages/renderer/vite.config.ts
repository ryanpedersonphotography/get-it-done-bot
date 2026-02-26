import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // @ts-expect-error plugin type mismatch due to multiple vite versions in workspace
  plugins: [react()],
})
