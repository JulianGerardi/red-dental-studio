import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, type MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export type ItemBarra = {
  label: string
  Icono: LucideIcon
  /** El destino donde se está: negrita y punto. */
  activa?: boolean
  to?: string
  onClick?: (e: MouseEvent) => void
  /** Si abre un panel (Menu): su estado. */
  abierta?: boolean
}

/* Celular: la navegación de una pantalla, fija al pie y al alcance del pulgar (3 a 5 destinos). Mientras está, define
   \`--barra-inferior\` (su alto) para que lo flotante suba por encima (figma/README.md, Celular). */
export function BarraInferior({ etiqueta, items }: { etiqueta: string; items: ItemBarra[] }) {
  useEffect(() => {
    document.documentElement.style.setProperty('--barra-inferior', 'calc(4rem + env(safe-area-inset-bottom))')
    return () => { document.documentElement.style.removeProperty('--barra-inferior') }
  }, [])
  return createPortal(
    <nav aria-label={etiqueta} className="fixed inset-x-0 bottom-0 z-40 border-t border-line-soft bg-surface/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgb(0_0_0/0.06)] backdrop-blur">
      <ul className="grid auto-cols-fr grid-flow-col">
        {items.map(({ label, Icono, activa, to, onClick, abierta }) => {
          const clase = cn('flex h-16 w-full flex-col-reverse items-center justify-center gap-0.5 text-[11px] transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dash-blue', activa || abierta ? 'font-bold text-dash-blue' : 'font-medium text-ink')
          const dentro = (
            <>
              <span aria-hidden className={cn('size-1 rounded-full bg-current transition-opacity', !activa && 'opacity-0')} />
              {label}
              <Icono aria-hidden className="mb-0.5 size-5" strokeWidth={activa ? 2.25 : 2} />
            </>
          )
          return (
            <li key={label}>
              {to
                ? <Link to={to} onClick={onClick} aria-current={activa ? 'page' : undefined} className={clase}>{dentro}</Link>
                : <button type="button" onClick={onClick} aria-current={activa ? 'page' : undefined} aria-expanded={abierta} className={clase}>{dentro}</button>}
            </li>
          )
        })}
      </ul>
    </nav>,
    document.body,
  )
}
`})))()}export{n,i as r,r as t};