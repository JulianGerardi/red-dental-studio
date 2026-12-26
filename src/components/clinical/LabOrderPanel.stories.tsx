import type { Meta, StoryObj } from '@storybook/react-vite'
import { userEvent, within } from 'storybook/test'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FilterTrigger } from '@/components/ui/filter-menu'
import { Pill } from '@/components/ui/pill'
import { Bloque, ConRotulo, Lienzo, Muestras, Tabla, Token } from '@/design-system/kit'
import { esperar, pulsar, secuencia } from '@/design-system/play'
import { ORDENES } from '@/data/clinical-mode'
import { LabOrderPanel, ORDEN_TONO } from './LabOrderPanel'

const ANCHOS = { desktop: 1280, tablet: 768, phone: 390 } as const
type Args = { orders: number; width: keyof typeof ANCHOS }

/* El panel al ancho elegido; la key lo reinicia al cambiar los controles. */
function Panel({ orders, width }: Args) {
  return (
    <div className="max-w-full" style={{ width: ANCHOS[width] }}>
      <LabOrderPanel key={`${orders}-${width}`} ordenes={ORDENES.slice(0, orders)} />
    </div>
  )
}

/* La primera orden de Olivos Laboratory, en Pending. */
const abrirOlivos = async (c: { canvasElement: HTMLElement }) => {
  const [boton] = await within(c.canvasElement).findAllByRole('button', { name: /actions for lab order for Olivos Laboratory/i })
  await userEvent.click(boton)
}

const meta = {
  title: 'Modules/Clinical/LabOrderPanel',
  parameters: {
    layout: 'padded',
    docs: {
      story: { inline: false, iframeHeight: 760 },
      description: {
        component: [
          'La pestaña **Lab order** de Clinical Mode: `LabOrderPanel` es `RegistrosPanel` con `kind="Lab orders"`, el mismo panel de Prescription y Referral. Tabla estándar con *Filter* (Status y Provider) y *New lab order*; el ⋮ de cada fila con las acciones de su estado; el pie de todas las tablas.',
          '',
          'El detalle completo (las tres pestañas, las fichas y sus partes) está en **Modules / Clinical / Lab order, Prescription and Referral**.',
          '',
          '**Probalo:** en *Playground* filtrá por estado, abrí el menú de una fila y entrá a una ficha; desde *Controls* cambiá cuántas órdenes hay (0 muestra el vacío) y el ancho.',
        ].join('\n'),
      },
    },
  },
  args: { orders: ORDENES.length, width: 'desktop' },
  argTypes: {
    orders: { control: { type: 'range', min: 0, max: ORDENES.length, step: 1 }, description: 'Cuántas órdenes trae el panel. Con 0, el estado vacío; con más de 5 y Show en 5, la paginación.' },
    width: { control: 'inline-radio', options: Object.keys(ANCHOS), description: 'desktop 1280 · tablet 768 (la tabla scrollea adentro de su caja) · phone 390.' },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>

/* Buscá, filtrá y abrí el menú de una fila; cambiá cuántas órdenes hay y el ancho desde Controls. */
export const Playground: Story = { render: (args) => <Panel {...args} /> }

/* ── Parts ─────────────────────────────────────────────────────────── */

export const Parts: Story = {
  parameters: { controls: { disable: true }, docs: { story: { inline: true } } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Toolbar" nota="Sólo Filter y New (sin buscador ni filtro de fecha, como red.dev), en md: el nivel de página.">
        <Muestras>
          <ConRotulo rotulo="Filter (sin aplicar / con 2 estados)"><span className="flex gap-2"><FilterTrigger /><FilterTrigger count={2} /></span></ConRotulo>
          <ConRotulo rotulo="New lab order · primary md"><Button size="md"><Plus /> New lab order</Button></ConRotulo>
        </Muestras>
      </Bloque>
      <Bloque titulo="Status pills" nota="ORDEN_TONO: el mismo tono en la tabla, en el punto del filtro y en el detalle de la Problem List (RecordDetail).">
        <Muestras>
          {Object.entries(ORDEN_TONO).map(([e, tono]) => <ConRotulo key={e} rotulo={tono}><Pill tone={tono}>{e}</Pill></ConRotulo>)}
        </Muestras>
      </Bloque>
      <Bloque titulo="What each part does">
        <Tabla encabezado={['Part', 'What it does', 'Component']} minimo={720}>
          <tr><td className="font-semibold">Card</td><td>La card de la página: blanca, sombra, sin borde, 16px de aire.</td><td><code>TARJETA_PANEL</code></td></tr>
          <tr><td className="font-semibold">Filter</td><td>Estados de la orden, de a varios, con cantidad y color; sin nada tildado se ve todo. Se borra con Clear all.</td><td><code>DataTable filter</code> → FilterMenu</td></tr>
          <tr><td className="font-semibold">New lab order</td><td>La acción principal: abre la ficha vacía en Pending.</td><td><code>Button</code></td></tr>
          <tr><td className="font-semibold">Provider · Patient</td><td>El Avatar y el nombre, sin link.</td><td>como <code>PersonCell</code></td></tr>
          <tr><td className="font-semibold">Status</td><td>La pill del estado.</td><td><code>Pill</code></td></tr>
          <tr><td className="font-semibold">Expiration date</td><td>En rojo y semibold si vence pronto (<code>urgente</code>).</td><td>—</td></tr>
          <tr><td className="font-semibold">Row menu</td><td>La botonera de Lab order (README, 2026-12-01 y 2026-12-26): Edit en Pending o View después, con View PDF segundo │ Request, Delivered, Delayed │ Reject, Cancel (rojos) │ Delete, según el estado. Cada una pide confirmar.</td><td><code>RowActionsMenu</code></td></tr>
          <tr><td className="font-semibold">Footer</td><td>"Showing X to Y of N active prescriptions", Show 5 / 10 / 20 y las páginas.</td><td><code>DataTable</code></td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
  ),
}

/* ── States ────────────────────────────────────────────────────────── */

/* El filtro abierto: cada estado con su cantidad y su color. */
export const FilterOpen: Story = {
  name: 'Filter open',
  render: (args) => <Panel {...args} />,
  play: secuencia(pulsar(/^filter lab orders/i), esperar(/^Filters$/)),
}

/* Filtrado por Requested: el botón se pinta de azul con la cuenta y el pie cuenta sólo las 2 Requested. */
export const Filtered: Story = {
  render: (args) => <Panel {...args} />,
  play: async (c) => {
    await pulsar(/^filter lab orders/i)(c)
    await userEvent.click(await within(c.canvasElement.ownerDocument.body).findByRole('menuitemcheckbox', { name: /Requested/ }))
    await esperar(/Showing 1 to 2 of 2 results/)(c)
  },
}

/* El menú de una orden en Pending: Edit │ Request │ Cancel │ Delete. */
export const RowMenu: Story = {
  name: 'Row menu',
  render: (args) => <Panel {...args} />,
  play: async (c) => { await abrirOlivos(c); await esperar(/^Request$/)(c) },
}

/* Cancelar una orden: confirma y pasa a Canceled. */
export const Canceled: Story = {
  render: (args) => <Panel {...args} />,
  play: async (c) => {
    await abrirOlivos(c)
    await userEvent.click(await within(c.canvasElement.ownerDocument.body).findByRole('menuitem', { name: /^Cancel$/ }))
    await pulsar(/^Confirm$/)(c)
    await esperar(/marked as Canceled/)(c)
  },
}

/* Sin órdenes: el estado vacío del panel. */
export const Empty: Story = { args: { orders: 0 }, render: (args) => <Panel {...args} />, play: esperar(/no lab orders yet/i) }

/* En el teléfono: la barra baja en filas y la tabla scrollea de costado adentro de su caja. */
export const Phone: Story = { args: { width: 'phone' }, render: (args) => <Panel {...args} /> }

export const States: Story = {
  parameters: { controls: { disable: true }, docs: { story: { inline: true } } },
  render: () => (
    <Lienzo>
      <Bloque titulo="States">
        <Tabla encabezado={['State', 'When', 'Story']} minimo={620}>
          <tr><td className="font-semibold">Default</td><td>Las 9 órdenes del frame, sin filtro.</td><td>Playground</td></tr>
          <tr><td className="font-semibold">Filter open</td><td>Los seis estados con cantidad y color, en el orden del pedido.</td><td>Filter Open</td></tr>
          <tr><td className="font-semibold">Filtered</td><td>Filter azul con la cuenta; el pie cuenta sólo las filtradas ("Showing 1 to 2 of 2 results").</td><td>Filtered</td></tr>
          <tr><td className="font-semibold">Row menu</td><td>Edit (en Pending) o View (después) y las acciones del estado; Cancel en rojo mientras la orden sigue abierta.</td><td>Row Menu</td></tr>
          <tr><td className="font-semibold">Canceled</td><td>Confirmado, la orden pasa a Canceled.</td><td>Canceled</td></tr>
          <tr><td className="font-semibold">Empty</td><td>El paciente no tiene órdenes: "No lab orders yet".</td><td>Empty</td></tr>
          <tr><td className="font-semibold">Phone</td><td>La barra baja en filas; la tabla scrollea adentro de su caja.</td><td>Phone</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
  ),
}

/* ── Specs ─────────────────────────────────────────────────────────── */

export const Specs: Story = {
  parameters: { controls: { disable: true }, docs: { story: { inline: true } } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Specs">
        <Tabla encabezado={['Item', 'Value']} minimo={620}>
          <tr><td className="font-semibold">Card</td><td>Radio 8 · padding 16 · <Token nombre="white" /> · shadow-panel, sin borde</td></tr>
          <tr><td className="font-semibold">Toolbar</td><td>Alto 36 · search 260 · Filter md · botones lg · 8 entre piezas · 12 hasta la tabla</td></tr>
          <tr><td className="font-semibold">Table</td><td>La estándar: encabezado 44 en <Token nombre="surface-alt" />, filas 56, texto 13px <Token nombre="ink-soft" />, divisor <Token nombre="line-row" /></td></tr>
          <tr><td className="font-semibold">Columns</td><td>Provider y Patient se estiran (mín. 160) · Status 110 · Updated 110 · Created 110 · Expiration Date 120 · Actions 40</td></tr>
          <tr><td className="font-semibold">People</td><td>Avatar de 32 (Components / Text and data display / Avatars); nombre 13px medium <Token nombre="ink" /></td></tr>
          <tr><td className="font-semibold">Expiring soon</td><td>Semibold <Token nombre="dash-bad-fg" /></td></tr>
          <tr><td className="font-semibold">Rows per page</td><td>10 (entran las 9 del frame), con Show 5 / 10 / 20</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
  ),
}
