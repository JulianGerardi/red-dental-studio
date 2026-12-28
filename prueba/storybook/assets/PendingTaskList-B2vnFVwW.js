import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { Inbox, TriangleAlert } from 'lucide-react'
import { EmptyState } from '@/components/ui/empty-state'
import { ShowMore } from '@/components/ui/show-more'
import { useSede } from '@/lib/permisos'
import { TaskRow } from './DashboardRows'
import { accionPrincipal, etiquetaDe, type AccionUI } from './tareas'
import type { PendingTask } from './PendingTaskCard'

/* Las filas de Pending tasks y de Pending documents: una sola caja con divisores finos y scroll adentro (ui/show-more), en
   el orden en que llegan. Ver design-reference/figma/modulos/dashboard.md (2026-12-28). */
export function PendingTaskList({ tasks, limit, llenarAlto, cargarAlScroll, onAccion, hoy, conPaciente, label = 'pending tasks' }: {
  tasks: PendingTask[]; limit?: number; llenarAlto?: boolean; cargarAlScroll?: boolean
  onAccion?: (t: PendingTask, a: AccionUI) => void
  hoy?: Date
  /** El nombre del paciente en cada fila: sí en el Dashboard, no en su ficha. */
  conPaciente?: boolean
  label?: string
}) {
  const { sede } = useSede()
  if (tasks.length === 0) return null
  /* Los botones de la lista miden todos lo del más ancho, y la fila que no tiene guarda ese lugar (CON-4321). */
  const botones = [...new Set(tasks.map((t) => accionPrincipal(sede, t)))].filter((a) => a !== undefined).map(etiquetaDe)
  return (
    <ShowMore total={tasks.length} limit={limit ?? tasks.length} llenarAlto={llenarAlto} filas=":scope > ul > li" cargarAlScroll={cargarAlScroll} label={label}>
      {(n) => (
        <ul className="shadow-hairline flex flex-col divide-y divide-line-soft rounded-lg">
          {tasks.slice(0, n).map((t, i) => <li key={t.id ?? i}><TaskRow task={t} onAccion={onAccion} hoy={hoy} conPaciente={conPaciente} botones={botones} /></li>)}
        </ul>
      )}
    </ShowMore>
  )
}

/** Lo que se ve sin filas: nada pendiente o, con \`onReintentar\`, la carga que falló (textos de CON-4321 y CON-4323). */
export function SinPendientes({ que, onReintentar }: { que: 'tasks' | 'documents'; onReintentar?: () => void }) {
  return onReintentar
    ? <EmptyState icon={TriangleAlert} title={\`Unable to load the pending \${que}.\`} accion={{ label: 'Try again', onClick: onReintentar }} className="py-8" />
    : <EmptyState icon={Inbox} title={\`There are no pending \${que}.\`} className="py-8" />
}
`})))()}export{n,i as r,r as t};