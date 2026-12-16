import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { ShowMore } from '@/components/ui/show-more'
import { Pill } from '@/components/ui/pill'
import { TARJETA_INTERNA } from '@/lib/estilos'
import { AppointmentRow } from './DashboardRows'
import type { AccionMenu, Appointment } from './AppointmentCard'
import { ETAPAS_ESPERA, claveTurno, minutosDesde, type EnEspera, type EtapaEspera } from './dashboard-data'
import { Globo } from '@/components/ui/globo'

/* La Waiting Room agrupada por etapa (comparativa del 2026-11-19, CON-1670): Checked in, On hold y Ready to check out,
   cada grupo con su cuenta total. La acción depende de la etapa: sólo Ready to check out lleva Check Out; las otras
   dicen cuánto lleva la espera o la pausa. El rótulo del grupo va aparte, arriba de su primera card, y mide lo mismo
   que la separación entre cards: así las cards quedan a la misma altura que las de Appointments (dashboard.md,
   2026-11-27). */

/* Primero quien más espera (el \`desde\` más temprano); los que salen, por hora. */
const porDesde = (a: EnEspera, b: EnEspera) => (a.desde ?? '').localeCompare(b.desde ?? '')
const ORDEN: Record<EtapaEspera, (a: EnEspera, b: EnEspera) => number> = {
  'Checked in': porDesde,
  'On hold': porDesde,
  'Ready to check out': (a, b) => a.time.localeCompare(b.time),
}

/* Waiting cuenta desde el check-in y Paused desde el inicio de la pausa actual, no desde la hora de la cita (CON-4178). */
const ESTADO: Partial<Record<EtapaEspera, string>> = { 'Checked in': 'Waiting', 'On hold': 'Paused' }

export function WaitingRoomList({ pacientes, ahora, limit, seleccionada, onSelect, onEdit, onAccion, acciones }: {
  pacientes: EnEspera[]
  /** La hora actual del día (HH:MM) para contar los minutos; null en un día pasado o futuro. */
  ahora: string | null
  /** Cuántas filas entran antes de scrollear. */
  limit?: number
  /** Id de la fila que abrió la ficha rápida. */
  seleccionada?: string
  onSelect?: (appt: Appointment, el: HTMLElement, id?: string) => void
  onEdit?: (p: EnEspera) => void
  onAccion?: (p: EnEspera) => void
  /** El kebab según la etapa (Checked in suma Cancel appointment). */
  acciones?: (p: EnEspera) => AccionMenu[]
}) {
  const grupos = ETAPAS_ESPERA
    .map((etapa) => ({ etapa, filas: pacientes.filter((p) => p.etapa === etapa).sort(ORDEN[etapa]) }))
    .filter((g) => g.filas.length > 0)
  if (grupos.length === 0) return null
  const total = pacientes.length
  return (
    /* -mt-4: el rótulo del primer grupo sube al aire que queda debajo del título del panel. */
    <div className="-mt-4 flex min-h-0 flex-1 flex-col">
    <ShowMore total={total} limit={limit ?? total} alPie filas=":scope > section > ul > li" label="patients in the waiting room" className="flex flex-col gap-4">
      {() => grupos.map((g) => (
          <section key={g.etapa} aria-label={g.etapa} className="flex flex-col gap-2">
            <p className="flex h-4 items-center px-0.5 text-[10px] leading-none font-semibold tracking-wide text-ink-muted uppercase">{g.etapa}&nbsp;<Globo n={g.filas.length} texto={['patient', 'patients']} /></p>
            <ul className="flex flex-col gap-4">
              {g.filas.map((p) => {
                const id = \`wait-\${claveTurno(p)}\`
                const min = minutosDesde(p.desde, ahora)
                const texto = ESTADO[p.etapa] && (min === undefined ? ESTADO[p.etapa] : \`\${ESTADO[p.etapa]} · \${min} min\`)
                return (
                  <li key={id} className={TARJETA_INTERNA}>
                    <AppointmentRow
                      appt={{ ...p, accion: 'Check out' }} id={id} activa={seleccionada === id}
                      chips={p.etapa === 'Checked in'}
                      estado={texto && <Pill tone="warning" size="sm" className="tabular-nums">{texto}</Pill>}
                      onSelect={onSelect} onEdit={onEdit && (() => onEdit(p))} onAccion={onAccion && (() => onAccion(p))}
                      acciones={acciones?.(p)}
                    />
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
    </ShowMore>
    </div>
  )
}
`})))()}export{n,i as r,r as t};