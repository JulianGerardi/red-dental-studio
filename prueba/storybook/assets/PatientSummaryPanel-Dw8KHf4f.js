import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CircleCheck, CircleX, ClipboardList, Download, Eye, Lock } from 'lucide-react'
import { aviso } from '@/components/ui/toaster'
import { Button } from '@/components/ui/button'
import { DataTable, TextCell, type DataTableColumn } from '@/components/ui/data-table'
import { DateNav } from '@/components/ui/date-nav'
import { FilterMenu, type FilterGroup } from '@/components/ui/filter-menu'
import { Pill, type PillTone } from '@/components/ui/pill'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { abrirHoja } from '@/components/dashboard/documentoTarea'
import { PACIENTE } from '@/data/treatment-plan'
import type { EncuentroHistorial, EstadoHistorial } from '@/data/historial'
import { hojaNota, hojasJuntas, huboExamenes, tieneNota, useHistorial } from '@/lib/historial'
import { PatientSummaryNote } from './PatientSummaryNote'

/* Patient Summary de Clinical Mode (red.dev: /clinical-mode/treatment-history): los encuentros del paciente y su nota
   clínica. Mismas columnas y acciones que red.dev (el ojo, Download de lo elegido y el filtro por fecha), con la tabla,
   las pills, el pie y el bloque de fecha de la app (por mes, como Lab order); Filter suma Status y Provider (CON-2731).
   El ojo abre la nota en el visor de documentos sin salir de la pestaña: al volver, la página, los filtros y lo elegido
   siguen como estaban (CON-3773). Ver design-reference/figma/modulos/clinical-mode.md (2026-11-27, Patient Summary). */

/* Un tono por estado del encuentro, con los de los turnos de la app (Fulfilled verde, Cancelled rojo). */
export const TONO_ENCUENTRO: Record<EstadoHistorial, PillTone> = {
  'In progress': 'info', 'On hold': 'warning', Discharged: 'neutral', Completed: 'purple', Fulfilled: 'success', Cancelled: 'danger',
}
const ESTADOS = Object.keys(TONO_ENCUENTRO) as EstadoHistorial[]

const rotulo = (e: EncuentroHistorial) => \`encounter of \${e.fecha}, \${e.motivo}\`
/* Todo encuentro se abre, también el cancelado (muestra el error de red.dev), salvo la nota ajena sin permiso. */
const seAbre = (e: EncuentroHistorial) => e.nota === 'Signed' || e.nota === 'Unsigned'

/* La nota del encuentro, con los textos del historial de un procedimiento (CON-4158). */
function NotaCelda({ nota }: Pick<EncuentroHistorial, 'nota'>) {
  if (nota === 'None') return <span className="text-ink-muted">No clinical note</span>
  if (nota === 'Restricted') return <span className="flex items-center gap-1 text-ink-muted"><Lock aria-hidden className="size-3.5 shrink-0" /> Access restricted</span>
  return <Pill tone={nota === 'Signed' ? 'success' : 'warning'}>{nota}</Pill>
}

/* Los procedimientos del encuentro, como texto, igual que Provider (Julián: sin chips). Uno, el código; varios, el primero
   y "+N", que abre la lista con código, nombre, zona y estado, como el desplegable Procedures (N) de red.dev
   (clinical-mode.md, séptima vuelta). */
function ProcedimientosCelda({ e }: { e: EncuentroHistorial }) {
  const todos = e.procedimientos
  if (!todos.length) return <span className="text-ink-muted">No procedures</span>
  const [primero, ...resto] = todos
  const nombre = (p: typeof primero) => \`\${p.code} · \${p.description}\`
  if (!resto.length) return <span title={nombre(primero)} className="truncate">{primero.code}</span>
  return (
    <span className="flex min-w-0 items-center gap-1.5">
      <span title={nombre(primero)} className="truncate">{primero.code}</span>
      <Popover>
        <PopoverTrigger asChild>
          <button
            type="button" onClick={(ev) => ev.stopPropagation()}
            aria-label={\`Show all \${todos.length} procedures of the encounter of \${e.fecha}\`}
            className="shrink-0 rounded font-semibold text-dash-blue hover:underline focus-visible:outline-2 focus-visible:outline-dash-blue"
          >
            +{resto.length}
          </button>
        </PopoverTrigger>
        <PopoverContent align="start" collisionPadding={12} onClick={(ev) => ev.stopPropagation()} className="w-80 max-w-[calc(100vw-24px)] p-0">
          <p className="border-b border-line-row px-3 py-2 text-[12px] font-semibold text-ink-muted">Procedures ({todos.length})</p>
          <ul className="max-h-64 overflow-y-auto py-1">
            {todos.map((p) => (
              <li key={\`\${p.code}-\${p.location}\`} className="px-3 py-1.5 text-[13px]">
                <span className="font-semibold text-ink">{p.code}</span>
                <span className="block text-ink-soft">{p.description}</span>
                <span className="block text-[11px] text-ink-muted">{[p.location, p.status === 'completed' ? 'Completed' : 'In progress'].filter(Boolean).join(' · ')}</span>
              </li>
            ))}
          </ul>
        </PopoverContent>
      </Popover>
    </span>
  )
}

/* Si en el encuentro hubo exámenes, derivaciones, órdenes o recetas, como red.dev: tilde verde si hubo (CON-3012,
   CON-3539) y cruz roja si no. */
function Hecho({ si }: { si: boolean }) {
  return si
    ? <><CircleCheck aria-hidden className="size-4 text-dash-ok-fg" /><span className="sr-only">Yes</span></>
    : <><CircleX aria-hidden className="size-4 text-dash-bad-fg" /><span className="sr-only">No</span></>
}
/* Las cuatro columnas de tilde y cruz, del mismo ancho y centradas: el ícono queda debajo de su título y a la misma
   distancia del de al lado, también en Prescription, que tiene el título más largo (clinical-mode.md, 2026-11-28). */
const hecho = (key: string, header: string, si: (e: EncuentroHistorial) => boolean): DataTableColumn<EncuentroHistorial> =>
  ({ key, header, width: 72, align: 'center', cell: (e) => <Hecho si={si(e)} /> })

export function PatientSummaryPanel({ paciente = PACIENTE }: { /** A nombre de quién salen las notas. */ paciente?: string }) {
  const encuentros = useHistorial()
  const [estados, setEstados] = useState<string[]>([])
  const [proveedores, setProveedores] = useState<string[]>([])
  /* El mes que filtra la tabla; sin mes, todas las fechas. */
  const [mes, setMes] = useState<Date | null>(null)
  const [elegidos, setElegidos] = useState<string[]>([])
  /* La nota abierta va en la URL (?note=), como la de red.dev: se puede compartir y el Atrás del navegador la cierra. */
  const [busqueda, setBusqueda] = useSearchParams()
  const abierta = encuentros.find((e) => e.id === busqueda.get('note') && seAbre(e))
  const abrir = (id: string) => setBusqueda((p) => { p.set('tab', 'Patient summary'); p.set('note', id); return p })
  const cerrar = () => setBusqueda((p) => { p.delete('note'); return p }, { replace: true })

  const visibles = encuentros.filter((e) =>
    (!estados.length || estados.includes(e.estado))
    && (!proveedores.length || proveedores.includes(e.provider))
    && (!mes || (new Date(e.fecha).getFullYear() === mes.getFullYear() && new Date(e.fecha).getMonth() === mes.getMonth())))
  const contar = (de: (e: EncuentroHistorial) => string) => (v: string) => ({ value: v, count: encuentros.filter((e) => de(e) === v).length })
  const grupos: FilterGroup[] = [
    { title: 'Status', options: ESTADOS.map(contar((e) => e.estado)), value: estados, onChange: setEstados },
    { title: 'Provider', options: [...new Set(encuentros.map((e) => e.provider))].sort().map(contar((e) => e.provider)), value: proveedores, onChange: setProveedores },
  ]

  /* Download junta las notas elegidas, con sus addenda (CON-2731), y avisa sólo si hay algo que bajar (CON-3023). El
     archivo lo arma el backend con la plantilla; acá se abren en una pestaña con ese diseño, una por página. */
  const bajar = () => {
    const notas = encuentros.filter((e) => elegidos.includes(e.id) && tieneNota(e))
    if (!notas.length) { aviso.warn('The selected encounters have no clinical note to download.'); return }
    let abrio = true
    abrirHoja(hojasJuntas(notas.map((e) => hojaNota(e, paciente))), () => { abrio = false; aviso.error("We couldn't open the clinical notes. Allow pop-ups for this site and try again.") })
    if (abrio) aviso.ok('Download started')
  }

  const columnas: DataTableColumn<EncuentroHistorial>[] = [
    { key: 'fecha', header: 'Date', width: 156, locked: true, cell: (e) => (
      <span className="flex min-w-0 flex-col">
        <span className="flex items-center gap-2 tabular-nums">{e.fecha}{e.id === encuentros[0]?.id && <Pill tone="info" size="sm">Latest</Pill>}</span>
        <span title={e.zona} className="truncate text-[11px] text-ink-muted">{e.zona}</span>
      </span>
    ) },
    { key: 'estado', header: 'Status', width: 108, cell: (e) => <Pill tone={TONO_ENCUENTRO[e.estado]}>{e.estado}</Pill> },
    { key: 'nota', header: 'Clinical note', width: 136, cell: (e) => <NotaCelda nota={e.nota} /> },
    { key: 'motivo', header: 'Reason for appt', cell: (e) => <TextCell>{e.motivo}</TextCell> },
    { key: 'provider', header: 'Provider', width: 132, cell: (e) => <TextCell>{e.provider}</TextCell> },
    { key: 'procedimientos', header: 'Procedures', width: 124, cell: (e) => <ProcedimientosCelda e={e} /> },
    hecho('examenes', 'Exams', huboExamenes),
    hecho('derivaciones', 'Ref', (e) => e.eventos.referrals.length > 0),
    hecho('laboratorios', 'Lab', (e) => e.eventos.lab_orders.length > 0),
    hecho('recetas', 'Prescription', (e) => e.eventos.prescriptions.length > 0),
  ]

  return (
    <div>
      <DataTable
        columns={columnas}
        rows={visibles}
        rowKey={(e) => e.id}
        rowLabel={rotulo}
        /* A la nota se entra sólo desde el ⋮ (Julián, 2026-11-28). Sin permiso para leerla, no hay nada que abrir ni bajar. */
        rowActions={(e) => <DropdownMenuItem className="text-[13px]" onSelect={() => abrir(e.id)}><Eye className="size-3.5" /> View clinical note</DropdownMenuItem>}
        isRowDisabled={(e) => !seAbre(e)}
        selectable
        selected={elegidos}
        onSelectedChange={setElegidos}
        toolbarStart={(
          <>
            <FilterMenu label="Filter encounters" groups={grupos} align="start" />
            <DateNav value={mes} onChange={setMes} onClear={() => setMes(null)} periodo="month" vacio="All dates" marked={encuentros.map((e) => new Date(e.fecha))} label="Filter encounters by date" />
          </>
        )}
        /* Como red.dev: apagado hasta elegir alguna nota; el pie dice cuántas van elegidas. */
        actions={<Button variant="secondary" size="md" disabled={!elegidos.length} onClick={bajar}><Download /> Download{elegidos.length > 0 && \` (\${elegidos.length})\`}</Button>}
        pageSize={10}
        empty={encuentros.length === 0
          ? { icon: ClipboardList, title: 'No encounters yet', detail: "This patient's encounters and their clinical notes will show up here." }
          : { icon: ClipboardList, title: 'No encounters match the current filters', detail: 'Try a different status, provider or date.' }}
      />
      {abierta && <PatientSummaryNote key={abierta.id} encuentro={abierta} paciente={paciente} onBack={cerrar} />}
    </div>
  )
}
`})))()}export{n,i as r,r as t};