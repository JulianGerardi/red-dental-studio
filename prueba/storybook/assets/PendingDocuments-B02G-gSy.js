import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useAccionesTarea, useTareasVivas } from '@/components/dashboard/tareas'
import { usePendientes } from '@/components/dashboard/usePendientes'
import type { PendingTask } from '@/components/dashboard/PendingTaskCard'
import { DOCS_PENDIENTES, TIPOS_DOCUMENTO } from '@/data/pendingDocuments'

/* Pending documents de la ficha: los consentimientos del paciente que esperan una firma, con la misma fila, pestañas y Filter
   que Pending task (Julián, 2026-12-22). Ver design-reference/figma/modulos/patient-dashboard.md. */

/* Cuántos se ven antes de scrollear (patient-dashboard.md, 2026-10-12). */
const TOPE = 4

export function PendingDocuments({ docs = DOCS_PENDIENTES, enCaja = true, clave }: {
  docs?: PendingTask[]
  /** Alto fijo con scroll adentro; sin columna (< lg) no hay alto del que tirar y la caja mide TOPE filas. */
  enCaja?: boolean
  clave?: string
}) {
  const vivos = useTareasVivas(docs)
  const acciones = useAccionesTarea()
  const { controles, cuerpo } = usePendientes({
    items: vivos, tipos: TIPOS_DOCUMENTO, que: 'documents', hoy: new Date(), clave, enCaja, limit: TOPE, onAccion: acciones.hacer,
    vacio: 'Every consent of this patient is signed.',
  })
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[15px] font-bold text-ink">Pending documents</h2>
        {controles}
      </div>
      {cuerpo}
      {acciones.dialogo}
    </div>
  )
}
`})))()}export{n,i as r,r as t};