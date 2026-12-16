import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Pencil, Plus, Trash2, Users } from 'lucide-react'
import { AmountCell, DataTable, PersonCell, PieTabla, RowChevron, TextCell, type DataTableColumn } from './data-table'
import { Button } from './button'
import { DropdownMenuItem } from './dropdown-menu'
import { Pill, type PillTone } from './pill'
import { Bloque, Lienzo, Muestra, Tabla, Token } from '@/design-system/kit'

/* ── Datos de ejemplo ─────────────────────────────────────────────────────── */
type Paciente = { id: string; nombre: string; iniciales: string; email: string; nacimiento: string; provider: string; estado: 'Active' | 'Inactive' | 'Pending'; saldo: number; visita: string }

const NOMBRES = ['Sarah Stone', 'John Lorem', 'Maria Abril Viola', 'Elias Aguirre', 'Nadia Duarte', 'Mara Otero', 'Tomás Rivas', 'Lucía Paz', 'Diego Luna', 'Ana Beltrán', 'Pablo Ortiz', 'Julia Vega']
const PROVIDERS = ['Dr. Emily Chen', 'Dr. John Lorem', 'Dr. Ana Ruiz']
const ESTADOS: Paciente['estado'][] = ['Active', 'Active', 'Inactive', 'Pending']
const TONO: Record<Paciente['estado'], PillTone> = { Active: 'success', Inactive: 'neutral', Pending: 'warning' }

const PACIENTES: Paciente[] = Array.from({ length: 40 }, (_, i) => {
  const nombre = NOMBRES[i % NOMBRES.length]!
  return {
    id: `p-${i + 1}`,
    nombre,
    iniciales: nombre.split(' ').map((p) => p[0]).slice(0, 2).join(''),
    email: `${nombre.toLowerCase().split(' ')[0]}.${i + 1}@mail.com`,
    nacimiento: `${String((i % 28) + 1).padStart(2, '0')}/${String((i % 12) + 1).padStart(2, '0')}/19${60 + (i % 40)}`,
    provider: PROVIDERS[i % PROVIDERS.length]!,
    estado: ESTADOS[i % ESTADOS.length]!,
    saldo: ((i * 137) % 900) - 120,
    visita: `Sep ${(i % 28) + 1}, 2026`,
  }
})

/* Columnas disponibles: cada una sabe su encabezado, su ancho y qué dibujar. */
const COLUMNAS: Record<string, DataTableColumn<Paciente>> = {
  Name: { key: 'name', header: 'Full name', width: 220, locked: true, cell: (p) => <PersonCell name={p.nombre} initials={p.iniciales} /> },
  Email: { key: 'email', header: 'Email', cell: (p) => <TextCell>{p.email}</TextCell> },
  Birthday: { key: 'birthday', header: 'Birthday', width: 120, cell: (p) => p.nacimiento },
  Provider: { key: 'provider', header: 'Provider', width: 150, hideOnTablet: true, cell: (p) => <TextCell>{p.provider}</TextCell> },
  Status: { key: 'status', header: 'Status', width: 110, cell: (p) => <Pill tone={TONO[p.estado]}>{p.estado}</Pill> },
  'Last visit': { key: 'visit', header: 'Last visit', width: 120, hideOnTablet: true, cell: (p) => p.visita },
  Balance: { key: 'balance', header: 'Balance', width: 110, align: 'right', cell: (p) => <AmountCell value={p.saldo} /> },
}
const NOMBRES_COLUMNAS = Object.keys(COLUMNAS)

type Args = {
  columns: string[]
  rows: number
  search: boolean
  filter: boolean
  columnPicker: boolean
  resizable: boolean
  expandable: boolean
  reorderable: boolean
  selectable: boolean
  rowActions: boolean
  primaryAction: boolean
  clickableRows: boolean
  density: 'regular' | 'compact'
  pageSize: number
  state: 'ready' | 'loading' | 'error' | 'disabled'
  disabledRows: boolean
}

const meta = {
  title: 'Components/Text and data display/Tables',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'La tabla estándar de la app (`@/components/ui/data-table`). Tiene la misma anatomía que las tablas de Patients, Team, Accounts y Documents: **barra de arriba → encabezado → filas → pie**.',
          '',
          '**Cómo se arma:** le pasás las *columnas* (encabezado, ancho y qué dibujar en cada celda) y las *filas*. Selección, menú de fila, paginación y estado vacío se prenden con props.',
          '',
          '**Reducir, achicar y filtrar** (las funciones del Ledger): buscador, filtro por estado, *Columns* para ocultar columnas, bordes de columna que se arrastran para achicar o ensanchar, y filas que se despliegan para ver el detalle.',
          '',
          '**Armá tu tabla:** en *Playground* elegí columnas, cantidad de filas y funciones desde *Controls*. El código de la tabla que armaste aparece en *Show code*.',
        ].join('\n'),
      },
    },
  },
  args: {
    columns: ['Name', 'Email', 'Status', 'Balance'], rows: 24,
    search: true, filter: true, columnPicker: true, resizable: true, expandable: false, reorderable: false,
    selectable: true, rowActions: true, primaryAction: true, clickableRows: false,
    density: 'regular', pageSize: 10, state: 'ready', disabledRows: false,
  },
  argTypes: {
    columns: { control: 'check', options: NOMBRES_COLUMNAS, description: 'Qué columnas mostrar, en ese orden.' },
    rows: { control: { type: 'range', min: 0, max: 40, step: 1 }, description: 'Cantidad de filas. 0 muestra el estado vacío.' },
    search: { control: 'boolean', description: 'Buscador por nombre o email.', table: { category: 'Reduce, resize and filter' } },
    filter: { control: 'boolean', description: 'Embudo para filtrar por estado.', table: { category: 'Reduce, resize and filter' } },
    columnPicker: { control: 'boolean', description: 'Botón Columns para ocultar columnas. Full name no se puede ocultar.', table: { category: 'Reduce, resize and filter' } },
    resizable: { control: 'boolean', description: 'Arrastrá el borde de una columna para achicarla o ensancharla. Doble clic la devuelve a su ancho.', table: { category: 'Reduce, resize and filter' } },
    expandable: { control: 'boolean', description: 'Clic en la fila despliega el detalle: flecha al inicio y Expand / Collapse all.', table: { category: 'Reduce, resize and filter' } },
    reorderable: { control: 'boolean', description: 'Manija para reordenar filas arrastrando (o con ↑ ↓), como los planes de Insurance.' },
    selectable: { control: 'boolean', description: 'Casilla por fila y "seleccionar todo".' },
    rowActions: { control: 'boolean', description: 'Menú ⋮ con Edit y Delete en cada fila.' },
    primaryAction: { control: 'boolean', description: 'Botón New patient a la derecha de la barra.' },
    clickableRows: { control: 'boolean', description: 'La fila entera abre el detalle (sin expandir).' },
    density: { control: 'inline-radio', options: ['regular', 'compact'], description: 'regular 56px por fila · compact 44px. La fila crece si una celda tiene dos líneas.' },
    pageSize: { control: 'inline-radio', options: [5, 10, 20], description: 'Filas por página.' },
    state: { control: 'inline-radio', options: ['ready', 'loading', 'error', 'disabled'], description: 'loading: filas grises · error: no se pudo cargar, con Try again · disabled: toda la tabla de sólo lectura.', table: { category: 'States' } },
    disabledRows: { control: 'boolean', description: 'Los pacientes Inactive no se pueden elegir ni accionar.', table: { category: 'States' } },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>

/* Cada opción con su cantidad, como el filtro de Lab Order. */
const filtroEstado = (filas: Paciente[]) => ({
  label: 'Filter by status',
  options: (['Active', 'Inactive', 'Pending'] as const).map((e) => ({ value: e, count: filas.filter((p) => p.estado === e).length })),
  match: (p: Paciente, sel: string[]) => sel.includes(p.estado),
})
const BUSQUEDA = { placeholder: 'Search patients', match: (p: Paciente, q: string) => `${p.nombre} ${p.email}`.toLowerCase().includes(q.toLowerCase()) }

function Detalle({ p }: { p: Paciente }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4">
      {[['Email', p.email], ['Birthday', p.nacimiento], ['Provider', p.provider], ['Last visit', p.visita]].map(([k, v]) => (
        <div key={k}><dt className="text-[11px] font-semibold text-ink-muted">{k}</dt><dd className="text-ink">{v}</dd></div>
      ))}
    </dl>
  )
}

function Armada({ columns, rows, search, filter, columnPicker, resizable, expandable, reorderable, selectable, rowActions, primaryAction, clickableRows, density, pageSize, state = 'ready', disabledRows = false, permisosAlAbrir = false }: Args & { permisosAlAbrir?: boolean }) {
  const [reintentos, setReintentos] = useState(0)
  const [abierta, setAbierta] = useState<string | null>(null)
  const [orden, setOrden] = useState(PACIENTES)
  const reordenar = (origen: Paciente, destino: Paciente) =>
    setOrden((prev) => {
      const de = prev.indexOf(origen)
      const a = prev.indexOf(destino)
      const copia = prev.filter((p) => p !== origen)
      copia.splice(copia.indexOf(destino) + (de < a ? 1 : 0), 0, origen)
      return copia
    })
  /* En el orden lógico, no en el orden en que se tildaron. */
  const cols = NOMBRES_COLUMNAS.filter((c) => columns.includes(c)).map((c) => COLUMNAS[c]!)
  return (
    <div className="flex flex-col gap-3">
      <DataTable
        key={`${pageSize}-${rows}-${cols.map((c) => c.key).join()}`}
        columns={cols.length ? cols : [COLUMNAS.Name!]}
        rows={orden.slice(0, rows)}
        rowKey={(p) => p.id}
        rowLabel={(p) => p.nombre}
        search={search ? BUSQUEDA : undefined}
        filter={filter ? filtroEstado(orden.slice(0, rows)) : undefined}
        columnPicker={columnPicker}
        resizable={resizable}
        rowDetail={expandable ? (p) => <Detalle p={p} /> : undefined}
        reorder={reorderable ? { onReorder: reordenar } : undefined}
        selectable={selectable}
        rowActions={rowActions ? () => (
          <>
            <DropdownMenuItem><Pencil className="size-4 shrink-0" /> Edit</DropdownMenuItem>
            <DropdownMenuItem variant="destructive"><Trash2 className="size-4 shrink-0" /> Delete</DropdownMenuItem>
          </>
        ) : undefined}
        rowActionsLoad={permisosAlAbrir ? () => new Promise((ok) => setTimeout(ok, 1500)) : undefined}
        onRowClick={clickableRows ? (p) => setAbierta(p.nombre) : undefined}
        density={density}
        pageSize={pageSize}
        empty={rows === 0 ? { icon: Users, title: 'No patients yet', detail: 'Add your first patient to see them here.' } : undefined}
        actions={primaryAction ? <Button size="md"><Plus />New patient</Button> : undefined}
        loading={state === 'loading'}
        disabled={state === 'disabled'}
        error={state === 'error' ? { title: 'We couldn’t load the patients', detail: `The server did not answer. Check your connection and try again.${reintentos ? ` (${reintentos} retries)` : ''}`, onRetry: () => setReintentos((n) => n + 1) } : undefined}
        isRowDisabled={disabledRows ? (p) => p.estado === 'Inactive' : undefined}
      />
      {abierta && <p className="text-[12px] text-ink-muted">Row clicked: <b className="text-ink">{abierta}</b> (in the app this opens the detail).</p>}
    </div>
  )
}

const BASE: Args = {
  columns: ['Name', 'Email', 'Status'], rows: 6,
  search: false, filter: false, columnPicker: false, resizable: false, expandable: false, reorderable: false,
  selectable: false, rowActions: false, primaryAction: false, clickableRows: false,
  density: 'regular', pageSize: 10, state: 'ready', disabledRows: false,
}

/* Armá la tabla desde Controls. */
export const Playground: Story = { render: (args) => <Armada {...args} /> }

/* Las funciones del Ledger, todas prendidas. */
export const ReduceResizeAndFilter: Story = {
  name: 'Reduce, resize and filter',
  parameters: { controls: { include: ['search', 'filter', 'columnPicker', 'resizable', 'expandable'] } },
  args: { columns: ['Name', 'Email', 'Birthday', 'Provider', 'Status', 'Last visit', 'Balance'], search: true, filter: true, columnPicker: true, resizable: true, expandable: true },
  render: (args) => (
    <Lienzo className="max-w-none">
      <ul className="flex flex-col gap-1 text-[13px] text-ink-medium">
        <li><b className="text-ink">Reduce:</b> <i>Columns</i> oculta las columnas que no hacen falta; el buscador y el embudo reducen las filas. El pie dice cuántas quedan de cuántas.</li>
        <li><b className="text-ink">Resize:</b> pasá el mouse por el encabezado y arrastrá el borde de una columna. Doble clic la devuelve a su ancho; <i>Reset column widths</i> las devuelve todas.</li>
        <li><b className="text-ink">Expand:</b> clic en una fila despliega su detalle; <i>Collapse all</i> y <i>Expand all</i> aparecen apenas abrís una.</li>
      </ul>
      <Armada {...args} />
    </Lienzo>
  ),
}

const PASOS: { titulo: string; texto: string; codigo: string }[] = [
  {
    titulo: 'Define the columns',
    texto: 'Una columna por dato: el encabezado, un ancho fijo en px (o ninguno, para la que se estira) y qué dibujar en la celda. Los montos van a la derecha.',
    codigo: `const columns: DataTableColumn<Patient>[] = [
  { key: 'name', header: 'Full name', width: 220, cell: (p) => <PersonCell name={p.name} initials={p.initials} /> },
  { key: 'email', header: 'Email', cell: (p) => <TextCell>{p.email}</TextCell> },
  { key: 'status', header: 'Status', width: 110, cell: (p) => <Pill tone="success">{p.status}</Pill> },
  { key: 'balance', header: 'Balance', width: 110, align: 'right', cell: (p) => <AmountCell value={p.balance} /> },
]`,
  },
  {
    titulo: 'Pass the rows',
    texto: 'Las filas y cómo identificar cada una. Con eso ya hay tabla, con pie y paginación de 10.',
    codigo: `<DataTable columns={columns} rows={patients} rowKey={(p) => p.id} />`,
  },
  {
    titulo: 'Turn on what it needs',
    texto: 'Selección, menú de fila, acción principal y estado vacío, sólo si la pantalla los usa.',
    codigo: `<DataTable
  columns={columns} rows={patients} rowKey={(p) => p.id}
  selectable
  rowActions={(p) => <DropdownMenuItem onSelect={() => edit(p)}>Edit</DropdownMenuItem>}
  actions={<Button size="md"><Plus />New patient</Button>}
  empty={{ title: 'No patients yet', detail: 'Add your first patient.' }}
/>`,
  },
  {
    titulo: 'Let people reduce, resize and filter',
    texto: 'Las funciones del Ledger, cuando la tabla tiene muchas columnas o muchas filas: buscar, filtrar, ocultar columnas, arrastrar anchos y desplegar el detalle de una fila.',
    codigo: `<DataTable
  columns={columns} rows={patients} rowKey={(p) => p.id}
  search={{ placeholder: 'Search patients', match: (p, q) => p.name.toLowerCase().includes(q.toLowerCase()) }}
  filter={{ label: 'Filter by status', options: [{ value: 'Active', count: 12 }, 'Inactive'], match: (p, sel) => sel.includes(p.status) }}
  columnPicker
  resizable
  rowDetail={(p) => <PatientSummary patient={p} />}
/>`,
  },
]

export const HowToBuild: Story = {
  name: 'How to build a table',
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <ol className="flex flex-col gap-6">
        {PASOS.map((p, i) => (
          <li key={p.titulo} className="grid grid-cols-1 gap-3 md:grid-cols-[260px_1fr]">
            <div>
              <p className="text-[13px] font-semibold"><span className="text-dash-blue">{i + 1}.</span> {p.titulo}</p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-ink-muted">{p.texto}</p>
            </div>
            <pre className="overflow-x-auto rounded-lg bg-ink px-4 py-3 font-mono text-[11.5px] leading-relaxed text-white">{p.codigo}</pre>
          </li>
        ))}
      </ol>
      <Bloque titulo="Result">
        <Armada {...BASE} columns={['Name', 'Email', 'Status', 'Balance']} rows={12} search filter columnPicker resizable selectable rowActions primaryAction pageSize={5} />
      </Bloque>
    </Lienzo>
  ),
}

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Loading" nota="Mientras llegan los datos: filas grises con la forma de las columnas, sin pie. La barra y las casillas no se pueden tocar.">
        <Armada {...BASE} selectable search state="loading" />
      </Bloque>
      <Bloque titulo="Error" nota="No se pudieron traer los datos: qué pasó, qué hacer y Try again. No se muestran filas viejas como si estuvieran al día.">
        <Armada {...BASE} search state="error" />
      </Bloque>
      <Bloque titulo="Disabled" nota="Toda la tabla de sólo lectura, por ejemplo sin permiso de edición o mientras se guarda: se ve al 60% y nada responde.">
        <Armada {...BASE} rows={4} selectable rowActions search state="disabled" />
      </Bloque>
      <Bloque titulo="Disabled rows" nota="Filas que no se pueden elegir ni accionar (acá, los pacientes Inactive): texto atenuado, casilla deshabilitada y sin menú. Seleccionar todo las saltea.">
        <Armada {...BASE} rows={8} selectable rowActions disabledRows />
      </Bloque>
      <Bloque titulo="Empty" nota="Sin filas: el estado vacío dice por qué y qué hacer. No hay pie.">
        <Armada {...BASE} rows={0} />
      </Bloque>
      <Bloque titulo="No results" nota="Hay datos pero la búsqueda o el filtro no encuentra nada: se dice eso, no “no hay datos”.">
        <SinResultados />
      </Bloque>
      <Bloque titulo="Selected rows" nota="La fila elegida toma el fondo azul claro y el pie cuenta cuántas hay.">
        <Armada {...BASE} rows={4} selectable />
      </Bloque>
      <Bloque titulo="Compact" nota="44px por fila, para listas largas dentro de un panel.">
        <Armada {...BASE} rows={4} density="compact" />
      </Bloque>
      <Bloque titulo="Loading row permissions" nota="Con rowActionsLoad, el ⋮ pide los permisos de la fila al abrirse (fetch-on-open, CON-4218): spinner en el botón mientras llegan y el menú se abre solo; la fila no cambia. Abrí uno. Regla en Patterns / Permissions.">
        <Armada {...BASE} rows={4} rowActions permisosAlAbrir />
      </Bloque>
      <Bloque titulo="Doesn't fit: fixed ⋮" nota="Si la tabla es más ancha que su caja, el ⋮ queda fijo a la derecha con una línea que lo separa de lo que scrollea (#305). Sólo cuando desborda; si entra, va en su columna como siempre. En celular igual: la tabla scrollea de costado con el ⋮ fijo, no se arma como lista (#307 lo probó y #311 lo revirtió).">
        <div className="w-[560px] max-w-full"><Armada {...BASE} rows={4} rowActions /></div>
      </Bloque>
      <Bloque titulo="Tablet: secondary columns hidden" nota="hideOnTablet en la columna: debajo de 1024 px arranca oculta y Columns la vuelve a mostrar. Acá, Provider y Last visit (mirá On each device, 768). Billing y el Ledger del paciente arrancan así.">
        <Armada {...BASE} rows={3} columnPicker />
      </Bloque>
      <Bloque titulo="Expanded row" nota="defaultExpanded: la fila arranca desplegada y la tabla abre en su página (Clinical Mode lo usa al saltar de una pestaña a la otra). Con una fila abierta aparecen Collapse all y Expand all.">
        <ConDetalleAbierto />
      </Bloque>
    </Lienzo>
  ),
}

/* Una fila desplegada desde el principio, en la segunda página. */
function ConDetalleAbierto() {
  return (
    <DataTable
      columns={[COLUMNAS.Name!, COLUMNAS.Email!, COLUMNAS.Status!]}
      rows={PACIENTES.slice(0, 8)}
      rowKey={(p) => p.id}
      rowDetail={(p) => <Detalle p={p} />}
      defaultExpanded={['p-7']}
      pageSize={5}
    />
  )
}

/* Búsqueda sin resultados: la tabla con el buscador ya cargado. */
function SinResultados() {
  return (
    <DataTable
      columns={[COLUMNAS.Name!, COLUMNAS.Email!, COLUMNAS.Status!]}
      rows={PACIENTES.slice(0, 6).filter((p) => p.nombre.includes('zzz'))}
      rowKey={(p) => p.id}
      empty={{ title: 'No patients found', detail: 'Try a different name or email.' }}
    />
  )
}

export const Specs: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Parts" nota="Cada parte con su alto y sus colores, tomados de data-table.tsx y src/index.css.">
        <Tabla encabezado={['Part', 'Height', 'Fill', 'Text', 'Divider']} minimo={760}>
          <tr><td className="font-semibold">Container</td><td>—</td><td><Token nombre="white" /></td><td>—</td><td><Token nombre="line-row" /> · radius 8px</td></tr>
          <tr><td className="font-semibold">Header row</td><td className="tabular-nums">44px</td><td><Token nombre="surface-alt" /></td><td><Token nombre="ink-muted" /> 11px Semibold</td><td>—</td></tr>
          <tr><td className="font-semibold">Row</td><td className="tabular-nums">56px · 44px compact (grows if a cell has two lines)</td><td><Token nombre="white" /></td><td><Token nombre="ink-soft" /> 13px</td><td><Token nombre="line-row" /></td></tr>
          <tr><td className="font-semibold">Selected row</td><td>—</td><td><Token nombre="dash-count-bg" /></td><td>—</td><td>—</td></tr>
          <tr><td className="font-semibold">Row chevron</td><td className="tabular-nums">16px icon, first column</td><td>—</td><td><Token nombre="ink-faint" /> · turns 90° open</td><td>—</td></tr>
          <tr><td className="font-semibold">Open row detail</td><td>—</td><td><Token nombre="surface-subtle" /></td><td><Token nombre="ink-soft" /> 13px · starts at the first column (44px)</td><td><Token nombre="line-soft" /></td></tr>
          <tr><td className="font-semibold">Footer</td><td className="tabular-nums">52px</td><td><Token nombre="white" /></td><td><Token nombre="ink-muted" /> 12px Semibold</td><td><Token nombre="line-row" /></td></tr>
        </Tabla>
      </Bloque>
      <Bloque titulo="Row chevron" nota="RowChevron, la flecha de la fila que se despliega. La usan DataTable (rowDetail), el Ledger, Ledger Transactions de los pagos y la tabla de Treatment Plan: misma pieza en todas.">
        <div className="flex flex-wrap gap-8">
          <Muestra titulo="Closed" nota="Apunta a la derecha."><span className="flex h-10 items-center"><RowChevron open={false} /></span></Muestra>
          <Muestra titulo="Open" nota="Gira 90° y apunta al detalle."><span className="flex h-10 items-center"><RowChevron open /></span></Muestra>
        </div>
      </Bloque>
      <Bloque titulo="Rules">
        <ul className="flex list-disc flex-col gap-1 pl-5 text-[13px] text-ink-medium">
          <li>One column stretches (the one without a width); the rest have a fixed width so header and rows line up.</li>
          <li>Amounts align right with tabular numbers; text that does not fit ends in “…” and shows in full on hover.</li>
          <li>A row that unfolds a detail always starts with the chevron (<code>RowChevron</code>), in every table: DataTable, Ledger, Ledger Transactions of a payment and Treatment Plan. A row that navigates or opens a drawer does not carry it.</li>
          <li>If the columns do not fit, the table scrolls inside its box: the page never scrolls sideways. An open row detail stays in the visible part while the table scrolls.</li>
          <li>Above the table, never inside it: the Filter goes on the left, next to the search; without a search it opens the bar (<code>toolbarStart</code>, <code>align="start"</code>). Columns and the main action on the right (#306).</li>
          <li>On tablet (under 1024px) secondary columns start hidden (<code>hideOnTablet</code>) and the ⋮ stays fixed on the right when the table does not fit (#305). On phone too: the table scrolls sideways with the fixed ⋮; rows are not turned into a list (tried in #307, reverted in #311).</li>
          <li>Filter options can carry the count and the color dot of their pill (<code>FilterOption</code>), as in Lab Order.</li>
          <li>Turn on Columns and resizable columns when the table has more columns than fit; search and filter when it has more rows than one page.</li>
        </ul>
      </Bloque>
      <Bloque titulo="Pattern for every table" nota="Julián, 2026-10-09. La guía son Locations, Employees y Patients. Las tablas propias (role=table: el editor de un fee schedule, los rangos de una coverage table, las de los drawers) usan las mismas clases de lib/estilos.ts.">
        <Tabla encabezado={['Piece', 'Rule', 'Class']} minimo={760}>
          <tr><td className="font-semibold">Header</td><td>Banda <Token nombre="surface-alt" />, 11px Semibold <Token nombre="ink-muted" /></td><td className="font-mono text-xs">TABLA_ENCABEZADO</td></tr>
          <tr><td className="font-semibold">Cell</td><td>13px Regular <Token nombre="ink-soft" />, también códigos, montos y descripciones: nada en negrita, negro ni gris claro</td><td className="font-mono text-xs">TABLA_TEXTO · TABLA_FILA</td></tr>
          <tr><td className="font-semibold">Link</td><td>Sólo lo que navega: <Token nombre="dash-blue" /> Semibold, subrayado al pasar el mouse (el nombre que abre la ficha, como en Patients). En Settings (Locations, Employees, Accounts) el nombre es texto: a la ficha se entra sólo por el ⋮ (2026-11-18)</td><td className="font-mono text-xs">TABLA_LINK · PersonCell (sin <code>to</code>: texto)</td></tr>
          <tr><td className="font-semibold">Row actions</td><td>Cada ítem del ⋮ lleva ícono de 16px a la izquierda y un nombre corto sin repetir la entidad: <i>Edit</i> (lápiz) primero, <i>Delete</i> (tacho), lo destructivo en rojo (Julián, 2026-11-18). Lo que no se puede hacer queda gris con el motivo en un tooltip (<code>motivo</code>), nunca escondido; con <code>rowActionsLoad</code> el ⋮ pide los permisos de la fila al abrirse (ver States)</td><td className="font-mono text-xs">DropdownMenuItem · RowActionsItems</td></tr>
          <tr><td className="font-semibold">Box</td><td>Borde <Token nombre="line-row" />, radius 8px, línea entre filas. No recorta (sin overflow-hidden): un select de una celda se abre por encima</td><td className="font-mono text-xs">TABLA_MARCO</td></tr>
          <tr><td className="font-semibold">Row that unfolds</td><td>Flecha al inicio que gira al abrir, clic en toda la fila, <i>Collapse all / Expand all</i> desde que hay una abierta y el detalle alineado con la primera columna. Igual en todas las tablas (Julián, 2026-10-18)</td><td className="font-mono text-xs">rowDetail · RowChevron</td></tr>
          <tr><td className="font-semibold">Exceptions</td><td>El color semántico de un dato (crédito en verde, vencido en rojo) y las pills de estado</td><td>—</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
  ),
}

/* El pie de toda tabla, también de las propias (Ledger, Treatment Plan). */
function Pie({ total }: { total: number }) {
  const [pagina, setPagina] = useState(1)
  const [filas, setFilas] = useState(10)
  const paginas = Math.max(1, Math.ceil(total / filas))
  const desde = total ? (pagina - 1) * filas + 1 : 0
  return <PieTabla desde={desde} hasta={Math.min(pagina * filas, total)} total={total} pagina={pagina} paginas={paginas} onPagina={setPagina} filasPorPagina={filas} onFilasPorPagina={(n) => { setFilas(n); setPagina(1) }} />
}

export const Footer: Story = {
  name: 'PieTabla (footer)',
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Footer" nota="Showing X to Y of N results (siempre results), Rows per page 10 / 25 / 50 y el paginador, que sólo aparece con más de una página.">
        <Muestra titulo="339 results"><div className="w-[760px] rounded-b-lg border border-line-row bg-surface"><Pie total={339} /></div></Muestra>
        <Muestra titulo="One page: no paginator"><div className="w-[760px] rounded-b-lg border border-line-row bg-surface"><Pie total={7} /></div></Muestra>
      </Bloque>
    </Lienzo>
  ),
}
