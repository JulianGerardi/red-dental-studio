import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { X, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Avatar } from '@/components/ui/avatar'

/* La ficha flotante de un turno: el detalle de Scheduling y la ficha rápida del Dashboard (turnos y salas) son la misma
   card. Blanca, con la barra del color del estado al costado (como las cards con barra), cabecera con avatar, nombre que
   lleva a la ficha, estado y acciones, filas de datos y la acción principal abajo (README, "Ficha del turno",
   2026-11-28). */
export const FICHA_TURNO = 'overflow-hidden rounded-xl border-l-[3px] bg-surface shadow-floating'

export function FichaCabecera({ iniciales, nombre, to, onIr, detalle, estado, acciones, onClose }: {
  iniciales: string
  nombre: string
  /** La ficha del paciente. */
  to: string
  onIr?: () => void
  /** Bajada chica debajo del nombre ("33 yrs · ID 4471"). */
  detalle?: string
  /** La pill del estado. */
  estado?: ReactNode
  /** Íconos de acción (editar, ir a la ficha, Clinical Mode). */
  acciones?: ReactNode
  onClose: () => void
}) {
  return (
    <div className="flex items-start gap-2.5 px-4 pt-3.5 pb-3">
      <Avatar initials={iniciales} size={36} />
      <span className="min-w-0 flex-1">
        <Link
          to={to}
          onClick={onIr}
          className="text-dash-blue block truncate rounded-sm text-[15px] leading-tight font-bold underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue"
        >
          {nombre}
        </Link>
        {detalle && <span className="block text-[11px] text-ink-medium">{detalle}</span>}
        {estado && <span className="mt-1.5 flex">{estado}</span>}
      </span>
      <span className="-my-1 flex shrink-0 items-center gap-0.5">
        {acciones}
        <button type="button" onClick={onClose} aria-label="Close" className="flex size-7 items-center justify-center rounded-md text-ink transition-colors hover:bg-surface-muted">
          <X className="size-4" />
        </button>
      </span>
    </div>
  )
}

/** Una fila de dato: ícono gris, el texto y, si hay, el valor a la derecha. */
export function FichaFila({ icono: Icono, children, valor }: { icono: LucideIcon; children: ReactNode; valor?: ReactNode }) {
  return (
    <span className="flex items-center gap-2.5">
      <Icono className="size-4 shrink-0 text-ink-faint" />
      <span className={cn('min-w-0 truncate text-[13px] text-ink', !valor && 'flex-1')}>{children}</span>
      {valor && <span className="ml-auto shrink-0 text-[13px] text-ink-muted">{valor}</span>}
    </span>
  )
}

/** El ícono de acción de la cabecera. */
export const FICHA_ACCION = 'flex size-7 shrink-0 items-center justify-center rounded-md text-ink transition-colors hover:bg-surface-muted [&_svg]:size-4'
`})))()}export{n,i as r,r as t};