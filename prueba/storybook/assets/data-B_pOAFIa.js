import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { MAXILLARY, MANDIBULAR } from '@/data/odontogram'
import type { EstimadoProcedimiento } from '@/data/estimaciones'

/* Vocabulario compartido por DentAssmt, Intra Oral y Extra Oral. Ver
   design-reference/figma/modulos/clinical-mode.md. */

export type FindingStatus =
  | 'Active' | 'Monitoring' | 'In treatment' | 'Treated' | 'Externally treated'
  | 'No treatment needed' | 'Patient declined' | 'Clinic declined' | 'Discarded' | 'Referred'

const GREEN = { badge: 'bg-dash-ok-bg text-dash-ok-fg', rail: 'border-l-dash-ok-fg', dot: 'bg-dash-ok-fg', text: 'text-dash-ok-fg', good: true }
const BLUE = { badge: 'bg-dash-count-bg text-dash-blue', rail: 'border-l-dash-blue', dot: 'bg-dash-blue', text: 'text-dash-blue', good: true }
const RED = { badge: 'bg-[#fef2f2] text-field-error', rail: 'border-l-field-error', dot: 'bg-field-error', text: 'text-field-error', good: false }
const PURPLE = { badge: 'bg-purple-bg text-purple-fg', rail: 'border-l-purple-fg', dot: 'bg-purple-fg', text: 'text-purple-fg', good: false }
const AMBER = { badge: 'bg-warn-bg text-warn-fg', rail: 'border-l-warn-fg', dot: 'bg-warn-fg', text: 'text-warn-fg', good: false }

export const STATUS_STYLE: Record<FindingStatus, { badge: string; rail: string; dot: string; text: string; good: boolean }> = {
  Active: GREEN, Monitoring: AMBER, 'In treatment': BLUE, Treated: GREEN, 'Externally treated': GREEN,
  'No treatment needed': RED, 'Patient declined': RED, 'Clinic declined': RED, Discarded: RED, Referred: PURPLE,
}

/* Las categorías y el catálogo como en la app real (red.dev, New Procedure): cada procedimiento con su área de tratamiento,
   que es lo que filtra el embudo y lo que muestra el chip debajo de la descripción. */
export const PROCEDURE_GROUPS = [
  'All', 'Adjunctive service', 'Cosmetic & aesthetic services', 'Diagnostic services', 'Endodontic services', 'Implant services',
  'Maxillofacial prosthetics', 'Oral and maxillofacial surgery', 'Orthodontic services', 'Periodontal services', 'Preventive services',
  'Prosthodontics, fixed', 'Prosthodontics, removable', 'Restorative services',
] as const
export type ProcedureFilter = (typeof PROCEDURE_GROUPS)[number]
export type ProcedureGroup = Exclude<ProcedureFilter, 'All'>
export type ProcedureScope = 'Tooth' | 'Surface' | 'Quadrant' | 'Arch'
export const SCOPES: ProcedureScope[] = ['Tooth', 'Surface', 'Quadrant', 'Arch']
export const TREATMENT_AREAS = ['Arch', 'Mouth', 'Quadrant', 'Surface', 'Tooth'] as const
export type TreatmentArea = (typeof TREATMENT_AREAS)[number]
export type ProcedureOption = { code: string; label: string; group: ProcedureGroup; area: TreatmentArea }

export const PROCEDURES: ProcedureOption[] = [
  { code: 'D0120', label: 'Periodic oral evaluation – established patient', group: 'Diagnostic services', area: 'Mouth' },
  { code: 'D0140', label: 'Limited oral evaluation – problem focused', group: 'Diagnostic services', area: 'Mouth' },
  { code: 'D0150', label: 'Comprehensive oral evaluation – new or established patient', group: 'Diagnostic services', area: 'Mouth' },
  { code: 'D0180', label: 'Comprehensive periodontal evaluation – new or established patient', group: 'Diagnostic services', area: 'Mouth' },
  { code: 'D0220', label: 'Intraoral – periapical first radiographic image', group: 'Diagnostic services', area: 'Tooth' },
  { code: 'D1110', label: 'Prophylaxis – adult', group: 'Preventive services', area: 'Mouth' },
  { code: 'D1206', label: 'Topical application of fluoride varnish', group: 'Preventive services', area: 'Mouth' },
  { code: 'D1351', label: 'Sealant – per tooth', group: 'Preventive services', area: 'Tooth' },
  { code: 'D2140', label: 'Amalgam – one surface, primary or permanent', group: 'Restorative services', area: 'Surface' },
  { code: 'D2330', label: 'Resin-based composite – one surface, anterior', group: 'Restorative services', area: 'Surface' },
  { code: 'D2390', label: 'Resin-based composite crown, anterior', group: 'Restorative services', area: 'Tooth' },
  { code: 'D2720', label: 'Crown – resin with high noble metal', group: 'Restorative services', area: 'Tooth' },
  { code: 'D2740', label: 'Crown – porcelain/ceramic', group: 'Restorative services', area: 'Tooth' },
  { code: 'D3310', label: 'Endodontic therapy, anterior tooth', group: 'Endodontic services', area: 'Tooth' },
  { code: 'D3330', label: 'Endodontic therapy, molar tooth', group: 'Endodontic services', area: 'Tooth' },
  { code: 'D4341', label: 'Periodontal scaling and root planing – four or more teeth per quadrant', group: 'Periodontal services', area: 'Quadrant' },
  { code: 'D4910', label: 'Periodontal maintenance', group: 'Periodontal services', area: 'Mouth' },
  { code: 'D5110', label: 'Complete denture – maxillary', group: 'Prosthodontics, removable', area: 'Arch' },
  { code: 'D5986', label: 'Fluoride gel carrier', group: 'Maxillofacial prosthetics', area: 'Arch' },
  { code: 'D6010', label: 'Surgical placement of implant body: endosteal implant', group: 'Implant services', area: 'Tooth' },
  { code: 'D6750', label: 'Retainer crown – porcelain fused to high noble metal', group: 'Prosthodontics, fixed', area: 'Tooth' },
  { code: 'D7140', label: 'Extraction, erupted tooth or exposed root', group: 'Oral and maxillofacial surgery', area: 'Tooth' },
  { code: 'D7240', label: 'Removal of impacted tooth – completely bony', group: 'Oral and maxillofacial surgery', area: 'Tooth' },
  { code: 'D8080', label: 'Comprehensive orthodontic treatment of the adolescent dentition', group: 'Orthodontic services', area: 'Mouth' },
  { code: 'D9110', label: 'Palliative treatment of dental pain – per visit', group: 'Adjunctive service', area: 'Mouth' },
  { code: 'D9972', label: 'External bleaching – per arch', group: 'Cosmetic & aesthetic services', area: 'Arch' },
]

export const DIAGNOSES = [
  'Chronic enamel dental caries', 'Acute gingival inflammation', 'Chronic gingival inflammation',
  'Periodic tooth sensitivity', 'Moderate plaque accumulation', 'Localized periodontal pocketing',
  'Severe root surface decay', 'Frequent enamel erosion',
]

/* Código ICD-10-CM de cada hallazgo del chart, para el paso Link to diagnosis de New Procedure: ahí se muestran los
   diagnósticos por código y superficie, no por nombre (Julián, 2026-10-06). */
export const CODIGO_DIAGNOSTICO: Record<string, string> = {
  'chronic enamel dental caries': 'K02.51',
  'acute gingival inflammation': 'K05.00',
  'chronic gingival inflammation': 'K05.10',
  'periodic tooth sensitivity': 'K03.89',
  'moderate plaque accumulation': 'K03.6',
  'localized periodontal pocketing': 'K05.31',
  'severe root surface decay': 'K02.7',
  'frequent enamel erosion': 'K03.2',
  'oral candidiasis': 'B37.0',
}
export const codigoDiagnostico = (condicion: string) => CODIGO_DIAGNOSTICO[condicion.toLowerCase()] ?? 'K08.9'

export const PROVIDERS = ['Elena Martinez', 'Emily Chen', 'Daniel Anderson', 'Sarah Stone']

export type Finding = {
  id: string
  area: string
  condition: string
  descriptor: string
  date: string
  status: FindingStatus
  tooth: number | null
  provider: string
  surfaces: string[]
  notes: string
  /** Ids de los hallazgos del chart que este procedimiento resuelve. */
  linked: string[]
  diagnoses: string[]
  /** El examen donde se cargó, con el nombre de la Problem List (Dental Assessment, Intraoral…). */
  examen?: string
  /** La fila de la Problem List que es este hallazgo: de ahí salen sus procedimientos, caso y derivaciones. */
  problema?: string
  /** De qué botón se cargó (Add Procedure o Add Condition): sólo una condition lleva la guía visual de descriptores. */
  kind?: 'procedure' | 'condition'
  /** La guía visual de descriptores: una opción por fila, por id de fila. \`descriptor\` sigue siendo el texto que se ve
     en la card -lo elegido acá, unido con coma-, para no duplicar esa lectura en todos lados. */
  descriptors?: Record<string, string>
  /** Lo que cuesta el procedimiento, en dólares: lo muestra Edit Procedure (Figma 5294:85084) cuando existe. */
  fee?: number
  /** El área de tratamiento con que se guardó: tipo y valor (CON-3700, \`findings.specs\`). null: sin área. Si falta, la
     deduce \`areaDeTratamiento\`. */
  treatmentArea?: AreaTratamiento | null
  /** El estimado del seguro que se editó en Edit Procedure › Estimate (CON-4211). Sin esto, se calcula solo. */
  estimado?: EstimadoProcedimiento
  /** Radiographic: el punto marcado sobre una placa, en % del ancho y del alto de la imagen. */
  radiografia?: { estudio: string; placa: string; x: number; y: number }
  /** Radiographic: un finding del estudio entero, sin punto (No Findings). */
  estudioRx?: string
}

/* El área de tratamiento de un finding o procedimiento (CON-3700): el tipo -Tooth, Range, Quadrant, Arch, Mouth, o la
   ubicación de Intraoral/Extraoral (en el backend, un único INTRA_EXTRA_ORAL)- y su valor: el diente, el cuadrante
   ("Upper Left", código 20), la arcada ("Maxillary", 01), las regiones marcadas en el gráfico. Cada tipo tiene su ícono
   (\`IconoArea\`). */
export type TipoArea = 'Tooth' | 'Range' | 'Quadrant' | 'Arch' | 'Mouth' | 'Intraoral' | 'Extraoral'
export type AreaTratamiento = { tipo: TipoArea; valor: string }
export const NOMBRE_AREA: Record<TipoArea, string> = {
  Tooth: 'Tooth', Range: 'Range', Quadrant: 'Quadrant', Arch: 'Arch', Mouth: 'Mouth', Intraoral: 'Intraoral', Extraoral: 'Extraoral',
}

/** El área de un finding: la que se guardó o, en lo cargado antes de guardarla, la que se deduce del diente o del examen. */
export function areaDeTratamiento(f: Pick<Finding, 'treatmentArea' | 'tooth' | 'examen' | 'area'>): AreaTratamiento | null {
  if (f.treatmentArea !== undefined) return f.treatmentArea
  if (f.tooth !== null) return { tipo: 'Tooth', valor: String(f.tooth) }
  if (f.examen === 'Extraoral') return { tipo: 'Extraoral', valor: f.area }
  if (f.examen === 'Intraoral') return { tipo: 'Intraoral', valor: f.area }
  return null
}

const titulo = (t: string) => t.replace(/\\b\\w/g, (c) => c.toUpperCase())

/** El área que guarda Add Procedure / Add Condition según el alcance elegido: diente (con o sin superficies), cuadrante,
   arcada, o la boca entera si se quitó el área seleccionada. */
export function areaDeAlcance(scope: ProcedureScope, area: string, tooth: number | null): AreaTratamiento {
  if ((scope === 'Tooth' || scope === 'Surface') && tooth !== null) return { tipo: 'Tooth', valor: String(tooth) }
  if (area === 'Full mouth') return { tipo: 'Mouth', valor: 'Entire oral cavity' }
  if (scope === 'Arch') return { tipo: 'Arch', valor: /upper/i.test(area) ? 'Maxillary' : 'Mandibular' }
  return { tipo: 'Quadrant', valor: titulo(area) }
}

/* La guía visual de descriptores de una condition: una fila por atributo, con sus opciones como píldoras de una sola
   elección, ninguna obligatoria. Doce filas, tomadas de la app real (red.dev, Extraoral e Intraoral, New Condition
   paso 2 "Select descriptors") -no del Figma *Platform Design* 5294:107675, que traía otro set (Borders, Attachment,
   Depth, Color x2...): esta es la que usa la pantalla real, igual en los dos exámenes (Julián, grabación de pantalla,
   2026-10-24). Pendiente confirmar si también es la de Radiography/Dental Assessment. */
export type DescriptorRow = { id: string; label: string; options: string[] }
export const DESCRIPTOR_ROWS: DescriptorRow[] = [
  { id: 'quantity', label: 'Quantity', options: ['Solitary', 'Multiple diffuse', 'Multiple coalescing'] },
  { id: 'symmetry', label: 'Symmetry', options: ['Unilateral', 'Bilateral'] },
  { id: 'size', label: 'Size', options: ['Small (e.g., 0.5 cm)', 'Medium (e.g., 1-2 cm)', 'Large (e.g., >2 cm)'] },
  { id: 'shape', label: 'Shape', options: ['Round', 'Oval', 'Irregular', 'Linear'] },
  { id: 'borders', label: 'Borders', options: ['Well demarcated', 'Poorly defined', 'Raised', 'Flat'] },
  { id: 'colors', label: 'Colors', options: ['Red', 'Pale', 'Pink', 'White', 'Gray', 'Blue', 'Brown', 'Black', 'Yellow'] },
  { id: 'surface', label: 'Surface', options: ['Smooth', 'Rough', 'Papillated', 'Ulcerated', 'Hairy'] },
  { id: 'consistency', label: 'Consistency', options: ['Hard', 'Soft', 'Firm', 'Fluctuant', 'Indurated'] },
  { id: 'mobility', label: 'Mobility', options: ['Fixed', 'Movable'] },
  { id: 'pain', label: 'Pain', options: ['Painful', 'Painless'] },
  { id: 'bleeding', label: 'Bleeding', options: ['Present', 'Absent'] },
  { id: 'exudate', label: 'Exudate', options: ['Absent', 'Serous', 'Purulent', 'Bloody'] },
]

/* Extra Oral: regiones de la cabeza, no dientes -el área se elige clickeando el gráfico, de a una o varias a la vez.
   Confirmado en grabaciones de pantalla de red.dev (Julián, 2026-10-24); seguro hay más de las siete que aparecieron
   ahí -quedan pendientes hasta verlas-. Mismo catálogo e interacción que Intraoral, pero con otro gráfico. */
export const EXTRAORAL_REGIONS = [
  'Scalp', 'Right forehead', 'Left forehead', 'Right eye', 'Left eye', 'Right posterior head', 'Left posterior head',
] as const
export type ExtraOralRegion = (typeof EXTRAORAL_REGIONS)[number]

/* Intra Oral: sólo las zonas con nombre confirmado (CON-882 da "Right Hard Palate, Right Middle Dorsal Tongue, etc."; el
   Figma usa "Soft palate", "Upper arch", "Lower lip"); el resto de las zonas del gráfico espera su lista, no se inventa. */
export const INTRAORAL_REGIONS = ['Right hard palate', 'Left hard palate', 'Soft palate'] as const
export type IntraOralRegion = (typeof INTRAORAL_REGIONS)[number]

/* El catálogo de "New condition" en Extraoral/Intraoral es propio, no el de procedimientos (D-codes): condiciones
   morfológicas con su búsqueda y filtro aparte. Sólo estas tres aparecieron en las grabaciones; el buscador de la app
   real sugiere que hay más -no se inventan sin verlas-. */
export type RegionCondition = { code: string; label: string; group: string }
export const REGION_CONDITIONS: RegionCondition[] = [
  { code: 'atrophy', label: 'Atrophy', group: 'morphologic abnormality' },
  { code: 'blister', label: 'Blister', group: 'morphologic abnormality' },
  { code: 'abscess', label: 'Abscess', group: 'morphologic abnormality' },
]

/* Existing: algo que el paciente ya tiene hecho (una condition ya hecha); Planned: lo que se va a hacer. En Existing sólo
   aparecen los procedimientos que quedan en la boca (restauraciones, endodoncias, implantes y prótesis). */
export type ProcedureStatus = 'Existing' | 'Planned'
export const PROCEDURE_STATUSES: ProcedureStatus[] = ['Existing', 'Planned']
export const EXISTING_GROUPS: ProcedureGroup[] = ['Restorative services', 'Endodontic services', 'Implant services', 'Prosthodontics, fixed', 'Prosthodontics, removable']

/* Numeración universal 1-32, ya la tiene odontogram.ts -mismo esquema
   (1-16 maxilar, 32-17 mandibular)-, se reusa en vez de duplicarla. */
export const UPPER_TEETH = MAXILLARY
export const LOWER_TEETH = MANDIBULAR

export function neighbours(tooth: number) {
  const lo = tooth <= 16 ? 1 : 17
  const hi = tooth <= 16 ? 16 : 32
  const start = Math.min(Math.max(tooth - 1, lo), hi - 2)
  return [start, start + 1, start + 2]
}

export function quadrantTeeth(tooth: number) {
  const start = Math.floor((tooth - 1) / 8) * 8 + 1
  return Array.from({ length: 8 }, (_, i) => start + i)
}
`})))()}export{n,i as r,r as t};