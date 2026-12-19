import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const page = (path) => fileURLToPath(new URL(path, import.meta.url))

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: isSsrBuild ? {} : {
    rolldownOptions: {
      input: {
        main: page('./index.html'),
        brodm: page('./projects/brodm/index.html'),
        quizhub: page('./projects/quizhub/index.html'),
      },
    },
  },
}))
