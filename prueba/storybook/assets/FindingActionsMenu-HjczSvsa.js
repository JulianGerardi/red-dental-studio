import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import {
  Activity, ArchiveX, CheckCheck, CircleOff, Maximize2, MoreVertical, Pencil, Play, ShieldX, Trash2, UserRoundX,
} from 'lucide-react'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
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

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" aria-label={\`Actions for \${finding.area}\`} className="flex size-7 items-center justify-center rounded-md text-ink-muted hover:bg-surface-muted">
          <MoreVertical className="size-3.5" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[248px]">
        <p className="px-2 py-1.5 text-sm font-bold text-ink">Actions</p>
        {bloqueo && <p className="px-2 pb-1.5 text-[11px] leading-snug text-ink-muted">{bloqueo}</p>}
        {onVer && (
          <DropdownMenuItem onSelect={onVer}>
            <Maximize2 className="size-4" /> View full record
          </DropdownMenuItem>
        )}
        <DropdownMenuItem disabled={!!bloqueo} onSelect={onEdit}>
          <Pencil className="size-4" /> Edit
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {FILAS.map(({ action, Icon }) => {
          const copy = ACTIONS[action]
          const disabled = !!bloqueo || (action === 'treat' && !puedeTratar)
          return (
            <DropdownMenuItem
              key={action} disabled={disabled}
              className={copy.destructive ? 'text-field-error focus:bg-dash-bad-bg focus:text-field-error' : undefined}
              onSelect={() => onAction(action)}
            >
              <Icon className="size-4" /> {copy.label}
            </DropdownMenuItem>
          )
        })}
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled={!!bloqueo} className="text-field-error focus:bg-dash-bad-bg focus:text-field-error" onSelect={() => onAction('delete')}>
          <Trash2 className="size-4" /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
`})))()}export{n,i as r,r as t};