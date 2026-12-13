import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { AccionCondicion } from '../accionesCondicion'
import { DESCRIPTOR_ROWS, EXTRAORAL_REGIONS, INTRAORAL_REGIONS } from '../dental/data'
import { AREA_RX_VACIA, LANDMARKS, type AreaRx } from '../dental/AreaRadiografia'

/* Lo que entiende el modo voz: de la frase dicha a su significado, sin estado. Ver
   design-reference/figma/modulos/clinical-mode.md (2026-12-12). */

/* Todos los exámenes de Clinical Mode, en el orden de la botonera (clinical-mode.md, 2026-12-13). */
const EXAMENES_ARMADOS = ['Vitals', 'ROS', 'Physical', 'Extraoral', 'Intraoral', 'Dental assessment', 'Periodontal', 'Radiographic'] as const
export type ExamenVoz = (typeof EXAMENES_ARMADOS)[number]
/* Julián (2026-12-13): el modo voz va sólo en estos tres. Los otros cinco quedan armados y apagados: se prenden sumándolos acá (clinical-mode.md). */
export const EXAMENES_VOZ: readonly ExamenVoz[] = ['Extraoral', 'Intraoral', 'Radiographic']
/** Con Dental assessment o Periodontal prendidos el examen de atrás no se dibuja: la librería del odontograma no admite dos. */
export const VOZ_CON_ODONTOGRAMA = EXAMENES_VOZ.some((x) => x === 'Dental assessment' || x === 'Periodontal')
const OTRO_NOMBRE: Record<string, ExamenVoz> = {
  'review of systems': 'ROS', 'physical exam': 'Physical', dental: 'Dental assessment', perio: 'Periodontal', radiography: 'Radiographic',
}
/** "Vitals", "Go to periodontal", "Open dental". */
export function examenDicho(t: string): ExamenVoz | undefined {
  const nombre = t.replace(/^(go to|open|show) /, '')
  const examen = EXAMENES_ARMADOS.find((x) => x.toLowerCase() === nombre) ?? OTRO_NOMBRE[nombre]
  return examen && EXAMENES_VOZ.includes(examen) ? examen : undefined
}

const UNIDADES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
const DECENAS: Record<string, number> = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 }

export const limpiar = (t: string) => t.toLowerCase().replace(/[“”"’'!?…()°]/g, '').replace(/[-/]/g, ' ').replace(/\\s+/g, ' ').trim()

/** Lo dicho, partido en órdenes: "One. Save" son dos; el punto de "98.6" no corta. */
export const frases = (t: string) => t.split(/[,;]+|\\.(?!\\d)/).map(limpiar).filter(Boolean)

/** "nineteen", "twenty one", "one hundred twenty" o "19". */
export function numero(t: string): number | null {
  if (/^\\d+$/.test(t)) return Number(t)
  /* \`cabe\`: lo más grande que puede venir ahora (después de "twenty", una unidad; después de una unidad, nada). */
  let total = 0, cabe = 100
  for (const p of t.split(' ')) {
    if (p === 'hundred' && total > 0 && total < 10 && cabe === 0) { total *= 100; cabe = 100; continue }
    const v = UNIDADES.includes(p) ? UNIDADES.indexOf(p) : DECENAS[p]
    if (v === undefined || v >= cabe || (cabe === 10 && v === 0)) return null
    total += v
    cabe = v >= 20 ? 10 : 0
  }
  return total
}

/** Un valor con decimales: "98.6" o "ninety eight point six". */
export function cifra(t: string): number | null {
  if (/^\\d+(\\.\\d+)?$/.test(t)) return Number(t)
  const [a = '', b] = t.split(' point ')
  const n = numero(a), d = b === undefined ? 0 : numero(b)
  return n === null || d === null || d > 9 ? null : n + d / 10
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
export const REGIONES_VOZ: Record<'Intraoral' | 'Extraoral', RegionVoz[]> = {
  Intraoral: numerar(INTRAORAL_REGIONS), Extraoral: numerar(EXTRAORAL_REGIONS),
}

/** "Soft palate and left hard palate", "two and three": las regiones nombradas, o null si alguna no existe. */
export function regionesDichas(t: string, lista: RegionVoz[]): string[] | null {
  const partes = t.split(' and ').map((p) => p.replace(/^(the|region) /, '').trim())
  const halladas = partes.map((p) => lista.find((r) => r.nombre.toLowerCase() === p || r.n === numero(p))?.nombre)
  return halladas.every(Boolean) ? (halladas as string[]) : null
}
`})))()}export{n,i as r,r as t};