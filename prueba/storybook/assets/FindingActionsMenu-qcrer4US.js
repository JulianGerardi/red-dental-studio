import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { RowActionsItems, RowActionsMenu, type ItemMenu } from '@/components/ui/row-actions-menu'
import { ACCION_CONDICION, accionesCondicion } from '../accionesCondicion'
import type { FindingAction } from './actions'
import type { Finding } from './data'

/** El ⋮ de un finding del examen: el de la condición (accionesCondicion). */
export function FindingActionsMenu({
  finding, onEdit, onAction, bloqueo, conCompletado,
}: {
  finding: Finding
  /** Por qué no se puede cambiar nada (sin encuentro en curso): apaga las acciones y lo dice arriba del menú. */
  bloqueo?: string
  onEdit: () => void
  onAction: (action: Exclude<FindingAction, 'edit'>) => void
  /** Si tiene un procedimiento vinculado Completed; sin él, Treated queda gris con su motivo. */
  conCompletado?: boolean
}) {
  const items: ItemMenu[] = accionesCondicion(finding.status, conCompletado).map(({ accion, motivo }) => ({
    label: ACCION_CONDICION[accion].label, icon: ACCION_CONDICION[accion].icono, motivo,
    onSelect: accion === 'edit' ? onEdit : () => onAction(accion), disabled: accion !== 'edit' && !!bloqueo,
  }))

  return (
    <RowActionsMenu label={finding.area || finding.condition}>
      {bloqueo && <p className="max-w-[240px] px-1.5 pb-1.5 text-[11px] leading-snug text-ink-muted">{bloqueo}</p>}
      <RowActionsItems items={items} />
    </RowActionsMenu>
  )
}
`})))()}export{n,i as r,r as t};