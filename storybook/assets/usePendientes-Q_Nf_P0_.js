import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useState } from 'react'
import { Inbox, ListFilter } from 'lucide-react'
import { EmptyState } from '@/components/ui/empty-state'
import { FilterMenu } from '@/components/ui/filter-menu'
import { Tabs } from '@/components/ui/tabs'
import { PendingTaskList } from './PendingTaskList'
import type { PendingTask } from './PendingTaskCard'
import type { AccionUI } from './tareas'
import { URGENCIAS, alDia, porUrgencia, urgenciaDe, type Urgencia } from './filaPendiente'

/* Pending task y Pending documents, en el Dashboard y en la ficha: pestañas por urgencia y el tipo en Filter, junto al
   provider en el Dashboard (Julián, 2026-12-22; antes las tareas iban por tipo). Devuelve los controles y el cuerpo por
   separado porque cada pantalla tiene su card. Ver design-reference/figma/modulos/dashboard.md. */
const VACIO: Record<Urgencia, string> = { Overdue: 'Nothing overdue', 'Due this week': 'Nothing due this week', Later: 'Nothing for later' }

export function usePendientes({ items, tipos, que, hoy, clave = '', enDashboard = false, enCaja = true, limit, onAccion, vacio }: {
  items: PendingTask[]
  /** Los tipos del Filter. */
  tipos: string[]
  que: 'tasks' | 'documents'
  hoy: Date
  /** Al cambiar (otro día, otra clínica), la pestaña vuelve a la primera con algo. */
  clave?: string
  /** Suma el paciente a cada fila y el provider al Filter (CON-2641); en la ficha no van (CON-2643). */
  enDashboard?: boolean
  enCaja?: boolean
  limit: number
  onAccion: (t: PendingTask, a: AccionUI) => void
  /** Sin nada pendiente. */
  vacio: string
}) {
  const [tipo, setTipo] = useState('')
  const [providers, setProviders] = useState<string[]>([])
  const [elegida, setElegida] = useState<Urgencia | null>(null)
  const [previa, setPrevia] = useState(clave)
  if (previa !== clave) { setPrevia(clave); setElegida(null); setTipo(''); setProviders([]) }

  const todas = items.map((t) => alDia(t, hoy))
  const filtradas = todas.filter((t) => (!tipo || t.kind === tipo) && (!providers.length || (!!t.provider && providers.includes(t.provider))))
  const de = (u: Urgencia) => filtradas.filter((t) => urgenciaDe(t, hoy) === u)
  /* Abre en la primera pestaña con algo. Una vez que se toca algo, queda donde está: resolver la última no salta a otra. */
  const urgencia = elegida ?? URGENCIAS.find((u) => de(u).length > 0) ?? 'Overdue'
  const visibles = de(urgencia).sort(porUrgencia(hoy))
  const fijar = <T,>(f: (v: T) => void) => (v: T) => { setElegida(urgencia); f(v) }
  const nombres = [...new Set(todas.map((t) => t.provider).filter((x): x is string => !!x))].sort()

  const controles = (
    /* Celular: Filter al lado del título y las pestañas abajo, a lo ancho; si no entran, scrollean (dashboard.md, 2026-11-28). */
    <div className="flex max-w-full min-w-0 flex-wrap items-center gap-2 max-sm:contents">
      <Tabs
        size="sm" aria-label={\`Pending \${que} by due date\`} className="max-w-full max-sm:order-1 max-sm:w-full"
        tabs={URGENCIAS.map((u) => ({ value: u, count: de(u).length }))} value={urgencia} onChange={setElegida}
      />
      <FilterMenu
        label={\`Filter pending \${que}\`} size="sm"
        groups={[
          {
            title: 'Type', type: 'single', value: tipo, defaultValue: '', onChange: fijar(setTipo),
            options: [{ value: '', label: 'All types', count: todas.length }, ...tipos.map((k) => ({ value: k, count: todas.filter((t) => t.kind === k).length }))],
          },
          ...(enDashboard ? [{ title: 'Provider', value: providers, onChange: fijar(setProviders), options: nombres.map((p) => ({ value: p, count: todas.filter((t) => t.provider === p).length })) }] : []),
        ]}
      />
    </div>
  )

  const cuerpo = visibles.length > 0 ? (
    <PendingTaskList
      key={urgencia} tasks={visibles} limit={limit} llenarAlto={enCaja} cargarAlScroll={enCaja} hoy={hoy} conPaciente={enDashboard}
      onAccion={(t, a) => { setElegida(urgencia); onAccion(t, a) }} label={\`pending \${que}\`}
    />
  ) : todas.length === 0 ? <EmptyState icon={Inbox} title="Nothing pending" detail={vacio} className="py-8" />
    : filtradas.length === 0 ? <EmptyState icon={ListFilter} title="No results match your filters" detail={enDashboard ? 'Try another type or provider.' : 'Try another type.'} className="py-8" />
      : <EmptyState icon={Inbox} title={VACIO[urgencia]} detail="Check the other tabs." className="py-8" />

  return { controles, cuerpo }
}
`})))()}export{r as n,n as r,i as t};