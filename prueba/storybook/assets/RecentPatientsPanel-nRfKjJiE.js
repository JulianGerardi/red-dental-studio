import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useMemo, useState } from 'react'
import { Users } from 'lucide-react'
import { Panel, TITULO_PEGADO } from '@/components/dashboard/primitives'
import { Globo } from '@/components/ui/globo'
import { SearchInput } from '@/components/ui/search-input'
import { EmptyState } from '@/components/ui/empty-state'
import { ShowMore } from '@/components/ui/show-more'
import { PatientCard } from '@/components/patients/PatientCard'
import type { PatientRow } from '@/components/patients/PatientsTable'
import { cn } from '@/lib/utils'

/* Recent patients, en la barra de Patients: 4 cards fijas y "Show N more" al pie (patients.md, 2026-11-30). */
export const LIMITE_RECIENTES = 4

export function RecentPatientsPanel({ patients, onEdit, onDeactivate, limit = LIMITE_RECIENTES, className }: {
  /** Los recientes, ya recortados (en la app, los 10 primeros del store). */
  patients: PatientRow[]
  onEdit: (row: PatientRow) => void
  onDeactivate?: (row: PatientRow) => void
  /** Cuántas cards se ven antes de "Show N more". */
  limit?: number
  className?: string
}) {
  const [buscar, setBuscar] = useState('')
  const filtrados = useMemo(
    () => patients.filter((r) => r.name.toLowerCase().includes(buscar.toLowerCase())),
    [patients, buscar],
  )
  return (
    <Panel title={<>Recent patients <Globo n={patients.length} texto={['recent patient', 'recent patients']} /></>} bodyClassName="gap-2 pt-0" className={cn(TITULO_PEGADO, className)}>
      <SearchInput size="sm" value={buscar} onChange={setBuscar} placeholder="Search recent patients" className="flex-none shrink-0 sm:max-w-none" />
      {filtrados.length === 0 ? (
        <EmptyState
          icon={Users}
          title={buscar ? 'No matching patients' : 'No patients yet'}
          detail={buscar ? 'Try a different name.' : 'New patients will show up here.'}
          className="py-6"
        />
      ) : (
        <ShowMore total={filtrados.length} limit={limit} label="recent patients" enCaja alPie className="flex flex-col gap-2">
          {(n) => filtrados.slice(0, n).map((r) => <PatientCard key={r.id} row={r} onEdit={onEdit} onDeactivate={onDeactivate} />)}
        </ShowMore>
      )}
    </Panel>
  )
}
`})))()}export{n,i as r,r as t};