import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base '/' (absoluta): con BrowserRouter, una base relativa ('./') rompe la carga de
// los bundles al refrescar rutas anidadas como /proyectos/torres-de-luca en cPanel.
export default defineConfig({
  base: '/',
  plugins: [react()],
});
