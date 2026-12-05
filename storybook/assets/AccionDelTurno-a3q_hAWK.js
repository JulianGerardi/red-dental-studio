import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useState } from 'react'
import { CalendarX, ChevronDown, ListPlus, LogIn, CalendarCheck, UserX, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button, type ButtonVariant } from '@/components/ui/button'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { ITEMS_MENU, RowActionsItems, type ItemMenu } from '@/components/ui/row-actions-menu'
import { CancelAppointmentDialog, NoShowDialog } from '@/components/dashboard/AppointmentStatusDialogs'
import { ACCION_TURNO, ANILLO_TURNO } from '@/components/dashboard/AppointmentCard'
import type { ApptState } from './calendar-data'

/* La acción del detalle del turno, como en red: un botón partido con el paso que sigue según el estado y, en la ⌄, el resto
   (scheduling.md, "Check in como en red", 2026-12-04). El color es el de la acción en toda la app: Check in verde, Cancel
   rojo, Booked y Check out azul. */

export type Destino = ApptState | 'Waiting list'
type Dialogo = 'Cancelled' | 'No-show' | 'Waiting list' | null
type Principal = { label: string; icon: LucideIcon; variant: ButtonVariant; anillo: string; destino: Destino; pregunta?: boolean }

const PRINCIPAL: Partial<Record<ApptState, Principal>> = {
  Proposed: { label: 'Booked', icon: CalendarCheck, variant: 'primary', anillo: '[--anillo:var(--color-dash-blue)]', destino: 'Booked' },
  Booked: { label: 'Check in', icon: LogIn, variant: ACCION_TURNO['Check in'], anillo: ANILLO_TURNO['Check in'], destino: 'Check-in' },
  'Check-in': { label: 'Cancel', icon: CalendarX, variant: ACCION_TURNO.Cancel, anillo: ANILLO_TURNO.Cancel, destino: 'Cancelled', pregunta: true },
}

export function AccionDelTurno({ estado, paciente, hora, empezado, onCambiar, onMenu, onDialogo }: {
  estado: ApptState
  paciente: string
  /** "08:00 AM", para la pregunta de No-show. */
  hora: string
  /** El turno ya arrancó: Cancel queda gris y dice por qué; antes, No-show (como en el Dashboard). */
  empezado: boolean
  onCambiar: (destino: Destino, motivo?: string) => void
  /** Avisan al detalle para que Escape y el clic afuera no lo cierren con el menú o una pregunta abiertos. */
  onMenu?: (abierto: boolean) => void
  onDialogo?: (abierto: boolean) => void
}) {
  const [dialogo, setDialogoLocal] = useState<Dialogo>(null)
  const setDialogo = (d: Dialogo) => { setDialogoLocal(d); onDialogo?.(d !== null) }
  const p = PRINCIPAL[estado]
  if (!p) return null

  const cancelar: ItemMenu = {
    label: 'Cancel', icon: CalendarX, onSelect: () => setDialogo('Cancelled'),
    motivo: empezado ? 'Cancellation is disabled after the appointment has started.' : undefined,
  }
  const menu: ItemMenu[] = estado === 'Proposed'
    ? [{ label: 'Waiting list', icon: ListPlus, onSelect: () => setDialogo('Waiting list') }, cancelar]
    : estado === 'Booked'
      ? [{ label: 'No-show', icon: UserX, onSelect: () => setDialogo('No-show'), motivo: empezado ? undefined : 'Available once the appointment time has passed.' }, cancelar]
      : []
  const cerrarDialogo = () => setTimeout(() => setDialogo(null))
  const confirmar = (destino: Destino, motivo?: string) => { setDialogo(null); onCambiar(destino, motivo) }
  const Icono = p.icon

  return (
    <>
      {/* El trazo del hover rodea las dos mitades, como el de las acciones del Dashboard. */}
      <div className={cn('anillo flex min-w-0 rounded-md', p.anillo)}>
        <Button
          variant={p.variant}
          className={cn('min-w-0 flex-1', menu.length > 0 && 'rounded-r-none')}
          onClick={() => (p.pregunta ? setDialogo(p.destino as Dialogo) : onCambiar(p.destino))}
        >
          <Icono /> {p.label}
        </Button>
        {/* Cerrado, el menú avisa un tick después: el mismo Escape o clic no tiene que cerrar el detalle. */}
        {menu.length > 0 && (
          <DropdownMenu onOpenChange={(abierto) => (abierto ? onMenu?.(true) : setTimeout(() => onMenu?.(false)))}>
            <DropdownMenuTrigger asChild>
              <Button variant={p.variant} aria-label="More options" className="w-9 shrink-0 rounded-l-none border-l border-white/30 px-0 [&_svg]:transition-transform data-[state=open]:[&_svg]:rotate-180">
                <ChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className={cn('w-max max-w-[280px] min-w-[200px]', ITEMS_MENU)}>
              <DropdownMenuLabel className="text-[12px] font-semibold text-ink">Actions</DropdownMenuLabel>
              <RowActionsItems items={menu} />
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      {dialogo === 'Cancelled' && (
        <CancelAppointmentDialog nombre={paciente} onConfirm={(motivo) => confirmar('Cancelled', motivo)} onCancel={cerrarDialogo} />
      )}
      {dialogo === 'No-show' && (
        <NoShowDialog nombre={paciente} hora={hora} onConfirm={() => confirmar('No-show')} onCancel={cerrarDialogo} />
      )}
      {/* Textos de red. */}
      {dialogo === 'Waiting list' && (
        <ConfirmDialog title="Move to Waiting List" confirmLabel="Confirm" onConfirm={() => confirmar('Waiting list')} onCancel={cerrarDialogo}>
          Are you sure you want to move this appointment to the waiting list?
        </ConfirmDialog>
      )}
    </>
  )
}

/* Check out queda afuera: red lo muestra con el encounter cerrado y en la agenda siempre está abierto. */
export const tieneAccion = (estado: ApptState) => estado in PRINCIPAL
`})))()}export{n,i as r,r as t};