import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import {
  Activity, ArchiveX, CheckCheck, CircleOff, Maximize2, Pencil, Play, ShieldX, Trash2, UserRoundX,
} from 'lucide-react'
import { RowActionsItems, RowActionsMenu, type ItemMenu } from '@/components/ui/row-actions-menu'
import { ACTIONS, type FindingAction } from './actions'
import type { Finding } from './data'

type Fila = { action: Exclude<FindingAction, 'edit'>; Icon: typeof Activity }

const FILAS: Fila[] = [
  { action: 'monitor', Icon: Activity },
  { action: 'treat', Icon: Play },
  { action: 'treated', Icon: CheckCheck },
  { action: 'externally-treated', Icon: CheckCheck },
  { action: 'no-treatment', Icon: CircleOff },
  { action: 'patient-declined', Icon: UserRoundX },
  { action: 'clinic-declined', Icon: ShieldX },
  { action: 'discard', Icon: ArchiveX },
]

export function FindingActionsMenu({
  finding, onEdit, onAction, onVer, bloqueo,
}: {
  finding: Finding
  /** Por qué no se puede cambiar nada (sin encuentro en curso): apaga las acciones y lo dice arriba del menú. */
  bloqueo?: string
  onEdit: () => void
  onAction: (action: Exclude<FindingAction, 'edit'>) => void
  /** View full record: el drawer de la Problem List con lo vinculado al finding. Ver clinical-mode.md (2026-10-13). */
  onVer?: () => void
}) {
  /* El tratamiento sólo puede arrancar sobre algo todavía abierto. */
  const puedeTratar = finding.status === 'Active' || finding.status === 'Monitoring'

  const items: ItemMenu[] = [
    ...(onVer ? [{ label: 'View', icon: Maximize2, onSelect: onVer }] : []),
    { label: 'Edit', icon: Pencil, onSelect: onEdit, disabled: !!bloqueo },
    ...FILAS.map(({ action, Icon }) => ({
      label: ACTIONS[action].label, icon: Icon, onSelect: () => onAction(action), disabled: !!bloqueo || (action === 'treat' && !puedeTratar),
    })),
    { label: 'Delete', icon: Trash2, onSelect: () => onAction('delete'), disabled: !!bloqueo },
  ]

  return (
    <RowActionsMenu label={finding.area}>
      {bloqueo && <p className="max-w-[240px] px-1.5 pb-1.5 text-[11px] leading-snug text-ink-muted">{bloqueo}</p>}
      <RowActionsItems items={items} />
    </RowActionsMenu>
  )
}
`})))()}export{n,i as r,r as t};