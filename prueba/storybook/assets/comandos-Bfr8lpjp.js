import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { AccionCondicion } from '../accionesCondicion'
import { DESCRIPTOR_ROWS, EXTRAORAL_REGIONS, INTRAORAL_REGIONS } from '../dental/data'
import { AREA_RX_VACIA, LANDMARKS, type AreaRx } from '../dental/AreaRadiografia'

/* Lo que entiende el modo voz: de la frase dicha a su significado, sin estado. Ver
   design-reference/figma/modulos/clinical-mode.md (2026-12-12). */

export type ExamenVoz = 'Radiographic' | 'Intraoral' | 'Extraoral'
export const EXAMENES_VOZ: ExamenVoz[] = ['Radiographic', 'Intraoral', 'Extraoral']

const UNIDADES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
const DECENAS: Record<string, number> = { twenty: 20, thirty: 30 }

export const limpiar = (t: string) => t.toLowerCase().replace(/[“”"’'!?…()]/g, '').replace(/[-/]/g, ' ').replace(/\\s+/g, ' ').trim()

/** Lo dicho, partido en órdenes: "One. Save" son dos. */
export const frases = (t: string) => t.split(/[.,;]+/).map(limpiar).filter(Boolean)

/** "nineteen", "twenty one" o "19". */
export function numero(t: string): number | null {
  if (/^\\d+$/.test(t)) return Number(t)
  const [a = '', b] = t.split(' ')
  if (b === undefined) return UNIDADES.includes(a) ? UNIDADES.indexOf(a) : DECENAS[a] ?? null
  const u = UNIDADES.indexOf(b)
  return DECENAS[a] && u > 0 && u < 10 ? DECENAS[a] + u : null
}

/** La grilla de la placa: columnas A–H, filas 1–5. */
export const COLUMNAS = 'ABCDEFGH'
export const FILAS = 5
export function celda(t: string): { col: number; fila: number } | null {
  const m = t.match(/^([a-h]) ?(.+)$/)
  const n = m ? numero(m[2]!) : null
  return m && n && n <= FILAS ? { col: COLUMNAS.indexOf(m[1]!.toUpperCase()), fila: n - 1 } : null
}

const CUADRANTES = ['Upper right', 'Upper left', 'Lower left', 'Lower right']
const ARCADAS: Record<string, string> = { maxillary: 'Maxillary', 'upper arch': 'Maxillary', mandibular: 'Mandibular', 'lower arch': 'Mandibular' }

/** El área de un finding de la placa, con las mismas opciones del paso Area (CON-2069). */
export function areaRx(t: string): AreaRx | null {
  const otra = (tipo: AreaRx['tipo'], valor: string | null): AreaRx => ({ ...AREA_RX_VACIA, modo: 'Other areas', tipo, valor })
  const diente = t.match(/^tooth (.+)$/)
  if (diente) {
    const n = numero(diente[1]!)
    return n && n <= 32 ? { ...AREA_RX_VACIA, dientes: [String(n)] } : null
  }
  const cuadrante = CUADRANTES.find((c) => c.toLowerCase() === t.replace(/ quadrant$/, ''))
  if (cuadrante) return otra('Quadrant', cuadrante)
  if (ARCADAS[t]) return otra('Arch', ARCADAS[t])
  if (['mouth', 'entire mouth', 'whole mouth'].includes(t)) return otra('Mouth', null)
  const referencia = LANDMARKS.find((l) => limpiar(l) === t)
  return referencia ? otra('Anatomical landmarks', referencia) : null
}

/* Los cambios de estado que la app deja hacer a mano (accionesCondicion); "In treatment" sale de aceptar un caso. */
const ESTADOS_DICHOS: [RegExp, AccionCondicion][] = [
  [/^(treated externally|externally treated)$/, 'externally-treated'], [/^treated$/, 'treated'],
  [/^(monitor|monitoring)$/, 'monitor'], [/^(refer|referred)$/, 'refer'], [/^(reactivate|active)$/, 'reactivate'],
  [/^no treatment( needed)?$/, 'no-treatment'], [/^patient declined$/, 'patient-declined'], [/^clinic declined$/, 'clinic-declined'],
]
export const FRASE_ACCION: Partial<Record<AccionCondicion, string>> = {
  treated: 'Mark as treated', monitor: 'Monitor', refer: 'Refer', reactivate: 'Reactivate', 'externally-treated': 'Treated externally',
  'no-treatment': 'No treatment needed', 'patient-declined': 'Patient declined', 'clinic-declined': 'Clinic declined',
}

/** "Mark as treated", "Change status to monitoring" o la acción sola. \`pedido\` es lo que vino después de "as". */
export function cambioEstado(t: string): { accion?: AccionCondicion; pedido: string } | null {
  const m = t.match(/^(?:change (?:the )?status to|set (?:the )?status to|mark (?:it |this )?as) ?(.*)$/)
  const pedido = m ? m[1]! : t
  const accion = ESTADOS_DICHOS.find(([re]) => re.test(pedido))?.[1]
  return m || accion ? { accion, pedido } : null
}

/** Una opción de la guía de descriptores: "red", o con su fila ("bleeding absent"). */
export function descriptor(t: string): { id: string; rotulo: string; opcion: string } | null {
  for (const fila of DESCRIPTOR_ROWS) {
    const opcion = fila.options.find((o) => { const corta = limpiar(o.split(' (')[0]!); return corta === t || \`\${fila.label.toLowerCase()} \${corta}\` === t })
    if (opcion) return { id: fila.id, rotulo: fila.label, opcion }
  }
  return null
}

/* Las regiones de cada gráfico, numeradas para decirlas, y dónde va su número (coordenadas del PNG). */
export type RegionVoz = { n: number; nombre: string; centros: [number, number][] }
const CENTROS: Record<string, [number, number][]> = {
  'Right hard palate': [[1000, 700]], 'Left hard palate': [[1290, 700]], 'Soft palate': [[1144, 920]],
  Scalp: [[1480, 290]], 'Right forehead': [[580, 440], [1380, 425]], 'Left forehead': [[1580, 425], [3637, 440]],
  'Right eye': [[1405, 548]], 'Left eye': [[1560, 548]],
  'Right posterior head': [[300, 520], [2850, 510]], 'Left posterior head': [[2640, 510], [3917, 520]],
}
const numerar = (nombres: readonly string[]): RegionVoz[] => nombres.map((nombre, i) => ({ n: i + 1, nombre, centros: CENTROS[nombre] ?? [] }))
export const REGIONES_VOZ: Record<Exclude<ExamenVoz, 'Radiographic'>, RegionVoz[]> = {
  Intraoral: numerar(INTRAORAL_REGIONS), Extraoral: numerar(EXTRAORAL_REGIONS),
}

/** "Soft palate and left hard palate", "two and three": las regiones nombradas, o null si alguna no existe. */
export function regionesDichas(t: string, lista: RegionVoz[]): string[] | null {
  const partes = t.split(' and ').map((p) => p.replace(/^(the|region) /, '').trim())
  const halladas = partes.map((p) => lista.find((r) => r.nombre.toLowerCase() === p || r.n === numero(p))?.nombre)
  return halladas.every(Boolean) ? (halladas as string[]) : null
}
`})))()}export{n,i as r,r as t};