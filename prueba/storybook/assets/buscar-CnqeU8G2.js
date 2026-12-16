import{n as e}from"./rolldown-runtime-DkW27tQK.js";var t;function n(){return(n=e((()=>{t=`import { componentes, comentarioDe } from './catalog'
import { paginas, type Entrada } from './Mapa'

/* El buscador de la portada. Busca en todas las páginas del design system
   por nombre, por lo que dicen (su descripción) y por el nombre de sus
   ejemplos (States, Disabled, Loading…), y entiende castellano: "botón",
   "turno" o "pestañas" encuentran Buttons, Appointment cards y Tabs. */

export const historias = import.meta.glob('/src/**/*.stories.tsx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

export type Seccion = 'Foundations' | 'Components' | 'Patterns' | 'Content' | 'Modules' | 'Screens' | 'Resources' | 'Builder'

/* Qué hay en cada sección, para las portadas y el buscador. */
export const QUE_SECCION: Record<Seccion, string> = {
  Foundations: 'Color, tipografía, espaciado, elevación y estados de interacción: los valores de los que sale todo lo demás.',
  Components: 'Las piezas estándar para armar pantallas, por categoría (acciones, formularios, navegación, mensajes, overlays, estados y datos), cada una con su Playground.',
  Patterns: 'Cómo se combinan las piezas para resolver un problema que se repite: tablas, formularios en drawer, estados vacíos, confirmaciones, selección.',
  Content: 'Cómo se escribe la app: tono, botones, títulos, mensajes de error y avisos.',
  Modules: 'Cada pieza de cada módulo de la app (Dashboard, Patients, Scheduling, Clinical…), por separado.',
  Screens: 'Las pantallas completas de la app, con sus rutas reales, y las partes de cada una.',
  Resources: 'Qué cambió en cada tanda y la auditoría: lo que el código hace hoy y se aparta del estándar.',
  Builder: 'Armá un componente con las piezas reales de la app y llevate su código.',
}

export type Pagina = {
  id: string
  titulo: string
  seccion: Seccion
  /** Módulo o grupo: Dashboard, Scheduling, Screens… */
  grupo: string
  descripcion: string
  /** Sus ejemplos (stories), con el id de cada uno. */
  ejemplos: { nombre: string; id: string }[]
}

export type Resultado = Pagina & { puntos: number; ejemplo?: { nombre: string; id: string } }

/* Castellano → cómo se llama en el design system. */
const SINONIMOS: Record<string, string[]> = {
  boton: ['button'], botones: ['button'],
  tabla: ['table'], tablas: ['table'], grilla: ['table'], lista: ['table', 'list'],
  campo: ['field'], campos: ['field'], formulario: ['field', 'form'], input: ['field'],
  pestana: ['tabs'], pestanas: ['tabs'], solapa: ['tabs'], solapas: ['tabs'],
  tarjeta: ['card'], tarjetas: ['card'],
  turno: ['appointment'], turnos: ['appointment'], cita: ['appointment'], citas: ['appointment'], agenda: ['scheduling', 'calendar'], calendario: ['calendar', 'scheduling'],
  paciente: ['patient'], pacientes: ['patient', 'patients'],
  menu: ['menu', 'navigation'], lateral: ['navigation', 'sidebar'], barra: ['navigation', 'sidebar'],
  encabezado: ['header'], titulo: ['header', 'title', 'typography'],
  etiqueta: ['pill', 'badge'], etiquetas: ['pill', 'badge'], estado: ['pill', 'states', 'status'], estados: ['states', 'pill'],
  color: ['colors'], colores: ['colors'], tipografia: ['typography'], letra: ['typography'], fuente: ['typography'],
  sombra: ['shadow'], sombras: ['shadow'], radio: ['radius'], bordes: ['radius'],
  pantalla: ['pages', 'screen'], pantallas: ['pages', 'screen'],
  error: ['error'], errores: ['error'], cargando: ['loading'], carga: ['loading'], deshabilitado: ['disabled'], vacio: ['empty'],
  celular: ['phone'], movil: ['phone'], telefono: ['phone'], tablet: ['tablet'], computadora: ['desktop'],
  modal: ['dialog', 'modal'], dialogo: ['dialog'], ventana: ['dialog', 'modal'],
  aviso: ['toast'], avisos: ['toast'], notificacion: ['toast'], mensaje: ['toast'],
  interruptor: ['switch'], casilla: ['checkbox'], tilde: ['checkbox'],
  buscador: ['search'], busqueda: ['search'], filtro: ['filter'], filtros: ['filter'],
  factura: ['billing'], facturacion: ['billing'], cuenta: ['accounts', 'ledger'], cuentas: ['accounts'],
  seguro: ['insurance'], seguros: ['insurance'], documento: ['documents'], documentos: ['documents'],
  equipo: ['team', 'employees'], empleados: ['employees'], sede: ['locations'], sedes: ['locations'], consultorio: ['locations', 'operatory'],
  consentimiento: ['consent'], consentimientos: ['consent'], odontograma: ['odontogram', 'dental', 'tooth'], diente: ['tooth'], dientes: ['tooth', 'dental'],
  receta: ['prescription'], recetas: ['prescription'], ayuda: ['help'], inicio: ['dashboard'], tablero: ['dashboard'],
  armar: ['builder'], construir: ['builder'], constructor: ['builder'], crear: ['builder'], codigo: ['builder', 'code'], generar: ['builder'],
  foto: ['avatar'], avatar: ['avatar'], icono: ['icon'], iconos: ['icon'], medidas: ['specs'], tamanos: ['sizes'],
  pago: ['payment'], pagos: ['payment'], cobro: ['payment'], cobros: ['payment'], movimiento: ['ledger'], movimientos: ['ledger'],
  nuevo: ['new'], nueva: ['new'], editar: ['edit'], radiografia: ['radiography'], radiografias: ['radiography'], signos: ['vitals'], vitales: ['vitals'],
  laboratorio: ['lab'], tratamiento: ['treatment'], tratamientos: ['treatment'], sala: ['room'], salas: ['room'], horario: ['hours'], horarios: ['hours'],
  alergia: ['clinical'], alergias: ['clinical'], relacion: ['relationship'], relaciones: ['relationship'], firma: ['consent'],
  suscripcion: ['subscription'], suscripciones: ['subscription'], dependiente: ['dependent'], dependientes: ['dependent'], campana: ['bell'],
  contacto: ['contact'], familia: ['household', 'relationship'], familiar: ['household', 'relationship'], superior: ['topbar'],
  metricas: ['statcard', 'statstrip'], estadisticas: ['statcard', 'statstrip'], indicadores: ['statcard', 'statstrip'], popup: ['dialog', 'modal'],
  detalle: ['detail'], detalles: ['detail'], fila: ['row'], filas: ['row'], ubicacion: ['location'], ubicaciones: ['location'], empleado: ['employee'],
}

export const normalizar = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

const limpiar = (s: string) =>
  s.replace(/\\\\'/g, "'").replace(/\\*\\*|__|\`/g, '').replace(/\\*([^*]+)\\*/g, '$1').replace(/\\s+/g, ' ').trim()

const recortar = (s: string, max = 170) => (s.length > max ? \`\${s.slice(0, max).replace(/\\s+\\S*$/, '')}…\` : s)

/* Lo que dice la página: la descripción de sus docs, si no el comentario del
   componente, si no el primer comentario de sus stories. */
function descripcionDe(importPath: string): string {
  const raw = historias[importPath.replace(/^\\./, '')]
  if (raw) {
    const m = raw.match(/component:\\s*\\[\\s*'((?:[^'\\\\]|\\\\.)*)'/) ?? raw.match(/component:\\s*'((?:[^'\\\\]|\\\\.)*)'/)
    if (m) return recortar(limpiar(m[1]!))
  }
  const archivo = importPath.replace(/^\\.\\/src\\//, '').replace(/(\\.[a-z]+)*\\.stories\\.tsx$/, '.tsx')
  const c = componentes.find((x) => x.archivo === archivo)
  const texto = c?.comentario ?? (raw ? comentarioDe(raw) : '')
  return recortar(limpiar(texto.replace(/^Figma[^—\\-.:]*?\\d+:\\d+\\s*[—\\-.:]?\\s*/i, '')))
}

export function armarIndice(entradas: Entrada[]): Pagina[] {
  const ejemplosPorArchivo = new Map<string, { nombre: string; id: string }[]>()
  for (const e of entradas) {
    if (e.type !== 'story') continue
    ejemplosPorArchivo.set(e.importPath, [...(ejemplosPorArchivo.get(e.importPath) ?? []), { nombre: e.name, id: e.id }])
  }
  const normales = paginas(entradas.filter((e) => e.title !== 'Screens' && e.title !== 'Welcome')).map((e): Pagina => {
    const partes = e.title.split('/')
    return {
      id: e.id,
      /* La portada de una sección se busca por el nombre de la sección. */
      titulo: partes[partes.length - 1] === 'Overview' ? partes[0]! : partes[partes.length - 1]!,
      seccion: partes[0] as Seccion,
      grupo: partes.length > 2 ? partes[1]! : '',
      descripcion: e.importPath.endsWith('.mdx') ? QUE_SECCION[partes[0] as Seccion] ?? '' : descripcionDe(e.importPath),
      ejemplos: ejemplosPorArchivo.get(e.importPath) ?? [],
    }
  })
  /* Las pantallas son stories de un mismo título: cada una es una página. */
  const pantallas = entradas
    .filter((e) => e.title === 'Screens' && e.type === 'story')
    .map((e): Pagina => ({
      id: e.id,
      titulo: e.name,
      seccion: 'Screens',
      grupo: 'Screens',
      descripcion: \`La pantalla \${e.name} completa, como se ve en la app.\`,
      ejemplos: [],
    }))
  return [...normales, ...pantallas]
}

/* Cada palabra de la búsqueda, con lo que significa en el design system. */
function alternativas(palabra: string): string[] {
  const alts = new Set([palabra])
  for (const [clave, valores] of Object.entries(SINONIMOS)) {
    if (clave === palabra || (palabra.length >= 3 && clave.startsWith(palabra))) valores.forEach((v) => alts.add(v))
  }
  return [...alts]
}

const PESO_SECCION: Record<Seccion, number> = { Builder: 10, Components: 8, Foundations: 6, Patterns: 5, Content: 4, Screens: 3, Modules: 0, Resources: -4 }

export function buscar(indice: Pagina[], consulta: string, max = Infinity): Resultado[] {
  const palabras = normalizar(consulta).split(/[\\s/,]+/).filter(Boolean)
  if (!palabras.length) return []
  const resultados: Resultado[] = []
  for (const p of indice) {
    const titulo = normalizar(p.titulo)
    const palabrasTitulo = titulo.split(/[\\s&·-]+/)
    const lugar = normalizar(\`\${p.seccion} \${p.grupo}\`)
    const texto = normalizar(p.descripcion)
    let puntos = 0
    let ejemplo: Resultado['ejemplo']
    let todas = true
    for (const palabra of palabras) {
      let mejor = 0
      for (const alt of alternativas(palabra)) {
        if (titulo === alt) mejor = Math.max(mejor, 70)
        else if (palabrasTitulo.some((w) => w.startsWith(alt))) mejor = Math.max(mejor, 50)
        else if (titulo.includes(alt)) mejor = Math.max(mejor, 35)
        const ej = p.ejemplos.find((x) => normalizar(x.nombre).includes(alt))
        if (ej && mejor < 20) { mejor = 20; ejemplo = ej }
        if (lugar.includes(alt)) mejor = Math.max(mejor, 15)
        if (texto.includes(alt)) mejor = Math.max(mejor, 10)
      }
      if (!mejor) { todas = false; break }
      puntos += mejor
    }
    if (todas) resultados.push({ ...p, puntos: puntos + PESO_SECCION[p.seccion], ejemplo })
  }
  return resultados.sort((a, b) => b.puntos - a.puntos || a.titulo.localeCompare(b.titulo)).slice(0, max)
}
`})))()}n();export{t as default};