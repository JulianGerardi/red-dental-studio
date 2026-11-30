import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useState, useSyncExternalStore } from 'react'
import { Activity, Table2, TriangleAlert } from 'lucide-react'
import { cn } from '@/lib/utils'
import { DataTable, type DataTableColumn } from '@/components/ui/data-table'
import { buttonClasses } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { EmptyState } from '@/components/ui/empty-state'
import { Tabs } from '@/components/ui/tabs'
import { SelectField } from '@/components/patients/form'
import { formatMDY } from '@/lib/fecha'
import { SELECCIONADO, TARJETA_PANEL } from '@/lib/estilos'
import {
  BMI_ZONAS, DIASTOLICA, HISTORIAL_VITALES, SIMPLES, SISTOLICA, TONO, zonaDe, type RegistroVital, type Zona,
} from '@/data/vitales'

/* Vital measures (CON-1576): el historial del paciente flotando como la Problem List, con la tendencia de cada vital (la banda normal y
   cada punto del color de su estado) y la tabla. Ver design-reference/figma/modulos/clinical-mode.md (2026-11-29). */

let registros = [...HISTORIAL_VITALES]
const oyentes = new Set<() => void>()
const suscribir = (f: () => void) => { oyentes.add(f); return () => { oyentes.delete(f) } }

/** Save de Vitals: la medición queda como la más reciente del historial. */
export function guardarRegistro(r: Omit<RegistroVital, 'id' | 'fecha' | 'hora'>) {
  const ahora = new Date()
  registros = [...registros, { ...r, id: \`v-\${ahora.getTime()}\`, fecha: formatMDY(ahora), hora: ahora.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) }]
  oyentes.forEach((f) => f())
}

type Serie = { nombre: string; valor: (r: RegistroVital) => number | undefined; zonas?: Zona[]; discontinua?: boolean }
type Medida = { nombre: string; unidad: string; series: Serie[]; banda?: [number, number]; decimales?: number
  /** Límites de lo normal cuando cada serie tiene el suyo (presión: 120 y 80). */
  referencias?: number[] }

const simple = (id: string) => SIMPLES.find((s) => s.id === id)!.campo.zonas
const MEDIDAS: Medida[] = [
  { nombre: 'Blood pressure', unidad: 'mmHg', series: [
    { nombre: 'Systolic', valor: (r) => r.sistolica, zonas: SISTOLICA.zonas },
    { nombre: 'Diastolic', valor: (r) => r.diastolica, zonas: DIASTOLICA.zonas, discontinua: true },
  ], referencias: [120, 80] },
  { nombre: 'Temperature', unidad: '°F', series: [{ nombre: 'Temperature', valor: (r) => r.temperatura, zonas: simple('temperature') }], banda: [95, 99.5], decimales: 1 },
  { nombre: 'Heart rate', unidad: 'bpm', series: [{ nombre: 'Heart rate', valor: (r) => r.pulso, zonas: simple('heart-rate') }], banda: [51, 120] },
  { nombre: 'Respiration', unidad: 'bpm', series: [{ nombre: 'Respiration', valor: (r) => r.respiracion, zonas: simple('respiration') }], banda: [11, 28] },
  { nombre: 'SpO2', unidad: '%', series: [{ nombre: 'SpO2', valor: (r) => r.spo2, zonas: simple('spo2') }], banda: [95, 100] },
  { nombre: 'Weight', unidad: 'lb', series: [{ nombre: 'Weight', valor: (r) => r.pesoLb }], decimales: 1 },
  { nombre: 'BMI', unidad: '', series: [{ nombre: 'BMI', valor: (r) => r.bmi, zonas: BMI_ZONAS }], banda: [18.5, 24.9], decimales: 2 },
]

const ANCHO = 1000
const ALTO = 260
const M = { izq: 44, der: 56, arriba: 16, abajo: 28 }

/** La tendencia de una medida: una línea por serie, la banda normal y el estado en cada punto. */
export function TendenciaVital({ medida, datos }: { medida: Medida; datos: RegistroVital[] }) {
  const [sobre, setSobre] = useState<{ i: number; s: number } | null>(null)
  const filas = datos.filter((r) => medida.series.some((s) => s.valor(r) !== undefined))
  if (filas.length === 0) {
    return <EmptyState icon={Activity} title={\`No \${medida.nombre.toLowerCase()} records yet\`} detail="Save a measurement to start the trend." className="py-12" />
  }
  const valores = filas.flatMap((r) => medida.series.map((s) => s.valor(r)).filter((x): x is number => x !== undefined))
  const lim = [...valores, ...(medida.banda ?? []), ...(medida.referencias ?? [])]
  const pad = (Math.max(...lim) - Math.min(...lim)) * 0.15 || 1
  const yMin = Math.min(...lim) - pad
  const yMax = Math.max(...lim) + pad
  const x = (i: number) => M.izq + (filas.length === 1 ? (ANCHO - M.izq - M.der) / 2 : (i / (filas.length - 1)) * (ANCHO - M.izq - M.der))
  const y = (v: number) => M.arriba + (1 - (v - yMin) / (yMax - yMin)) * (ALTO - M.arriba - M.abajo)
  const fmt = (v: number) => v.toFixed(medida.decimales ?? 0)
  const tono = (s: Serie, v: number) => (s.zonas ? zonaDe(v, s.zonas) : null)
  const hover = sobre && filas[sobre.i] && medida.series[sobre.s]
  const hoverValor = hover ? medida.series[sobre!.s]!.valor(filas[sobre!.i]!) : undefined

  return (
    <div className="relative">
      {medida.series.length > 1 && (
        <div className="mb-2 flex gap-4 text-[12px] text-ink-medium">
          {medida.series.map((s) => (
            <span key={s.nombre} className="flex items-center gap-1.5">
              <svg width="18" height="6" aria-hidden><line x1="0" x2="18" y1="3" y2="3" className="stroke-dash-blue" strokeWidth="2" strokeDasharray={s.discontinua ? '4 3' : undefined} /></svg>
              {s.nombre}
            </span>
          ))}
        </div>
      )}
      <svg viewBox={\`0 0 \${ANCHO} \${ALTO}\`} className="w-full" role="img" aria-label={\`\${medida.nombre} trend across \${filas.length} records\`}>
        {medida.banda && (
          <>
            <rect x={M.izq} width={ANCHO - M.izq - M.der} y={y(medida.banda[1])} height={y(medida.banda[0]) - y(medida.banda[1])} fill={TONO.ok.color} fillOpacity={0.08} />
            {medida.banda.map((b) => (
              <g key={b}>
                <line x1={M.izq} x2={ANCHO - M.der} y1={y(b)} y2={y(b)} stroke={TONO.ok.color} strokeOpacity={0.35} strokeDasharray="3 3" />
                <text x={M.izq - 6} y={y(b)} textAnchor="end" dominantBaseline="middle" className="fill-ink-muted text-[11px]">{b}</text>
              </g>
            ))}
          </>
        )}
        {medida.referencias?.map((b) => (
          <g key={b}>
            <line x1={M.izq} x2={ANCHO - M.der} y1={y(b)} y2={y(b)} stroke={TONO.ok.color} strokeOpacity={0.45} strokeDasharray="3 3" />
            <text x={M.izq - 6} y={y(b)} textAnchor="end" dominantBaseline="middle" className="fill-ink-muted text-[11px]">{b}</text>
          </g>
        ))}
        <line x1={M.izq} x2={ANCHO - M.der} y1={ALTO - M.abajo} y2={ALTO - M.abajo} className="stroke-line" />
        {filas.map((r, i) => (
          <text key={r.id} x={x(i)} y={ALTO - 8} textAnchor="middle" className="fill-ink-muted text-[11px]">{r.fecha.slice(0, 5)}</text>
        ))}
        {medida.series.map((s, si) => {
          const pts = filas.map((r, i) => [i, s.valor(r)] as const).filter((p): p is readonly [number, number] => p[1] !== undefined)
          return (
            <g key={s.nombre}>
              <polyline
                fill="none" className="stroke-dash-blue" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round"
                strokeDasharray={s.discontinua ? '5 4' : undefined} points={pts.map(([i, v]) => \`\${x(i)},\${y(v)}\`).join(' ')}
              />
              {pts.map(([i, v]) => {
                const z = tono(s, v)
                return (
                  <g key={i} onMouseEnter={() => setSobre({ i, s: si })} onMouseLeave={() => setSobre(null)}>
                    <circle cx={x(i)} cy={y(v)} r={12} fill="transparent" />
                    <circle cx={x(i)} cy={y(v)} r={sobre?.i === i && sobre.s === si ? 6 : 4.5} style={{ fill: z ? TONO[z.tono].color : 'var(--color-dash-blue)' }} stroke="#fff" strokeWidth={2} />
                  </g>
                )
              })}
              {pts.length > 0 && (
                <text x={x(pts[pts.length - 1]![0]) + 10} y={y(pts[pts.length - 1]![1])} dominantBaseline="middle" className="fill-ink text-[12px] font-semibold">
                  {fmt(pts[pts.length - 1]![1])}
                </text>
              )}
            </g>
          )
        })}
      </svg>
      {hover && hoverValor !== undefined && (
        <div
          role="status"
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-full rounded-md bg-tooltip px-2.5 py-1.5 text-[12px] text-white shadow-md"
          style={{ left: \`\${(x(sobre!.i) / ANCHO) * 100}%\`, top: \`\${(y(hoverValor) / ALTO) * 100}%\`, marginTop: -10 }}
        >
          <p className="font-semibold">{fmt(hoverValor)} {medida.unidad} · {medida.series[sobre!.s]!.nombre}</p>
          <p className="opacity-80">{filas[sobre!.i]!.fecha} {filas[sobre!.i]!.hora}{tono(medida.series[sobre!.s]!, hoverValor) ? \` · \${tono(medida.series[sobre!.s]!, hoverValor)!.categoria}\` : ''}</p>
        </div>
      )}
    </div>
  )
}

/** Un valor de la tabla; fuera de lo normal, con el triángulo del color de su estado (como red.dev). */
function Valor({ v, unidad, zonas, decimales = 0 }: { v?: number; unidad?: string; zonas?: Zona[]; decimales?: number }) {
  if (v === undefined) return <span className="text-ink-faint">–</span>
  const z = zonas ? zonaDe(v, zonas) : null
  return (
    <span className="inline-flex items-center gap-1 tabular-nums">
      {v.toFixed(decimales)}{unidad && <span className="text-ink-muted">{unidad}</span>}
      {z && z.tono !== 'ok' && <TriangleAlert aria-label={z.categoria} className="size-3.5" style={{ color: TONO[z.tono].color }} />}
    </span>
  )
}

const COLUMNAS: DataTableColumn<RegistroVital>[] = [
  { key: 'fecha', header: 'Date', width: 104, locked: true, cell: (r) => <span className="tabular-nums">{r.fecha}</span> },
  { key: 'hora', header: 'Time', width: 84, cell: (r) => <span className="tabular-nums text-ink-medium">{r.hora}</span> },
  { key: 'bp', header: 'Blood pressure', width: 132, cell: (r) => (r.sistolica === undefined && r.diastolica === undefined ? <span className="text-ink-faint">–</span> : (
    <span className="inline-flex items-center gap-1"><Valor v={r.sistolica} zonas={SISTOLICA.zonas} />/<Valor v={r.diastolica} zonas={DIASTOLICA.zonas} /></span>
  )) },
  { key: 'resp', header: 'Respiration', width: 100, cell: (r) => <Valor v={r.respiracion} zonas={simple('respiration')} /> },
  { key: 'temp', header: 'Temperature', width: 108, cell: (r) => <Valor v={r.temperatura} unidad=" °F" zonas={simple('temperature')} decimales={1} /> },
  { key: 'hr', header: 'Heart rate', width: 96, cell: (r) => <Valor v={r.pulso} zonas={simple('heart-rate')} /> },
  { key: 'spo2', header: 'SpO2', width: 80, cell: (r) => <Valor v={r.spo2} unidad="%" zonas={simple('spo2')} /> },
  { key: 'peso', header: 'Weight', width: 92, cell: (r) => <Valor v={r.pesoLb} unidad=" lb" decimales={1} /> },
  { key: 'altura', header: 'Height', width: 84, cell: (r) => <Valor v={r.alturaIn} unidad=" in" /> },
  { key: 'bmi', header: 'BMI', width: 88, cell: (r) => <Valor v={r.bmi} zonas={BMI_ZONAS} decimales={2} /> },
  { key: 'nota', header: 'Note', cell: (r) => (r.nota ? <span className="line-clamp-2 text-ink-medium">{r.nota}</span> : <span className="text-ink-faint">–</span>) },
]

/** El botón Vital measures y su historial flotando sobre la pantalla, como la Problem List (no un drawer). */
export function VitalMeasuresFlotante({ abierta, onAbierta }: { abierta: boolean; onAbierta: (v: boolean) => void }) {
  const datos = useSyncExternalStore(suscribir, () => registros)
  const [vista, setVista] = useState<'Trend' | 'Table'>('Trend')
  const [medida, setMedida] = useState(MEDIDAS[0]!.nombre)

  return (
    <Popover open={abierta} onOpenChange={onAbierta}>
      <PopoverTrigger asChild>
        <button type="button" className={cn(buttonClasses({ variant: 'secondary', size: 'md' }), abierta && SELECCIONADO)}>
          <Table2 /> Vital measures
        </button>
      </PopoverTrigger>
      {/* Mismo flotante que View Problem List: ancho para la tabla y alto hasta el borde con scroll adentro. */}
      <PopoverContent
        align="start" sideOffset={8} collisionPadding={16} aria-label="Vital measures"
        className="max-h-(--radix-popover-content-available-height) w-[min(1240px,calc(100vw-2rem))] gap-0 overflow-y-auto overscroll-contain rounded-lg bg-transparent p-0 shadow-floating ring-0"
      >
        <div className={cn('flex flex-col gap-4 p-4', TARJETA_PANEL)}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[15px] font-bold text-ink">Vital measures</span>
              {datos.length > 0 && <Tabs size="sm" aria-label="View" tabs={['Trend', 'Table'] as const} value={vista} onChange={setVista} />}
            </div>
            {datos.length > 0 && vista === 'Trend' && (
              <SelectField label="Vital" hideLabel value={medida} onChange={setMedida} options={MEDIDAS.map((m) => m.nombre)} className="w-full sm:w-[220px]" />
            )}
          </div>
          {datos.length === 0
            ? <EmptyState icon={Activity} title="No vital measures yet" detail="This patient does not yet have clinical records available." className="py-12" />
            : vista === 'Trend'
              ? <div className="rounded-lg p-4 shadow-inner-card"><TendenciaVital medida={MEDIDAS.find((m) => m.nombre === medida)!} datos={datos} /></div>
              : <DataTable columns={COLUMNAS} rows={[...datos].reverse()} rowKey={(r) => r.id} rowLabel={(r) => \`\${r.fecha} \${r.hora}\`} density="compact" />}
        </div>
      </PopoverContent>
    </Popover>
  )
}
`})))()}export{n,i as r,r as t};