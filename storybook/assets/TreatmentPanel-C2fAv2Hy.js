import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { createContext, useContext, useState } from 'react'
import { Chip } from '@/components/ui/chip'
import { Checkbox } from '@/components/ui/checkbox'
import { DatePicker } from '@/components/ui/date-picker'
import { TextField, control } from '@/components/patients/form'
import { DientesSuperficies } from '@/components/clinical/dental/DientesSuperficies'
import type { SuperficieLab } from '@/components/clinical/dental/RuedaSuperficies'
import { formatMDY } from '@/lib/fecha'
import { useEstadoEncuentro } from '@/lib/encuentro'
import { aviso } from '@/components/ui/toaster'
import { Alert } from '@/components/ui/alert'
import { Bot, CalendarDays, ChevronDown, ChevronRight, CircleCheck, ClipboardList, Eye, EyeOff, PanelTopClose, Pencil, Search, Sparkles, Workflow as IconoWorkflow } from 'lucide-react'
import { useMedia } from '@/lib/media'
import { ChipLista, TiraLista } from '@/components/settings/ListaEditor'
import { cn } from '@/lib/utils'
import { CHIP_OPCION, CHIP_OPCION_LIBRE, ICONO_DATO, ICONO_SUELTO, SELECCIONADO, TARJETA_CON_BARRA, TARJETA_PANEL, TARJETA_SELECCIONADA } from '@/lib/estilos'
import { Panel, TITULO_PEGADO } from '@/components/dashboard/primitives'
import { Insignia } from '@/components/ui/step-indicator'
import { AllTreatment, BarraAvance, PlanCard } from '@/components/clinical/TreatmentPlanList'
import { PLANES } from '@/data/clinical-mode'
import { ShowMore } from '@/components/ui/show-more'
import { Globo } from '@/components/ui/globo'
import { BARRA_TONOS } from '@/components/scheduling/TarjetaTurno'
import { CAJA_FILA } from '@/components/clinical/dental/ProcedureRow'
import { Button } from '@/components/ui/button'
import { Pill, type PillTone } from '@/components/ui/pill'
import { EmptyState } from '@/components/ui/empty-state'
import { RowActionsMenu } from '@/components/ui/row-actions-menu'
import { FilterMenu } from '@/components/ui/filter-menu'
import { TooltipProvider } from '@/components/ui/tooltip'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { ConAyuda } from '@/components/clinical/dental/ProcedureRow'
import { useWorkflows } from '@/components/clinical/WorkflowsContext'
import { seNumera } from '@/components/voz/cuestionario'
import { useVozTreatment } from '@/components/voz/useVozTreatment'
import { NarrativeEditor } from '@/components/clinical/NarrativeEditor'
import {
  CATEGORIAS_WORKFLOW, TIPO_PREGUNTA, WORKFLOWS, contestada, esPiezas, pasoListo,
  type CategoriaWorkflow, type Narrativa, type Piezas, type ProgresoWorkflow, type Pregunta, type Valor, type Workflow,
} from '@/data/workflows'

/* Treatment — Figma 9fYLxX9h 4540:26288 "Workflow Detail & Clinical Note Confirmation", con la lógica de red.dev: a la
   izquierda el workflow elegido con sus pasos y preguntas; a la derecha Workflows, Progress y Treatment plans. Completar
   Chief Complaint o Triage pone en verde CC o TR en el header. Ver design-reference/figma/modulos/clinical-mode.md. */


/* Con la voz prendida, la pregunta que está escuchando y qué se le puede decir (clinical-mode.md, 2026-12-30). */
const EnVoz = createContext<{ pregunta: string | null; pista: string; elegir: (id: string) => void }>({ pregunta: null, pista: '', elegir: () => {} })

/* Una pregunta del paso, con sus opciones como chips; las preguntas que dependen de una opción cuelgan debajo. */
export function QuestionBlock({
  pregunta, respuestas, onResponder,
}: {
  pregunta: Pregunta
  respuestas: Record<string, Valor>
  onResponder: (id: string, v: Valor) => void
}) {
  const v = respuestas[pregunta.id]
  const enVoz = useContext(EnVoz)
  const oyendo = enVoz.pregunta === pregunta.id
  const hijas = (pregunta.hijas ?? []).filter((h) => (Array.isArray(v) ? v.includes(h.cuando) : v === h.cuando)).flatMap((h) => h.preguntas)
  const elegir = (o: string) => {
    if (pregunta.tipo === 'multiple') {
      const lista = Array.isArray(v) ? v : []
      onResponder(pregunta.id, lista.includes(o) ? lista.filter((x) => x !== o) : [...lista, o])
    } else onResponder(pregunta.id, v === o ? '' : o)
  }
  return (
    <div className="flex flex-col gap-2">
      <div
        data-pregunta={pregunta.id} aria-current={oyendo || undefined} onClickCapture={() => { if (enVoz.pregunta && !oyendo) enVoz.elegir(pregunta.id) }}
        className={cn(TARJETA_CON_BARRA, 'flex flex-col gap-2 px-3 py-2.5 transition-colors', 'scroll-mt-3 scroll-mb-(--voz-abajo,0px)', oyendo && TARJETA_SELECCIONADA, contestada(v) || oyendo ? 'border-l-dash-blue' : 'border-l-line-strong')}
      >
        <div>
          <p className="flex items-center gap-2 text-[12px] font-semibold text-ink">
            {pregunta.tipo === 'check' && <Checkbox label={pregunta.texto} on={v === 'Yes'} onChange={(on) => onResponder(pregunta.id, on ? 'Yes' : '')} />}
            {pregunta.texto}
            {pregunta.opcional && <span className="font-normal text-ink-muted"> (optional)</span>}
          </p>
          <p className="text-[10px] font-semibold tracking-wide text-ink-muted uppercase">{TIPO_PREGUNTA[pregunta.tipo]}{oyendo && <span className="ml-1.5 font-medium tracking-normal text-dash-blue normal-case">{enVoz.pista}</span>}</p>
        </div>
        <Respuesta pregunta={pregunta} v={v} onResponder={(x) => onResponder(pregunta.id, x)} elegir={elegir} numeradas={oyendo && seNumera(pregunta)} />
      </div>
      {hijas.map((h) => (
        <div key={h.id} className="ml-3 flex gap-1.5">
          <span aria-hidden className="mt-1 h-3 w-3 shrink-0 rounded-bl border-b border-l border-line-strong" />
          <div className="min-w-0 flex-1"><QuestionBlock pregunta={h} respuestas={respuestas} onResponder={onResponder} /></div>
        </div>
      ))}
    </div>
  )
}

const SIN_PIEZAS: Piezas = { denticion: 'Permanent', dientes: [], superficies: {} }

/* La respuesta según el tipo de pregunta de red.dev: texto, número, escala, fecha, piezas u opciones (Check va junto a la
   pregunta). Los campos son los de los formularios de la app (\`control\`, h-9; la fecha, el DatePicker de formulario); la
   escala va con los chips de las opciones (clinical-mode.md, 2026-12-02). */
const ANCHO_CORTO = 'w-full max-w-[300px]'
function Respuesta({ pregunta, v, onResponder, elegir, numeradas }: { pregunta: Pregunta; v: Valor | undefined; onResponder: (v: Valor) => void; elegir: (o: string) => void; numeradas?: boolean }) {
  const texto = typeof v === 'string' ? v : ''
  switch (pregunta.tipo) {
    case 'check': return null
    case 'text':
      return (
        <textarea
          value={texto} onChange={(e) => onResponder(e.target.value)} rows={3} placeholder="Enter text here..." aria-label={pregunta.texto}
          className={cn(control(), 'resize-none px-3 py-2')}
        />
      )
    case 'number':
      return <TextField label={pregunta.texto} hideLabel numero placeholder="0" value={texto} onChange={(x) => onResponder(x.replace(/[^\\d.]/g, ''))} className={ANCHO_CORTO} />
    case 'date':
      return (
        <div className={ANCHO_CORTO}>
          <DatePicker value={texto ? new Date(texto) : null} onChange={(d) => onResponder(formatMDY(d))} label={pregunta.texto} max={new Date()} className="h-9 w-full" />
        </div>
      )
    case 'tooth':
    case 'teeth': {
      const p = esPiezas(v) ? v : SIN_PIEZAS
      return (
        <DientesSuperficies
          unSolo={pregunta.tipo === 'tooth'}
          denticion={p.denticion} onDenticion={(denticion) => onResponder({ ...p, denticion })}
          dientes={p.dientes} onDientes={(dientes) => onResponder({ ...p, dientes, superficies: Object.fromEntries(Object.entries(p.superficies).filter(([d]) => dientes.includes(d))) })}
          superficies={p.superficies as Record<string, SuperficieLab[]>} onSuperficies={(superficies) => onResponder({ ...p, superficies })}
        />
      )
    }
    default: {
      const opciones = pregunta.tipo === 'range' && pregunta.rango
        ? Array.from({ length: pregunta.rango.max - pregunta.rango.min + 1 }, (_, i) => String(pregunta.rango!.min + i))
        : pregunta.opciones ?? []
      return (
        <div role="group" aria-label={pregunta.texto} className="flex flex-wrap gap-1.5">
          {opciones.map((o, i) => {
            const on = Array.isArray(v) ? v.includes(o) : v === o
            return (
              <button key={o} type="button" aria-pressed={on} onClick={() => elegir(o)} className={cn(CHIP_OPCION, pregunta.tipo === 'range' && 'min-w-8 px-0 tabular-nums', on ? SELECCIONADO : CHIP_OPCION_LIBRE)}>
                {numeradas && <span aria-hidden className="mr-1.5 tabular-nums opacity-60">{i + 1}</span>}{o}
              </button>
            )
          })}
        </div>
      )
    }
  }
}

/* Cómo va cada workflow: lo dice la barra de su fila y la pill de Progress, con los tonos de las cards de turno. */
export type EstadoWorkflow = 'Not started' | 'In progress' | 'Completed'
const TONO_WORKFLOW: Record<EstadoWorkflow, PillTone> = { 'Not started': 'neutral', 'In progress': 'info', Completed: 'success' }
export function estadoWorkflow(wf: Workflow, p?: ProgresoWorkflow): EstadoWorkflow {
  const hechos = wf.pasos.filter((x) => p?.guardados.includes(x.id)).length
  return p?.completado || hechos === wf.pasos.length ? 'Completed' : hechos ? 'In progress' : 'Not started'
}

/* Fila de Workflows: card interna con la barra del color de su estado, como los findings y los procedimientos del módulo;
   la elegida en celeste (CAJA_FILA). Ver clinical-mode.md (2026-12-02). */
export function WorkflowCard({
  wf, seleccionado, estado, onElegir,
}: {
  wf: Workflow
  seleccionado: boolean
  estado: EstadoWorkflow
  onElegir: () => void
}) {
  const suave = 'text-ink-muted'
  return (
    <div className={cn(TARJETA_CON_BARRA, 'flex items-center gap-2 px-3 py-2 text-ink transition-colors', BARRA_TONOS[TONO_WORKFLOW[estado]], CAJA_FILA[seleccionado ? 'selected' : 'default'])}>
      <button type="button" onClick={onElegir} aria-pressed={seleccionado} aria-label={\`\${wf.nombre}, \${estado.toLowerCase()}\`} className="min-w-0 flex-1 text-left">
        <span className="flex items-center gap-2">
          <span className="truncate text-[13px] font-medium">{wf.nombre}</span>
          <span className={cn('flex shrink-0 items-center gap-1 text-[11px]', suave)}><IconoWorkflow className={ICONO_DATO} aria-hidden />{wf.categoria}</span>
        </span>
        <span className={cn('mt-0.5 flex items-center gap-1 text-[11px]', suave)}><CalendarDays className={ICONO_DATO} aria-hidden />{wf.fecha}</span>
      </button>
      {estado === 'Completed' && (
        <ConAyuda texto="Completed">
          <span className="inline-flex"><CircleCheck className="size-4 text-status-ok" aria-label="Completed" /></span>
        </ConAyuda>
      )}
      <RowActionsMenu label={wf.nombre}>
        <DropdownMenuItem onSelect={onElegir}><Pencil /> Edit</DropdownMenuItem>
      </RowActionsMenu>
    </div>
  )
}

/* Progress del workflow elegido con las piezas de la app: la barra de avance de la card de plan y los pasos con la
   Insignia de los drawers (tilde verde guardado, azul el abierto). */
export function WorkflowProgress({
  wf, progreso, abierto, onPaso,
}: {
  wf: Workflow
  progreso?: ProgresoWorkflow
  /** El paso abierto a la izquierda. */
  abierto?: string | null
  onPaso?: (paso: string) => void
}) {
  const guardados = progreso?.guardados ?? []
  const hechos = wf.pasos.filter((p) => guardados.includes(p.id)).length
  const estado = estadoWorkflow(wf, progreso)
  return (
    <Panel title="Progress" controls={<Pill tone={TONO_WORKFLOW[estado]} size="sm">{estado}</Pill>} className={TITULO_PEGADO} bodyClassName="pt-0">
      <div>
        <p className="truncate text-[13px] font-bold text-ink">{wf.nombre}</p>
        <span className="mt-2.5 block"><BarraAvance valor={Math.round((hechos / wf.pasos.length) * 100)} label={\`\${wf.nombre} progress\`} /></span>
        <p className="mt-1.5 text-[11px] text-ink-muted">{hechos} of {wf.pasos.length} steps completed</p>
      </div>
      <ol className="flex flex-col gap-1">
        {wf.pasos.map((p, i) => {
          const paso = guardados.includes(p.id) ? 'complete' : p.id === abierto ? 'active' : 'pending'
          return (
            <li key={p.id}>
              <button type="button" onClick={() => onPaso?.(p.id)} aria-current={paso === 'active' ? 'step' : undefined} className="flex w-full items-center gap-2.5 rounded-md px-1 py-1 text-left text-[13px] transition-colors hover:bg-surface-muted">
                <Insignia estado={paso} numero={i + 1} label="" />
                <span className={paso === 'complete' ? 'text-dash-ok-fg' : paso === 'active' ? 'font-medium text-ink' : 'text-ink-muted'}>{p.nombre}</span>
              </button>
            </li>
          )
        })}
      </ol>
    </Panel>
  )
}

export type Filtros = { categorias: CategoriaWorkflow[]; q: string }

export const filtrar = (lista: Workflow[], f: Filtros) => {
  const t = f.q.trim().toLowerCase()
  return lista.filter((w) => (!f.categorias.length || f.categorias.includes(w.categoria)) && (!t || \`\${w.codigo} \${w.nombre}\`.toLowerCase().includes(t)))
}

/* Lo aplicado, debajo del título de Workflows: un chip por filtro para sacarlo, y Clear. */
export function FiltrosAplicados({ value, onChange }: { value: Filtros; onChange: (f: Filtros) => void }) {
  if (!value.categorias.length && !value.q.trim()) return null
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {value.categorias.map((c) => (
        <Chip key={c} removeLabel={\`Remove \${c} filter\`} onRemove={() => onChange({ ...value, categorias: value.categorias.filter((x) => x !== c) })}>{c}</Chip>
      ))}
      {value.q.trim() && <Chip removeLabel="Remove search filter" onRemove={() => onChange({ ...value, q: '' })}>“{value.q.trim()}”</Chip>}
      <button type="button" onClick={() => onChange({ categorias: [], q: '' })} className="text-[11px] text-ink-muted hover:text-ink hover:underline">Clear</button>
    </div>
  )
}

/* La narrativa guardada del workflow, resumida arriba de los pasos; Open vuelve al editor. */
export function NarrativeSummary({ narrativa, onAbrir }: { narrativa: Narrativa; onAbrir: () => void }) {
  /* Texto corrido para el resumen: cada subtítulo cierra con dos puntos y cada ítem con punto y coma. */
  const plano = narrativa.html.replace(/<h2>.*?<\\/h2>/, '').replace(/<\\/h3>/g, ': ').replace(/<\\/(li|p)>/g, '; ').replace(/<br\\s*\\/?>/g, ' ')
  const texto = (new DOMParser().parseFromString(plano, 'text/html').body.textContent ?? '').replace(/;\\s*$/, '').replace(/;\\s*(?=[A-Z][^:;]*:)/g, '. ')
  return (
    <div className="flex items-start gap-3 rounded-lg border border-line bg-surface px-3 py-2.5">
      <span className="bg-purple-bg text-purple-fg flex size-8 shrink-0 items-center justify-center rounded-lg"><Bot className="size-4" aria-hidden /></span>
      <div className="min-w-0 flex-1">
        <p className="text-[12px] font-semibold text-ink">
          Clinical narrative <span className="font-normal text-ink-muted">· {narrativa.origen === 'edited' ? 'Edited' : 'Original clinical draft'} · {narrativa.fecha}</span>
        </p>
        <p className="mt-0.5 line-clamp-2 text-[12px] text-ink-muted">{texto}</p>
      </div>
      <Button variant="secondary" size="sm" onClick={onAbrir}>Open</Button>
    </div>
  )
}

/* Treatment plans con la card de plan del Overview (PlanCard): sólo los aceptados o en curso, como red.dev; "All
   treatment" lleva a Treatment plan. Ver clinical-mode.md (2026-12-02). */
export function TreatmentPlansCard({ onTreatmentPlan, onEstimado }: { onTreatmentPlan?: (caso?: string) => void; onEstimado?: (caso: string) => void }) {
  const planes = PLANES.filter((p) => p.estado === 'Accepted' || p.estado === 'In progress')
  return (
    <Panel
      title={<>Treatment plans <Globo n={planes.length} texto={['active treatment plan', 'active treatment plans']} /></>}
      controls={<AllTreatment onClick={() => onTreatmentPlan?.()} />} className={TITULO_PEGADO} bodyClassName="gap-2 pt-0"
    >
      {planes.length ? (
        /* Sin tope: son pocos planes activos (dashboard.md, 2026-12-03). */
        <div className="flex flex-col gap-3">
          {planes.map((p) => <PlanCard key={p.id} p={p} onAbrir={() => onTreatmentPlan?.(p.id)} onEstimado={onEstimado && (() => onEstimado(p.id))} />)}
        </div>
      ) : (
        <EmptyState icon={ClipboardList} title="No active treatment plans" detail="Please ensure the patient has an accepted plan to view it here." className="py-6" />
      )}
    </Panel>
  )
}

export function TreatmentPanel({ onTreatmentPlan, onEstimado }: { onTreatmentPlan?: (caso?: string) => void; onEstimado?: (caso: string) => void }) {
  const { progreso, elegido, elegir, responder, guardarPaso, guardarNarrativa } = useWorkflows()
  const [filtros, setFiltros] = useState<Filtros>({ categorias: [], q: '' })
  const [q, setQ] = useState('')
  const [abiertoPor, setAbiertoPor] = useState<Record<string, string | null>>({})
  const [ocultosPor, setOcultosPor] = useState<Record<string, string[]>>({})
  const [intento, setIntento] = useState<string | null>(null)
  const [verOcultos, setVerOcultos] = useState(false)
  const [editor, setEditor] = useState(false)
  const [encuentro] = useEstadoEncuentro()
  /* Sin encuentro en curso se ve todo, pero no se guarda (red.dev: "Encounter required"; Julián, 2026-12-02). */
  const sinEncuentro = encuentro !== 'enCurso'

  const wf = WORKFLOWS.find((w) => w.id === elegido) ?? WORKFLOWS[0]
  const estado = progreso[wf.id] ?? { respuestas: {}, guardados: [] }
  const r = estado.respuestas
  const abierto = wf.id in abiertoPor ? abiertoPor[wf.id] : (wf.pasos.find((p) => !estado.guardados.includes(p.id))?.id ?? null)
  const pasoAbierto = wf.pasos.find((p) => p.id === abierto)
  const ocultos = ocultosPor[wf.id] ?? []
  const pasos = wf.pasos.filter((p) => (verOcultos || !ocultos.includes(p.id)) && p.nombre.toLowerCase().includes(q.trim().toLowerCase()))
  const lista = filtrar(WORKFLOWS, filtros)

  const abrir = (paso: string | null) => setAbiertoPor((a) => ({ ...a, [wf.id]: paso }))
  const guardar = () => {
    if (!pasoAbierto) return
    if (!pasoListo(pasoAbierto, r)) return setIntento(pasoAbierto.id)
    guardarPaso(wf.id, pasoAbierto.id)
    aviso.ok('Step Saved')
    const siguiente = wf.pasos.find((p) => p.id !== pasoAbierto.id && !estado.guardados.includes(p.id))
    abrir(siguiente?.id ?? null)
  }
  const alternarOculto = (paso: string) =>
    setOcultosPor((o) => ({ ...o, [wf.id]: ocultos.includes(paso) ? ocultos.filter((x) => x !== paso) : [...ocultos, paso] }))

  const { pregunta: enCurso, pista, elegir: elegirPregunta } = useVozTreatment({
    wf, estado, paso: pasoAbierto, abrirPaso: abrir, elegirWorkflow: (id) => { elegir(id); setQ('') }, responder: (id, v) => responder(wf.id, id, v), guardar,
    narrativa: () => { if (!estado.guardados.length) return false; setEditor(true); return true }, sinEncuentro,
  })

  /* Apilado (debajo de 1024) Workflows va arriba del formulario, plegado en una tira: si no, quedaba al fondo de la
     página (clinical-mode.md, 2026-12-11). */
  const apilado = useMedia('(max-width: 1023px)')
  const [listaAbierta, setListaAbierta] = useState(false)
  const workflows = (
          <Panel title={<>Workflows <Globo n={WORKFLOWS.length} texto={['workflow', 'workflows']} /></>} className={TITULO_PEGADO} bodyClassName="gap-2 pt-0" controls={<span className="flex items-center gap-2"><FilterMenu
              label="Filter workflows" size="sm"
              groups={[{
                title: 'Workflow type', value: filtros.categorias, onChange: (v) => setFiltros((f) => ({ ...f, categorias: v as CategoriaWorkflow[] })),
                options: CATEGORIAS_WORKFLOW.map((c) => {
                  const n = WORKFLOWS.filter((w) => w.categoria === c).length
                  return { value: c, count: n, disabled: n === 0 }
                }),
              }]}
              search={{ label: 'Code or description', placeholder: 'e.g. TRIAGE or Social', value: filtros.q, onChange: (q) => setFiltros((f) => ({ ...f, q })) }}
              result={\`\${lista.length} of \${WORKFLOWS.length} workflows\`}
              />
              {apilado && <Button variant="secondary" size="sm" iconOnly aria-expanded aria-label="Collapse the workflows list" onClick={() => setListaAbierta(false)}><PanelTopClose /></Button>}
            </span>}>
            <FiltrosAplicados value={filtros} onChange={setFiltros} />
            {lista.length === 0 ? (
              <EmptyState icon={Search} title="No workflows found" detail="Try another code, description or type." accion={{ label: 'Clear filters', onClick: () => setFiltros({ categorias: [], q: '' }) }} className="py-6" />
            ) : (
              <ShowMore total={lista.length} limit={4} label="workflows" className="flex flex-col gap-2">
                {(n) => lista.slice(0, n).map((w) => (
                  <WorkflowCard key={w.id} wf={w} seleccionado={w.id === wf.id} estado={estadoWorkflow(w, progreso[w.id])} onElegir={() => { elegir(w.id); setQ(''); setListaAbierta(false) }} />
                ))}
              </ShowMore>
            )}
          </Panel>
  )

  return (
    <TooltipProvider delayDuration={200}>
      <EnVoz.Provider value={{ pregunta: enCurso, pista, elegir: elegirPregunta }}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
        {apilado && (listaAbierta ? workflows : (
          <TiraLista titulo="Workflows" onAbrir={() => setListaAbierta(true)}>
            {WORKFLOWS.map((w) => {
              const e = estadoWorkflow(w, progreso[w.id])
              return <ChipLista key={w.id} nombre={w.nombre} estado={{ nombre: e, tono: TONO_WORKFLOW[e] }} elegido={w.id === wf.id} onElegir={() => { elegir(w.id); setQ('') }} etiqueta={\`\${w.nombre}, \${e.toLowerCase()}\`} />
            })}
          </TiraLista>
        ))}
        <section aria-label={\`\${wf.nombre} workflow\`} className={cn(TARJETA_PANEL, 'flex min-w-0 flex-1 flex-col')}>
          <header className="flex flex-wrap items-center gap-2 border-b border-line-soft px-4 py-3">
            <p className="text-dash-blue text-[12px] font-bold tracking-wide uppercase">{wf.nombre}</p>
            <span className="text-[11px] text-ink-muted">· Published v{wf.version}</span>
            <span className="ml-auto flex items-center gap-2">
              {estado.completado && <Pill tone="success" size="sm">Completed {estado.completado}</Pill>}
              <ConAyuda texto={estado.guardados.length ? (estado.narrativa ? 'Open the clinical narrative' : 'Draft the clinical narrative from the saved steps') : 'You must save at least one workflow step to generate the narrative.'}>
                <span className="inline-flex">
                  <Button variant="tonal" size="sm" disabled={!estado.guardados.length} onClick={() => setEditor(true)}>
                    <Sparkles /> {estado.narrativa ? 'Review Narrative' : 'Create Narrative'}
                  </Button>
                </span>
              </ConAyuda>
            </span>
          </header>

          <div className="flex flex-col gap-3 p-4">
            {sinEncuentro && <Alert tone="warning" title="Encounter required">Start an encounter for this patient before saving workflow answers.</Alert>}
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-faint" />
              <input
                value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a section by Name" aria-label="Search a section by Name"
                className="focus:border-dash-blue h-9 w-full rounded-md border border-line bg-surface pr-3 pl-9 text-[13px] shadow-xs placeholder:text-ink-muted focus:outline-none"
              />
            </div>

            {estado.narrativa && <NarrativeSummary narrativa={estado.narrativa} onAbrir={() => setEditor(true)} />}

            <div className="rounded-lg border border-line">
              <div className="flex items-center justify-between gap-2 border-b border-line-soft px-3 py-2.5">
                <span className="flex items-center gap-2 text-[13px] font-medium text-ink"><ChevronDown className="size-4" aria-hidden />{wf.nombre}</span>
                {ocultos.length > 0 && (
                  <button type="button" onClick={() => setVerOcultos((v) => !v)} className="text-dash-blue text-[12px] hover:underline">
                    {verOcultos ? 'Hide hidden' : \`Show hidden (\${ocultos.length})\`}
                  </button>
                )}
              </div>
              {pasos.length === 0 ? (
                <EmptyState icon={Search} title="No sections found" detail={q ? \`Nothing matches "\${q}".\` : 'Every section of this workflow is hidden.'} className="py-8" />
              ) : (
                pasos.map((paso) => {
                  const on = paso.id === abierto
                  const oculto = ocultos.includes(paso.id)
                  return (
                    <div key={paso.id} className={cn('border-b border-line-soft last:border-0', oculto && 'opacity-60')}>
                      <div className={cn('flex items-center gap-2 px-3 py-2', on && 'bg-info-bg')}>
                        <button type="button" aria-expanded={on} onClick={() => abrir(on ? null : paso.id)} className="-my-2 flex min-w-0 flex-1 items-center gap-2 rounded-sm py-2 text-left text-[13px] text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dash-blue">
                          <ChevronRight className={cn('size-4 shrink-0 transition-transform', on && 'rotate-90')} aria-hidden />
                          <span className="truncate">{paso.nombre}</span>
                        </button>
                        {estado.guardados.includes(paso.id) && (
                          <ConAyuda texto="Step saved"><span className="inline-flex"><CircleCheck className="size-4 text-status-ok" aria-label="Step saved" /></span></ConAyuda>
                        )}
                        <ConAyuda texto={oculto ? 'Show section' : 'Hide section'}>
                          <button type="button" onClick={() => alternarOculto(paso.id)} aria-label={\`\${oculto ? 'Show' : 'Hide'} \${paso.nombre}\`} className={ICONO_SUELTO}>
                            {oculto ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                          </button>
                        </ConAyuda>
                      </div>
                      {on && (
                        <div className="flex flex-col gap-2 py-3 pr-3 pl-9">
                          {paso.preguntas.map((p) => <QuestionBlock key={p.id} pregunta={p} respuestas={r} onResponder={(id, v) => responder(wf.id, id, v)} />)}
                        </div>
                      )}
                    </div>
                  )
                })
              )}
            </div>
          </div>

          <footer className="mt-auto flex flex-wrap justify-end gap-2 px-4 pb-4">
            {/* Save no se deshabilita por respuestas que faltan: al tocarlo, el aviso lo dice (figma/README.md, "Botón Save e íconos", 2026-12-03). */}
            {pasoAbierto && intento === pasoAbierto.id && !pasoListo(pasoAbierto, r) && (
              <Alert tone="danger" title="Uncompleted fields" className="w-full">Answer the required questions to save this step.</Alert>
            )}
            <ConAyuda texto={sinEncuentro ? 'Start an encounter for this patient before saving workflow answers.' : !pasoAbierto ? 'Open a step to save it' : \`Save \${pasoAbierto.nombre}\`}>
              <span className="inline-flex">
                <Button size="md" disabled={sinEncuentro || !pasoAbierto} onClick={guardar}>Save</Button>
              </span>
            </ConAyuda>
          </footer>
        </section>

        <aside aria-label="Workflows" className="flex w-full shrink-0 flex-col gap-4 lg:w-[311px]">
          {!apilado && workflows}
          <WorkflowProgress wf={wf} progreso={estado} abierto={abierto} onPaso={(p) => { abrir(p); setOcultosPor((o) => ({ ...o, [wf.id]: ocultos.filter((x) => x !== p) })) }} />
          <TreatmentPlansCard onTreatmentPlan={onTreatmentPlan} onEstimado={onEstimado} />
        </aside>
      </div>
      </EnVoz.Provider>
      <NarrativeEditor key={wf.id} wf={wf} progreso={estado} open={editor} onClose={() => setEditor(false)} onGuardar={(n) => guardarNarrativa(wf.id, n)} />
    </TooltipProvider>
  )
}
`})))()}export{n,i as r,r as t};