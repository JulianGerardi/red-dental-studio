import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronRight, GripVertical, MoveHorizontal, RotateCw, Search, SearchX, TriangleAlert, type LucideIcon } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { EmptyState } from '@/components/ui/empty-state'
import { RowActionsMenu } from '@/components/ui/row-actions-menu'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { filterTriggerClasses } from '@/components/ui/filter-menu'
import { FilterMenu, type FilterOption } from '@/components/ui/filter-menu'
import { Pagination } from '@/components/patients/ledger/Pagination'
import { ColumnPicker } from '@/components/patients/ledger/ColumnPicker'
import { BotonExpandirTodo } from '@/components/patients/ledger/LedgerRowDetail'
import { ManijaResize, useAnchoColumnas, useAnchoVisible } from '@/components/patients/ledger/useAnchoColumnas'
import { cn } from '@/lib/utils'
import { Deslizador, useHoverFluido, useEntrantes } from '@/lib/movimiento'
import { Avatar } from '@/components/ui/avatar'
import { InfoTip } from '@/components/ui/info-tip'
import { ROTULO_DATO, TABLA_ENCABEZADO, TABLA_LINK, TABLA_TEXTO, TOQUE_LINEA } from '@/lib/estilos'
import { useMedia } from '@/lib/media'
import { useContenidoColumnas } from '@/lib/columnasParejas'
import { ESCALAS, useAjustes } from '@/lib/accesibilidad'

/* Tabla estándar de la app: la misma anatomía que Patients, Team, Accounts y
   Documents -caja con borde, encabezado gris, filas con divisor, pie con
   "Showing X to Y of N" y paginación- en un solo componente. Se arma
   pasándole columnas y filas; lo demás se prende con props, incluidas las
   funciones del Ledger para reducir, achicar y filtrar: buscador, filtro,
   elegir columnas, anchos que se arrastran y filas que se expanden. Usa las
   mismas piezas que el Ledger (ColumnPicker, ManijaResize, FilterMenu). Ver
   Components / Text and data display / Tables en Storybook. */

export type DataTableColumn<T> = {
  key: string
  header: string
  /** Ancho mínimo en px. La columna mide lo de su contenido más largo y, si sobra lugar, suma lo mismo que las demás. Sin ancho, es la única que se achica si falta. */
  width?: number
  align?: 'left' | 'center' | 'right'
  cell: (row: T) => ReactNode
  /** Siempre visible: no se puede ocultar desde Columns. */
  locked?: boolean
  /** Arranca oculta; se muestra desde Columns. */
  hidden?: boolean
  /** Explicación de la columna: suma el ⓘ (InfoTip) al lado del encabezado. */
  headerInfo?: string
  /** Con esto la columna se ordena desde su encabezado: el valor por el que se compara. */
  sortValue?: (row: T) => string | number
  /** Secundaria: oculta debajo de 1024px para que entren Status y el ⋮; con Columns se vuelve a mostrar. */
  hideOnTablet?: boolean
  /** Celular: esta columna es el título de la card; sin marcar ninguna, la primera. */
  primary?: boolean
  /** Celular: va al lado del título, sin rótulo. Por defecto, la columna Status. */
  enTitulo?: boolean
  /** Celular: texto largo, ocupa todo el renglón de la card en vez de la mitad. */
  larga?: boolean
}

/* Alto mínimo: una celda con dos líneas agranda la fila en vez de cortarse. */
/* Con el dedo la casilla de 16 px se toca en 40 (README, Tablet táctil, 2026-12-11). */
const TOQUE_CASILLA = 'relative pointer-coarse:after:absolute pointer-coarse:after:-inset-3'
/* Celular (README, Celular, 2026-12-14): el estado va al lado del título; los datos, de a dos (los de ícono de a
   cuatro, el texto largo a todo el ancho); a la vista quedan dos renglones, primero lo que no se puede ocultar y al
   final lo secundario, y el resto se despliega con la flecha. */
type ColCard = { header: string; width?: number; larga?: boolean; enTitulo?: boolean; locked?: boolean; hideOnTablet?: boolean }
const esEstado = (x: ColCard) => x.enTitulo ?? x.header === 'Status'
const deIcono = (x: ColCard) => !!x.width && x.width <= 80
const cuartos = (x: ColCard) => (x.larga ? 4 : deIcono(x) ? 1 : 2)
const peso = (x: ColCard) => (x.locked ? 0 : x.hideOnTablet ? 2 : 1)
const A_LA_VISTA = 8
function repartir<C extends ColCard>(cols: C[]) {
  if (cols.reduce((a, x) => a + cuartos(x), 0) <= A_LA_VISTA + 2) return { vista: cols, plegadas: [] as C[] }
  const vista = new Set<C>()
  let usados = 0
  for (const x of [...cols].sort((a, b) => peso(a) - peso(b))) if (usados + cuartos(x) <= A_LA_VISTA) { vista.add(x); usados += cuartos(x) }
  return { vista: cols.filter((x) => vista.has(x)), plegadas: cols.filter((x) => !vista.has(x)) }
}
const ALTO_FILA = { regular: 'min-h-14 py-2', compact: 'min-h-11 py-1.5' } as const
/* El ⋮ fijo tapa también el padding vertical de la fila. */
const FIJO_ALTO = { regular: '-my-2 self-stretch', compact: '-my-1.5 self-stretch' } as const
const ALINEAR = { left: 'justify-start text-left', center: 'justify-center text-center', right: 'justify-end text-right' } as const

/* Ancho mínimo de la columna que se estira. */
const MIN_FLEX = 160
const BASE_ELASTICA = 360
const GAP = 12
const PADDING = 32

export function DataTable<T>({
  columns: columnasBase, rows, rowKey, rowLabel, selectable, rowActions, rowActionsLoad, onRowClick, rowDetail, defaultExpanded, reorder,
  search, filter, columnPicker, hiddenColumns, resizable, actions, toolbarStart,
  llenar, pageSize: pageSizeInicial = 10, pageSizeOptions = FILAS_POR_PAGINA,
  density = 'regular', selected, onSelectedChange,
  loading, error, disabled, isRowDisabled, defaultSort,
  empty = { title: 'No results', detail: 'Try a different search or filter.' },
}: {
  columns: DataTableColumn<T>[]
  rows: T[]
  /** Orden con el que arranca (las columnas con \`sortValue\` se ordenan desde el encabezado). */
  defaultSort?: { key: string; dir: 'asc' | 'desc' }
  rowKey: (row: T) => string
  /** Nombre de la fila para lectores de pantalla (casilla y menú). */
  rowLabel?: (row: T) => string
  /** Casilla por fila y "seleccionar todo" en el encabezado. */
  selectable?: boolean
  /** Selección controlada desde afuera (ids), para mostrarla fuera de la tabla. */
  selected?: string[]
  onSelectedChange?: (ids: string[]) => void
  /** Ítems del menú ⋮ de cada fila (DropdownMenuItem). */
  rowActions?: (row: T) => ReactNode
  /** Pide los permisos de la fila al abrir su ⋮ (ver RowActionsMenu \`cargar\`). */
  rowActionsLoad?: (row: T) => Promise<unknown>
  /** La fila entera es clickeable. */
  onRowClick?: (row: T) => void
  /** Detalle que se despliega al hacer clic en la fila, como en el Ledger. */
  rowDetail?: (row: T) => ReactNode
  /** Filas que arrancan desplegadas (ids); la tabla abre en la página de la primera. */
  defaultExpanded?: string[]
  /** Manija para reordenar filas arrastrando (o con ↑ ↓ desde el teclado).
      \`canMove\` deja fijas las filas que no se pueden mover. */
  reorder?: { onReorder: (from: T, to: T) => void; canMove?: (row: T) => boolean }
  /** Buscador arriba de la tabla. \`match\` decide si la fila coincide. */
  search?: { placeholder?: string; match: (row: T, query: string) => boolean }
  /** Filtro por categorías (el embudo). Sin nada tildado, se ve todo. Cada opción puede llevar cantidad y color. */
  filter?: { label: string; options: FilterOption[]; match: (row: T, selected: string[]) => boolean }
  /** Botón Columns para elegir qué columnas se ven. */
  columnPicker?: boolean
  /** Columnas ocultas controladas desde afuera: el Columns va en el encabezado de la card (Billing). */
  hiddenColumns?: string[]
  /** Bordes de columna que se arrastran para achicar o ensanchar. */
  resizable?: boolean
  /** A la derecha de la barra: acción principal, exportar… */
  actions?: ReactNode
  /** Al principio de la barra, a la izquierda: pestañas o el filtro de afuera (Billing). Una sola barra arriba de la tabla. */
  toolbarStart?: ReactNode
  /** Con el alto que le sobra a la pantalla (junto a un menú más alto): la tabla se estira y el pie queda abajo. */
  llenar?: boolean
  pageSize?: number
  /** Opciones de "Rows per page" en el pie; por defecto 10, 25 y 50 (tablas estandarizadas v2, 2026-11-24). */
  pageSizeOptions?: number[]
  density?: keyof typeof ALTO_FILA
  empty?: { icon?: LucideIcon; title: string; detail?: string }
  /** Cargando: filas grises en lugar de datos, y nada se puede tocar. */
  loading?: boolean
  /** No se pudieron traer los datos: el motivo y, si se puede, reintentar. */
  error?: { title: string; detail?: string; onRetry?: () => void }
  /** Toda la tabla de sólo lectura (sin permiso, o guardando): se ve atenuada. */
  disabled?: boolean
  /** Filas que no se pueden elegir ni accionar: se ven atenuadas. */
  isRowDisabled?: (row: T) => boolean
}) {
  /* La letra agrandada ensancha las columnas en la misma proporción: si no, el texto pisa a la de al lado. En celular
     no hay columnas, son cards (accesibilidad.md, regla 27). */
  const { texto } = useAjustes()
  const escala = useMedia('(max-width: 767px)') ? 1 : ESCALAS[texto]
  const columns = useMemo(() => (escala === 1 ? columnasBase : columnasBase.map((c) => (c.width ? { ...c, width: Math.round(c.width * escala) } : c))), [columnasBase, escala])
  const [pageSize, setPageSize] = useState(pageSizeInicial)
  const [pagina, setPagina] = useState(() => {
    const i = defaultExpanded?.length ? rows.findIndex((r) => rowKey(r) === defaultExpanded[0]) : -1
    return i < 0 ? 1 : Math.floor(i / pageSizeInicial) + 1
  })
  const [elegidasPropias, setElegidasPropias] = useState<string[]>([])
  const elegidas = selected ?? elegidasPropias
  /* La última selección, para que dos clics seguidos no se pisen antes de
     que la tabla vuelva a dibujarse. */
  const ultima = useRef(elegidas)
  useLayoutEffect(() => { ultima.current = elegidas })
  const setElegidas = (f: (p: string[]) => string[]) => {
    const n = f(ultima.current)
    ultima.current = n
    if (!selected) setElegidasPropias(n)
    onSelectedChange?.(n)
  }
  const [q, setQ] = useState('')
  const [filtro, setFiltro] = useState<string[]>([])
  const [ocultasPropias, setOcultas] = useState<string[]>(() => columns.filter((c) => c.hidden && !c.locked).map((c) => c.key))
  /* En tablet las columnas secundarias arrancan ocultas; las que se vuelven a prender desde Columns quedan (README,
     Responsive, 2026-12-01). */
  const tablet = useMedia('(max-width: 1023px)')
  /* Celular: una card por fila, con todas sus columnas (rótulo arriba, de a dos) y las mismas acciones; la tabla no se
     desliza de costado (figma/README.md, Celular, 2026-12-12). */
  const movil = useMedia('(max-width: 767px)')
  const [reMostradas, setReMostradas] = useState<string[]>([])
  const forzadas = tablet && !movil ? columns.filter((c) => c.hideOnTablet && !c.locked && !reMostradas.includes(c.key)).map((c) => c.key) : []
  const ocultas = [...new Set([...(hiddenColumns ?? ocultasPropias), ...forzadas])]
  const [anchoVista, setAnchoVista] = useState(0)
  const [abiertas, setAbiertas] = useState<string[]>(defaultExpanded ?? [])
  const [desplegadas, setDesplegadas] = useState<string[]>([])
  const refVisible = useAnchoVisible<HTMLDivElement>()
  useEffect(() => {
    const el = refVisible.current
    if (!el) return
    const medir = () => setAnchoVista(el.clientWidth)
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    return () => ro.disconnect()
  }, [refVisible])
  const arrastrada = useRef<T | null>(null)
  /* Con el dedo no hay arrastre ni flechas: el orden se cambia desde el ⋮ de la fila (insurance.md, 2026-12-11). */
  const tactil = useMedia('(pointer: coarse)')
  const manija = !!reorder && !tactil
  const moverMenu = !!reorder && tactil
  const conMenu = !!rowActions || moverMenu
  /* El hover de las filas que se abren es un fondo que se desliza; no en las que se reordenan (cambian de lugar). */
  const cuerpo = useRef<HTMLDivElement>(null)
  /* Del skeleton a las filas: entran de a una en vez de cambiar de golpe (README, movimiento). */
  const cargaba = useRef(loading)
  const [recienCargada, setRecienCargada] = useState(false)
  useEffect(() => {
    const venia = cargaba.current
    cargaba.current = loading
    if (!venia || loading) return
    setRecienCargada(true)
    const t = window.setTimeout(() => setRecienCargada(false), 600)
    return () => window.clearTimeout(t)
  }, [loading])
  const hover = useHoverFluido(cuerpo, reorder ? '[data-nunca]' : '[role="row"][data-fila-activa]:not([aria-selected="true"]):not([data-abierta])', 'y', false)
  const anchos = useAnchoColumnas<string>(Object.fromEntries(columns.map((c) => [c.key, c.width ?? MIN_FLEX])))
  /* El contenido más largo de cada columna (encabezado y filas de la página), medido después de pintar. */
  const tabla = useRef<HTMLDivElement>(null)
  const contenido = useContenidoColumnas(tabla)
  /* Lo que ocupan juntas las columnas de datos, para repartir el sobrante entre los huecos (abajo). */
  const [zona, setZona] = useState(0)
  /* Con la letra agrandada el reparto y la medida pueden perseguirse: tras unas vueltas seguidas se queda con la última
     (accesibilidad.md, regla 27). */
  const vueltas = useRef(0)
  const medirZona = () => {
    const w = [...(tabla.current?.querySelectorAll<HTMLElement>('[role="columnheader"][data-col]') ?? [])].reduce((a, el) => a + el.getBoundingClientRect().width, 0)
    if (Math.abs(zona - w) <= 1 || vueltas.current > 8) return
    vueltas.current++
    setZona(w)
  }
  useLayoutEffect(medirZona)
  useEffect(() => { const t = window.setTimeout(() => { vueltas.current = 0 }, 250); return () => window.clearTimeout(t) })
  useLayoutEffect(() => {
    if (!tabla.current) return
    const ro = new ResizeObserver(medirZona)
    ro.observe(tabla.current)
    return () => ro.disconnect()
  }, [])

  /* Si las filas cambian desde afuera (la pantalla busca o filtra), se vuelve
     a la primera página. */
  const firma = \`\${rows.length}:\${rows[0] ? rowKey(rows[0]) : ''}\`
  const [firmaPrevia, setFirmaPrevia] = useState(firma)
  if (firma !== firmaPrevia) {
    /* Al quitar o sumar una sola fila se queda en la página: borrar varias seguidas volvía siempre al principio (CON-4325). */
    const [largo, primera] = [Number(firmaPrevia.split(':')[0]), firmaPrevia.slice(firmaPrevia.indexOf(':'))]
    setFirmaPrevia(firma)
    if (Math.abs(rows.length - largo) !== 1 || !firma.endsWith(primera)) setPagina(1)
  }

  /* Buscar y filtrar primero; paginar después. */
  const [orden, setOrden] = useState(defaultSort ?? null)
  const ordenarPor = (key: string) => { setOrden((o) => ({ key, dir: o?.key === key && o.dir === 'asc' ? 'desc' : 'asc' })); setPagina(1) }
  const filtradas = useMemo(
    () => {
      const f = rows.filter((r) => (!search || !q.trim() || search.match(r, q.trim())) && (!filter || filtro.length === 0 || filter.match(r, filtro)))
      const valor = orden && columns.find((c) => c.key === orden.key)?.sortValue
      if (!valor) return f
      const signo = orden.dir === 'asc' ? 1 : -1
      return [...f].sort((a, b) => { const x = valor(a), y = valor(b); return signo * (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y))) })
    },
    [rows, search, q, filter, filtro, orden, columns],
  )
  const visiblesCols = columns.filter((c) => !ocultas.includes(c.key))

  const paginas = Math.max(1, Math.ceil(filtradas.length / pageSize))
  const actual = Math.min(pagina, paginas)
  const visibles = filtradas.slice((actual - 1) * pageSize, actual * pageSize)
  const desde = filtradas.length === 0 ? 0 : (actual - 1) * pageSize + 1
  const hasta = desde === 0 ? 0 : desde + visibles.length - 1

  /* Lo que aparece al buscar, filtrar o cambiar de página sube de a uno (no al reordenar). */
  const entra = useEntrantes(visibles.map(rowKey), !reorder)
  const bloqueada = (r: T) => !!isRowDisabled?.(r)
  const ids = visibles.filter((r) => !bloqueada(r)).map(rowKey)
  const inactiva = disabled || loading || !!error
  const todas = ids.length > 0 && ids.every((id) => elegidas.includes(id))
  const alternar = (id: string) => setElegidas((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
  const alternarTodas = () => setElegidas((p) => (todas ? p.filter((x) => !ids.includes(x)) : [...new Set([...p, ...ids])]))
  const alternarAbierta = (id: string) => setAbiertas((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
  const nombre = (r: T) => rowLabel?.(r) ?? rowKey(r)

  /* Ancho de cada columna (tablas parejas, design-system.md → Tablas): la arrastrada a mano queda fija; las demás miden
     su contenido más largo y el sobrante se reparte igual entre los huecos. Si falta lugar, sólo se achica la sin ancho. */
  const manual = (c: DataTableColumn<T>) => (resizable ? anchos.manual(c.key) : undefined)
  const elastica = (c: DataTableColumn<T>) => manual(c) === undefined
  const medido = (c: DataTableColumn<T>) => (contenido[c.key] ? contenido[c.key] + (c.align === 'right' ? 12 : 0) : undefined)
  /* El sobrante va a los huecos entre columnas, no a las columnas: si no, un número alineado a la derecha se lleva su
     parte a la izquierda y queda pegado al texto que sigue (Locations). Cada hueco recibe lo mismo, mitad de cada lado. */
  const reparto = (() => {
    const cols = visiblesCols
    if (!zona || cols.some((c) => elastica(c) && !contenido[c.key]) || !cols.some(elastica)) return null
    const base = cols.map((c) => manual(c) ?? contenido[c.key])
    const sobra = zona - base.reduce((a, b) => a + b, 0)
    const huecos = cols.map((_, i) => (i < cols.length - 1 ? [i, i + 1] : rowActions ? [i] : [])).map((h) => h.filter((j) => elastica(cols[j])))
    const conLado = huecos.filter((h) => h.length).length
    if (sobra < 0 || !conLado) return null
    const lados = cols.map(() => ({ izq: 0, der: 0 }))
    huecos.forEach((h, i) => h.forEach((j) => { lados[j][j === i ? 'der' : 'izq'] += sobra / conLado / h.length }))
    const anchos = base.map((b, i) => b + lados[i].izq + lados[i].der)
    return Object.fromEntries(cols.map((c, i) => [c.key, { ancho: anchos[i], ...lados[i] }]))
  })()
  const ancho = (c: DataTableColumn<T>) => {
    const m = manual(c)
    if (m !== undefined) return { width: m, flexShrink: 0 }
    const r = reparto?.[c.key]
    if (r) return { flex: \`1 1 \${r.ancho}px\`, minWidth: Math.min(c.width ?? MIN_FLEX, r.ancho), paddingLeft: r.izq, paddingRight: r.der }
    if (c.width !== undefined) { const base = medido(c) ?? c.width; return { flex: \`1 0 \${base}px\`, minWidth: base } }
    return { flex: \`1 1 \${Math.max(MIN_FLEX, medido(c) ?? BASE_ELASTICA)}px\`, minWidth: MIN_FLEX }
  }
  /* Una columna a la derecha suma aire a su derecha: si no, el número queda pegado a la columna que sigue (Fee schedules,
     tablas estandarizadas v2, 2026-11-24). */
  const celda = (c: DataTableColumn<T>) =>
    cn('relative flex min-w-0 items-center', ALINEAR[c.align ?? 'left'], c.align === 'right' && 'pr-3')
  /* Si ya no queda columna elástica (se achicó a mano o se ocultó), un
     relleno ocupa lo que sobra y el menú de fila sigue pegado a la derecha. */
  const relleno = !visiblesCols.some(elastica) ? <div aria-hidden className="flex-1" /> : null

  /* Ancho mínimo: si no entra, la tabla scrollea dentro de su caja en vez de
     aplastar las columnas. */
  const extras = (selectable ? 16 : 0) + (conMenu ? 56 : 0) + (rowDetail ? 16 : 0) + (manija ? 20 : 0)
  const huecos = visiblesCols.length - 1 + (selectable ? 1 : 0) + (conMenu ? 1 : 0) + (rowDetail ? 1 : 0) + (manija ? 1 : 0)
  const minimo = visiblesCols.reduce((a, c) => a + (manual(c) ?? c.width ?? MIN_FLEX), 0) + extras + huecos * GAP + PADDING
  /* Si la tabla no entra, el ⋮ queda fijo a la derecha con una línea que lo separa de lo que scrollea. */
  const desborda = !movil && anchoVista > 0 && minimo > anchoVista + 1
  const fijo = desborda && '-mr-4 sticky right-0 z-[1] w-[72px] border-l border-line-row pr-4'

  const idsAbribles = rowDetail ? ids : []
  const todasAbiertas = idsAbribles.length > 0 && idsAbribles.every((id) => abiertas.includes(id))
  const hayBarra = !!(search || filter || columnPicker || actions || rowDetail || toolbarStart)
  const reiniciar = () => setPagina(1)

  return (
    <div className={cn('flex flex-col gap-3', llenar && 'lg:min-h-0 lg:flex-1')}>
      {hayBarra && (
        <div className={cn('flex flex-wrap items-center gap-2', inactiva && 'pointer-events-none opacity-40')} aria-disabled={inactiva || undefined}>
          {toolbarStart}
          {search && (
            <div className="relative w-[260px] max-w-full max-md:w-full">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-faint" />
              <input
                value={q}
                disabled={inactiva}
                onChange={(e) => { setQ(e.target.value); reiniciar() }}
                placeholder={search.placeholder ?? 'Search'}
                aria-label={search.placeholder ?? 'Search'}
                className="h-9 w-full rounded-md border border-line bg-surface pr-3 pl-9 text-[13px] shadow-xs placeholder:text-ink-muted focus:border-dash-blue focus:outline-none"
              />
            </div>
          )}
          {filter && <FilterMenu label={filter.label} options={filter.options} value={filtro} onChange={(v) => { setFiltro(v); reiniciar() }} />}
          {rowDetail && visibles.length > 0 && (
            <BotonExpandirTodo
              todasAbiertas={todasAbiertas}
              hayAlgunaAbierta={idsAbribles.some((id) => abiertas.includes(id))}
              onExpandirTodo={() => setAbiertas((p) => [...new Set([...p, ...idsAbribles])])}
              onColapsarTodo={() => setAbiertas((p) => p.filter((x) => !idsAbribles.includes(x)))}
            />
          )}
          <div className="ml-auto flex flex-wrap items-center gap-2">
            {/* Celular: sin encabezados, el orden se elige acá. */}
            {movil && columns.some((x) => x.sortValue) && (
              <DropdownMenu>
                <DropdownMenuTrigger className={filterTriggerClasses('lg')}><ArrowUpDown aria-hidden /> Sort</DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel className="text-[11px] tracking-wide text-ink-muted uppercase">Sort by</DropdownMenuLabel>
                  {columns.filter((x) => x.sortValue).map((x) => (
                    <DropdownMenuItem key={x.key} onSelect={(e) => { e.preventDefault(); ordenarPor(x.key) }} className={cn(orden?.key === x.key && 'font-semibold text-dash-blue')}>
                      <span className="flex-1">{x.header}</span>
                      {orden?.key === x.key && (orden.dir === 'asc' ? <ArrowUp aria-label="Ascending" /> : <ArrowDown aria-label="Descending" />)}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
            {columnPicker && !movil && (
              <ColumnPicker
                columnas={columns.map((c) => ({ id: c.key, label: c.header, bloqueada: c.locked }))}
                ocultas={ocultas}
                onToggle={(id) => forzadas.includes(id) ? setReMostradas((p) => [...p, id]) : setOcultas((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))}
                onReset={() => { setOcultas([]); setReMostradas(columns.map((c) => c.key)) }}
              />
            )}
            {actions}
          </div>
        </div>
      )}

      <div
        ref={refVisible}
        data-tabla-scroll
        aria-busy={loading || undefined}
        aria-disabled={disabled || undefined}
        className={cn('overflow-x-auto rounded-lg border border-line-row bg-surface', llenar && 'lg:flex lg:flex-1 lg:flex-col', disabled && 'pointer-events-none select-none opacity-60')}
      >
        <div ref={cuerpo} {...hover.handlers} style={{ minWidth: movil ? undefined : minimo }} className={cn('relative', recienCargada && 'revelar-items', llenar && 'lg:flex lg:flex-1 lg:flex-col')}>
          <Deslizador estado={hover.estado} className="bg-surface-muted" />
          {/* Fuera de role=list: una lista sólo admite ítems (accesibilidad.md, 3). */}
          {movil && selectable && !loading && !error && filtradas.length > 0 && (
            <div className={cn('flex h-11 items-center gap-3', TABLA_ENCABEZADO)}>
              <Checkbox on={todas} onChange={alternarTodas} label="Select all rows" disabled={inactiva || ids.length === 0} className={TOQUE_CASILLA} />
              <span aria-hidden>Select all</span>
            </div>
          )}
          <div ref={tabla} role={movil ? 'list' : 'table'} className={cn(llenar && 'lg:flex lg:flex-1 lg:flex-col')}>
          <div role="row" data-tabla-header className={cn('group/fila flex h-11 gap-3', TABLA_ENCABEZADO, movil && 'hidden')}>
            {manija && <span className="w-5 shrink-0" aria-hidden />}
            {rowDetail && <span className="w-4 shrink-0" aria-hidden />}
            {selectable && <span role="columnheader" className="flex"><Checkbox on={todas} onChange={alternarTodas} label="Select all rows" disabled={inactiva || ids.length === 0} className={TOQUE_CASILLA} /></span>}
            {visiblesCols.map((c, i) => (
              <div
                key={c.key} role="columnheader" data-col={c.key} data-elastica={elastica(c) || undefined} className={celda(c)} style={ancho(c)}
                aria-sort={c.sortValue ? (orden?.key !== c.key ? 'none' : orden.dir === 'asc' ? 'ascending' : 'descending') : undefined}
              >
                {c.sortValue ? (
                  <button type="button" onClick={() => ordenarPor(c.key)} className={cn(TOQUE_LINEA, '-mx-1 inline-flex min-w-0 items-center gap-1 rounded px-1 hover:text-ink focus-visible:outline-2 focus-visible:outline-dash-blue')}>
                    <span className="truncate">{c.header}</span>
                    {/* Sólo la columna ordenada lleva flecha (Julián, 2026-12-11). */}
                    {orden?.key === c.key && (orden.dir === 'asc' ? <ArrowUp aria-hidden className="size-3 shrink-0" /> : <ArrowDown aria-hidden className="size-3 shrink-0" />)}
                  </button>
                ) : <span className="truncate">{c.header}</span>}
                {c.headerInfo && <InfoTip title={c.header} className="ml-0.5 [&>svg]:size-3.5">{c.headerInfo}</InfoTip>}
                {resizable && <ManijaResize id={c.key} label={c.header} estado={anchos} indice={i} />}
              </div>
            ))}
            {relleno}
            {conMenu && <div role="columnheader" className={cn('w-14 shrink-0 text-right', fijo && cn(fijo, 'flex items-center justify-end self-stretch rounded-tr-[7px] bg-surface-alt'))}>Actions</div>}
          </div>

          {loading ? (
            /* Filas grises con la forma de la tabla: se sabe qué va a venir. */
            Array.from({ length: Math.min(pageSize, 5) }, (_, i) => movil ? (
              <div key={i} aria-hidden className="flex flex-col gap-2.5 border-t border-line-row px-4 py-3.5 first:border-t-0">
                <span className="h-3.5 w-1/2 animate-pulse rounded bg-surface-muted motion-reduce:animate-none" />
                <span className="h-3 w-3/4 animate-pulse rounded bg-surface-muted motion-reduce:animate-none" />
              </div>
            ) : (
              <div key={i} aria-hidden className={cn('flex items-center gap-3 border-t border-line-row px-4', ALTO_FILA[density])}>
                {manija && <span className="w-5 shrink-0" />}
                {rowDetail && <span className="w-4 shrink-0" />}
                {selectable && <span className="size-4 shrink-0 rounded bg-surface-muted" />}
                {visiblesCols.map((c) => (
                  <div key={c.key} className={celda(c)} style={ancho(c)}>
                    <span className="h-3 w-3/4 animate-pulse rounded bg-surface-muted motion-reduce:animate-none" />
                  </div>
                ))}
                {relleno}
                {conMenu && <span className={cn('w-14 shrink-0', fijo && cn(fijo, FIJO_ALTO[density], 'bg-surface'))} />}
              </div>
            ))
          ) : error ? (
            <div role="row"><div role="cell" className="flex flex-col items-center gap-2 border-t border-line-row px-6 py-10 text-center"><div role="alert" className="contents">
              <span className="flex size-9 items-center justify-center rounded-lg bg-dash-bad-bg">
                <TriangleAlert className="size-4 text-dash-bad-fg" />
              </span>
              <p className="text-sm font-bold text-ink">{error.title}</p>
              {error.detail && <p className="max-w-[320px] text-xs leading-[1.5] text-ink-muted">{error.detail}</p>}
              {error.onRetry && (
                <button type="button" onClick={error.onRetry} className="text-dash-blue mt-1 flex items-center gap-1.5 text-[13px] font-semibold hover:underline">
                  <RotateCw className="size-3.5" /> Try again
                </button>
              )}
            </div></div></div>
          ) : filtradas.length === 0 ? (
            <div role="row"><div role="cell">
              <EmptyState
                icon={rows.length === 0 ? (empty.icon ?? SearchX) : SearchX}
                title={rows.length === 0 ? empty.title : 'No results'}
                detail={rows.length === 0 ? empty.detail : 'Nothing matches the current search or filter.'}
                className="border-t border-line-row"
              />
            </div></div>
          ) : (
            visibles.map((r) => {
              const id = rowKey(r)
              const off = bloqueada(r)
              const elegida = elegidas.includes(id)
              const abierta = abiertas.includes(id)
              const alHacerClic = off ? undefined : rowDetail ? () => alternarAbierta(id) : onRowClick ? () => onRowClick(r) : undefined
              const movible = reorder && !off && (reorder.canMove?.(r) ?? true)
              const indice = filtradas.indexOf(r)
              const destinoDe = (paso: number) => { const d = filtradas[indice + paso]; return reorder && d && (reorder.canMove?.(d) ?? true) ? d : undefined }
              const mover = (paso: number) => { const d = destinoDe(paso); if (reorder && d) reorder.onReorder(r, d) }
              const menu = off || (!rowActions && !movible) ? null : (
                <RowActionsMenu label={nombre(r)} cargar={rowActionsLoad && (() => rowActionsLoad(r))}>
                  {rowActions?.(r)}
                  {moverMenu && movible && (
                    <>
                      {rowActions && <DropdownMenuSeparator />}
                      <DropdownMenuItem disabled={!destinoDe(-1)} onSelect={() => mover(-1)}><ArrowUp /> Move up</DropdownMenuItem>
                      <DropdownMenuItem disabled={!destinoDe(1)} onSelect={() => mover(1)}><ArrowDown /> Move down</DropdownMenuItem>
                    </>
                  )}
                </RowActionsMenu>
              )
              if (movil) {
                const titulo = visiblesCols.find((x) => x.primary) ?? visiblesCols[0]
                const estados = visiblesCols.filter((x) => x !== titulo && esEstado(x))
                const { vista, plegadas } = repartir(visiblesCols.filter((x) => x !== titulo && !estados.includes(x)))
                const desplegada = rowDetail ? abierta : desplegadas.includes(id)
                const datos = desplegada ? [...vista, ...plegadas] : vista
                return (
                  <div key={id} {...entra(id)} role="listitem" className="border-t border-line-row first:border-t-0">
                    <div
                      aria-disabled={off || undefined}
                      data-abierta={abierta || undefined}
                      onClick={alHacerClic ? (e) => { if (!(e.target as HTMLElement).closest('button, a, input, [role="menu"]')) alHacerClic() } : undefined}
                      className={cn('flex flex-col gap-2.5 px-4 py-3', TABLA_TEXTO, off ? 'text-ink-faint [&_*]:opacity-70' : elegida ? 'bg-dash-count-bg' : abierta ? 'bg-surface-subtle' : alHacerClic && 'cursor-pointer active:bg-surface-muted')}
                    >
                      <div className="flex min-h-8 items-center gap-3">
                        {selectable && <span className="flex"><Checkbox on={elegida} onChange={() => alternar(id)} label={\`Select \${nombre(r)}\`} disabled={off} className={TOQUE_CASILLA} /></span>}
                        <div className="flex min-w-0 flex-1 items-center gap-2">
                          {titulo && <div data-col={titulo.key} inert={off || undefined} className="flex min-w-0 items-center text-[14px] font-semibold text-ink">{titulo.cell(r)}</div>}
                          {estados.map((x) => (
                            <span key={x.key} data-col={x.key} inert={off || undefined} className="flex shrink-0 items-center"><span className="sr-only">{x.header}: </span>{x.cell(r)}</span>
                          ))}
                        </div>
                        {(rowDetail || plegadas.length > 0) && (
                          <button type="button" aria-expanded={desplegada} aria-label={\`Toggle details for \${nombre(r)}\`} disabled={off}
                            onClick={(e) => { e.stopPropagation(); if (rowDetail) alHacerClic?.(); else setDesplegadas((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id])) }}
                            className="relative flex size-7 shrink-0 items-center justify-center rounded after:absolute after:-inset-1.5 focus-visible:outline-2 focus-visible:outline-dash-blue">
                            <RowChevron open={desplegada} />
                          </button>
                        )}
                        {menu && <span className="-mr-1.5 flex shrink-0">{menu}</span>}
                      </div>
                      {datos.length > 0 && (
                        <dl className="grid grid-flow-row-dense grid-cols-4 gap-x-4 gap-y-2.5">
                          {datos.map((x) => (
                            <div key={x.key} data-col={x.key} className={cn('min-w-0', x.larga ? 'col-span-4' : !deIcono(x) && 'col-span-2')}>
                              <dt className={cn(ROTULO_DATO, 'truncate')}>{x.header}</dt>
                              <dd inert={off || undefined} className="mt-0.5 flex min-h-5 min-w-0 flex-wrap items-center *:max-w-full [&_.whitespace-nowrap]:whitespace-normal">{x.cell(r)}</dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </div>
                    {rowDetail && abierta && <div className="border-t border-line-soft bg-surface-subtle px-4 py-3 text-[13px] text-ink">{rowDetail(r)}</div>}
                  </div>
                )
              }
              return (
                <div
                  key={id}
                  {...entra(id)}
                  className="border-t border-line-row"
                  onDragOver={reorder ? (e) => e.preventDefault() : undefined}
                  onDrop={reorder ? () => {
                    const origen = arrastrada.current
                    arrastrada.current = null
                    if (origen && origen !== r && (reorder.canMove?.(r) ?? true)) reorder.onReorder(origen, r)
                  } : undefined}
                >
                  <div
                    role="row"
                    aria-selected={selectable ? elegida : undefined}
                    aria-disabled={off || undefined}
                    data-fila-activa={alHacerClic ? '' : undefined}
                    data-abierta={abierta || undefined}
                    tabIndex={alHacerClic && !rowDetail ? 0 : undefined}
                    onClick={alHacerClic ? (e) => { if (!(e.target as HTMLElement).closest('[role="separator"]')) alHacerClic() } : undefined}
                    onKeyDown={alHacerClic ? (e) => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); alHacerClic() } } : undefined}
                    className={cn(
                      'group/fila relative flex items-center gap-3 px-4 transition-colors focus-visible:outline-none focus-visible:bg-surface-muted',
                      TABLA_TEXTO,
                      ALTO_FILA[density],
                      off ? 'text-ink-faint [&_*]:opacity-70' : elegida ? 'bg-dash-count-bg' : abierta ? 'bg-surface-subtle' : alHacerClic && cn('cursor-pointer', reorder && 'hover:bg-surface-muted'),
                    )}
                  >
                    {manija && (
                      movible ? (<span role="cell" className="flex">
                        <button
                          type="button"
                          draggable
                          onDragStart={() => { arrastrada.current = r }}
                          onClick={(e) => e.stopPropagation()}
                          onKeyDown={(e) => {
                            if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); mover(e.key === 'ArrowUp' ? -1 : 1) }
                          }}
                          aria-label={\`Reorder \${nombre(r)}. Drag, or use the up and down arrows.\`}
                          className="flex w-5 shrink-0 cursor-grab justify-center rounded text-ink-faint hover:text-ink-muted focus-visible:outline-2 focus-visible:outline-dash-blue active:cursor-grabbing"
                        >
                          <GripVertical className="size-4" />
                        </button></span>
                      ) : <span className="w-5 shrink-0" aria-hidden />
                    )}
                    {rowDetail && (
                      <span role="cell" className="flex">
                        {/* La fila se abre con el mouse en toda su superficie y con teclado desde este botón (WCAG 4.1.2). */}
                        <button type="button" aria-expanded={abierta} aria-label={\`Toggle details for \${nombre(r)}\`} disabled={off}
                          onClick={(e) => { e.stopPropagation(); alHacerClic?.() }}
                          className="relative -m-1 flex rounded p-1 pointer-coarse:after:absolute pointer-coarse:after:-inset-1.5 focus-visible:outline-2 focus-visible:outline-dash-blue">
                          <RowChevron open={abierta} />
                        </button>
                      </span>
                    )}
                    {selectable && (
                      <span role="cell" onClick={(e) => e.stopPropagation()} className="flex">
                        <Checkbox on={elegida} onChange={() => alternar(id)} label={\`Select \${nombre(r)}\`} disabled={off} className={TOQUE_CASILLA} />
                      </span>
                    )}
                    {visiblesCols.map((c) => <div key={c.key} role="cell" data-col={c.key} inert={off || undefined} className={celda(c)} style={ancho(c)}>{c.cell(r)}</div>)}
                    {relleno}
                    {conMenu && (
                      <div
                        role="cell"
                        className={cn('flex w-14 shrink-0 justify-end', fijo && cn(fijo, FIJO_ALTO[density], 'items-center bg-surface',
                          elegida ? 'bg-dash-count-bg' : abierta ? 'bg-surface-subtle' : alHacerClic && 'group-hover/fila:bg-surface-muted group-focus-visible/fila:bg-surface-muted'))}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {menu ?? <span className="w-8" aria-hidden />}
                      </div>
                    )}
                  </div>
                  {/* Con la tabla más ancha que la vista, el detalle queda fijo en la parte que se ve (como en el Ledger). */}
                  {rowDetail && abierta && (
                    <div className="sticky left-0 w-[var(--tabla-visible,100%)] border-t border-line-soft bg-surface-subtle px-4 py-3 pl-11 text-[13px] text-ink">{rowDetail(r)}</div>
                  )}
                </div>
              )
            })
          )}
          </div>

          {filtradas.length > 0 && !loading && !error && (
            <PieTabla
              /* Fijo al ancho que se ve: con la tabla más ancha que la pantalla (celular), Rows per page y el paginador no
                 quedan escondidos a la derecha del scroll.  Con manija de reordenar, el texto arranca
                 donde arranca la primera columna, como en toda tabla. */
              className={cn('sticky left-0 w-[var(--tabla-visible,100%)]', llenar && 'lg:mt-auto', reorder && 'pl-12')}
              desde={desde} hasta={hasta} total={filtradas.length}
              prefijo={selectable && elegidas.length > 0 ? \`\${elegidas.length} selected · \` : undefined}
              nota={filtradas.length !== rows.length ? \`(filtered from \${rows.length})\` : undefined}
              pagina={actual} paginas={paginas} onPagina={setPagina}
              filasPorPagina={pageSize} opciones={pageSizeOptions} onFilasPorPagina={(n) => { setPageSize(n); setPagina(1) }}
            >
              {resizable && anchos.avisando && (
                <span className="motion-safe:animate-[col-hint_2.4s_ease-in-out_both] hidden items-center gap-1.5 font-medium text-ink-muted lg:flex">
                  <MoveHorizontal className="size-3.5" /> Drag column edges to resize · double-click to reset
                </span>
              )}
              {resizable && anchos.hayCambios && (
                <button type="button" onClick={anchos.resetear} className="text-dash-blue hidden hover:underline lg:inline">Reset column widths</button>
              )}
            </PieTabla>
          )}
        </div>
      </div>
    </div>
  )
}

/** Filas por página de todas las tablas (tablas estandarizadas v2, 2026-11-24). */
export const FILAS_POR_PAGINA = [10, 25, 50]

/** El pie de toda tabla: a la izquierda "Showing 1 to 10 of 339 results" (siempre "results"); a la derecha "Rows per
    page" y el paginador, siempre a la vista. Lo usan DataTable y las tablas propias (Ledger, Treatment
    Plan). Ver design-system.md (patrón de tablas). */
export function PieTabla({
  desde, hasta, total, pagina, paginas, onPagina, filasPorPagina, opciones = FILAS_POR_PAGINA, onFilasPorPagina,
  prefijo, nota, children, className,
}: {
  desde: number
  hasta: number
  total: number
  pagina: number
  paginas: number
  onPagina: (p: number) => void
  filasPorPagina?: number
  opciones?: number[]
  /** Sin esto no hay "Rows per page": la lista no se pagina. */
  onFilasPorPagina?: (n: number) => void
  /** Antes del "Showing…": "2 selected · ". */
  prefijo?: string
  /** Después del "Showing…", más tenue: "(filtered from 24)". */
  nota?: string
  /** Avisos a la izquierda, después del texto (el de las columnas que se arrastran). */
  children?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex min-h-[52px] flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-line-row px-4 py-2', className)}>
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-ink-muted">
        <span>
          {prefijo}Showing {desde} to {hasta} of {total} results
          {nota && <span className="font-medium text-ink-muted"> {nota}</span>}
        </span>
        {children}
      </p>
      {/* Celular: Rows per page a la izquierda y las páginas a la derecha, en su renglón (README, Celular, 2026-12-12). */}
      <div className="flex flex-wrap items-center gap-3 max-md:w-full max-md:justify-between">
        {onFilasPorPagina && filasPorPagina !== undefined && (
          <label className="flex items-center gap-2 text-xs font-semibold text-ink-muted">
            Rows per page:
            <select
              aria-label="Rows per page"
              value={filasPorPagina}
              onChange={(e) => onFilasPorPagina(Number(e.target.value))}
              className="h-7 rounded-md border border-line bg-surface px-2 text-[12px] font-normal text-ink md:pointer-coarse:h-9 focus:border-dash-blue focus:outline-none focus-visible:outline-2 focus-visible:outline-dash-blue"
            >
              {opciones.map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
        )}
        <span className="max-md:ml-auto"><Pagination pagina={pagina} paginas={paginas} onChange={onPagina} /></span>
      </div>
    </div>
  )
}

/** Paginación de una tabla propia (las que no son DataTable): la página, las filas por página y lo que va al PieTabla.
    Al buscar o filtrar, quien la usa vuelve a la primera con \`setPagina(1)\`. */
export function usePaginas<T>(filas: T[], inicial = 10) {
  const [porPagina, setPorPagina] = useState(inicial)
  const [pagina, setPagina] = useState(1)
  const paginas = Math.max(1, Math.ceil(filas.length / porPagina))
  const actual = Math.min(pagina, paginas)
  const visibles = filas.slice((actual - 1) * porPagina, actual * porPagina)
  const desde = filas.length ? (actual - 1) * porPagina + 1 : 0
  return {
    visibles, pagina: actual, setPagina, porPagina,
    pie: {
      desde, hasta: desde ? desde + visibles.length - 1 : 0, total: filas.length,
      pagina: actual, paginas, onPagina: setPagina,
      filasPorPagina: porPagina, onFilasPorPagina: (n: number) => { setPorPagina(n); setPagina(1) },
    },
  }
}

/* Celdas que se repiten en las tablas de la app. */

/** La flecha de la fila que se despliega: primera columna, gira al abrir. La llevan todas las tablas con detalle por
    fila (DataTable, Ledger, Treatment Plan); una fila que navega o abre un drawer no. Ver design-system.md (2026-10-18). */
export function RowChevron({ open }: { open: boolean }) {
  return <ChevronRight aria-hidden className={cn('size-4 shrink-0 text-ink-faint transition-transform', open && 'rotate-90')} />
}

/** El Avatar (ui/avatar, 32px) y el nombre como link. Pacientes y equipo, igual. */
export function PersonCell({ name, initials, photo, to, onClick }: {
  name: string
  initials: string
  /** Si la persona tiene foto, va adentro del mismo avatar. */
  photo?: string
  to?: string
  onClick?: () => void
}) {
  const clase = cn(TABLA_LINK, 'text-[13px]')
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <Avatar initials={initials} photo={photo} />
      {to ? (
        <Link to={to} onClick={(e) => e.stopPropagation()} className={clase}>{name}</Link>
      ) : onClick ? (
        <button type="button" onClick={onClick} className={clase}>{name}</button>
      ) : (
        /* Sin destino, el nombre es texto: a la ficha se entra por el ⋮ (Settings, 2026-11-18). */
        <span title={name} className="truncate text-[13px] text-ink">{name}</span>
      )}
    </span>
  )
}

/** Texto que se corta con "…" si no entra, con el texto completo al pasar el mouse. \`strong\` queda para el Builder: las
    tablas de la app no lo usan (patrón de tablas, design-system.md). */
export function TextCell({ children, strong }: { children: string; strong?: boolean }) {
  return <span title={children} className={cn('truncate', strong && 'font-medium text-ink')}>{children}</span>
}

/** Monto alineado a la derecha, con cifras de ancho fijo. */
export function AmountCell({ value }: { value: number }) {
  return <span className={cn('tabular-nums', value < 0 && 'text-dash-ok-fg')}>{value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}</span>
}
`})))()}export{n,i as r,r as t};