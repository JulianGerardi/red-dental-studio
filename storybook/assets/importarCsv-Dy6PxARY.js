import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`/* Importar un CSV (CON-4325): leer el archivo, rechazarlo si no cumple y validar sus filas. No sabe qué se importa: cada
   importación trae sus columnas y sus reglas. La pantalla es components/import/ImportCsv (settings-billing.md, 2026-12-30). */

/** Los valores de una fila por la \`clave\` de su columna, tal como se escribieron. */
export type Valores = Record<string, string>
export type ColumnaCsv = {
  clave: string
  /** El encabezado del archivo: la columna se busca por su nombre, no por su posición. */
  encabezado: string
  obligatoria: boolean
  /** Qué acepta, para la tabla del formato. */
  regla: string
  ejemplo: string
}
export type FilaCsv = {
  /** La fila del archivo original, contando el encabezado: no cambia al quitar otras. */
  n: number
  valores: Valores
  /** Tiene más campos que el encabezado, o le falta uno obligatorio. Se va al corregirla. */
  malArmada?: boolean
}
export type ErrorFila = { /** La columna que falla; sin ella, la fila entera. */ clave?: string; texto: string }

export type ReglasCsv = {
  columnas: ColumnaCsv[]
  /** Deja los valores como se comparan (el código en mayúsculas). */
  normalizar?: (v: Valores) => Valores
  /** Los errores de una fila, a lo sumo uno por columna. */
  validar: (v: Valores) => ErrorFila[]
  /** La columna que no se puede repetir en el archivo. */
  unica?: { clave: string; texto: string }
}

export const TOPE_BYTES = 1024 * 1024
export const TOPE_FILAS = 2000

/* Los mensajes comunes de CON-4325, tal cual. */
export const SIN_ARCHIVO = 'Select a CSV file to import.'
export const SIN_FILAS = 'There are no rows left to import.'
export const FALLA_VALIDAR = 'Unable to validate the file. Try again.'
export const FALLA_APLICAR = 'Unable to complete the import. Try again.'
const NO_ES_CSV = 'Invalid file format. Select a CSV file.'
const MUY_PESADO = 'The file must be smaller than 1 MB.'
const MUCHAS_FILAS = 'The file cannot contain more than 2,000 rows.'
const PUNTO_Y_COMA = 'The file uses semicolons as separators. Save it as a comma-separated CSV and upload it again.'
const ILEGIBLE = 'Unable to read the file. Check its format and upload it again.'
const VACIO = 'The file contains no data to import.'
export const filasConError = (n: number) => (n === 1 ? '1 row contains errors. Correct or remove it to continue.' : \`\${n.toLocaleString('en-US')} rows contain errors. Correct or remove them to continue.\`)

const faltanColumnas = (nombres: string[]) => {
  const lista = new Intl.ListFormat('en').format(nombres.map((n) => \`"\${n}"\`))
  return nombres.length === 1
    ? \`The required column \${lista} is missing. Download the template and use its column headers.\`
    : \`The required columns \${lista} are missing. Download the template and use its column headers.\`
}

/** Las filas y celdas de un CSV, con comillas, comas y saltos adentro de una celda; null si una comilla no cierra. */
export function partirCsv(texto: string): string[][] | null {
  const filas: string[][] = []
  let fila: string[] = []
  let celda = ''
  let comillas = false
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i]
    if (comillas) {
      if (c !== '"') celda += c
      else if (texto[i + 1] === '"') { celda += '"'; i++ } else comillas = false
    } else if (c === '"' && !celda.trim()) { comillas = true; celda = '' }
    else if (c === ',') { fila.push(celda.trim()); celda = '' }
    else if (c === '\\n' || c === '\\r') {
      if (c === '\\r' && texto[i + 1] === '\\n') i++
      filas.push([...fila, celda.trim()]); fila = []; celda = ''
    } else celda += c
  }
  if (comillas) return null
  if (celda || fila.length) filas.push([...fila, celda.trim()])
  return filas
}

/* UTF-8 (con o sin la marca invisible de Excel) y, si no lo es, el CSV común de Excel en Windows. */
function decodificar(bytes: ArrayBuffer) {
  try { return new TextDecoder('utf-8', { fatal: true }).decode(bytes) } catch { return new TextDecoder('windows-1252').decode(bytes) }
}

const mismo = (a: string, b: string) => a.toLowerCase() === b.toLowerCase()

/** Lee el archivo y lo rechaza entero si no cumple el formato; si cumple, sus filas con datos. */
export async function abrirCsv(archivo: File, columnas: ColumnaCsv[]): Promise<{ error: string } | { filas: FilaCsv[] }> {
  if (!/\\.csv$/i.test(archivo.name)) return { error: NO_ES_CSV }
  if (archivo.size >= TOPE_BYTES) return { error: MUY_PESADO }
  let texto: string
  try { texto = decodificar(await archivo.arrayBuffer()) } catch { return { error: ILEGIBLE } }
  const todas = texto.includes('\\0') ? null : partirCsv(texto)
  if (!todas) return { error: ILEGIBLE }

  const conDatos = todas.map((campos, i) => ({ campos, n: i + 1 })).filter((f) => f.campos.some(Boolean))
  const [cabecera, ...datos] = conDatos
  if (!cabecera) return { error: VACIO }
  const titulos = cabecera.campos
  const lugar = (c: ColumnaCsv) => titulos.findIndex((t) => mismo(t, c.encabezado))
  const conPuntoYComa = titulos.join(',').replaceAll('"', '').split(';').map((t) => t.trim())
  if (conPuntoYComa.length > 1 && columnas.some((c) => lugar(c) < 0 && conPuntoYComa.some((t) => mismo(t, c.encabezado)))) return { error: PUNTO_Y_COMA }
  const faltan = columnas.filter((c) => c.obligatoria && lugar(c) < 0)
  if (faltan.length) return { error: faltanColumnas(faltan.map((c) => c.encabezado)) }
  const repetida = columnas.find((c) => titulos.filter((t) => mismo(t, c.encabezado)).length > 1)
  if (repetida) return { error: \`The column "\${repetida.encabezado}" appears more than once. Include each required column only once.\` }
  if (!datos.length) return { error: VACIO }
  if (datos.length > TOPE_FILAS) return { error: MUCHAS_FILAS }

  return {
    filas: datos.map(({ campos, n }) => {
      /* Con campos de más (un "1,250.00" sin comillas) no se sabe cuál es cuál: queda sólo el primero y el resto se completa. */
      const sobran = campos.slice(titulos.length).some(Boolean)
      const falta = columnas.some((c) => c.obligatoria && lugar(c) >= campos.length)
      const valores = Object.fromEntries(columnas.map((c) => [c.clave, (sobran && lugar(c) > 0 ? '' : campos[lugar(c)]) ?? '']))
      return { n, valores, ...((sobran || falta) && { malArmada: true }) }
    }),
  }
}

/** Los valores como se comparan: sin espacios alrededor y con lo que normaliza la importación. */
export const normalizar = (v: Valores, r: ReglasCsv) => {
  const limpios = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, x.trim()]))
  return r.normalizar?.(limpios) ?? limpios
}

/** Todos los errores de cada fila, por su número. Lo repetido marca a todas las involucradas. */
export function validarFilas(filas: FilaCsv[], r: ReglasCsv): Map<number, ErrorFila[]> {
  const valores = filas.map((f) => normalizar(f.valores, r))
  const veces = new Map<string, number>()
  const { unica } = r
  if (unica) for (const v of valores) { const x = v[unica.clave]; if (x) veces.set(x, (veces.get(x) ?? 0) + 1) }
  return new Map(filas.map((f, i) => {
    const v = valores[i]!
    const propios = r.validar(v)
    /* Mal armada: lo vacío ya lo dice el mensaje de la fila; quedan los errores de lo que sí trae. */
    const errores = f.malArmada ? propios.filter((e) => e.clave && v[e.clave]) : propios
    const repetido = unica && (veces.get(v[unica.clave] ?? '') ?? 0) > 1 && !errores.some((e) => e.clave === unica.clave)
    return [f.n, [
      ...(f.malArmada ? [{ texto: \`Row \${f.n}: Invalid row format. Complete the values or remove the row.\` }] : []),
      ...(repetido ? [{ clave: unica.clave, texto: unica.texto }] : []),
      ...errores,
    ]]
  }))
}

/** Baja la plantilla: sólo los encabezados, para que nadie importe por error una fila de ejemplo. */
export function bajarPlantilla(nombre: string, columnas: ColumnaCsv[]) {
  const url = URL.createObjectURL(new Blob([\`\${columnas.map((c) => c.encabezado).join(',')}\\r\\n\`], { type: 'text/csv' }))
  Object.assign(document.createElement('a'), { href: url, download: nombre }).click()
  URL.revokeObjectURL(url)
}
`})))()}export{n,i as r,r as t};