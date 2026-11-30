import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useState } from 'react'
import { CircleAlert, CircleCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TARJETA_SELECCIONADA } from '@/lib/estilos'
import { Chip } from '@/components/ui/chip'
import { Drawer, DrawerActions, DrawerStep } from '@/components/ui/drawer'
import { FilterMenu } from '@/components/ui/filter-menu'
import { SearchInput } from '@/components/ui/search-input'
import { TooltipProvider } from '@/components/ui/tooltip'
import { FieldLabel } from '@/components/patients/form'
import { IconoArea, IconoDental, NOMBRE_ALCANCE, ScopeIcon } from './ScopeIcons'
import { CajaIcono, ConAyuda } from './ProcedureRow'
import { DescriptorFields } from './DescriptorFields'
import { FilaArea } from './DatosHallazgo'
import { AREAS_CONDICION, ICONO_AREA, motivoCondicion, type AreaCondicion, type Condicion } from './condiciones'
import type { AreaElegida } from './seleccionChart'
import type { AreaTratamiento } from './data'
import { AREA_RX_VACIA, AreaRadiografia, areaElegidaDe, motivoArea, tratamientoDe, type AreaRx } from './AreaRadiografia'

/* New Condition de red.dev (Dental assessment y Periodontal): Selected area con lo elegido en el chart, la lista del examen
   validada contra esas piezas, búsqueda y Filter por Treatment Area. Descriptors queda como paso opcional (Julián,
   2026-10-22). Ver design-reference/figma/modulos/clinical-mode.md (2026-11-28). */

export type CondicionDraft = { condicion: Condicion; chips: string[]; piezas: number[]; descriptors: Record<string, string>; treatmentArea?: AreaTratamiento }

const PASOS = ['Condition', 'Descriptors'] as const
/* Radiographic: sin chart, el área se elige en un paso propio antes de la condición (CON-2069). */
const PASOS_CON_AREA = ['Area', 'Condition', 'Descriptors'] as const

export function NewConditionDrawer({ open, area, ausentes, condiciones, onClose, onSave, elegirArea }: {
  open: boolean
  /** Lo elegido en el chart al abrir. */
  area: AreaElegida
  /** Piezas ausentes en el odontograma, para el "Does not apply". */
  ausentes: number[]
  condiciones: Condicion[]
  onClose: () => void
  onSave: (draft: CondicionDraft) => void
  /** Suma el paso Area (Radiographic): el área no viene del chart. */
  elegirArea?: boolean
}) {
  const [paso, setPaso] = useState(0)
  const [chips, setChips] = useState<string[]>([])
  const [busqueda, setBusqueda] = useState('')
  const [areas, setAreas] = useState<AreaCondicion[]>([])
  const [elegida, setElegida] = useState<string | null>(null)
  const [descriptors, setDescriptors] = useState<Record<string, string>>({})
  const [areaRx, setAreaRx] = useState<AreaRx>(AREA_RX_VACIA)
  const pasos = elegirArea ? PASOS_CON_AREA : PASOS
  /* El paso de la condición y el de los descriptores, corridos uno si hay paso Area. */
  const pasoCondicion = elegirArea ? 1 : 0

  useEffect(() => {
    if (!open) return
    setPaso(0); setChips(area.chips); setBusqueda(''); setAreas([]); setElegida(null); setDescriptors({}); setAreaRx(AREA_RX_VACIA)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  /* Al sacar un chip de pieza, esa pieza deja de contar para la validación. */
  const base = elegirArea ? areaElegidaDe(areaRx) : area
  const chipsVigentes = elegirArea ? base.chips : chips
  const piezas = base.grupo ? base.piezas : base.piezas.filter((p) => chipsVigentes.includes(String(p)) || chipsVigentes.includes(\`Tooth \${p}\`))
  const vigente: AreaElegida = { ...base, chips: chipsVigentes, piezas }
  const motivoDe = (c: Condicion) => motivoCondicion(c, vigente, ausentes) ?? (elegirArea ? motivoArea(c, areaRx) : null)
  const conPiezas = piezas.length > 0
  const texto = busqueda.trim().toLowerCase()
  const filtradas = condiciones.filter((c) => (!texto || c.nombre.toLowerCase().includes(texto)) && (!areas.length || c.areas.some((a) => areas.includes(a))))
  /* Con paso Area, primero las que van en el área elegida: si no, las que aplican quedan debajo de las que no. */
  const lista = elegirArea ? [...filtradas].sort((x, y) => Number(!!motivoDe(x)) - Number(!!motivoDe(y))) : filtradas
  const condicion = condiciones.find((c) => c.nombre === elegida) ?? null

  const guardar = () => {
    if (!condicion) return
    onSave({ condicion, chips: chipsVigentes, piezas, descriptors, treatmentArea: elegirArea ? tratamientoDe(areaRx) : undefined })
    onClose()
  }

  return (
    <Drawer
      open={open} onClose={onClose} title="New Condition" steps={pasos} step={paso}
      footer={<DrawerActions step={paso} total={pasos.length} onNext={() => setPaso((p) => p + 1)} onBack={() => setPaso((p) => p - 1)} onCancel={onClose} onSave={guardar} nextDisabled={paso === pasoCondicion && !condicion} saveDisabled={!condicion} />}
    >
      <DrawerStep index={paso} step={paso}>
        {elegirArea && paso === 0 ? (
          <AreaRadiografia value={areaRx} onChange={(a) => { setAreaRx(a); if (condicion && motivoDe(condicion)) setElegida(null) }} />
        ) : paso === pasoCondicion ? (
          <div className="flex w-full flex-col items-start gap-4">
            <div className="flex w-full flex-col items-start gap-2 border-b border-line pb-4">
              <FieldLabel>Selected area</FieldLabel>
              <div className="flex w-full flex-wrap gap-2">
                {elegirArea
                  ? <div className="w-full"><FilaArea area={tratamientoDe(areaRx)} /></div>
                  : chips.length
                  ? chips.map((c) => <Chip key={c} removeLabel={\`Remove \${c}\`} onRemove={() => setChips((x) => x.filter((y) => y !== c))}>{c}</Chip>)
                  : <span className="text-xs font-medium text-ink-faint">Nothing selected on the chart.</span>}
              </div>
            </div>

            <div className="flex w-full flex-col items-start gap-1.5">
              <FieldLabel>Condition</FieldLabel>
              <div className="flex w-full items-center gap-2">
                <SearchInput className="flex-1" value={busqueda} onChange={setBusqueda} placeholder="Search a condition here..." aria-label="Search a condition" clearable />
                <FilterMenu label="Filter by treatment area" groups={[{ title: 'Treatment Area', options: [...AREAS_CONDICION], value: areas, onChange: (v) => setAreas(v as AreaCondicion[]) }]} />
              </div>
            </div>

            <TooltipProvider delayDuration={200}>
              <div className="flex w-full flex-col gap-2" role="listbox" aria-label="Conditions">
                {lista.map((c) => {
                  const motivo = motivoDe(c)
                  const on = c.nombre === elegida
                  return (
                    <div
                      key={c.nombre}
                      role="option" aria-selected={on} aria-disabled={!!motivo} tabIndex={motivo ? -1 : 0}
                      onClick={() => !motivo && setElegida(c.nombre)}
                      onKeyDown={(e) => { if (!motivo && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setElegida(c.nombre) } }}
                      className={cn(
                        'flex w-full items-start gap-2 rounded-md border px-3 py-[11px] text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue',
                        motivo ? 'cursor-not-allowed border-field-error bg-dash-bad-bg' : on ? \`cursor-pointer border-transparent \${TARJETA_SELECCIONADA}\` : 'cursor-pointer border-transparent bg-surface shadow-inner-card hover:bg-surface-muted',
                      )}
                    >
                      <span className="flex min-w-0 flex-1 flex-col gap-1">
                        <span className="text-xs font-semibold text-ink">{c.nombre}</span>
                        {motivo ? (
                          <span className="flex items-start gap-1.5 text-[11px] text-field-error"><CircleAlert className="mt-px size-3.5 shrink-0" />Does not apply: {motivo}</span>
                        ) : conPiezas && (
                          <span className="flex items-center gap-1.5 text-[11px] text-dash-ok-fg"><CircleCheck className="size-3.5 shrink-0" />Applies</span>
                        )}
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5">
                        {c.areas.map((a) => (
                          <ConAyuda key={a} texto={a === 'Landmark' ? 'Anatomical landmark' : a === 'Mouth' ? 'Mouth' : NOMBRE_ALCANCE[ICONO_AREA[a]]}>
                            <span><CajaIcono estado={motivo ? 'error' : 'default'}>{a === 'Landmark' ? <IconoArea tipo="Extraoral" /> : a === 'Mouth' ? <IconoDental forma="Mouth" /> : <ScopeIcon scope={ICONO_AREA[a]} />}</CajaIcono></span>
                          </ConAyuda>
                        ))}
                      </span>
                    </div>
                  )
                })}
                {!lista.length && <p className="w-full py-6 text-center text-xs text-ink-faint">No condition matches that search or treatment area.</p>}
              </div>
            </TooltipProvider>
          </div>
        ) : (
          <div className="flex w-full flex-col items-start gap-4">
            <div className="flex w-full flex-col gap-1">
              <p className="text-sm font-bold text-ink">Descriptors</p>
              <p className="text-[11px] leading-relaxed text-ink-faint">Optional: describe what the condition looks like. Tap a pill again to clear it.</p>
            </div>
            <DescriptorFields value={descriptors} onChange={setDescriptors} />
          </div>
        )}
      </DrawerStep>
    </Drawer>
  )
}
`})))()}export{n,i as r,r as t};