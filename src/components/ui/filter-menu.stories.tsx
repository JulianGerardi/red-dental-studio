import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { CircleAlert, ClipboardList, Siren, Stethoscope } from 'lucide-react'
import { FilterMenu, FilterOptionLabel, FilterTrigger } from './filter-menu'
import { ColumnPicker } from '@/components/patients/ledger/ColumnPicker'
import { SearchButton } from '@/components/ui/search-button'
import { Button } from '@/components/ui/button'
import { DateNav } from '@/components/ui/date-nav'
import { Tabs } from '@/components/ui/tabs'
import { SettingsSearch } from '@/components/settings/SettingsSearch'
import { Bloque, ConRotulo, Lienzo, Muestras, Tabla, useMedidas } from '@/design-system/kit'
import { esperar } from '@/design-system/play'
import { userEvent, within } from 'storybook/test'

type Args = { kind: 'multiple' | 'single' | 'with search'; size: 'sm' | 'md'; counts: boolean; disabled: boolean; align: 'start' | 'end' }

const meta = {
  title: 'Components/Forms and input/Filter',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'El filtro de la app (`@/components/ui/filter-menu`), uno solo para todas las pantallas: Dashboard, Ledger, Accounts overview, la tabla estándar, la Problem List, Workflows y el buscador de procedimientos.',
          '',
          '**El botón** es siempre el mismo: ícono, "Filter" y, con filtros aplicados, azul con la cantidad. **El menú** tiene grupos de varias opciones (casillas) o de una (radio), cada opción con su cantidad (y su ícono si es una categoría), sin puntos de color; búsqueda opcional y Clear all. Se aplica al tocar.',
          '',
          '**Tamaños:** md (36px) junto a buscadores; sm (28px) en encabezados de cards y paneles.',
          '',
          '**En una barra de herramientas** Columns usa el mismo botón (`filterTriggerClasses`): en el Ledger y en las tablas, Filter y Columns tienen el mismo alto, letra y borde, y los dos se pintan de azul cuando algo está aplicado.',
          '',
          '**Dónde va (#306, 2026-12-01):** siempre a la izquierda, con el buscador. Pegado al campo (o después de *Search* en Settings); sin buscador, abriendo la barra (`toolbarStart` en `DataTable`); con fecha, antes de `ui/date-nav`. La acción principal, Columns y los controles de vista van en la otra punta. A la izquierda, el menú abre hacia la derecha: `align="start"`. Ver *Specs › Placement* y *Patterns / Tables*.',
          '',
          '**Probalo:** en *Playground* cambiá el tipo de filtro, el tamaño, las cantidades y para qué lado abre el menú desde *Controls*.',
        ].join('\n'),
      },
    },
  },
  args: { kind: 'multiple', size: 'md', counts: true, disabled: false, align: 'start' },
  argTypes: {
    kind: { control: 'inline-radio', options: ['multiple', 'single', 'with search'], description: 'Varias opciones (casillas), una (radio, con un valor por defecto) o con búsqueda.' },
    size: { control: 'inline-radio', options: ['md', 'sm'], description: 'md 32px junto a buscadores · sm 28px en encabezados de cards.' },
    counts: { control: 'boolean', description: 'Cuántas filas tiene cada opción.' },
    disabled: { control: 'boolean', description: 'Deshabilitado: la tabla está cargando o sin permiso.' },
    align: { control: 'inline-radio', options: ['start', 'end'], description: 'Borde del botón al que se alinea el menú. start: el Filter a la izquierda de la barra (la regla); end (por defecto del componente): en el encabezado de una card, a la derecha.' },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>

const OPERATORIOS = ['Operatory 1', 'Operatory 2', 'Operatory 3']
const ESTADOS = [
  { value: 'Active', count: 6 },
  { value: 'In treatment', count: 1 },
  { value: 'Monitoring', count: 1 },
  { value: 'Discarded', count: 1 },
]
const TIPOS = [
  { value: 'Procedure', icon: Stethoscope, count: 1 },
  { value: 'Emergency', icon: Siren, count: 1 },
  { value: 'Complication', icon: CircleAlert, count: 0, disabled: true },
  { value: 'Questionnaire', icon: ClipboardList, count: 4 },
]

function Demo({ kind, size, counts, disabled, align }: Args) {
  const [varios, setVarios] = useState<string[]>(['Operatory 2'])
  const [uno, setUno] = useState('Active')
  const [tipos, setTipos] = useState<string[]>([])
  const [q, setQ] = useState('')
  const conCuenta = <T extends { count?: number }>(o: T) => (counts ? o : { ...o, count: undefined })
  return (
    <div className={`flex h-80 items-start gap-4 ${align === 'end' ? 'justify-end' : ''}`}>
      {kind === 'multiple' && (
        <FilterMenu label="Filter appointments" size={size} align={align} disabled={disabled} groups={[{ title: 'Operatory', options: OPERATORIOS.map((o, i) => conCuenta({ value: o, count: i + 2 })), value: varios, onChange: setVarios }]} />
      )}
      {kind === 'single' && (
        <FilterMenu label="Filter by status" size={size} align={align} disabled={disabled} groups={[{ type: 'single', title: 'Status', defaultValue: 'Active', options: ESTADOS.map(conCuenta), value: uno, onChange: setUno }]} />
      )}
      {kind === 'with search' && (
        <FilterMenu
          label="Filter workflows" size={size} align={align} disabled={disabled}
          groups={[{ title: 'Workflow type', options: TIPOS.map(conCuenta), value: tipos, onChange: setTipos }]}
          search={{ label: 'Code or description', placeholder: 'e.g. TRIAGE or Social', value: q, onChange: setQ }}
          result="6 of 6 workflows"
        />
      )}
    </div>
  )
}

export const Playground: Story = { render: (args) => <Demo {...args} /> }

/* Las piezas: el botón en sus estados y lo que lleva cada opción del menú. */
export const Parts: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Trigger" nota="El mismo botón en todas las pantallas. Sin filtros, blanco; con filtros aplicados, azul con la cantidad.">
        <Muestras>
          <ConRotulo rotulo="md · none applied"><FilterTrigger /></ConRotulo>
          <ConRotulo rotulo="md · 2 applied"><FilterTrigger count={2} /></ConRotulo>
          <ConRotulo rotulo="sm · in card headers"><FilterTrigger size="sm" /></ConRotulo>
          <ConRotulo rotulo="sm · 1 applied"><FilterTrigger size="sm" count={1} /></ConRotulo>
        </Muestras>
      </Bloque>
      <Bloque titulo="Option" nota="Nombre y cantidad; una categoría lleva su ícono. Sin puntos de color.">
        <div className="flex w-[240px] flex-col gap-1 rounded-lg border border-line p-1 text-[13px]">
          {[ESTADOS[0]!, TIPOS[3]!, { value: 'Operatory 1', count: 3 }, { value: 'No results', count: 0 }].map((o) => (
            <div key={o.value} className="flex items-center gap-2 rounded-md px-2 py-1"><FilterOptionLabel o={o} /></div>
          ))}
        </div>
      </Bloque>
    </Lienzo>
  ),
}

/* Estados del filtro; el menú abierto se ve en Open. */
export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Tabla encabezado={['State', 'Sample', 'What it means']} minimo={720}>
      <tr><td className="font-semibold">Default</td><td><FilterTrigger /></td><td className="text-ink-medium">Sin filtros: se ve todo (o el valor por defecto, como Active en la Problem List).</td></tr>
      <tr><td className="font-semibold">Active</td><td><FilterTrigger count={2} /></td><td className="text-ink-medium">Hay filtros aplicados: azul con cuántos. Clear all los saca.</td></tr>
      <tr><td className="font-semibold">Disabled</td><td><FilterTrigger disabled /></td><td className="text-ink-medium">La tabla está cargando o es de sólo lectura.</td></tr>
    </Tabla>
  ),
}

/* El menú abierto, con una opción selected y la búsqueda. */
export const Open: Story = {
  args: { kind: 'with search' },
  render: (args) => <Demo {...args} />,
  play: async (c) => {
    await userEvent.click(await within(c.canvasElement).findByRole('button', { name: /filter workflows/i }))
    await esperar(/code or description/i)(c)
  },
}

/* Las tres barras de la app con el Filter a la izquierda (#306). */
function Ubicaciones() {
  const [q, setQ] = useState('')
  const [fecha, setFecha] = useState<Date>(new Date(2022, 4, 31))
  const [vista, setVista] = useState<'Day' | 'Week' | 'Month'>('Week')
  const barra = 'flex w-full max-w-[760px] flex-wrap items-center justify-between gap-2 rounded-lg bg-page-background p-3'
  return (
    <div className="flex flex-col gap-4">
      <ConRotulo rotulo="With a search · Settings (campo, Search, Filter)">
        <div className={barra}>
          <div className="flex flex-wrap items-center gap-3"><SettingsSearch value={q} onChange={setQ} placeholder="Search accounts" /><FilterTrigger label="Filter by status" /></div>
          <Button size="md">New account</Button>
        </div>
      </ConRotulo>
      <ConRotulo rotulo="Without a search · Records (toolbarStart)">
        <div className={barra}>
          <FilterTrigger label="Filter lab orders" />
          <Button size="md">New lab order</Button>
        </div>
      </ConRotulo>
      <ConRotulo rotulo="With a date · Scheduling (Filter, después DateNav)">
        <div className={barra}>
          <div className="flex flex-wrap items-center gap-2"><FilterTrigger label="Filter calendar" /><DateNav value={fecha} onChange={setFecha} periodo="week" hoy={new Date(2022, 4, 31)} /></div>
          <Tabs aria-label="Calendar view" tabs={['Day', 'Week', 'Month'] as const} value={vista} onChange={setVista} />
        </div>
      </ConRotulo>
    </div>
  )
}

function Medida({ size, count }: { size: 'sm' | 'md'; count: number }) {
  const { ref, m } = useMedidas()
  return (
    <tr>
      <td className="font-semibold">{size}{count ? ' · active' : ''}</td>
      <td><div ref={ref} className="inline-flex"><FilterTrigger size={size} count={count} /></div></td>
      <td className="tabular-nums">{m?.alto}</td>
      <td className="tabular-nums">{m?.padding}</td>
      <td className="tabular-nums">{m?.texto}</td>
      <td className="tabular-nums">{m?.icono}</td>
      <td className="tabular-nums">{m?.radio}</td>
    </tr>
  )
}

export const Specs: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Placement" nota={'Siempre a la izquierda, con el buscador; sin buscador abre la barra; con fecha, primero el Filter. En la otra punta, la acción principal o los controles de vista. Menú con align="start". Excepciones: el encabezado de una card o panel (sm, a la derecha del título, align="end") y el buscador de ancho completo de un drawer (#306).'}>
        <Ubicaciones />
      </Bloque>
      <Bloque titulo="In a toolbar" nota="El buscador primero, después Filter y las demás herramientas con el mismo botón (Columns). Así se ve la barra del Ledger.">
        <div className="flex h-48 flex-wrap items-start gap-3">
          <input aria-label="Search" placeholder="Search by code, description or provider" className="h-9 w-[260px] rounded-md border border-line bg-white px-3 text-[13px] placeholder:text-ink-faint" />
          <SearchButton onClick={() => {}} className="h-9" />
          <FilterTrigger />
          <ColumnPicker columnas={[{ id: 'fecha', label: 'Date', bloqueada: true }, { id: 'monto', label: 'Amount' }]} ocultas={[]} onToggle={() => {}} onReset={() => {}} />
          <ColumnPicker columnas={[{ id: 'fecha', label: 'Date', bloqueada: true }, { id: 'monto', label: 'Amount' }]} ocultas={['monto']} onToggle={() => {}} onReset={() => {}} />
        </div>
      </Bloque>
      <Bloque titulo="Trigger" nota="Medidas leídas del botón dibujado. El menú mide 248px de ancho.">
        <Tabla encabezado={['Size', 'Sample', 'Height', 'Padding', 'Text', 'Icon', 'Radius']} minimo={720}>
          <Medida size="md" count={0} />
          <Medida size="md" count={2} />
          <Medida size="sm" count={0} />
        </Tabla>
      </Bloque>
    </Lienzo>
  ),
}
