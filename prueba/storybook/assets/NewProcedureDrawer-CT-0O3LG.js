import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { buttonClasses } from '@/components/ui/button'
import { Tabs } from '@/components/ui/tabs'
import { useEffect, useState } from 'react'
import { Chip } from '@/components/ui/chip'
import { ChevronsLeft, ChevronsRight } from 'lucide-react'
import { Drawer, DrawerActions, DrawerStep } from '@/components/ui/drawer'
import { FilterMenu } from '@/components/ui/filter-menu'
import { FieldLabel, SelectField } from '@/components/patients/form'
import { SurfaceWheel, type Surface } from './SurfaceWheel'
import { SearchPicker } from '@/components/ui/search-picker'
import { OpcionDiagnostico, OpcionFinding, OpcionProcedimiento, candidatosDiagnostico } from './OpcionesVinculo'
import { NOMBRE_ALCANCE, ScopeIcon } from './ScopeIcons'
import { CajaIcono, ConAyuda, ProcedureRow } from './ProcedureRow'
import { DescriptorFields } from './DescriptorFields'
import { TooltipProvider } from '@/components/ui/tooltip'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { areaNoCoincide, motivoProcedimiento } from './condiciones'
import type { AreaElegida } from './seleccionChart'
import {
  EXISTING_GROUPS, PROCEDURES, PROCEDURE_GROUPS, PROCEDURE_STATUSES, SCOPES, TREATMENT_AREAS,
  type Finding, type ProcedureFilter, type ProcedureOption, type ProcedureScope, type ProcedureStatus, type TreatmentArea,
} from './data'
import { SELECCIONADO, TARJETA_SELECCIONADA } from '@/lib/estilos'
import { Pill } from '@/components/ui/pill'
import { cn } from '@/lib/utils'

export type ProcedureDraft = {
  procedure: ProcedureOption
  status: ProcedureStatus
  scope: ProcedureScope
  area: string
  tooth: number | null
  surfaces: Surface[]
  linked: string[]
  diagnoses: string[]
  /** La guía visual de descriptores, sólo desde Add Condition. */
  descriptors: Record<string, string>
}

/* Los pasos dependen de lo elegido (Julián, 2026-10-05 y 2026-10-06): Surfaces sólo si el procedimiento elegido lleva
   superficie, sea Planned o Existing; Link to finding y Link to diagnosis sólo para lo planeado: algo que el paciente ya
   tiene hecho (Existing) no resuelve un hallazgo. Link to diagnosis muestra los diagnósticos de los hallazgos por código
   y superficie.

   Vincular pide un procedimiento ya cargado (Julián, 2026-10-20): el paso de Procedure/Surfaces termina en Save, que
   guarda el procedimiento ahí mismo (sin vínculos todavía); recién con eso guardado aparecen Link to finding y Link to
   diagnosis, para agregarle los vínculos al procedimiento que ya existe.

   Descriptors sólo en Add Condition (Julián, 2026-10-22): la guía visual del Figma *Platform Design* (5294:107675),
   opcional, siempre antes de guardar -no después, como Link to finding/diagnosis-, porque son datos de la condition
   misma, no un vínculo sobre algo ya guardado. Va aunque se cambie a Planned dentro del paso Procedure: sigue siendo
   Add Condition. */
type Paso = 'Procedure' | 'Surfaces' | 'Descriptors' | 'Link to finding' | 'Link to diagnosis'

/* Drawer a la derecha, a pedido de Julián (Figma UX-UI 2.0, 1669:87207 y 1669:87208): el chart queda a la vista mientras
   se carga. Add Procedure abre en Planned; Add Condition, en Existing (algo que el paciente ya tiene hecho). Con
   \`regiones\` (Extraoral, Intraoral) se carga sobre las regiones del gráfico, como en red.dev: sin alcance por diente
   ni paso Surfaces (clinical-mode.md, 2026-10-28). Ver design-reference/figma/modulos/clinical-mode.md. */
export function NewProcedureDrawer({
  open, mode = 'procedure', area, teeth: dientesBase, regiones, onRemoveRegion, seleccion, ausentes = [], findings, onClose, onSave, onLink,
}: {
  open: boolean
  /** De qué botón se abrió: cambia el título y la pestaña con que arranca la búsqueda. */
  mode?: 'procedure' | 'condition'
  /** Rótulo del área donde se clickeó, ej "Tooth 21" o "Upper left". */
  area: string
  /** Dientes contra los que se puede cargar el procedimiento; el del medio arranca elegido. */
  teeth: number[]
  /** Extraoral e Intraoral: las regiones elegidas en el gráfico; reemplazan el área y los dientes. */
  regiones?: string[]
  onRemoveRegion?: (region: string) => void
  /** Lo elegido en el chart (Dental assessment, Periodontal): el Selected area y las piezas que se validan. */
  seleccion?: AreaElegida
  ausentes?: number[]
  /** Los hallazgos del examen, para vincularlos en el último paso. */
  findings: Finding[]
  onClose: () => void
  /** Crea el procedimiento (sin vínculos todavía) y devuelve su id, para vincularlo después. */
  onSave: (draft: ProcedureDraft) => string
  /** Guarda los vínculos sobre el procedimiento ya creado. */
  onLink: (id: string, patch: { linked: string[]; diagnoses: string[] }) => void
}) {
  const [paso, setPaso] = useState(0)
  const [keepArea, setKeepArea] = useState(true)
  const [status, setStatus] = useState<ProcedureStatus>('Planned')
  const [group, setGroup] = useState<ProcedureFilter>('All')
  /* Áreas de tratamiento del embudo; vacío = todas ("Show all treatment"). */
  const [areas, setAreas] = useState<TreatmentArea[]>([])
  const [code, setCode] = useState<string | null>(null)
  const [scope, setScope] = useState<ProcedureScope>('Tooth')
  const [tooth, setTooth] = useState<number | null>(null)
  const [surfaces, setSurfaces] = useState<Record<number, Surface[]>>({})
  const [descriptors, setDescriptors] = useState<Record<string, string>>({})
  const [linked, setLinked] = useState<string[]>([])
  const [diagnoses, setDiagnoses] = useState<string[]>([])
  /* Id del procedimiento ya guardado (null hasta el primer Save): recién con esto los pasos de vínculo aparecen. */
  const [creadoId, setCreadoId] = useState<string | null>(null)
  const [chips, setChips] = useState<string[]>([])
  const [avisoArea, setAvisoArea] = useState(false)

  useEffect(() => {
    if (!open) return
    setPaso(0); setKeepArea(true); setStatus(mode === 'condition' ? 'Existing' : 'Planned'); setGroup('All'); setAreas([]); setCode(null); setScope('Tooth')
    const base = seleccion?.piezas.length ? seleccion.piezas : dientesBase
    setTooth(base[Math.floor(base.length / 2)] ?? null); setSurfaces({}); setDescriptors({})
    setLinked([]); setDiagnoses([]); setCreadoId(null); setChips(seleccion?.chips ?? []); setAvisoArea(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  /* Con selección del chart, las piezas son las elegidas (menos los chips que se sacaron). */
  const vigente: AreaElegida | undefined = seleccion && { ...seleccion, chips, piezas: seleccion.grupo ? (chips.length ? seleccion.piezas : []) : seleccion.piezas.filter((p) => chips.includes(String(p))) }
  const teeth = vigente ? vigente.piezas : dientesBase
  const validar = (p: ProcedureOption) => {
    if (!vigente?.piezas.length) return undefined
    const motivo = motivoProcedimiento(p, vigente, ausentes)
    return motivo ? { aplica: false as const, motivo } : { aplica: true as const }
  }
  const procedure = PROCEDURES.find((p) => p.code === code) ?? null
  const porRegion = regiones !== undefined
  const conSuperficies = !porRegion && procedure?.area === 'Surface'
  const pasosBase: Paso[] = ['Procedure', ...(conSuperficies ? ['Surfaces' as const] : []), ...(mode === 'condition' ? ['Descriptors' as const] : [])]
  const pasosVinculo: Paso[] = status === 'Planned' ? ['Link to finding', 'Link to diagnosis'] : []
  const pasos: Paso[] = creadoId ? [...pasosBase, ...pasosVinculo] : pasosBase
  const actual = pasos[Math.min(paso, pasos.length - 1)]!
  const hayAlguna = Object.values(surfaces).some((x) => x.length > 0)
  /* La lista se filtra por categoría, área y Existing/Planned; el buscador es independiente: busca en todo el catálogo
     del estado elegido y elegir un resultado lo marca en la lista (red.dev, grabación de Julián, 2026-10-24). */
  const delEstado = (p: ProcedureOption, s: ProcedureStatus) => s === 'Planned' || EXISTING_GROUPS.includes(p.group)
  const coincide = (p: ProcedureOption, s: ProcedureStatus) =>
    delEstado(p, s) && (group === 'All' || p.group === group) && (!areas.length || areas.includes(p.area))
  const list = PROCEDURES.filter((p) => coincide(p, status))

  function elegirDeBusqueda(p: ProcedureOption) {
    if (!coincide(p, status)) { setGroup('All'); setAreas([]) }
    setCode(p.code)
    if (!porRegion && p.area === 'Surface') setScope('Surface')
    setTimeout(() => document.querySelector(\`[data-codigo="\${p.code}"]\`)?.scrollIntoView({ block: 'nearest' }), 0)
  }

  const current = tooth !== null && teeth.includes(tooth) ? tooth : teeth[0] ?? null
  const currentSurfaces = current !== null ? (surfaces[current] ?? []) : []
  /* El procedimiento recién guardado ya está en \`findings\` (lo agrega el padre): no se vincula a sí mismo. */
  const vinculables = findings.filter((f) => f.id !== creadoId && f.status !== 'Discarded')
  const diagnosticos = candidatosDiagnostico(vinculables)

  function step2Move(delta: number) {
    if (current === null) return
    const i = teeth.indexOf(current)
    setTooth(teeth[Math.min(Math.max(i + delta, 0), teeth.length - 1)])
  }

  /** Copia la selección actual a cada diente del rango que no tenga ninguna. */
  function applyToUnset() {
    if (!currentSurfaces.length) return
    setSurfaces((prev) => {
      const next = { ...prev }
      for (const t of teeth) if (!next[t]?.length) next[t] = [...currentSurfaces]
      return next
    })
  }

  /** Save del paso de Procedure/Surfaces: guarda el procedimiento, sin vínculos, y recién ahí aparecen sus pasos. */
  function crear() {
    if (!procedure) return
    const id = onSave({
      procedure, status, scope, area: porRegion ? regiones.join(', ') : vigente ? (chips.join(', ') || 'Full mouth') : keepArea ? area : 'Full mouth', tooth: porRegion || (vigente && (!vigente.piezas.length || (procedure.area !== 'Tooth' && procedure.area !== 'Surface'))) ? null : current,
      surfaces: conSuperficies ? currentSurfaces : [], linked: [], diagnoses: [],
      descriptors: mode === 'condition' ? descriptors : {},
    })
    if (pasosVinculo.length) { setCreadoId(id); setPaso(paso + 1) } else onClose()
  }

  /** Save de Link to diagnosis: guarda los vínculos sobre el procedimiento que ya existe. */
  function vincular() {
    if (creadoId) onLink(creadoId, { linked, diagnoses })
    onClose()
  }

  /* Next Step o Save desde Procedure con un área que no es la que pide el procedimiento: Validation warning (red.dev). */
  const conAviso = () => actual === 'Procedure' && !!vigente && !!procedure && areaNoCoincide(procedure, vigente)

  /* El pie de todos los drawers (como en Confidentally 2.0): Cancel o Return a la izquierda, Next Step o Save a la derecha. */
  const falta = actual === 'Procedure'
    ? (!procedure ? 'Select a procedure.' : porRegion && !regiones.length ? 'Select at least one area on the chart.' : null)
    : actual === 'Surfaces' && !hayAlguna ? 'Select at least one surface.' : null
  const footer = (
    <DrawerActions
      step={paso} total={pasos.length} onNext={() => (conAviso() ? setAvisoArea(true) : setPaso(paso + 1))} onBack={() => setPaso(paso - 1)} onCancel={onClose}
      onSave={creadoId ? vincular : () => (conAviso() ? setAvisoArea(true) : crear())}
      nextMissing={falta} saveMissing={falta}
    />
  )

  return (
    <Drawer open={open} onClose={onClose} title={mode === 'condition' ? 'New Condition' : 'New Procedure'} steps={pasos} step={paso} footer={footer}>
      <DrawerStep key={actual} index={paso} step={paso}>
        {actual === 'Procedure' && (
          <div className="flex w-full flex-col items-start gap-4">
            <div className="flex w-full flex-col items-start gap-2 border-b border-line pb-4">
              <FieldLabel required={porRegion}>Selected area</FieldLabel>
              {porRegion ? (
                <div className="flex w-full flex-wrap gap-2">
                  {regiones.length
                    ? regiones.map((r) => <Chip key={r} removeLabel={\`Remove \${r}\`} onRemove={() => onRemoveRegion?.(r)}>{r}</Chip>)
                    : <span className="text-xs font-medium text-ink-muted">Select at least one area on the chart.</span>}
                </div>
              ) : vigente ? (
                <div className="flex w-full flex-wrap gap-2">
                  {chips.length
                    ? chips.map((c) => <Chip key={c} removeLabel={\`Remove \${c}\`} onRemove={() => setChips((x) => x.filter((y) => y !== c))}>{c}</Chip>)
                    : <span className="text-xs font-medium text-ink-muted">Nothing selected on the chart.</span>}
                </div>
              ) : keepArea ? (
                <Chip removeLabel={\`Remove \${area}\`} onRemove={() => setKeepArea(false)}>{area}</Chip>
              ) : (
                <span className="text-xs font-medium text-ink-muted">Full mouth</span>
              )}
            </div>

            {/* Como en la app real: búsqueda por código o descripción, el embudo con las áreas de tratamiento y las
                categorías del catálogo. */}
            <div className="flex w-full flex-col items-start gap-1.5">
              <FieldLabel required>Procedure</FieldLabel>
              <div className="flex w-full items-center gap-2">
                <SearchPicker
                  className="flex-1" items={PROCEDURES.filter((p) => delEstado(p, status))} getId={(p) => p.code}
                  getText={(p) => \`\${p.code} \${p.label}\`} renderOption={(p) => <OpcionProcedimiento procedure={p} />}
                  onSelect={elegirDeBusqueda} ocultarElegidos placeholder="Search by code or description"
                  emptyText="No procedure matches that search."
                />
                {/* Sin áreas tildadas se ve todo ("Show all treatment"): Clear all vuelve a eso. */}
                <FilterMenu label="Filter by treatment area" groups={[{ title: 'Treatment area', options: [...TREATMENT_AREAS], value: areas, onChange: (v) => setAreas(v as TreatmentArea[]) }]} />
              </div>
            </div>

            <SelectField label="Category" value={group === 'All' ? 'All' : group} onChange={(v) => setGroup(v as ProcedureFilter)} options={[...PROCEDURE_GROUPS]} className="w-full" />

            {/* Existing: algo que ya tiene hecho; Planned: lo que se va a hacer. Filtran la búsqueda y se guardan con el procedimiento. */}
            <Tabs
              aria-label="Procedure status"
              tabs={PROCEDURE_STATUSES.map((s) => ({ value: s, count: PROCEDURES.filter((p) => coincide(p, s)).length }))}
              value={status}
              onChange={(s) => { setStatus(s); if (procedure && !coincide(procedure, s)) setCode(null) }}
            />

            <div className="flex max-h-[320px] w-full flex-col items-start gap-2 overflow-y-auto">
              {list.map((p) => {
                const on = p.code === code
                return (
                  <div key={p.code} data-codigo={p.code} className="w-full">
                  <ProcedureRow
                    procedure={p} estado={validar(p)?.aplica === false ? 'error' : on ? 'selected' : 'default'} validacion={validar(p)}
                    scopes={porRegion ? [] : SCOPES.filter((s) => s !== 'Surface' || p.area === 'Surface')}
                    scope={on ? scope : null}
                    onSelect={() => { setCode(p.code); if (!porRegion && p.area === 'Surface') setScope('Surface') }}
                    onScope={(s) => { setCode(p.code); setScope(s) }}
                  />
                  </div>
                )
              })}
              {!list.length && <p className="w-full py-6 text-center text-xs text-ink-muted">No procedure matches that category or treatment area.</p>}
            </div>
          </div>
        )}

        {actual === 'Surfaces' && (
          <div className="flex w-full flex-col items-start gap-5">
            <div className="flex w-full flex-col items-start gap-1.5">
              <FieldLabel required>Procedure</FieldLabel>
              <div className={cn(TARJETA_SELECCIONADA, 'flex w-full items-center justify-between gap-2 rounded-md px-3 py-2')}>
                <span className="min-w-0 text-xs font-semibold text-ink">{procedure?.code} - {procedure?.label}</span>
                <span className="flex shrink-0 items-center gap-1.5">
                  <Pill tone="info" size="sm">{status}</Pill>
                  <TooltipProvider delayDuration={200}>
                    <ConAyuda texto={NOMBRE_ALCANCE[scope]}><span><CajaIcono estado="selected"><ScopeIcon scope={scope} /></CajaIcono></span></ConAyuda>
                  </TooltipProvider>
                </span>
              </div>
            </div>

            <div className="flex w-full flex-col items-center gap-3">
              <span className="flex w-full flex-col gap-0.5">
                <FieldLabel required>Surfaces</FieldLabel>
                <span className="text-[11px] text-ink-muted">Mark the surfaces this procedure goes on, tooth by tooth.</span>
              </span>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {teeth.map((t) => (
                  <button
                    key={t} type="button" onClick={() => setTooth(t)} aria-pressed={t === current}
                    className={\`min-w-8 rounded-md px-2 py-1 text-sm font-bold transition-colors \${t === current ? SELECCIONADO : 'text-ink hover:bg-surface-muted'}\`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <SurfaceWheel value={currentSurfaces} onChange={(next) => current !== null && setSurfaces((prev) => ({ ...prev, [current]: next }))} />
              <div className="flex items-center gap-3">
                <button
                  type="button" aria-label="Previous tooth" disabled={current === teeth[0]} onClick={() => step2Move(-1)}
                  className={buttonClasses({ iconOnly: true, className: 'size-10 rounded-full' })}
                >
                  <ChevronsLeft className="size-4" />
                </button>
                <button
                  type="button" disabled={!currentSurfaces.length} onClick={applyToUnset}
                  className={buttonClasses({ variant: 'secondary' })}
                >
                  Apply to unset
                </button>
                <button
                  type="button" aria-label="Next tooth" disabled={current === teeth[teeth.length - 1]} onClick={() => step2Move(1)}
                  className={buttonClasses({ iconOnly: true, className: 'size-10 rounded-full' })}
                >
                  <ChevronsRight className="size-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {actual === 'Descriptors' && (
          <div className="flex w-full flex-col items-start gap-4">
            <div className="flex w-full flex-col gap-1">
              <p className="text-sm font-bold text-ink">Descriptors</p>
              <p className="text-[11px] leading-relaxed text-ink-muted">
                Optional: describe what the condition looks like. Tap a pill again to clear it.
              </p>
            </div>
            <DescriptorFields value={descriptors} onChange={setDescriptors} />
          </div>
        )}

        {actual === 'Link to finding' && (
          <div className="flex w-full flex-col items-start gap-4">
            <div className="flex w-full flex-col gap-1">
              <p className="text-sm font-bold text-ink">Link to finding</p>
              <p className="text-[11px] leading-relaxed text-ink-muted">
                You can link clinical findings that may be resolved by this procedure.
              </p>
            </div>

            <SearchPicker
              multiple items={vinculables} getId={(f) => f.id} getText={(f) => \`\${f.condition} \${f.area} \${f.surfaces.join(' ')}\`}
              renderOption={(f) => <OpcionFinding finding={f} />}
              selected={vinculables.filter((f) => linked.includes(f.id))}
              onSelect={(f) => setLinked((prev) => [...new Set([...prev, f.id])])}
              onRemove={(f) => setLinked((prev) => prev.filter((x) => x !== f.id))}
              placeholder="Search" ariaLabel="Search findings" emptyText="No finding matches that search." accion="vincular" tituloElegidos="Linked findings"
            />
          </div>
        )}

        {actual === 'Link to diagnosis' && (
          <div className="flex w-full flex-col items-start gap-4">
            <div className="flex w-full flex-col gap-1">
              <p className="text-sm font-bold text-ink">Link to diagnosis</p>
              <p className="text-[11px] leading-relaxed text-ink-muted">
                You can link the diagnoses this procedure treats, by code and surface.
              </p>
            </div>

            <SearchPicker
              multiple items={diagnosticos} getId={(d) => d.valor} getText={(d) => \`\${d.valor} \${d.descripcion}\`}
              renderOption={(d) => <OpcionDiagnostico code={d.code} descripcion={d.descripcion} detalle={d.detalle} />}
              selected={diagnosticos.filter((d) => diagnoses.includes(d.valor))}
              onSelect={(d) => setDiagnoses((prev) => [...new Set([...prev, d.valor])])}
              onRemove={(d) => setDiagnoses((prev) => prev.filter((x) => x !== d.valor))}
              placeholder="Search by code or surface" ariaLabel="Search diagnoses" emptyText="No diagnosis matches that search." accion="vincular" tituloElegidos="Linked diagnoses"
            />
          </div>
        )}
      </DrawerStep>
      {avisoArea && (
        <ConfirmDialog title="Validation warning" icon="warning" confirmLabel="Cancel" hideCancel onConfirm={() => setAvisoArea(false)} onCancel={() => setAvisoArea(false)}>
          <p>The current treatment area selection does not match the anatomical configuration required by the selected procedure.</p>
        </ConfirmDialog>
      )}
    </Drawer>
  )
}
`})))()}export{n,i as r,r as t};