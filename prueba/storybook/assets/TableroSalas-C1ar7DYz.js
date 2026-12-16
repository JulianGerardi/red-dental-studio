import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useRef, useState } from 'react'
import { Globo } from '@/components/ui/globo'
import { Drawer } from '@/components/ui/drawer'
import { cn } from '@/lib/utils'
import { StatusPill } from './primitives'
import { LineaDelDia, OPERATORY_SURFACES, type Operatory, type OperatoryStatus } from './OperatoryCard'
import type { Appointment } from './AppointmentCard'
import { resumenSala, type DiaDashboard } from './dashboard-data'

const TONO = { Available: 'ok', Busy: 'busy', 'No bookings': 'neutral', Unavailable: 'bad' } as const

/* Rooms en tablet y celular: un tablero arriba de las listas, todas las salas de un vistazo y sin acordeón. Cada sala dice
   cuántos turnos tiene, su estado y quién está (o quién sigue); tocarla abre su día en un drawer. Ver
   design-reference/figma/modulos/dashboard.md (2026-12-09). */
export function TableroSalas({ rooms, turnos, dia, onSelect }: {
  rooms: Operatory[]
  turnos: Appointment[]
  dia: DiaDashboard
  onSelect?: (appt: Appointment, el: HTMLElement) => void
}) {
  const [abierta, setAbierta] = useState<Operatory | null>(null)
  const botones = useRef(new Map<string, HTMLElement>())
  if (rooms.length === 0) return null
  return (
    <div className="@container">
      <ul aria-label="Rooms" className="grid grid-cols-2 gap-2 @md:grid-cols-3 @3xl:grid-cols-4">
        {rooms.map((r) => {
          const { status, cuantos, ahora, siguiente } = resumenSala(r, dia)
          const linea = ahora ? \`Now: \${ahora.name}\` : siguiente ? \`Next: \${siguiente.time} · \${siguiente.name}\` : \`No appointments today\`
          return (
            <li key={r.name} className="flex">
              <button
                type="button" ref={(el) => { if (el) botones.current.set(r.name, el) }}
                onClick={() => setAbierta(r)} aria-haspopup="dialog"
                aria-label={\`\${r.name}, \${status}, \${cuantos} \${cuantos === 1 ? 'appointment' : 'appointments'} today. \${linea}\`}
                className={cn(
                  'flex w-full min-w-0 flex-col gap-1.5 rounded-lg border px-3 py-2.5 text-left transition-colors hover:border-black/12 hover:bg-surface-muted dark:hover:border-white/14',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue',
                  OPERATORY_SURFACES[status],
                )}
              >
                <span className="flex min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <span className="flex min-w-0 items-center gap-1">
                    <span className="text-dash-name truncate text-sm leading-none font-semibold">{r.name}</span>
                    <Globo n={cuantos} texto={['appointment today', 'appointments today']} className="text-sm leading-none" />
                  </span>
                  <StatusPill tone={TONO[status]}>{status}</StatusPill>
                </span>
                <span className="text-dash-muted truncate text-xs">{linea}</span>
              </button>
            </li>
          )
        })}
      </ul>
      <Drawer open={!!abierta} onClose={() => setAbierta(null)} title={abierta?.name ?? ''}>
        {abierta && (
          <LineaDelDia
            room={abierta} turnos={turnos.filter((t) => t.operatory === abierta.name)}
            onSelect={onSelect && ((a) => {
              const el = botones.current.get(abierta.name)
              setAbierta(null)
              if (el) onSelect(a, el)
            })}
          />
        )}
      </Drawer>
    </div>
  )
}

/* Cuántas salas hay en cada estado, para el título del tablero (dashboard.md, 2026-12-09). Sólo los estados presentes. */
export function ResumenTablero({ rooms, dia }: { rooms: Operatory[]; dia: DiaDashboard }) {
  const cuenta = new Map<OperatoryStatus, number>()
  for (const r of rooms) {
    const s = resumenSala(r, dia).status
    cuenta.set(s, (cuenta.get(s) ?? 0) + 1)
  }
  const orden: OperatoryStatus[] = ['Available', 'Busy', 'No bookings', 'Unavailable']
  return (
    <span className="flex flex-wrap items-center gap-1.5">
      {orden.filter((s) => cuenta.get(s)).map((s) => (
        <StatusPill key={s} tone={TONO[s]}>{cuenta.get(s)} {s}</StatusPill>
      ))}
    </span>
  )
}
`})))()}export{n,i as r,r as t};