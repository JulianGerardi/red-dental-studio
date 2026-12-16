import type { Plugin } from 'vite'

/* Cada diente de react-advanced-odontogram es un SVG con su propio `<style>[data-active="0"] { display: none; }</style>`.
   Cada `<style>` que entra a la página hace recalcular los estilos de TODA la página: al abrir Exams en Clinical mode eran
   ~12.000 elementos por cuadro mientras cargaban los dientes, y la pantalla se trababa. Se sacan al armar la app y la regla
   vive una sola vez en src/styles/odontogram-scoped.css (README de figma, movimiento, 2026-11-30). */
const ESTILO = /<style>\s*\[data-active="0"\]\s*\{\s*display:\s*none;\s*\}\s*<\/style>/g

export function sinEstilosEnDientes(): Plugin {
  return {
    name: 'sin-estilos-en-dientes',
    transform(code, id) {
      if (!id.includes('react-advanced-odontogram') || !code.includes('<style>')) return null
      return { code: code.replace(ESTILO, ''), map: null }
    },
  }
}
