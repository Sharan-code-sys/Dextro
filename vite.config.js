import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  // Disabled devtools inspect plugin in dev to avoid Windows ENOTEMPTY/EPERM rmdir locks on node_modules/.vite/devtools/inspect
  devtools: false,
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'framer-motion',
      'lucide-react',
      'recharts',
    ],
  },
  plugins: [react(), tailwindcss()],
});
