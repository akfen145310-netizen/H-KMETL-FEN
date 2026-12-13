import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Göreli yol: derlenen site herhangi bir klasörden yayınlanabilir.
export default defineConfig({ base: './', plugins: [react(), tailwindcss()] });