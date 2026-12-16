import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useSyncExternalStore } from 'react'
import { Activity, Table2, TriangleAlert } from 'lucide-react'
import { cn } from '@/lib/utils'
import { DataTable, type DataTableColumn } from '@/components/ui/data-table'
import { buttonClasses } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { formatMDY } from '@/lib/fecha'
import { SELECCIONADO, TARJETA_PANEL } from '@/lib/estilos'
import { BMI_ZONAS, DIASTOLICA, HISTORIAL_VITALES, SIMPLES, SISTOLICA, TONO, zonaDe, type RegistroVital, type Zona } from '@/data/vitales'

/* Vital measures (CON-1576): sólo la tabla, como red.dev, flotando como la Problem List. Ver clinical-mode.md (2026-11-29). */

let registros = [...HISTORIAL_VITALES]
const oyentes = new Set<() => void>()
const suscribir = (f: () => void) => { oyentes.add(f); return () => { oyentes.delete(f) } }

/** Save de Vitals: la medición queda como la más reciente del historial. */
export function guardarRegistro(r: Omit<RegistroVital, 'id' | 'fecha' | 'hora'>) {
  const ahora = new Date()
  const id = \`v-\${ahora.getTime()}\`
  registros = [...registros, { ...r, id, fecha: formatMDY(ahora), hora: ahora.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) }]
  oyentes.forEach((f) => f())
  return id
}

/** Undo del modo voz: saca la medición recién guardada. */
export function quitarRegistro(id: string) {
  registros = registros.filter((r) => r.id !== id)
  oyentes.forEach((f) => f())
}

const simple = (id: string) => SIMPLES.find((s) => s.id === id)!.campo.zonas

/** Un valor de la tabla; fuera de lo normal, con el triángulo del color de su estado (como red.dev). */
export function Valor({ v, unidad, zonas, decimales = 0 }: { v?: number; unidad?: string; zonas?: Zona[]; decimales?: number }) {
  if (v === undefined) return <span className="text-ink-muted">–</span>
  const z = zonas ? zonaDe(v, zonas) : null
  return (
    <span className="inline-flex items-center gap-1 tabular-nums">
      {v.toFixed(decimales)}{unidad && <span className="text-ink-muted">{unidad}</span>}
      {z && z.tono !== 'ok' && <TriangleAlert aria-label={z.categoria} className="size-3.5" style={{ color: TONO[z.tono].color }} />}
    </span>
  )
}

const COLUMNAS: DataTableColumn<RegistroVital>[] = [
  { key: 'fecha', header: 'Date', width: 96, locked: true, cell: (r) => <span className="tabular-nums">{r.fecha}</span> },
  { key: 'hora', header: 'Taken at', width: 80, cell: (r) => <span className="tabular-nums text-ink-medium">{r.hora}</span> },
  { key: 'bp', header: 'Blood pressure', width: 124, cell: (r) => (r.sistolica === undefined && r.diastolica === undefined ? <span className="text-ink-muted">–</span> : (
    <span className="inline-flex items-center gap-1"><Valor v={r.sistolica} zonas={SISTOLICA.zonas} />/<Valor v={r.diastolica} zonas={DIASTOLICA.zonas} /></span>
  )) },
  { key: 'resp', header: 'Respiration', width: 92, cell: (r) => <Valor v={r.respiracion} zonas={simple('respiration')} /> },
  { key: 'temp', header: 'Temperature', width: 104, cell: (r) => <Valor v={r.temperatura} unidad=" °F" zonas={simple('temperature')} decimales={1} /> },
  { key: 'hr', header: 'Heart rate', width: 88, cell: (r) => <Valor v={r.pulso} zonas={simple('heart-rate')} /> },
  { key: 'spo2', header: 'SpO2', width: 72, cell: (r) => <Valor v={r.spo2} unidad="%" zonas={simple('spo2')} /> },
  { key: 'peso', header: 'Weight', width: 88, cell: (r) => <Valor v={r.pesoLb} unidad=" lb" decimales={1} /> },
  { key: 'altura', header: 'Height', width: 72, cell: (r) => <Valor v={r.alturaIn} unidad=" in" /> },
  { key: 'bmi', header: 'BMI', width: 80, cell: (r) => <Valor v={r.bmi} zonas={BMI_ZONAS} decimales={2} /> },
  { key: 'nota', header: 'Note', larga: true, cell: (r) => (r.nota ? <span title={r.nota} className="truncate text-ink-medium">{r.nota}</span> : <span className="text-ink-muted">–</span>) },
]

/** El botón Vital measures y su tabla flotando sobre la pantalla, como la Problem List (no un drawer). */
export function VitalMeasuresFlotante({ abierta, onAbierta }: { abierta: boolean; onAbierta: (v: boolean) => void }) {
  const datos = useSyncExternalStore(suscribir, () => registros)
  return (
    <Popover open={abierta} onOpenChange={onAbierta}>
      <PopoverTrigger asChild>
        <button type="button" className={cn(buttonClasses({ variant: 'secondary', size: 'md' }), abierta && SELECCIONADO)}>
          <Table2 /> Vital measures
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start" sideOffset={8} collisionPadding={16} aria-label="Vital measures"
        className="max-h-(--radix-popover-content-available-height) w-[min(1240px,calc(100vw-2rem))] gap-0 overflow-y-auto overscroll-contain rounded-lg bg-transparent p-0 shadow-floating ring-0 max-md:px-0"
      >
        <div className={cn('flex flex-col gap-3 p-4', TARJETA_PANEL)}>
          <h2 className="text-[15px] font-bold text-ink">Vital measures</h2>
          <DataTable
            columns={COLUMNAS} rows={[...datos].reverse()} rowKey={(r) => r.id} rowLabel={(r) => \`\${r.fecha} \${r.hora}\`} density="compact"
            empty={{ icon: Activity, title: 'No vital measures yet', detail: 'This patient does not yet have clinical records available.' }}
          />
        </div>
      </PopoverContent>
    </Popover>
  )
}
`})))()}export{n,i as r,r as t};