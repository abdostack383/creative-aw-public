import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/creative-aw-public/',
  plugins: [react()],
  // Keep dependency discovery inside this project directory in locked-down environments.
  optimizeDeps: { noDiscovery: true, include: ['react', 'react-dom/client', 'framer-motion', 'lucide-react'] },
});
