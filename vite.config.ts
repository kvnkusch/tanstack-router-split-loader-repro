import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { tanstackRouter } from '@tanstack/router-plugin/vite'

// SPLIT_LOADER=0 keeps loaders in the route file, for comparison.
const splitLoader = process.env.SPLIT_LOADER !== '0'

export default defineConfig({
  plugins: [
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
      codeSplittingOptions: {
        defaultBehavior: splitLoader ? [['loader'], ['component']] : [['component']],
      },
    }),
    react(),
  ],
})
