import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import {
  Activity, ArchiveX, CheckCheck, CircleOff, Maximize2, Pencil, Play, ShieldX, Trash2, UserRoundX,
} from 'lucide-react'
import { DropdownMenuItem, DropdownMenuSeparator } from '@/components/ui/dropdown-menu'
import { RowActionsMenu, porPeligro } from '@/components/ui/row-actions-menu'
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
  finding, onEdit, onAction, onVer,
}: {
  finding: Finding
  onEdit: () => void
  onAction: (action: Exclude<FindingAction, 'edit'>) => void
  /** View full record: el drawer de la Problem List con lo vinculado al finding. Ver clinical-mode.md (2026-10-13). */
  onVer?: () => void
}) {
  /* El tratamiento sólo puede arrancar sobre algo todavía abierto. */
  const puedeTratar = finding.status === 'Active' || finding.status === 'Monitoring'

  const fila = ({ action, Icon }: Fila) => (
    <DropdownMenuItem
      key={action} disabled={action === 'treat' && !puedeTratar}
      variant={ACTIONS[action].destructive ? 'destructive' : 'default'}
      onSelect={() => onAction(action)}
    >
      <Icon /> {ACTIONS[action].label}
    </DropdownMenuItem>
  )
  const [normales, rojas] = porPeligro(FILAS, (f) => !!ACTIONS[f.action].destructive)

  return (
    <RowActionsMenu label={finding.area}>
      {onVer && (
        <DropdownMenuItem onSelect={onVer}>
          <Maximize2 /> View
        </DropdownMenuItem>
      )}
      <DropdownMenuItem onSelect={onEdit}>
        <Pencil /> Edit
      </DropdownMenuItem>
      {normales.map(fila)}
      <DropdownMenuSeparator />
      {rojas.map(fila)}
      <DropdownMenuItem variant="destructive" onSelect={() => onAction('delete')}>
        <Trash2 /> Delete
      </DropdownMenuItem>
    </RowActionsMenu>
  )
}
`})))()}export{n,i as r,r as t};