import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { sinEstilosEnDientes } from './vite.dientes.ts'
import { escalaTexto } from './vite.escala-texto.ts'

export default defineConfig({
  plugins: [react(), tailwindcss(), sinEstilosEnDientes()],
  css: { postcss: { plugins: [escalaTexto()] } },
  /* En dev las dependencias se pre-empaquetan aparte: ahí también. */
  optimizeDeps: { rolldownOptions: { plugins: [sinEstilosEnDientes()] } },
  resolve: { alias: { '@': new URL('./src', import.meta.url).pathname } },
  /* Las banderas de los Country Code van como archivos aparte, no en el JS (ui/country-flag.tsx). */
  build: {
    assetsInlineLimit: (archivo: string) => (archivo.includes('country-flag-icons') ? false : undefined),
    /* Las páginas de mails y de PDFs para el backend van aparte de la app, en /emails/ y /pdfs/ (modulos/emails.md y pdfs.md). */
    rollupOptions: { input: { main: 'index.html', emails: 'emails/index.html', pdfs: 'pdfs/index.html' } },
  },
})
