import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import federation from '@originjs/vite-plugin-federation'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: 'guest',
      // Remote modules that this host can consume
      remotes: {
        // Example: 'remoteApp': 'http://localhost:5001/assets/remoteEntry.js'
      },
      // Modules that this host exposes (if any)
      exposes: {
        './ProspectsTable': './src/components/ProspectsTable.tsx',
        './OnboardingsTable': './src/components/OnboardingsTable.tsx',
        './CasesTable': './src/components/CasesTable.tsx',
        './MetricsCard': './src/components/MetricsCard.tsx',
        './AgentsOverview': './src/components/AgentsOverview.tsx',
      },
      // Shared dependencies
      shared: ['react', 'react-dom', 'react-router-dom'],
    }),
  ],
  build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
  server: {
    port: 5005,
  },
  preview: {
    port: 5005,
  },
})
