import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { ProcedureOption, ProcedureScope } from './data'
import type { AreaElegida } from './seleccionChart'

/* New Condition como red.dev: cada examen con su lista de condiciones, cada una con sus áreas (los íconos de la derecha) y
   la regla que la valida contra las piezas elegidas. Ver design-reference/figma/modulos/clinical-mode.md (2026-11-28). */

/** Landmark: un Anatomical landmark de la placa (sólo Radiographic). */
export type AreaCondicion = 'Tooth' | 'Surface' | 'Quadrant' | 'Mouth' | 'Landmark'
export type Condicion = {
  nombre: string
  areas: AreaCondicion[]
  /** Lo que pide una pieza presente, como lo dice red.dev en "Does not apply". Sin regla, aplica siempre. */
  regla?: string
}

export const AREAS_CONDICION: AreaCondicion[] = ['Tooth', 'Surface', 'Quadrant', 'Mouth']

const NO_FINDINGS: Condicion = { nombre: 'No Findings', areas: [] }

export const CONDICIONES: Record<'Dental assessment' | 'Periodontal', Condicion[]> = {
  'Dental assessment': [
    { nombre: 'Dental caries-free', areas: [], regla: 'Caries-free' },
    { nombre: 'Permanent tooth', areas: ['Tooth'], regla: 'Permanent tooth (marker)' },
    { nombre: 'Subgingival dental calculus', areas: ['Tooth', 'Surface'], regla: 'Dental calculus' },
    { nombre: 'Periodontitis', areas: ['Tooth', 'Quadrant'], regla: 'Periodontitis (PD/CAL/BOP derived)' },
    { nombre: 'Necrosis of the pulp', areas: ['Tooth'], regla: 'Pulpal necrosis' },
    { nombre: 'Acquired absence of all teeth', areas: ['Mouth'], regla: 'Total acquired absence' },
    { nombre: 'Partial edentulism', areas: ['Mouth'], regla: 'Total acquired absence' },
    { nombre: 'Dental plaque on tooth', areas: ['Tooth', 'Surface'], regla: 'Dental plaque' },
    { nombre: 'Screw endosteal dental implant, two-piece', areas: ['Tooth'], regla: '2-piece endosteal implant' },
    { nombre: 'Nonrestorable carious tooth', areas: ['Tooth', 'Surface'], regla: 'Nonrestorable carious tooth' },
    { nombre: 'Localized moderate chronic periodontitis', areas: ['Tooth'], regla: 'Periodontitis (PD/CAL/BOP derived)' },
    { nombre: 'Enamel caries', areas: ['Tooth', 'Surface'], regla: 'Enamel caries' },
    { nombre: 'Dental caries', areas: ['Tooth', 'Surface'], regla: 'Buccal caries' },
    { nombre: 'Bleeding gums', areas: ['Tooth'], regla: 'Bleeding on probing' },
    NO_FINDINGS,
  ],
  Periodontal: [
    { nombre: 'Dental calculus', areas: ['Tooth', 'Surface'], regla: 'Dental calculus' },
    { nombre: 'Susceptible to caries', areas: [] },
    { nombre: 'Subgingival dental calculus', areas: ['Tooth', 'Surface'], regla: 'Dental calculus' },
    { nombre: 'Periodontitis', areas: ['Tooth', 'Quadrant'], regla: 'Periodontitis (PD/CAL/BOP derived)' },
    { nombre: 'Dental plaque on tooth', areas: ['Tooth', 'Surface'], regla: 'Dental plaque' },
    { nombre: 'Localized moderate chronic periodontitis', areas: ['Tooth'], regla: 'Periodontitis (PD/CAL/BOP derived)' },
    { nombre: 'Bleeding gums', areas: ['Tooth'], regla: 'Bleeding on probing' },
    NO_FINDINGS,
  ],
}

export const ICONO_AREA: Record<Exclude<AreaCondicion, 'Landmark'>, ProcedureScope> = { Tooth: 'Tooth', Surface: 'Surface', Quadrant: 'Quadrant', Mouth: 'Arch' }

/* Radiographic: las condiciones que se marcan sobre una placa. Mock: las dos de red.dev (Impacted tooth, Ameloblastoma of jaw)
   y las de los findings de ejemplo, más las de Dental assessment que se ven en una radiografía (clinical-mode.md, 2026-11-30). */
export const CONDICIONES_RX: Condicion[] = [
  { nombre: 'Impacted tooth', areas: ['Tooth'] },
  { nombre: 'Periapical radiolucency', areas: ['Tooth'] },
  { nombre: 'Periapical lesion', areas: ['Tooth'] },
  { nombre: 'Widened periodontal ligament space', areas: ['Tooth'] },
  { nombre: 'Retained root fragment', areas: ['Tooth'] },
  { nombre: 'Interproximal caries', areas: ['Tooth', 'Surface'] },
  { nombre: 'Horizontal bone loss', areas: ['Tooth', 'Quadrant'] },
  { nombre: 'Subgingival dental calculus', areas: ['Tooth', 'Surface'], regla: 'Dental calculus' },
  { nombre: 'Periodontitis', areas: ['Tooth', 'Quadrant'], regla: 'Periodontitis (PD/CAL/BOP derived)' },
  { nombre: 'Partial edentulism', areas: ['Mouth'], regla: 'Total acquired absence' },
  { nombre: 'Ameloblastoma of jaw', areas: ['Landmark'] },
  { nombre: 'Odontogenic cyst', areas: ['Tooth', 'Landmark'] },
  { nombre: 'Sinus mucosal thickening', areas: ['Landmark'] },
  NO_FINDINGS,
]

/** "Does not apply" de una condición: la primera pieza elegida que falta. Sin piezas elegidas no se valida. */
export function motivoCondicion(c: Condicion, area: AreaElegida, ausentes: number[]): string | null {
  if (!c.regla) return null
  const falta = area.piezas.find((p) => ausentes.includes(p))
  return falta ? \`Tooth \${falta}: \${c.regla} requires a present tooth (slot missing).\` : null
}

/** "Does not apply" de un procedimiento por pieza o superficie sobre una pieza ausente. */
export function motivoProcedimiento(p: ProcedureOption, area: AreaElegida, ausentes: number[]): string | null {
  if (p.area !== 'Tooth' && p.area !== 'Surface') return null
  const falta = area.piezas.find((x) => ausentes.includes(x))
  return falta ? \`Tooth \${falta}: \${p.label} requires a present tooth (slot missing).\` : null
}

/** Si lo elegido en el chart no es lo que pide el área del procedimiento: el Validation warning de Next Step. */
export function areaNoCoincide(p: ProcedureOption, area: AreaElegida): boolean {
  if (p.area === 'Mouth') return false
  if (p.area === 'Arch') return area.grupo !== 'upper' && area.grupo !== 'lower'
  if (p.area === 'Quadrant') return !area.grupo?.startsWith('q')
  return area.piezas.length === 0
}
`})))()}export{n,i as r,r as t};