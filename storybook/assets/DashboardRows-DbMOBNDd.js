import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { ReactNode } from 'react'
import { ArrowRight, ClipboardList, Clock, FileText, FlaskConical, Pill, Send, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { ACCION_TURNO, ANILLO_TURNO, MenuCard, accionTurno, type AccionMenu, type Appointment } from './AppointmentCard'
import { completarTarea, type PendingTask } from './PendingTaskCard'
import { MenuTarea, TONO_ESTADO, nombreTarea, type AccionUI } from './tareas'
import { Avatar } from '@/components/ui/avatar'
import { Pill as PillTag } from '@/components/ui/pill'
import { Globo } from '@/components/ui/globo'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { CAJA_ICONO, TARJETA_SELECCIONADA, TOQUE_LINEA } from '@/lib/estilos'
import { ClinicalBadge } from '@/components/clinical/ClinicalBadge'

/* Las filas del Dashboard con volumen (propuesta del 2026-10-12, ver design-reference/figma/modulos/dashboard.md): lo
   mismo que cada card del Figma, en una fila. Mismos datos, mismos chips y mismas acciones; cambia sólo cómo se acomodan.
   Con @container la fila se adapta al ancho de su lista: en renglones en angosto, en columnas cuando entra. */

/* CC y TR de un turno con ClinicalBadge, el mismo dibujo y orden que el header de Clinical mode (dashboard.md, 2026-12-01). */
export function ChipsTurno({ className, size = 'sm' }: { className?: string; size?: 'sm' | 'md' }) {
  return (
    <span className={cn('flex shrink-0 items-center gap-1', className)}>
      <ClinicalBadge tipo="CC" resultado="no" estado="inactive" size={size} />
      <ClinicalBadge tipo="TR" resultado="ok" estado="active" size={size} />
    </span>
  )
}

type PropsTurno = {
  appt: Appointment
  /** Identifica la fila: la ficha rápida marca la que la abrió. */
  id?: string
  /** Con la ficha rápida abierta desde esta fila. */
  activa?: boolean
  onSelect?: (appt: Appointment, el: HTMLElement, id?: string) => void
  onEdit?: (appt: Appointment) => void
  /** La sala de arriba ya la dice el chip del título: repetirla en cada fila es ruido (Julián, 2026-10-19). */
  ocultarOperatorio?: boolean
  /** TR y CC: sólo en Checked in de la Waiting Room; antes del check-in no son lo que recepción necesita. */
  chips?: boolean
  /** En lugar del botón: el estado de la visita (Waiting · 12 min, Paused · 23 min). */
  estado?: ReactNode
  /** Después del aviso del botón: mover el turno (Check In lo pasa a la Waiting Room). */
  onAccion?: (appt: Appointment) => void
  /** Las acciones del kebab según el estado de la cita; sin esto, sólo Edit appointment. */
  acciones?: AccionMenu[]
}

/* El nombre abre la ficha rápida y es el camino con teclado: la fila entera no puede ser un botón porque tiene otros adentro. */
export function NombreTurno({ appt, id, activa, onSelect, className }: Pick<PropsTurno, 'appt' | 'id' | 'activa' | 'onSelect'> & { className?: string }) {
  const texto = <span className="truncate text-[13px] font-semibold text-ink">{appt.name}</span>
  if (!onSelect) return <span className={cn('flex min-w-0', className)} title={appt.name}>{texto}</span>
  return (
    <button
      type="button" aria-expanded={!!activa} title={appt.name}
      onClick={(e) => onSelect(appt, e.currentTarget.closest<HTMLElement>('[data-appt-row]')!, id)}
      className={cn(TOQUE_LINEA, 'flex min-w-0 rounded-md text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue', className)}
    >
      {texto}
    </button>
  )
}

/* Un turno: hora, iniciales, nombre, provider y operatorio, el botón de la acción que toca (o el estado de la visita)
   y el kebab con Edit appointment. Sin el badge Check In: se confundía con el botón (comparativa del 2026-11-19, ver
   dashboard.md). Angosta en dos renglones; ancha en columnas. */
export function AppointmentRow({ appt, id, activa, onSelect, onEdit, ocultarOperatorio, chips, estado, onAccion, acciones }: PropsTurno) {
  const accion = appt.accion ?? 'Check out'
  const iniciales = <Avatar initials={appt.initials} size={28} />
  const fin = estado ?? (
    <Button size="sm" variant={ACCION_TURNO[accion]} className={cn('anillo shrink-0', ANILLO_TURNO[accion])} onClick={(e) => { e.stopPropagation(); accionTurno(appt); onAccion?.(appt) }}>{accion} <ArrowRight /></Button>
  )
  const menu = <MenuCard nombre={appt.name} onEdit={onEdit && (() => onEdit(appt))} acciones={acciones} />
  const donde = ocultarOperatorio ? appt.provider : \`\${appt.provider} · \${appt.operatory}\`

  return (
    <div className="@container">
      {/* Tocar la fila abre la ficha, como la card (Julián, 2026-10-19); los botones, links y menús de adentro hacen lo
          suyo. Con el teclado se llega por el nombre. */}
      <div
        data-appt-row
        onClick={onSelect && ((e) => {
          if ((e.target as HTMLElement).closest('button, a, [role="menu"], [role="menuitem"]')) return
          onSelect(appt, e.currentTarget, id)
        })}
        className={cn('rounded-lg p-2.5 transition-colors', onSelect && 'cursor-pointer hover:bg-surface-muted', activa && TARJETA_SELECCIONADA)}
      >
        {/* La hora en el cuadrado celeste (CAJA_ICONO, como Pending tasks). Cada renglón mide lo que su texto; avatar, menú y
            botón sobresalen dentro del padding: nombre y datos juntos y centrados contra la hora (dashboard.md, 2026-12-01). */}
        <div className="flex items-stretch gap-2.5 @4xl:hidden">
          <span className={cn(CAJA_ICONO, 'w-12 flex-col gap-0.5 py-1.5')}>
            <Clock className="size-3.5" />
            <span className="text-[12px] font-semibold tabular-nums">{appt.time}</span>
          </span>
          <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 py-0.5">
            <div className="flex h-5 min-w-0 items-center gap-2">
              <span className="-my-1 shrink-0">{iniciales}</span>
              <NombreTurno appt={appt} id={id} activa={activa} onSelect={onSelect} className="min-w-0 shrink" />
              <span className="ml-auto flex shrink-0 items-center gap-1">{chips && <ChipsTurno className="hidden @xs:flex" />}<span className="-my-1">{menu}</span></span>
            </div>
            <div className="flex h-[18px] min-w-0 items-center gap-2">
              <span className="min-w-0 flex-1 truncate text-[12px] text-ink-muted" title={donde}>{donde}</span>
              <span className={cn('-my-[5px] flex shrink-0 items-center', chips && 'hidden @xs:flex')}>{fin}</span>
            </div>
            {/* Debajo de 320px CC/TR no dejaban ver el nombre ("Zo…"): bajan a un tercer renglón con el estado (README, Responsive, 2026-12-01). */}
            {chips && (
              <div className="flex h-[18px] min-w-0 items-center justify-between gap-2 @xs:hidden">
                <ChipsTurno className="-my-[2px]" />
                <span className="-my-[5px] flex shrink-0 items-center">{fin}</span>
              </div>
            )}
          </div>
        </div>

        <div className="hidden items-center gap-4 @4xl:flex">
          <span className={cn(CAJA_ICONO, 'h-8 w-[72px] gap-1.5 text-[12px] font-semibold tabular-nums')}>
            <Clock className="size-3.5" />{appt.time}
          </span>
          {iniciales}
          <NombreTurno appt={appt} id={id} activa={activa} onSelect={onSelect} className="w-52 shrink-0" />
          <span className="min-w-0 flex-1 truncate text-[12px] text-ink-soft">{appt.provider}</span>
          {!ocultarOperatorio && <span className="w-24 shrink-0 truncate text-[12px] text-ink-soft">{appt.operatory}</span>}
          {chips && <ChipsTurno />}
          <span className="flex w-32 shrink-0 justify-end">{fin}</span>
          {menu}
        </div>
      </div>
    </div>
  )
}

const ICONO_TAREA: Record<string, LucideIcon> = {
  'Clinical note': ClipboardList, 'Lab orders': FlaskConical, Prescriptions: Pill, Referrals: Send,
}

/* Días hasta el vencimiento, negativo si ya pasó: Expired / Expires y el tooltip (dashboard.md, 2026-12-03). */
const diasParaVencer = (t: PendingTask, hoy: Date) => {
  const f = new Date(t.expiration)
  return Number.isNaN(f.getTime()) ? null : Math.round((f.getTime() - new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()).getTime()) / 864e5)
}
const dias = (n: number) => \`\${n} day\${n === 1 ? '' : 's'}\`
const cuandoVence = (d: number) => (d < 0 ? \`Expired \${dias(-d)} ago\` : d === 0 ? 'Expires today' : \`Expires in \${dias(d)}\`)

type PropsTarea = {
  task: PendingTask
  /** Lo que hacen el ⋮, el PDF y Complete this Task (\`useAccionesTarea\`). Sin esto, el botón sólo avisa. */
  onAccion?: (t: PendingTask, a: AccionUI) => void
  /** El día contra el que se mide el vencimiento (el del Dashboard); por defecto, hoy. */
  hoy?: Date
}

/* Una tarea con el diseño de Pending documents (Julián, 2026-10-19): el ícono del tipo en su cuadrado, el tipo con su
   estado en pills, quién y cuándo se registró abajo, el vencimiento a la derecha, el PDF, Complete this Task y el ⋮.
   El PDF sólo si ya hay documento, como red.dev (dashboard.md, 2026-11-20). Va adentro de la lista
   con divisores de PendingTaskList. Ver design-reference/figma/modulos/dashboard.md. */
export function TaskRow({ task, onAccion, hoy = new Date() }: PropsTarea) {
  const Icono = ICONO_TAREA[task.kind] ?? ClipboardList
  const faltan = diasParaVencer(task, hoy)
  const expirada = faltan !== null && faltan < 0
  const fecha = task.kind === 'Clinical note' ? 'Completed' : 'Register'
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2.5">
      <span className={cn(CAJA_ICONO, 'size-9')}><Icono className="size-4" /></span>
      {/* El nombre pide 14rem: en una columna angosta el vencimiento y el botón bajan a otro renglón en vez de aplastarlo. */}
      <span className="min-w-0 flex-1 basis-56 max-sm:basis-0">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-[13px] font-semibold text-ink">{task.kind}</span>
          <PillTag tone={TONO_ESTADO[task.state] ?? 'info'} size="sm">{task.state}</PillTag>
        </span>
        <span className="block truncate text-[12px] text-ink-muted" title={task.person}>
          {task.person}{task.provider ? \` · \${task.provider}\` : ''} · {fecha} {task.register}
        </span>
      </span>
      {/* Celular: el PDF y el ⋮ suben al renglón del nombre; abajo, el vencimiento a la izquierda y Complete this task a la derecha (README, Celular, 2026-12-12). */}
      <span aria-hidden className="hidden h-0 w-full max-sm:order-1 max-sm:-mt-2 max-sm:block" />
      <span className="flex w-full flex-wrap items-center gap-x-3 gap-y-2 max-sm:contents sm:ml-auto sm:w-auto sm:flex-nowrap sm:shrink-0">
        <TooltipProvider delayDuration={150}>
          <Tooltip>
            <TooltipTrigger asChild>
              <span tabIndex={faltan === null ? undefined : 0} className="mr-auto flex flex-col gap-0.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue max-sm:order-2 sm:mr-0 sm:items-end sm:text-right">
                <span className="text-dash-bad-fg text-[12px] font-semibold tabular-nums">{task.expiration}</span>
                <span className="text-[11px] text-ink-muted">{expirada ? 'Expired' : 'Expires'}</span>
              </span>
            </TooltipTrigger>
            {faltan !== null && <TooltipContent side="top">{cuandoVence(faltan)}</TooltipContent>}
          </Tooltip>
        </TooltipProvider>
        {/* Sin documento queda el hueco: Complete this Task no se corre de una fila a otra. */}
        {task.pdf === false ? <span className="size-7 shrink-0 max-sm:hidden" aria-hidden /> : (
          <Button
            variant="secondary" size="sm" iconOnly className="relative"
            aria-label={\`Open PDF of the \${nombreTarea(task).toLowerCase()} for \${task.person}\`} title="Open PDF"
            onClick={() => onAccion?.(task, 'PDF')}
          >
            <FileText />
            <Globo n={1} punto texto={['pending document', 'pending documents']} className="absolute -top-0.5 -right-0.5" />
          </Button>
        )}
        <Button size="sm" className="shrink-0 max-sm:order-3" onClick={() => (onAccion ? onAccion(task, 'Complete') : completarTarea(task))}>Complete this task <ArrowRight /></Button>
        {/* El hueco del ⋮ queda aunque la tarea no tenga acciones (Clinical note): las fechas no se corren (dashboard.md, 2026-11-24). */}
        {onAccion && <span className="flex size-7 shrink-0 items-center justify-center max-sm:empty:hidden"><MenuTarea task={task} onAccion={onAccion} /></span>}
      </span>
    </div>
  )
}
`})))()}export{n,i as r,r as t};