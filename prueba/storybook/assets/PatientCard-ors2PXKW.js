import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { ICONO_DATO, TARJETA_INTERNA, TOQUE_LINEA } from '@/lib/estilos'
import { Mail, PowerOff, UserPen } from 'lucide-react'
import { Pill } from '@/components/ui/pill'
import { RowActionsItems, RowActionsMenu } from '@/components/ui/row-actions-menu'
import { STATUS_TONO, type PatientRow } from '@/components/patients/PatientsTable'
import { Avatar } from '@/components/ui/avatar'
import { clavePacienteFoto, fotoGuardada } from '@/lib/usePhoto'

/* Card chica para el costado de Patients.tsx -ver Patients.tsx-: una fila,
   no la card de dos pisos de antes. Mismo avatar, nombre-link, pill y menú
   que ya tiene cada fila de la tabla; el cumpleaños queda afuera -ya está en
   la tabla de al lado- para que la card entre en un renglón.
   Misma superficie que las cards del Dashboard (InnerCard): borde fino y
   sombra suave. */

export function PatientCard({
  row, onEdit, onDeactivate, menuAbierto,
}: {
  row: PatientRow
  onEdit: (row: PatientRow) => void
  /** Sólo con el paciente Active, como en red.dev. */
  onDeactivate?: (row: PatientRow) => void
  /** Sólo para las stories: el ⋮ abierto. */
  menuAbierto?: boolean
}) {
  return (
    <article className={cn(TARJETA_INTERNA, 'flex items-center gap-2.5 p-2.5')}>
      <Avatar initials={row.initials} photo={fotoGuardada(clavePacienteFoto(row.id))} />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex items-center gap-1.5">
          <Link
            to={\`/patients/\${row.id}\`}
            className={cn(TOQUE_LINEA, 'text-dash-blue min-w-0 truncate text-[13px] font-semibold hover:underline')}
          >
            {row.name}
          </Link>
          <Pill tone={STATUS_TONO[row.status]} size="sm" className="shrink-0">{row.status}</Pill>
        </span>
        <span className="flex items-center gap-1 text-[11px] text-ink">
          <Mail className={ICONO_DATO} />
          <span className="truncate">{row.email}</span>
        </span>
      </span>
      <RowActionsMenu label={row.name} className="shrink-0" abierto={menuAbierto}>
        {/* Guía de botoneras 2.15 (sin View) y Deactivate de red.dev (patients.md, 2026-12-02, tercera vuelta). */}
        <RowActionsItems items={[
          { label: 'Edit patient', icon: UserPen, onSelect: () => onEdit(row) },
          ...(row.status === 'Active' && onDeactivate ? [{ label: 'Deactivate patient', icon: PowerOff, onSelect: () => onDeactivate(row) }] : []),
        ]} />
      </RowActionsMenu>
    </article>
  )
}
`})))()}export{n,i as r,r as t};