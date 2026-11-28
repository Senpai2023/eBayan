import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vite build and dev server configuration for the eBayan web application
export default defineConfig({
  plugins: [
    react(),       // Enables React Fast Refresh and JSX compilation
    tailwindcss(), // Integrates Tailwind CSS v4 directly with Vite
  ],
}) 