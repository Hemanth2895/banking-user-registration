// Import defineConfig from Vite
import { defineConfig } from 'vite'

// Import React plugin for Vite
import react from '@vitejs/plugin-react'

// Export the configuration
// This tells Vite to use the React plugin when running/building the project
export default defineConfig({
  plugins: [react()]
})
