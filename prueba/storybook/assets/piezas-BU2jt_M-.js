import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { PIN } from '../RadiographyViewer'
import type { TonoVoz } from './modulos'

/* Las piezas que comparten las pantallas del modo voz (clinical-mode.md, 2026-12-12). */

/* Las piezas se ven al 130 %, para leerse desde lejos (era 150 %; clinical-mode.md, 2026-12-13, estilo píldora). */
export const ESCALA_TV = 1.3
/* Lo que flota: el panel es el de ui/popover y la barra de una línea, la caja de BOTON_ICONO. */
export const PANEL = 'rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10'
export const BARRA = 'flex h-9 items-center rounded-md border border-line bg-surface px-3 text-[13px] whitespace-nowrap text-ink shadow-xs'
/* Estilo píldora (ejemplo, clinical-mode.md, 2026-12-13, estilo píldora): barra blanca redonda, un círculo lleno a la
   izquierda y tramos grises adentro. */
export const PILDORA = 'flex h-11 items-center gap-2.5 rounded-full bg-popover p-1 text-[13px] whitespace-nowrap text-ink shadow-md ring-1 ring-foreground/5'
export const BOLA = 'flex size-9 shrink-0 items-center justify-center rounded-full'
export const TRAMO = 'flex h-9 shrink-0 items-center gap-2 rounded-full bg-surface-muted px-3.5 font-medium text-ink-soft'
export const CAJA = 'rounded-[22px] bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/5'
export const ENTRA = 'motion-safe:animate-[subir_.35s_ease]'
/* Lo que ocupan el dock y su margen: el examen entero queda por arriba. */
export const ALTO_DOCK = 116
/* Donde empieza el examen, debajo de las cápsulas de arriba. */
export const ARRIBA = 100
/* Lo dicho y todavía sin guardar, y lo último que se nombró: mismos tonos que las regiones de los gráficos. */
export const SIN_GUARDAR = 'bg-warn-bg shadow-[inset_0_0_0_2px_var(--color-warn-fg)]'
export const NOMBRADO = 'shadow-[inset_0_0_0_2px_var(--color-dash-blue)]'

/** El número de una región: el pin de la placa. */
export function Numero({ n, className, style }: { n: ReactNode; className?: string; style?: CSSProperties }) {
  return <span style={style} className={cn(PIN, 'shrink-0', className)}>{n}</span>
}

/** Un gráfico de la librería del odontograma, ampliado hasta donde entra en su caja. No se toca: se dice. */
export function ChartAjustado({ ancho, maxW, maxH, tope, children }: { ancho: number; maxW: number; maxH: number; tope: number; children: ReactNode }) {
  const [nodo, setNodo] = useState<HTMLDivElement | null>(null)
  const [alto, setAlto] = useState(0)
  useEffect(() => {
    if (!nodo) return
    const ro = new ResizeObserver(() => setAlto(nodo.offsetHeight))
    ro.observe(nodo)
    return () => ro.disconnect()
  }, [nodo])
  return <div ref={setNodo} inert style={{ width: ancho, zoom: alto ? Math.min(tope, maxW / ancho, maxH / alto) : 1, visibility: alto ? undefined : 'hidden' }}>{children}</div>
}

/* El color del micrófono y de la respuesta según lo que pasa. */
export const COLOR_TONO: Record<TonoVoz | 'hear', { orbe: string; texto: string }> = {
  idle: { orbe: 'bg-ink-faint', texto: 'text-ink-medium' },
  listen: { orbe: 'bg-dash-blue', texto: 'text-dash-blue' },
  hear: { orbe: 'bg-dash-blue', texto: 'text-dash-blue' },
  ok: { orbe: 'bg-dash-ok-fg', texto: 'text-dash-ok-fg' },
  warn: { orbe: 'bg-warn-fg', texto: 'text-warn-fg' },
}

/** La onda del dictado: una línea de puntos que se vuelve barras mientras se oye. */
export function Onda({ viva }: { viva: boolean }) {
  return (
    <span aria-hidden className="flex h-6 min-w-8 flex-1 items-center gap-1.5 overflow-hidden">
      {Array.from({ length: 80 }, (_, i) => (
        <span
          key={i} style={viva ? { height: 6 + ((i * 53) % 18), animationDelay: \`\${-((i * 37) % 70) / 100}s\` } : undefined}
          className={cn('w-0.5 shrink-0 rounded-full', viva ? 'bg-dash-blue motion-safe:animate-[voz-barra_.7s_ease-in-out_infinite]' : 'h-0.5 bg-ink-faint')}
        />
      ))}
    </span>
  )
}

/* El trazo que recorre la barra mientras escucha: en degradé, del celeste del botón Clinical Mode (tonal) al azul de la
   app, y detrás su resplandor (clinical-mode.md, 2026-12-13, trazo en degradé). */
const CAPAS = 30, LARGO = 50, COLA = 30, PUNTA = 14
export function Trazo({ resplandor, radio = 27 }: { resplandor?: boolean; radio?: number }) {
  return (
    <svg aria-hidden className={cn('pointer-events-none absolute inset-0 size-full overflow-visible motion-reduce:hidden', resplandor && 'blur-[7px]')}>
      {/* Capas una dentro de otra, cada una más corta y más azul: se desvanece en las dos puntas, sin cortes. */}
      {Array.from({ length: CAPAS }, (_, i) => {
        const t = i / (CAPAS - 1), atras = COLA * t, largo = LARGO - atras - PUNTA * t
        const color = t < 0.5
          ? \`color-mix(in srgb, var(--color-dash-blue-glow) \${Math.round(t * 200)}%, var(--color-info-line))\`
          : \`color-mix(in srgb, var(--color-dash-blue) \${Math.round((t - 0.5) * 200)}%, var(--color-dash-blue-glow))\`
        return (
          <rect
            key={i} fill="none" pathLength={100} stroke={color} strokeOpacity={0.12} strokeWidth={resplandor ? 8 : 2.5}
            strokeDasharray={\`\${largo} \${100 - largo}\`}
            style={{ x: 1, y: 1, width: 'calc(100% - 2px)', height: 'calc(100% - 2px)', rx: radio, '--voz-d0': \`\${-atras}px\` } as CSSProperties}
            className="animate-[voz-borde_2.8s_linear_infinite]"
          />
        )
      })}
    </svg>
  )
}
`})))()}export{r as n,n as r,i as t};