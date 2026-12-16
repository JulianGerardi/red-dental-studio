import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useRef, useState } from 'react'
import { sinMovimiento } from '@/lib/accesibilidad'

/* Entrada a Clinical mode (Dots): una grilla de puntos donde dos manchas de luz azul se mueven y agrandan los puntos que pasan por debajo (la
   referencia que pasó Julián), con el texto y el porcentaje al centro; se ve la primera vez de la sesión y se desmonta. Canvas: ~5.000 puntos por cuadro (opción B, puntos finos). Ver README de
   figma, movimiento. */
const PASO = 16
const BASE = 0.6
const EXTRA = 1.2
const ANIMA = 2400
const DURACION = 3100
const VISTA = 'entrada-clinica-vista'
export function EntradaClinica() {
  // Sólo la primera vez de la sesión (README de figma, movimiento, punto 29).
  const [activa, setActiva] = useState(() => !sinMovimiento() && !sessionStorage.getItem(VISTA))
  const lienzo = useRef<HTMLCanvasElement>(null)
  const porcentaje = useRef<HTMLSpanElement>(null)
  const [segundo, setSegundo] = useState(false)
  useEffect(() => {
    if (!activa) return
    sessionStorage.setItem(VISTA, '1')
    const fin = setTimeout(() => setActiva(false), DURACION)
    const c = lienzo.current
    const ctx = c?.getContext('2d')
    if (!c || !ctx) return
    const dpr = devicePixelRatio || 1
    const w = innerWidth
    const h = innerHeight
    c.width = w * dpr
    c.height = h * dpr
    ctx.scale(dpr, dpr)
    const css = getComputedStyle(document.documentElement)
    const azul = css.getPropertyValue('--color-dash-blue').trim()
    const gris = css.getPropertyValue('--color-ink-faint').trim()
    const radio = Math.max(w, h) * 0.24
    const t0 = performance.now()
    let raf = 0
    const cambio = setTimeout(() => setSegundo(true), ANIMA / 2)
    const cuadro = (ahora: number) => {
      const t = (ahora - t0) / 1000
      const avance = Math.min(1, (ahora - t0) / ANIMA)
      const manchas = [
        { x: w * (0.5 + 0.3 * Math.sin(t * 1.1)), y: h * (0.55 + 0.25 * Math.cos(t * 1.4)), k: 0.75 + 0.25 * Math.sin(t * 2) },
        { x: w * (0.5 + 0.32 * Math.cos(t * 0.9 + 2)), y: h * (0.5 + 0.28 * Math.sin(t * 1.2 + 1)), k: 0.75 + 0.25 * Math.cos(t * 1.7) },
      ]
      ctx.clearRect(0, 0, w, h)
      ctx.globalAlpha = 0.28
      ctx.fillStyle = gris
      ctx.beginPath()
      for (let y = PASO / 2; y < h; y += PASO) for (let x = PASO / 2; x < w; x += PASO) { ctx.moveTo(x + BASE, y); ctx.arc(x, y, BASE, 0, Math.PI * 2) }
      ctx.fill()
      ctx.fillStyle = azul
      for (let y = PASO / 2; y < h; y += PASO) for (let x = PASO / 2; x < w; x += PASO) {
        let luz = 0
        for (const m of manchas) {
          const d = Math.hypot(x - m.x, y - m.y) / radio
          if (d < 1) luz = Math.max(luz, (1 - d * d) * (1 - d * d) * m.k)
        }
        if (luz < 0.03) continue
        ctx.globalAlpha = Math.min(1, 0.2 + luz)
        ctx.beginPath()
        ctx.arc(x, y, BASE + EXTRA * luz, 0, Math.PI * 2)
        ctx.fill()
      }
      if (porcentaje.current) porcentaje.current.textContent = \`\${Math.round((1 - (1 - avance) ** 2) * 100)} %\`
      raf = requestAnimationFrame(cuadro)
    }
    raf = requestAnimationFrame(cuadro)
    return () => { cancelAnimationFrame(raf); clearTimeout(cambio); clearTimeout(fin) }
  }, [activa])
  if (!activa) return null
  return (
    <div aria-hidden className="entrada-puntos bg-page-background">
      <canvas ref={lienzo} className="absolute inset-0 size-full" />
      <div className="centro">
        <span key={segundo ? 2 : 1} className="creando">{segundo ? 'Loading the dental chart' : 'Preparing Clinical mode'}</span>
        <span ref={porcentaje} className="porcentaje">0 %</span>
      </div>
    </div>
  )
}
`})))()}export{n,i as r,r as t};