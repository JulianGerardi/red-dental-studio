import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useState } from 'react'
import { useAccionesTarea, useTareasVivas } from '@/components/dashboard/tareas'
import { PendingTaskList, SinPendientes } from '@/components/dashboard/PendingTaskList'
import { porPrioridad } from '@/components/dashboard/filaPendiente'
import type { PendingTask } from '@/components/dashboard/PendingTaskCard'
import { Chip } from '@/components/ui/chip'
import { FilterMenu } from '@/components/ui/filter-menu'
import { DOCS_PENDIENTES, TIPOS_DOCUMENTO } from '@/data/pendingDocuments'

/* Pending documents, sólo en la ficha: los consentimientos del paciente que esperan una firma, sin pestañas y con Filter por
   tipo, con la fila de Pending tasks (CON-4321). Ver design-reference/figma/modulos/patient-dashboard.md (2026-12-28). */

/* Cuántos se ven antes de scrollear (patient-dashboard.md, 2026-10-12). */
const TOPE = 4

export function PendingDocuments({ docs = DOCS_PENDIENTES, tipos = TIPOS_DOCUMENTO, enCaja = true, onReintentar }: {
  docs?: PendingTask[]
  /** Los tipos que el usuario puede consultar: los de otro no se ven ni se cuentan. */
  tipos?: string[]
  /** Alto fijo con scroll adentro; sin columna (< lg) no hay alto del que tirar y la caja mide TOPE filas. */
  enCaja?: boolean
  /** La carga falló: el aviso con su reintento en lugar de la lista. */
  onReintentar?: () => void
}) {
  const [tipo, setTipo] = useState('')
  const hoy = new Date()
  const vivos = useTareasVivas(docs).filter((t) => tipos.includes(t.kind))
  const visibles = porPrioridad(vivos.filter((t) => !tipo || t.kind === tipo), hoy)
  const acciones = useAccionesTarea()
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[15px] font-bold text-ink">Pending documents</h2>
        <div className="flex max-w-full min-w-0 flex-wrap items-center gap-2 max-sm:contents">
          {tipo && <span className="flex max-w-full min-w-0 max-sm:order-1 max-sm:w-full"><Chip onRemove={() => setTipo('')} removeLabel={\`Remove the \${tipo} filter\`}>{tipo}</Chip></span>}
          <FilterMenu
            label="Filter pending documents" size="sm"
            groups={[{
              title: 'Type', type: 'single', value: tipo, defaultValue: '', onChange: setTipo,
              options: [{ value: '', label: 'All types', count: vivos.length }, ...tipos.map((k) => ({ value: k, count: vivos.filter((t) => t.kind === k).length }))],
            }]}
          />
        </div>
      </div>
      {onReintentar || visibles.length === 0
        ? <SinPendientes que="documents" onReintentar={onReintentar} />
        : <PendingTaskList key={tipo} tasks={visibles} limit={TOPE} llenarAlto={enCaja} cargarAlScroll={enCaja} hoy={hoy} conPaciente={false} onAccion={acciones.hacer} label="pending documents" />}
      {acciones.dialogo}
    </div>
  )
}
`})))()}export{n,i as r,r as t};