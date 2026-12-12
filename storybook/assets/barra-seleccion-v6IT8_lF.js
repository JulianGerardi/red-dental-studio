import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'

/* Lo elegido en un gráfico, arriba del gráfico y en todos los anchos: cuántos, cuáles (chips) y Clear. Las acciones son
   las de la barra del examen: ya no hay barra al pie. Ver design-reference/figma/README.md (Selección en un gráfico,
   2026-12-10). */
export function BarraSeleccion({ titulo, ayuda, onLimpiar, children }: {
  /** Cuántos hay elegidos: "2 regions selected". Sin nada elegido no va. */
  titulo?: string
  /** Sin nada elegido, cómo se elige: "Click a region to select it." */
  ayuda: string
  onLimpiar: () => void
  /** Lo elegido, como \`ui/chip\` con su ✕. */
  children?: ReactNode
}) {
  return (
    <div
      role="region" aria-label="Selection" aria-live="polite"
      className="flex min-h-10 w-full flex-wrap items-center gap-x-3 gap-y-1.5 rounded-md border border-line bg-surface py-1 pr-1 pl-3 shadow-xs md:pointer-coarse:min-h-12"
    >
      {titulo ? (
        <>
          <p className="shrink-0 text-[13px] font-semibold text-ink">{titulo}</p>
          <span className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">{children}</span>
          <Button variant="ghost" size="sm" className="ml-auto" onClick={onLimpiar}>Clear</Button>
        </>
      ) : (
        <p className="text-[13px] text-ink-muted">{ayuda}</p>
      )}
    </div>
  )
}
`})))()}export{n,i as r,r as t};