import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'
import { STATUS_STYLE, type Finding } from './data'
import { TONO_ESTADO } from './DatosHallazgo'
import { Pill } from '@/components/ui/pill'
import { TARJETA_CON_BARRA } from '@/lib/estilos'
import { Fecha } from '@/components/ui/fecha'

/* Card de finding, compartida por el panel del exam y las confirmaciones.
   \`action\` llena la esquina superior derecha -el menú en el panel, un tilde
   de selección en los diálogos-. */
export function FindingCard({
  finding, action, marca, className = '',
}: {
  finding: Finding
  action?: ReactNode
  /** Antes del estado, en el encabezado: el número del punto en Radiographic. */
  marca?: ReactNode
  className?: string
}) {
  const style = STATUS_STYLE[finding.status]
  return (
    <div className={cn(TARJETA_CON_BARRA, 'flex flex-col gap-2.5 px-2.5 py-3', style.rail, className)}>
      <div className="flex w-full items-center justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          {marca}
          <Pill tone={TONO_ESTADO[finding.status]} size="sm">{finding.status}</Pill>
          <Fecha fecha={finding.date} />
        </div>
        {action}
      </div>
      <div className="flex flex-col gap-0.5 pl-1">
        {/* Sin lugar (ROS y Physical) el título es la condición y abajo el examen, como red.dev (clinical-mode.md, 2026-12-02). */}
        <p className="text-xs font-extrabold text-ink">{finding.area || finding.condition}</p>
        {finding.area
          ? <p className="text-xs text-ink">Condition: <span className="text-ink-muted">{finding.condition}</span></p>
          : <p className="text-xs text-ink">Exam: <span className="text-ink-muted">{finding.examen}</span></p>}
        {!finding.area && finding.notes && <p className="line-clamp-3 whitespace-pre-line text-xs text-ink">Note: <span className="text-ink-muted">{finding.notes}</span></p>}
        {/* Sin descriptores (una condition sin elegir ninguno, un procedimiento por región) no queda el rótulo vacío. */}
        {finding.descriptor && <p className="text-xs text-ink">Descriptors: <span className="text-ink-muted">{finding.descriptor}</span></p>}
      </div>
    </div>
  )
}
`})))()}export{n,i as r,r as t};