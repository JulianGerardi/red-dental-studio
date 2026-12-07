import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useState } from 'react'
import { ShowMore } from '@/components/ui/show-more'
import { OperatoryCard, type Operatory } from './OperatoryCard'
import type { Appointment } from './AppointmentCard'
import { resumenSala, type DiaDashboard } from './dashboard-data'

/* Las salas del Dashboard como lista de acordeones (artifact de Julián, 2026-10-19): cada una se despliega sola y puede
   haber varias abiertas. Cada sala cuenta sus turnos del día; no filtra la Waiting Room, que es independiente.
   Ver design-reference/figma/modulos/dashboard.md. */
export function OperatoryList({ rooms, turnos, dia, limit, abiertas: abiertasDeAfuera, onAbiertas, onSelect }: {
  rooms: Operatory[]
  /** Los turnos del día, de todas las salas: cada card toma los suyos por nombre. */
  turnos: Appointment[]
  /** Con el día completo, cada sala calcula su estado, Now y Next (dashboard.md, 2026-11-19). */
  dia?: DiaDashboard
  /** Cuántas salas cerradas entran en la caja; el resto, y lo que se despliega, con scroll adentro (README, listas largas). */
  limit?: number
  /** Las salas abiertas, cuando las maneja quien tiene el Collapse all / Expand all (el panel); sin esto, la lista sola. */
  abiertas?: string[]
  onAbiertas?: (abiertas: string[]) => void
  onSelect?: (appt: Appointment, el: HTMLElement) => void
}) {
  const [propias, setPropias] = useState<string[]>([])
  const abiertas = abiertasDeAfuera ?? propias
  const alternar = (name: string) => {
    const nuevas = abiertas.includes(name) ? abiertas.filter((x) => x !== name) : [...abiertas, name]
    if (onAbiertas) onAbiertas(nuevas)
    else setPropias(nuevas)
  }
  if (rooms.length === 0) return null
  return (
    // Con el panel a lo ancho (tablet), las salas de a dos (README, Responsive, 2026-12-01).
    <div role="group" aria-label="Rooms" className="flex min-h-0 flex-1 flex-col @container">
      <ShowMore total={rooms.length} limit={limit ?? rooms.length} alPie acordeon label="rooms" className="grid gap-2.5 @xl:grid-cols-2 @xl:items-start">
        {() => rooms.map((r) => (
          <OperatoryCard
            key={r.name} room={r} turnos={turnos.filter((t) => t.operatory === r.name)} resumen={dia && resumenSala(r, dia)}
            abierta={abiertas.includes(r.name)} onToggle={() => alternar(r.name)} onSelect={onSelect}
          />
        ))}
      </ShowMore>
    </div>
  )
}
`})))()}export{n,i as r,r as t};