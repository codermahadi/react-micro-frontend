import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from "@originjs/vite-plugin-federation"
import path from 'path'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'ui_components',
      filename: 'remoteEntry.js',
      exposes: {
        './Button': './src/components/Button.tsx',
        './Card': './src/components/Card.tsx',
        './Input': './src/components/Input.tsx',
        './tokens': './src/index.ts'
      },
      shared: ['react', 'react-dom']
    })
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@/tokens': path.resolve(__dirname, './dist/tokens')
    }
  },
  build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false
  },
  server: {
    cors: {
      origin: [
        'http://localhost:5000', // container app
        'http://localhost:5001', // todo-list app
        'http://localhost:5002'  // todo-form app
      ],
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      credentials: true
    }
  }
})
