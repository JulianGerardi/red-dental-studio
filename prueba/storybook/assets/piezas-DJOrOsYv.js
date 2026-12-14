import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { PIN } from '../RadiographyViewer'

/* Las piezas que comparten las pantallas del modo voz (clinical-mode.md, 2026-12-12). */

/* Todo se arma con las piezas de la app y se ve al 150 %, para leerse desde lejos (clinical-mode.md, 2026-12-13, piezas de la app). */
export const ESCALA_TV = 1.5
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
export const ALTO_DOCK = 154
/* Donde empieza el examen, debajo de las cápsulas de arriba. */
export const ARRIBA = 112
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
`})))()}export{r as n,n as r,i as t};