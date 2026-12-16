import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { AREA_TOQUE, ICONO_DATO, TOQUE_LINEA } from '@/lib/estilos'
import { Avatar } from '@/components/ui/avatar'

/* La ficha flotante de un turno: el detalle de Scheduling y la ficha rápida del Dashboard (turnos y salas) son la misma
   card. Blanca, con la barra del color del estado al costado (como las cards con barra), cabecera con avatar, nombre que
   lleva a la ficha, estado y acciones, filas de datos y la acción principal abajo (README, "Ficha del turno",
   2026-11-28). Sin ✕: se cierra con Escape, tocando afuera o desde lo que la abrió (Julián, 2026-12-02). */
export const FICHA_TURNO = 'overflow-hidden rounded-xl border-l-[3px] bg-surface shadow-floating'

export function FichaCabecera({ iniciales, nombre, to, onIr, detalle, estado, acciones }: {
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
}) {
  return (
    /* Sólo con el nombre, va centrado con el avatar; con edad o estado, arriba (Julián, 2026-12-02). */
    <div className={cn('flex gap-2.5 px-4 pt-3.5 pb-3', detalle || estado ? 'items-start' : 'items-center')}>
      <Avatar initials={iniciales} size={36} />
      <span className="min-w-0 flex-1">
        <Link
          to={to}
          onClick={onIr}
          className={cn(TOQUE_LINEA, 'text-dash-blue block truncate rounded-sm text-[15px] leading-tight font-bold underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue')}
        >
          {nombre}
        </Link>
        {detalle && <span className="block text-[11px] text-ink-medium">{detalle}</span>}
        {estado && <span className="mt-1.5 flex">{estado}</span>}
      </span>
      {acciones && <span className="-my-1 flex shrink-0 items-center gap-0.5">{acciones}</span>}
    </div>
  )
}

/** Una fila de dato: ícono gris y el texto; con valor, el texto es el rótulo (gris) y el valor va en negro (README, 2026-11-30). */
export function FichaFila({ icono: Icono, children, valor }: { icono: LucideIcon; children: ReactNode; valor?: ReactNode }) {
  return (
    <span className="flex items-center gap-2.5">
      <Icono className={ICONO_DATO} />
      <span className={cn('min-w-0 truncate text-[13px]', valor ? 'text-ink-muted' : 'flex-1 text-ink')}>{children}</span>
      {valor && <span className="ml-auto shrink-0 text-[13px] text-ink">{valor}</span>}
    </span>
  )
}

/** El ícono de acción de la cabecera. */
export const FICHA_ACCION = \`\${AREA_TOQUE} flex size-7 shrink-0 items-center justify-center rounded-md text-ink transition-colors hover:bg-surface-muted [&_svg]:size-4\`
`})))()}export{n,i as r,r as t};