import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { Check, ChevronDown, User } from 'lucide-react'
import { StatusPill } from './primitives'
import { Globo } from '@/components/ui/globo'
import type { Appointment } from './AppointmentCard'
import { Avatar } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import { ICONO_DATO } from '@/lib/estilos'
import type { ResumenSala } from './dashboard-data'

/* No bookings: hoy no tiene turnos, no que esté fuera de servicio (eso es Unavailable). Ver dashboard.md, 2026-11-19. */
export type OperatoryStatus = 'Available' | 'Busy' | 'No bookings' | 'Unavailable'

export type Operatory = {
  name: string
  status: OperatoryStatus
  patientsToday: number
  provider: string
}

const TONE = {
  Available: 'ok',
  Busy: 'busy',
  'No bookings': 'neutral',
  Unavailable: 'bad',
} as const

/* La card toma el color de su estado (borde y fondo, los de su pill): de un vistazo se ve qué sala está libre (Julián,
   2026-10-17; los vuelve a pedir el 2026-10-19 en el acordeón). Ver design-reference/figma/modulos/dashboard.md. */
export const OPERATORY_SURFACES = {
  Available: 'border-dash-ok-fg bg-dash-ok-bg',
  Busy: 'border-dash-busy-fg bg-dash-busy-bg',
  'No bookings': 'border-ink-faint bg-surface-muted',
  Unavailable: 'border-dash-bad-fg bg-dash-bad-bg',
} as const

/* Una sala del Dashboard: nombre, cuántos turnos tiene hoy, estado y, cerrada, quién está ahora (Now) y quién sigue
   (Next), para coordinar el recambio sin abrirla (comparativa del 2026-11-19). Con \`onToggle\` es un acordeón que
   despliega la línea del día de la sala. Ver design-reference/figma/modulos/dashboard.md. */
export function OperatoryCard({ room, turnos, resumen, abierta, onToggle, onSelect }: {
  room: Operatory
  /** Los turnos del día en esta sala, para la línea desplegada. */
  turnos?: Appointment[]
  /** Estado, cuenta, Now y Next calculados de la agenda (\`resumenSala\`). Sin él, los del dato de la sala. */
  resumen?: ResumenSala
  abierta?: boolean
  /** La card se vuelve un botón (aria-expanded) que despliega la línea. */
  onToggle?: () => void
  /** Tocar un turno de la línea (abre la ficha del paciente). */
  onSelect?: (appt: Appointment, el: HTMLElement) => void
}) {
  const status = resumen?.status ?? room.status
  const cuantos = resumen ? resumen.cuantos : turnos ? turnos.length : room.patientsToday
  const ahora = resumen?.ahora
  const siguiente = resumen?.siguiente
  const cabecera = (
    <>
      <span className="flex items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-1">
          <span className="text-dash-name truncate text-sm leading-none font-semibold">{room.name}</span>
          {/* Cuenta turnos, no personas; el tooltip lo aclara (CON-4180; dashboard.md, 2026-11-28). */}
          <Globo n={cuantos} texto={['appointment today', 'appointments today']} className="text-sm leading-none" />
        </span>
        <span className="flex shrink-0 items-center gap-1.5">
          <StatusPill tone={TONE[status]}>{status}</StatusPill>
          {onToggle && <ChevronDown aria-hidden className={cn('text-ink-muted size-4 transition-transform', abierta && 'rotate-180')} />}
        </span>
      </span>
      {(ahora || siguiente) && (
        <span className="text-dash-muted flex min-w-0 flex-col gap-0.5 text-xs">
          {ahora && <span className="truncate">Now: {ahora.name} · {ahora.provider}</span>}
          {siguiente && <span className="truncate">Next: {siguiente.time} · {siguiente.name} · {siguiente.provider}</span>}
        </span>
      )}
    </>
  )

  return (
    /* Abierta o con el mouse encima, el borde es el filo de las cards (negro 12 %, el de shadow-inner-card), que se ve sobre
       el gris; quieta y cerrada, el color del estado (README, "Seleccionado"). */
    <div className={cn('flex flex-col overflow-hidden rounded-lg border transition-colors', OPERATORY_SURFACES[status], abierta ? 'border-black/12 bg-surface dark:border-white/14' : onToggle && 'hover:border-black/12 hover:bg-surface-muted dark:hover:border-white/14')}>
      {onToggle ? (
        <button
          type="button" aria-expanded={!!abierta} onClick={onToggle} title={abierta ? \`Hide \${room.name}'s day\` : \`Show \${room.name}'s day\`}
          className={cn('flex w-full min-w-0 flex-col gap-1.5 px-3.5 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue', abierta ? 'bg-dash-count-bg' : 'rounded-lg')}
        >
          {cabecera}
        </button>
      ) : (
        <div className="flex w-full min-w-0 flex-col gap-1.5 px-3.5 py-3">{cabecera}</div>
      )}
      {abierta && (
        <div className="border-t border-line-row bg-surface">
          <LineaDelDia room={room} turnos={turnos ?? []} onSelect={onSelect} />
        </div>
      )}
    </div>
  )
}

/* La línea de la sala: a la izquierda la hora y el punto (tilde verde si ya se atendió, aro azul si viene, con halo si está
   en curso), unidos por una línea; a la derecha el turno. Los que vienen van resaltados en azul. */
export function LineaDelDia({ room, turnos, onSelect }: {
  room: Operatory
  turnos: Appointment[]
  onSelect?: (appt: Appointment, el: HTMLElement) => void
}) {
  const ordenados = [...turnos].sort((a, b) => a.time.localeCompare(b.time))
  if (ordenados.length === 0) {
    return <p className="text-ink-muted px-3.5 pb-3 text-xs">No appointments in {room.name} today.</p>
  }
  return (
    <ol aria-label={\`\${room.name} today\`} className="flex flex-col px-3.5 pt-3 pb-3 motion-safe:animate-[loc-in_var(--duracion-media)_var(--ease-fluido)]">
      {ordenados.map((t, i) => {
        const hecho = !!(t as { completado?: boolean }).completado
        const enCurso = !!(t as { enCurso?: boolean }).enCurso
        const ultimo = i === ordenados.length - 1
        const contenido = (
          <>
            <Avatar initials={t.initials} size={28} />
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-dash-name truncate text-[13px] font-semibold" title={t.name}>{t.name}</span>
              <span className="flex items-center justify-between gap-2 text-[11px]">
                <span className="text-ink-muted truncate">{t.motivo ?? 'Check-up'}</span>
                <span className={cn('shrink-0 font-semibold', hecho ? 'text-dash-ok-fg' : 'text-dash-blue')}>
                  {hecho ? 'Complete' : enCurso ? 'In progress' : 'Upcoming'}
                </span>
              </span>
              <span className="flex items-center gap-1 truncate text-[11px] text-ink"><User className={ICONO_DATO} />{t.provider}</span>
            </span>
          </>
        )
        /* Celeste con borde es "seleccionado": los turnos que faltan van en blanco y el estado lo dicen el punto y el texto
           (README, "Seleccionado", 2026-11-28). */
        const claseCard = 'flex w-full min-w-0 items-start gap-2 rounded-lg border border-line-row bg-surface p-2 text-left'
        return (
          <li key={i} className="grid grid-cols-[44px_minmax(0,1fr)] gap-2">
            <div className="relative flex flex-col items-center pt-2">
              <span className="text-dash-name text-[11px] leading-none font-semibold tabular-nums">{t.time}</span>
              <span
                aria-hidden
                className={cn('z-10 mt-1.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-surface', hecho ? 'bg-dash-ok-fg text-white dark:bg-green' : 'border-dash-blue border-[3px]', enCurso && !hecho && 'motion-safe:animate-[en-curso_1.8s_ease-out_infinite]')}
              >
                {hecho && <Check className="size-2.5" strokeWidth={3} />}
              </span>
              {!ultimo && <span aria-hidden className="bg-line absolute top-[34px] -bottom-2 w-px" />}
            </div>
            <div className="pb-2">
              {onSelect ? (
                <button type="button" onClick={(e) => onSelect(t, e.currentTarget)} className={cn(claseCard, 'transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue')}>
                  {contenido}
                </button>
              ) : <div className={claseCard}>{contenido}</div>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
`})))()}export{n,i as r,r as t};