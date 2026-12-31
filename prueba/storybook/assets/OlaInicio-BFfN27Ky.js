import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useId, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { sinMovimiento } from '@/lib/accesibilidad'

/* El arranque de la voz: una ola de luz nace en el botón y cruza la pantalla entera una sola vez, deformando apenas lo que
   tiene atrás. La referencia la pasó Julián; está armada acá, sin librería. No toca la página: es una capa encima que no
   recibe clics. Safari no deforma el fondo con un filtro SVG: ahí se ve la luz sola.
   Ver clinical-mode.md (2026-12-31, voz: botón, panel y ola a pantalla completa). */
const DURA = 1700
const mezcla = (token: string, p: number) => \`color-mix(in srgb, var(--color-\${token}) \${p}%, transparent)\`

export function OlaInicio({ desde, onFin }: { desde?: DOMRect; onFin: () => void }) {
  const id = \`ola-\${useId().replace(/[^\\w-]/g, '')}\`
  const lente = useRef<HTMLDivElement>(null), luz = useRef<HTMLDivElement>(null), svg = useRef<SVGSVGElement>(null)
  const fin = useRef(onFin)
  fin.current = onFin
  const origen = useRef(desde).current

  useLayoutEffect(() => {
    const c = lente.current, l = luz.current, s = svg.current
    if (!c || !l || !s) return
    if (sinMovimiento()) { fin.current(); return }
    const mapas = [...s.querySelectorAll('feDisplacementMap')]
    const w = window.innerWidth, h = window.innerHeight
    /* El centro es el botón; el frente llega hasta la esquina más lejana y sale. */
    const cx = origen ? origen.x + origen.width / 2 : w, cy = origen ? origen.y + origen.height / 2 : h / 2
    const lejos = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)), ancho = Math.max(220, Math.min(w, h) * 0.5)
    let cuadro = 0, desde = 0
    const paso = (ahora: number) => {
      desde ||= ahora
      const t = Math.min(1, (ahora - desde) / DURA)
      if (t >= 1) return fin.current()
      const r = (1 - (1 - t) ** 1.7) * (lejos + ancho), fuerza = Math.min(1, t * 6) * (1 - t ** 3)
      const aro = (dentro: number, medio: number, fuera: number) => \`radial-gradient(circle at \${cx}px \${cy}px, transparent \${Math.max(0, r - dentro)}px, #000 \${Math.max(0, r - medio)}px, transparent \${r + fuera}px)\`
      c.style.maskImage = aro(ancho, ancho * 0.45, 0)
      mapas.forEach((m, i) => m.setAttribute('scale', String(fuerza * (34 + i * 7))))
      const p = (k: number) => \`\${Math.max(0, r - ancho * k)}px\`
      l.style.background = \`radial-gradient(circle at \${cx}px \${cy}px, transparent \${p(1.15)}, \${mezcla('info-line', 55)} \${p(0.85)}, \${mezcla('dash-blue-glow', 42)} \${p(0.6)}, \${mezcla('purple-fg', 26)} \${p(0.4)}, \${mezcla('region-active', 38)} \${p(0.2)}, transparent \${p(0)})\`
      l.style.opacity = String(fuerza)
      cuadro = requestAnimationFrame(paso)
    }
    paso(performance.now())
    return () => cancelAnimationFrame(cuadro)
  }, [origen])

  return createPortal(
    <div aria-hidden data-voz-ola className="pointer-events-none fixed inset-0 z-[58] overflow-hidden">
      <svg ref={svg} className="absolute size-0">
        <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.004 0.007" numOctaves={2} seed={4} result="ruido" />
          <feColorMatrix in="ruido" type="matrix" values="1.6 0 0 0 -.3  0 1.6 0 0 -.3  0 0 1 0 0  0 0 0 0 1" result="mapa" />
          {/* Rojo, verde y azul se corren distinto: el borde de color de la ola. */}
          {(['r', 'g', 'b'] as const).map((canal) => <feDisplacementMap key={canal} in="SourceGraphic" in2="mapa" scale={0} xChannelSelector="R" yChannelSelector="G" result={\`mov-\${canal}\`} />)}
          <feColorMatrix in="mov-r" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />
          <feColorMatrix in="mov-g" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g" />
          <feColorMatrix in="mov-b" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b" />
          <feBlend in="r" in2="g" mode="screen" result="rg" />
          <feBlend in="rg" in2="b" mode="screen" />
        </filter>
      </svg>
      <div ref={lente} className="absolute inset-0" style={{ backdropFilter: \`url(#\${id})\` }} />
      <div ref={luz} className="absolute inset-0 opacity-0" />
    </div>,
    document.body,
  )
}
`})))()}export{n,i as r,r as t};