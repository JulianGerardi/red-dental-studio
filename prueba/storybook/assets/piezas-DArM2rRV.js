import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

/* Las piezas que comparten las pantallas del modo voz (clinical-mode.md, 2026-12-12). */

export const PANEL = 'rounded-2xl bg-surface text-ink shadow-floating ring-1 ring-line'
export const ENTRA = 'motion-safe:animate-[subir_.35s_ease]'
/* Lo que ocupan el dock y su margen: el examen entero queda por arriba. */
export const ALTO_DOCK = 154
/* Donde empieza el examen, debajo de las cápsulas de arriba. */
export const ARRIBA = 112
/* Lo dicho y todavía sin guardar, y lo último que se nombró: mismos tonos que las regiones de los gráficos. */
export const SIN_GUARDAR = 'bg-warn-bg shadow-[inset_0_0_0_2px_var(--color-warn-fg)]'
export const NOMBRADO = 'shadow-[inset_0_0_0_2px_var(--color-dash-blue)]'

/** El número de un finding, de una región o de una opción. */
export function Numero({ n, className, style }: { n: ReactNode; className?: string; style?: CSSProperties }) {
  return <span style={style} className={cn('flex shrink-0 items-center justify-center rounded-full font-bold', className)}>{n}</span>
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