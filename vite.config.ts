import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { tsconfigPaths: true },
  build: {
    rolldownOptions: {
      output: {
        // React rarely changes, so it gets a chunk of its own that browsers
        // keep cached across deploys.
        codeSplitting: {
          groups: [
            {
              name: 'react',
              test: /node_modules\/(react|react-dom|scheduler)\//,
            },
          ],
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    env: { VITE_API_URL: 'https://api.test' },
    setupFiles: './src/test/setup.ts',
  },
})
