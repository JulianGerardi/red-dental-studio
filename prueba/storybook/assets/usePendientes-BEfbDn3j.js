import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useState } from 'react'
import { Globo } from '@/components/ui/globo'
import { Tabs } from '@/components/ui/tabs'
import { CHIP_OPCION, CHIP_OPCION_LIBRE, SELECCIONADO } from '@/lib/estilos'
import { cn } from '@/lib/utils'
import { PendingTaskList, SinPendientes } from './PendingTaskList'
import type { PendingTask } from './PendingTaskCard'
import { nombreTarea, type AccionUI } from './tareas'
import { alDia, porPrioridad, rangoDe, rangosDe } from './filaPendiente'

/* Pending tasks, en el Dashboard y en la ficha: una pestaña por tipo y, adentro, el filtro de tiempo de ese tipo (CON-4323).
   Devuelve los controles y el cuerpo por separado porque cada pantalla tiene su card. Ver dashboard.md (2026-12-28). */
export function usePendientes({ items, tipos, hoy, clave = '', enDashboard = false, enCaja = true, limit, onAccion, onReintentar }: {
  items: PendingTask[]
  /** Las pestañas: los tipos que esa pantalla muestra y el usuario puede consultar. Lo de otro tipo no se ve ni se cuenta. */
  tipos: string[]
  hoy: Date
  /** Al cambiar (otro día, otra clínica), la pestaña vuelve a la primera con algo. */
  clave?: string
  /** Suma el paciente a cada fila; en su ficha no va. */
  enDashboard?: boolean
  enCaja?: boolean
  limit: number
  onAccion: (t: PendingTask, a: AccionUI) => void
  /** La carga falló: el aviso con su reintento en lugar de la lista. */
  onReintentar?: () => void
}) {
  const [elegida, setElegida] = useState<string | null>(null)
  const [rango, setRango] = useState('')
  const [previa, setPrevia] = useState(clave)
  if (previa !== clave) { setPrevia(clave); setElegida(null); setRango('') }

  const todas = items.map((t) => alDia(t, hoy))
  const de = (kind: string) => todas.filter((t) => t.kind === kind)
  /* Abre en la primera pestaña con algo. Una vez que se toca algo, queda donde está: resolver la última no salta a otra. */
  const tipo = elegida ?? tipos.find((k) => de(k).length > 0) ?? tipos[0] ?? ''
  const delTipo = de(tipo)
  const visibles = porPrioridad(delTipo.filter((t) => !rango || rangoDe(t, hoy) === rango), hoy)
  const { rotulo, rangos } = rangosDe(tipo)

  const controles = (
    /* Celular: las pestañas abajo del título, a lo ancho; si no entran, scrollean (dashboard.md, 2026-11-28). */
    <Tabs
      size="sm" aria-label="Pending tasks by type" className="max-w-full max-sm:order-1 max-sm:w-full"
      tabs={tipos.map((k) => ({ value: k, label: nombreTarea({ kind: k }), count: de(k).length }))} value={tipo} onChange={(k) => { setElegida(k); setRango('') }}
    />
  )

  const cuerpo = onReintentar ? <SinPendientes que="tasks" onReintentar={onReintentar} /> : (
    <>
      <div role="group" aria-label="Filter pending tasks by time" className="mb-3 flex shrink-0 flex-wrap items-center gap-1.5">
        {rotulo && <span className="mr-1 text-[12px] text-ink-muted">{rotulo}</span>}
        {rangos.map((r) => (
          <button
            key={r} type="button" aria-pressed={r === rango} onClick={() => { setElegida(tipo); setRango(r === rango ? '' : r) }}
            className={cn(CHIP_OPCION, 'inline-flex items-center gap-1.5', r === rango ? SELECCIONADO : CHIP_OPCION_LIBRE)}
          >
            {r}<Globo n={delTipo.filter((t) => rangoDe(t, hoy) === r).length} texto={['task', 'tasks']} invertido={r === rango} />
          </button>
        ))}
      </div>
      {visibles.length > 0 ? (
        <PendingTaskList
          key={\`\${tipo}-\${rango}\`} tasks={visibles} limit={limit} llenarAlto={enCaja} cargarAlScroll={enCaja} hoy={hoy} conPaciente={enDashboard}
          onAccion={(t, a) => { setElegida(tipo); onAccion(t, a) }}
        />
      ) : <SinPendientes que="tasks" />}
    </>
  )

  return { controles, cuerpo }
}
`})))()}export{r as n,n as r,i as t};