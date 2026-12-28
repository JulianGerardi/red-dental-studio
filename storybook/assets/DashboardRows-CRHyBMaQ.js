import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { ReactNode } from 'react'
import { ArrowRight, ClipboardList, Clock, FileSignature, FileText, FlaskConical, Pill, Send, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button, buttonClasses } from '@/components/ui/button'
import { Chip, ChipMas } from '@/components/ui/chip'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { ACCION_TURNO, ANILLO_TURNO, MenuCard, accionTurno, type AccionMenu, type Appointment } from './AppointmentCard'
import type { PendingTask } from './PendingTaskCard'
import { filaDe } from './filaPendiente'
import { MenuTarea, accionPrincipal, accionesPermitidas, etiquetaDe, type AccionUI } from './tareas'
import { CONSENT_PLAN, CONSENT_PROC } from '@/data/pendingDocuments'
import { useSede } from '@/lib/permisos'
import { Avatar } from '@/components/ui/avatar'
import { Globo } from '@/components/ui/globo'
import { Pill as PillTag } from '@/components/ui/pill'
import { ConNombre } from '@/components/ui/tooltip'
import { CAJA_ICONO, ICONO_SUELTO, TARJETA_SELECCIONADA, TOQUE_LINEA } from '@/lib/estilos'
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
  'Clinical note': ClipboardList, 'Lab orders': FlaskConical, Prescriptions: Pill, Referrals: Send, [CONSENT_PLAN]: FileSignature, [CONSENT_PROC]: FileSignature,
}

/* Los procedimientos o medicaciones de la fila: dos, y "+N" abre la lista completa en un popover (CON-4323). */
function ChipsFila({ chips, de }: { chips: string[]; de: string }) {
  const resto = chips.length - 2
  return (
    <span className="mt-1 flex min-w-0 flex-wrap items-center gap-1.5">
      {chips.slice(0, 2).map((c) => <Chip key={c} tone="neutral" title={c} className="md:pointer-coarse:h-6">{c}</Chip>)}
      {resto > 0 && (
        <Popover>
          <PopoverTrigger asChild><ChipMas n={resto} label={\`Show all \${chips.length} \${de.toLowerCase()}\`} /></PopoverTrigger>
          <PopoverContent align="start" className="w-auto max-w-[320px]" aria-label={de}>
            <p className="text-[12px] font-semibold text-ink">{de} <Globo n={chips.length} texto={['item', 'items']} /></p>
            <ul className="flex flex-col gap-1.5 text-[12px] text-ink">{chips.map((c) => <li key={c}>{c}</li>)}</ul>
          </PopoverContent>
        </Popover>
      )}
    </span>
  )
}

type PropsTarea = {
  task: PendingTask
  /** Lo que hacen el botón, el ⋮ y el PDF (\`useAccionesTarea\`). */
  onAccion?: (t: PendingTask, a: AccionUI) => void
  /** El día contra el que se mide el vencimiento (el del Dashboard); por defecto, hoy. */
  hoy?: Date
  conPaciente?: boolean
  /** Los botones de toda la lista: miden lo del más ancho. */
  botones?: string[]
}

/* La fila de Pending tasks y de Pending documents, la misma para las dos: ícono, título con su estado y aviso, chips, meta,
   tiempo en dos líneas, documento, el botón con el verbo del paso que sigue y el ⋮. Lo que dice cada entidad sale de
   filaPendiente; las acciones, de la máquina de estados (tareas). Sin documento o sin botón, su lugar queda vacío
   (CON-4321). Ver design-reference/figma/modulos/dashboard.md (2026-12-28). */
export function TaskRow({ task, onAccion, hoy = new Date(), conPaciente = true, botones = [] }: PropsTarea) {
  const { sede } = useSede()
  const Icono = ICONO_TAREA[task.kind] ?? ClipboardList
  const f = filaDe(task, hoy, conPaciente)
  const principal = accionPrincipal(sede, task)
  const documento = f.faltaFirma ? 'View document · Signature missing' : 'View document'
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2.5">
      <span className={cn(CAJA_ICONO, 'size-9')}><Icono className="size-4" /></span>
      {/* El nombre pide 14rem: en una columna angosta el vencimiento y el botón bajan a otro renglón en vez de aplastarlo. */}
      <span className="min-w-0 flex-1 basis-56 max-sm:basis-0">
        {/* En línea con el título: si ocupa dos renglones, la pill sigue a la última palabra (el espacio se pierde al cortar). */}
        <span className="block text-[13px] leading-5 font-semibold text-ink">
          {f.titulo}{'\\u2002'}
          <PillTag tone={f.estado.tono} size="sm" className="align-middle whitespace-nowrap">{f.estado.texto}</PillTag>
          {f.aviso && <>{'\\u2002'}<PillTag tone={f.aviso.tono} size="sm" className="align-middle whitespace-nowrap">{f.aviso.texto}</PillTag></>}
        </span>
        {f.chips.length > 0 && <ChipsFila chips={f.chips} de={f.chipsDe} />}
        <span className="mt-0.5 block text-[12px] text-ink-muted sm:truncate" title={f.meta}>{f.meta}</span>
      </span>
      {/* Celular: el PDF y el ⋮ suben al renglón del nombre; abajo, el vencimiento a la izquierda y el botón a la derecha (README, Celular, 2026-12-12). */}
      <span aria-hidden className="hidden h-0 w-full max-sm:order-1 max-sm:-mt-2 max-sm:block" />
      <span className="flex w-full flex-wrap items-center gap-x-3 gap-y-2 max-sm:contents sm:ml-auto sm:w-auto sm:flex-nowrap sm:shrink-0">
        <span className="mr-auto flex flex-col gap-0.5 whitespace-nowrap tabular-nums max-sm:order-2 sm:mr-0 sm:items-end sm:text-right">
          <span className={cn('text-[12px] font-semibold', f.tiempo.rojo ? 'text-dash-bad-fg' : 'text-ink')}>{f.tiempo.linea1}</span>
          <span className="text-[11px] text-ink-muted">{f.tiempo.linea2}</span>
        </span>
        {/* El mismo ícono de documento que las tablas de Clinical Mode, con el punto rojo si le falta una firma. */}
        {task.pdf === false ? <span aria-hidden className={cn(ICONO_SUELTO, 'invisible')} /> : (
          <ConNombre nombre={documento}>
            <button type="button" className={ICONO_SUELTO} aria-label={\`\${documento}: \${f.titulo}\${conPaciente ? \`, \${task.person}\` : ''}\`} onClick={() => onAccion?.(task, 'PDF')}>
              <FileText className="size-4" />
              {f.faltaFirma && <Globo n={1} punto texto={['missing signature', 'missing signatures']} className="absolute top-0.5 right-0.5" />}
            </button>
          </ConNombre>
        )}
        {(principal || botones.length > 0) && (
          <span className="grid shrink-0 max-sm:order-3 [&>*]:col-start-1 [&>*]:row-start-1">
            {/* Todos los botones de la lista miden lo del más ancho. */}
            {botones.map((b) => <span key={b} aria-hidden className={cn(buttonClasses({ size: 'sm' }), 'invisible max-sm:hidden')}>{b}</span>)}
            {principal && (
              <Button size="sm" className="w-full" onClick={() => onAccion?.(task, principal)} aria-label={\`\${etiquetaDe(principal)}: \${f.titulo}\${conPaciente ? \`, \${task.person}\` : ''}\`}>
                {etiquetaDe(principal)}
              </Button>
            )}
          </span>
        )}
        {/* La Clinical note no lleva ⋮: su única acción es el botón. */}
        {onAccion && task.kind !== 'Clinical note' && <MenuTarea task={task} onAccion={onAccion} acciones={accionesPermitidas(sede, task)} />}
      </span>
    </div>
  )
}
`})))()}export{n,i as r,r as t};