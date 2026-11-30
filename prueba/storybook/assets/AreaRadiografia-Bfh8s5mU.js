import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { CircleAlert } from 'lucide-react'
import { Tabs } from '@/components/ui/tabs'
import { Chip } from '@/components/ui/chip'
import { FieldLabel, SelectField } from '@/components/patients/form'
import type { Denticion } from '@/data/laboratorios'
import { ArcadaAnatomica } from './ArcadaAnatomica'
import type { AreaTratamiento } from './data'
import type { AreaCondicion, Condicion } from './condiciones'
import type { AreaElegida } from './seleccionChart'

/* Paso Area de New Condition en Radiographic (CON-2069, CON-2999): la placa no tiene chart, así que el área se elige acá.
   "Teeth" con el selector gráfico de Lab order, u "Other areas": Arch, Mouth, Quadrant o un Anatomical landmark de red.dev,
   una opción a la vez. Ver design-reference/figma/modulos/clinical-mode.md (2026-11-30). */

export type TipoAreaRx = 'Teeth' | 'Arch' | 'Mouth' | 'Quadrant' | 'Anatomical landmarks'
export type AreaRx = { modo: 'Teeth' | 'Other areas'; denticion: Denticion; dientes: string[]; tipo: Exclude<TipoAreaRx, 'Teeth'> | null; valor: string | null }

export const AREA_RX_VACIA: AreaRx = { modo: 'Teeth', denticion: 'Permanent', dientes: [], tipo: null, valor: null }

const OTRAS: Exclude<TipoAreaRx, 'Teeth'>[] = ['Arch', 'Mouth', 'Quadrant', 'Anatomical landmarks']
const CUADRANTES = ['Upper right', 'Upper left', 'Lower left', 'Lower right']
const RANGO_CUADRANTE: Record<string, [number, number]> = { 'Upper right': [1, 8], 'Upper left': [9, 16], 'Lower left': [17, 24], 'Lower right': [25, 32] }

/** Los 38 de red.dev (\`IntraExtraOral\`), en su orden. */
export const LANDMARKS = [
  'Pterygomaxillary fissure', 'Posterior border of maxilla', 'Maxillary tuberosity', 'Maxillary sinus', 'Floor of the maxillary sinus',
  'Medial border of maxillary sinus / lateral border of nasal cavity', 'Floor of the orbit', 'Infraorbital canal', 'Nasal cavity',
  'Nasal septum', 'Floor of the nasal cavity', 'Anterior nasal spine', 'Incisive foramen', 'Hard palate / floor of nasal cavity',
  'Zygomatic process of the maxilla', 'Zygomatic arch', 'Articular eminence', 'External auditory meatus', 'Styloid process',
  'Mandibular condyle', 'Sigmoid notch', 'Coronoid process', 'Posterior border of ramus', 'Angle of mandible', 'Hyoid bone',
  'Inferior border of mandible', 'Mental foramen', 'Mandibular canal', 'Cervical vertebrae', 'Epiglottis', 'Sella turcica',
  'Sphenoid sinus', 'Mastoid air cells', 'Frontal sinus', 'Nasal bone', 'Soft tissue outline', 'Atlas (C1)', 'Tongue shadow',
]

const OPCIONES: Partial<Record<TipoAreaRx, string[]>> = { Arch: ['Maxillary', 'Mandibular'], Quadrant: CUADRANTES, 'Anatomical landmarks': LANDMARKS }

const rango = ([a, b]: [number, number]) => Array.from({ length: b - a + 1 }, (_, i) => a + i)

/** El tipo efectivo: sin nada elegido, la condición va a toda la boca. */
export function tipoDe(a: AreaRx): TipoAreaRx {
  if (a.modo === 'Teeth') return a.dientes.length ? 'Teeth' : 'Mouth'
  return a.tipo && (a.tipo === 'Mouth' || a.valor) ? a.tipo : 'Mouth'
}

/** Lo elegido como lo lee New Condition (chips, piezas y grupo), igual que lo que llega del chart. */
export function areaElegidaDe(a: AreaRx): AreaElegida {
  const tipo = tipoDe(a)
  if (tipo === 'Teeth') return { chips: a.dientes.map((d) => \`Tooth \${d}\`), piezas: a.dientes.map(Number).filter((n) => !Number.isNaN(n)), grupo: null }
  if (tipo === 'Quadrant') return { chips: [a.valor!], piezas: rango(RANGO_CUADRANTE[a.valor!]!), grupo: \`q\${CUADRANTES.indexOf(a.valor!) + 1}\` as AreaElegida['grupo'] }
  if (tipo === 'Arch') return { chips: [a.valor!], piezas: rango(a.valor === 'Maxillary' ? [1, 16] : [17, 32]), grupo: a.valor === 'Maxillary' ? 'upper' : 'lower' }
  if (tipo === 'Anatomical landmarks') return { chips: [a.valor!], piezas: [], grupo: null }
  return { chips: ['Mouth'], piezas: [], grupo: 'mouth' }
}

/** Cómo queda guardada el área en el finding (CON-3700). Los landmarks van como Extraoral: en el backend son un único
    INTRA_EXTRA_ORAL. */
export function tratamientoDe(a: AreaRx): AreaTratamiento {
  const tipo = tipoDe(a)
  if (tipo === 'Teeth') return a.dientes.length === 1 ? { tipo: 'Tooth', valor: a.dientes[0]! } : { tipo: 'Range', valor: a.dientes.join(', ') }
  if (tipo === 'Anatomical landmarks') return { tipo: 'Extraoral', valor: a.valor! }
  if (tipo === 'Mouth') return { tipo: 'Mouth', valor: 'Mouth' }
  return { tipo, valor: a.valor! }
}

/* Etapa 3 de CON-2069: la condición tiene que admitir el área elegida. Arch y Mouth piden una condición de boca. */
const PIDE: Record<TipoAreaRx, AreaCondicion[]> = { Teeth: ['Tooth', 'Surface'], Quadrant: ['Quadrant'], Arch: ['Mouth'], Mouth: ['Mouth'], 'Anatomical landmarks': ['Landmark'] }
const NOMBRE_TIPO: Record<TipoAreaRx, string> = { Teeth: 'a tooth', Quadrant: 'a quadrant', Arch: 'an arch', Mouth: 'the whole mouth', 'Anatomical landmarks': 'an anatomical landmark' }

/** Por qué la condición no va en el área elegida; null si va. Sin áreas, la condición aplica en cualquiera. */
export function motivoArea(c: Condicion, a: AreaRx): string | null {
  if (!c.areas.length) return null
  const tipo = tipoDe(a)
  return c.areas.some((x) => PIDE[tipo].includes(x)) ? null : \`it can't be recorded on \${NOMBRE_TIPO[tipo]}.\`
}

export function AreaRadiografia({ value, onChange }: { value: AreaRx; onChange: (a: AreaRx) => void }) {
  const tocar = (d: string) => onChange({ ...value, dientes: value.dientes.includes(d) ? value.dientes.filter((x) => x !== d) : [...value.dientes, d] })
  const opciones = value.tipo ? OPCIONES[value.tipo] : undefined
  return (
    <div className="flex w-full flex-col items-start gap-4">
      <Tabs aria-label="Treatment area" value={value.modo} onChange={(modo) => onChange({ ...value, modo })} tabs={['Teeth', 'Other areas'] as const} />

      {value.modo === 'Teeth' ? (
        <div className="flex w-full flex-col gap-3">
          <div className="flex w-full items-center justify-between gap-2">
            <FieldLabel>Select teeth</FieldLabel>
            <Tabs size="sm" aria-label="Dentition" value={value.denticion} onChange={(denticion) => onChange({ ...value, denticion })} tabs={['Permanent', 'Primary'] as const} />
          </div>
          <div className="flex w-full justify-center">
            <ArcadaAnatomica denticion={value.denticion} marcados={value.dientes} actual={null} onToggle={tocar} className="h-[300px]" />
          </div>
          <div className="flex min-h-8 w-full flex-wrap gap-2" aria-live="polite">
            {value.dientes.length
              ? value.dientes.map((d) => <Chip key={d} removeLabel={\`Remove tooth \${d}\`} onRemove={() => tocar(d)}>Tooth {d}</Chip>)
              : <span className="text-xs font-medium text-ink-faint">Tap one or more teeth on the arches.</span>}
          </div>
        </div>
      ) : (
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
          <SelectField
            label="Treatment area" placeholder="Select an area" options={OTRAS} value={value.tipo ?? undefined}
            onChange={(t) => onChange({ ...value, tipo: t as AreaRx['tipo'], valor: null })}
          />
          {opciones && (
            <SelectField
              label={value.tipo === 'Anatomical landmarks' ? 'Location' : value.tipo!} placeholder={\`Select \${value.tipo === 'Anatomical landmarks' ? 'a location' : value.tipo === 'Arch' ? 'an arch' : 'a quadrant'}\`}
              options={opciones} value={value.valor ?? undefined} buscable={value.tipo === 'Anatomical landmarks'}
              onChange={(valor) => onChange({ ...value, valor })}
            />
          )}
        </div>
      )}

      {tipoDe(value) === 'Mouth' && value.tipo !== 'Mouth' && (
        <p className="flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
          <CircleAlert className="mt-px size-4 shrink-0 text-ink" aria-hidden />
          With nothing selected, the condition is recorded for the whole mouth.
        </p>
      )}
    </div>
  )
}
`})))()}export{n,i as r,r as t};