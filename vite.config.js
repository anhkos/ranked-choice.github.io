import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Use '/ranked-choice.github.io/' for the GitHub project page URL.
  // Change back to '/' if you add a custom domain.
  base: '/ranked-choice.github.io/',
})
