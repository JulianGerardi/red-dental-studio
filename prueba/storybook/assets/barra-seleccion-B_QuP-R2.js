import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Button } from '@/components/ui/button'

/* Barra de acción contextual: con algo elegido, dice cuántos y cuáles y deja Clear y las acciones al pie, al alcance del
   pulgar. Ver design-reference/figma/README.md (Responsive · Tablet táctil, 2026-12-09). */
export function BarraSeleccion({ titulo, detalle, onLimpiar, children }: {
  /** Cuántos hay elegidos: "2 regions selected". */
  titulo: string
  /** Cuáles: "Soft palate, Tongue". */
  detalle?: string
  onLimpiar: () => void
  /** Las acciones, con \`ui/button\` lg. */
  children: ReactNode
}) {
  return createPortal(
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div
        role="region" aria-label="Selection"
        className="pointer-events-auto flex w-full max-w-[720px] flex-wrap items-center gap-x-3 gap-y-2 rounded-xl bg-surface p-3 shadow-floating ring-1 ring-foreground/10 motion-safe:animate-[subir_var(--duracion-media)_var(--ease-fluido)]"
      >
        <div className="min-w-0 flex-1 basis-40" aria-live="polite">
          <p className="text-[13px] font-semibold text-ink">{titulo}</p>
          {detalle && <p className="truncate text-[12px] text-ink-muted">{detalle}</p>}
        </div>
        <span className="flex flex-wrap items-center gap-2">
          <Button variant="ghost" size="lg" onClick={onLimpiar}>Clear</Button>
          {children}
        </span>
      </div>
    </div>,
    document.body,
  )
}
`})))()}export{n,i as r,r as t};