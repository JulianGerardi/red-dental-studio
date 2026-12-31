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
  /* "Extraoral" e "intraoral" no están en el diccionario del navegador: los escribe así. */
  'extra oral': 'Extraoral', extraordinary: 'Extraoral', 'intra oral': 'Intraoral', 'intro oral': 'Intraoral',
}
/** "Vitals", "Go to periodontal", "Open dental". */
export function examenDicho(t: string): ExamenVoz | undefined {
  const nombre = t.replace(/^(go to|open|show) /, '')
  const examen = EXAMENES_ARMADOS.find((x) => x.toLowerCase() === nombre) ?? OTRO_NOMBRE[nombre]
  return examen && EXAMENES_VOZ.includes(examen) ? examen : undefined
}

const UNIDADES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
const DECENAS: Record<string, number> = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 }

/* Lo que el reconocedor suele oír en vez de un número: "finding tree" (clinical-mode.md, 2026-12-13, voz con acento). */
const SUENA: Record<string, string> = { won: 'one', wan: 'one', juan: 'one', to: 'two', too: 'two', tu: 'two', tree: 'three', free: 'three', for: 'four', fore: 'four', fife: 'five', sex: 'six', sick: 'six', ate: 'eight', aid: 'eight', eat: 'eight', nein: 'nine', night: 'nine' }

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
    const q = SUENA[p] ?? p
    const v = UNIDADES.includes(q) ? UNIDADES.indexOf(q) : DECENAS[q]
    if (v === undefined || v >= cabe || (cabe === 10 && v === 0)) return null
    total += v
    cabe = v >= 20 ? 10 : 0
  }
  return total
}

/* Reconocimiento por sonido (clinical-mode.md, 2026-12-14): con acento el navegador escribe otra palabra que suena
   parecido ("previous email", "mixed finding"). Lo oído se compara, por cómo suena, con lo que se puede decir en ese momento. */

/* Consonantes que se confunden entre sí: cambiar una por otra de su familia cuenta media falta, igual que una vocal de más o de menos. */
const FAMILIAS = ['bpfv', 'kg', 'sxj', 'mn', 'lr']
const cambio = (a: string, b: string) => (a === b ? 0 : FAMILIAS.some((f) => f.includes(a) && f.includes(b)) ? 0.5 : 1)
const suelta = (a: string) => (a === 'a' ? 0.5 : 1)
function distancia(a: string, b: string): number {
  let fila = [0]
  for (let j = 1; j <= b.length; j++) fila[j] = fila[j - 1]! + suelta(b[j - 1]!)
  for (let i = 1; i <= a.length; i++) {
    const nueva = [fila[0]! + suelta(a[i - 1]!)]
    for (let j = 1; j <= b.length; j++) nueva[j] = Math.min(fila[j]! + suelta(a[i - 1]!), nueva[j - 1]! + suelta(b[j - 1]!), fila[j - 1]! + cambio(a[i - 1]!, b[j - 1]!))
    fila = nueva
  }
  return fila[b.length]!
}
/* Cómo suena: las consonantes y, entre ellas, una "a" por cada tramo de vocales. "next emoji" y "next image" dan casi lo
   mismo; "swimming", lo mismo que "zoom in". */
function suena(t: string): string {
  return t.split(' ').map((p) => (/^\\d+$/.test(p) ? UNIDADES[Number(p)] ?? p : SUENA[p] ?? p)).join(' ')
    .replace(/ing(s?)\\b/g, 'in$1').replace(/ough\\b/g, 'af').replace(/gh/g, '').replace(/\\bkn/g, 'n').replace(/\\bwr/g, 'r').replace(/ph/g, 'f')
    .replace(/x/g, 'ks').replace(/tion|sion/g, 'xan').replace(/sh|ch/g, 'x').replace(/th/g, 't').replace(/ck/g, 'k').replace(/c(?=[eiy])/g, 's').replace(/[cq]/g, 'k')
    .replace(/g(?=[ei])/g, 'j').replace(/z/g, 's').replace(/d/g, 't').replace(/(?<=[^aeiout])et\\b/g, 't').replace(/(?<=[^aeiou ])e\\b/g, '')
    .replace(/[aeiouwhy]+/g, 'a').replace(/ /g, '').replace(/(.)\\1+/g, '$1')
}
/** Sin "please" ni "okay": la orden sola. */
export const sinRelleno = (t: string) => t.replace(/^(?:ok|okay|and|now|please|so) /, '').replace(/ please$/, '')

/* Cuántas faltas se perdonan según el largo. */
const perdon = (largo: number) => (largo < 7 ? 0.5 : largo < 10 ? 1 : largo < 14 ? 1.5 : 2.5)
/** De lo que se puede decir, lo único que suena como lo oído. Lo corto ("undo", "red") no se adivina: tiene que oírse tal cual. */
export function cual<T extends string>(t: string, lista: readonly T[]): T | undefined {
  const igual = lista.find((o) => limpiar(o) === t)
  if (igual) return igual
  const son = suena(t)
  const cerca = [...new Set(lista)].map((o) => { const s = suena(limpiar(o)); return { o, d: distancia(son, s), largo: Math.min(son.length, s.length) } })
    .filter((x) => x.largo >= 5 && x.d <= perdon(x.largo)).sort((x, y) => x.d - y.d)
  return cerca[0] && (!cerca[1] || cerca[1].d - cerca[0].d >= 0.5) ? cerca[0].o : undefined
}
/** Las que más se parecen a lo oído, sin decidir por nadie: se ofrecen cuando no se entendió (clinical-mode.md, 2026-12-30, cuando la voz falla). */
export function parecidas<T extends string>(t: string, lista: readonly T[], max = 2): T[] {
  const son = suena(t)
  return [...new Set(lista)].map((o) => { const s = suena(limpiar(o)); return { o, d: distancia(son, s) / Math.max(son.length, s.length, 1) } })
    .filter((x) => x.d <= 0.3).sort((a, b) => a.d - b.d).slice(0, max).map((x) => x.o)
}
/** "one", "two"… para armar las órdenes del momento ("go to finding three"). */
export const enLetras = (n: number) => UNIDADES[n] ?? String(n)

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
/* Cómo escribe el navegador las letras dichas solas: "C2" le llega "see two". Lo ambiguo no se adivina: "before" salió
   por D4 y E4, y "83" por A3 y D3 (clinical-mode.md, 2026-12-14, reconocimiento por sonido). */
const LETRA: Record<string, string> = {
  ay: 'a', hey: 'a', be: 'b', bee: 'b', see: 'c', sea: 'c', si: 'c', dee: 'd', de: 'd', the: 'd', he: 'e', ee: 'e',
  ef: 'f', eff: 'f', if: 'f', gee: 'g', jee: 'g', ji: 'g', age: 'h', aitch: 'h', each: 'h',
}
/** Un cuadro de la grilla: "F4". \`aprox\`: también con la letra escrita como suena. */
export function celda(t: string, aprox = false): { col: number; fila: number } | null {
  const m = t.match(/^([a-h])(?: |(?=\\d))(.+)$/) ?? (aprox ? t.match(/^([a-z]+) (.+)$/) : null)
  const letra = m ? (m[1]!.length === 1 ? m[1]! : LETRA[m[1]!]) : undefined
  const n = m ? numero(m[2]!) : null
  return letra && n && n <= FILAS ? { col: COLUMNAS.indexOf(letra.toUpperCase()), fila: n - 1 } : null
}
/* "Tooth" y lo que el navegador oye en su lugar. */
const DIENTE = /^(?:tooth|teeth|toot|tuth|truth|booth) (?:number )?(.+)$/
const CUADRANTES = ['Upper right', 'Upper left', 'Lower left', 'Lower right']
const ARCADAS: Record<string, string> = { maxillary: 'Maxillary', 'upper arch': 'Maxillary', mandibular: 'Mandibular', 'lower arch': 'Mandibular' }

/* Las otras áreas, por cómo se dicen. */
const OTRAS_AREAS: Record<string, [AreaRx['tipo'], string | null]> = Object.fromEntries<[AreaRx['tipo'], string | null]>([
  ...CUADRANTES.flatMap((c): [string, [AreaRx['tipo'], string]][] => [[c.toLowerCase(), ['Quadrant', c]], [\`\${c.toLowerCase()} quadrant\`, ['Quadrant', c]]]),
  ...Object.entries(ARCADAS).map(([k, v]): [string, [AreaRx['tipo'], string]] => [k, ['Arch', v]]),
  ...['mouth', 'entire mouth', 'whole mouth'].map((k): [string, [AreaRx['tipo'], null]] => [k, ['Mouth', null]]),
  ...LANDMARKS.map((l): [string, [AreaRx['tipo'], string]] => [limpiar(l), ['Anatomical landmarks', l]]),
])
/** El área de un finding de la placa, con las mismas opciones del paso Area (CON-2069). \`aprox\`: también por sonido; \`suelto\`: vale el número solo ("19"). */
export function areaRx(t: string, aprox = false, suelto = aprox): AreaRx | null {
  /* "Tooth eight" llega "Tuesday", también con voz nativa. */
  const diente = (aprox && t === 'tuesday' ? 'tooth eight' : t).match(DIENTE)
  /* "Tooth nineteen" llega "219", "2:19" o "to 19": el navegador oye "two" (medido, también con voz nativa). */
  const pegado = t.replace(/[: ]/g, '')
  const oido = aprox ? (/^\\d+$/.test(pegado) ? pegado.match(/^20?(\\d{1,2})$/) ?? (suelto ? pegado.match(/^(\\d{2})$/) : null) : t.match(/^(?:to|too|two|tu) (.+)$/)) : null
  if (diente || oido) {
    const n = numero((diente ?? oido)![1]!)
    return n && n <= 32 ? { ...AREA_RX_VACIA, dientes: [String(n)] } : null
  }
  const dicha = aprox ? cual(t, Object.keys(OTRAS_AREAS)) : t
  const otra = dicha ? OTRAS_AREAS[dicha] : undefined
  return otra ? { ...AREA_RX_VACIA, modo: 'Other areas', tipo: otra[0], valor: otra[1] } : null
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

/* Cada opción de la guía de descriptores, sola ("red") o con su fila ("bleeding absent"). */
const DESCRIPTORES = DESCRIPTOR_ROWS.flatMap((fila) => fila.options.flatMap((opcion) => {
  const corta = limpiar(opcion.split(' (')[0]!), d = { id: fila.id, rotulo: fila.label, opcion }
  return [{ dicho: corta, d }, { dicho: \`\${fila.label.toLowerCase()} \${corta}\`, d }]
}))
/** Una opción de la guía de descriptores. \`aprox\`: también por sonido. */
export function descriptor(t: string, aprox = false): { id: string; rotulo: string; opcion: string } | null {
  const dicho = aprox ? cual(t, DESCRIPTORES.map((x) => x.dicho)) : t
  return DESCRIPTORES.find((x) => x.dicho === dicho)?.d ?? null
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

/** "Soft palate and left hard palate", "two and three": las regiones nombradas, o null si alguna no existe. \`aprox\`: también por sonido. */
export function regionesDichas(t: string, lista: RegionVoz[], aprox = false): string[] | null {
  const nombres = lista.map((r) => r.nombre.toLowerCase())
  const partes = t.split(' and ').map((p) => p.replace(/^(the|region) /, '').trim())
  const halladas = partes.map((p) => { const nombre = aprox ? cual(p, nombres) : p; return lista.find((r) => r.nombre.toLowerCase() === nombre || r.n === numero(p))?.nombre })
  return halladas.every(Boolean) ? (halladas as string[]) : null
}
`})))()}export{n,i as r,r as t};