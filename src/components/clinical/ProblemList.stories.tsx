import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bloque, Lienzo, Tabla } from '@/design-system/kit'
import { userEvent, within } from 'storybook/test'
import { TooltipProvider } from '@/components/ui/tooltip'
import { NoteCell, ProblemList, ToothCell } from './ProblemList'
import { escribir, esperar, secuencia } from '@/design-system/play'

const meta = {
  title: 'Modules/Clinical/ProblemList',
  component: ProblemList,
  parameters: {
    layout: 'padded',
    docs: {
      story: { inline: false, iframeHeight: 560 },
      description: {
        component: [
          "La tabla del Overview de Clinical Mode, con las pestañas **Problem List** y **Procedures** como en red.dev, sobre la tabla estándar (Components / Text and data display / Tables).",
          "",
          "**Barra:** el buscador primero y después el filtro de estado (Components / Forms and input / Filter): Active por defecto en Problem List, All en Procedures. Cambiar un estado desde el menú de la fila se puede deshacer.",
          "",
          "**Detalle de fila** (2026-10-08): clic en una fila la despliega como en el Ledger, con *Expand all / Collapse all*, y muestra lo que cuelga del registro: caso, visitas y turno, órdenes de laboratorio, derivaciones, hallazgos y consentimiento (Modules / Clinical / RecordDetail). Un link a un registro de la otra pestaña cambia de pestaña y lo abre.",
          "",
          "**Probalo:** en *Playground* cambiá de pestaña, buscá, filtrá y abrí una fila.",
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof ProblemList>

export default meta
type Story = StoryObj<typeof meta>

/* Problem List con el filtro en Active, como abre en red.dev. */
export const Playground: Story = {}

/* La otra pestaña: los procedimientos del paciente, con el filtro en All. */
export const Procedures: Story = {
  play: async (c) => {
    await userEvent.click(await within(c.canvasElement).findByRole('tab', { name: 'Procedures' }))
    await esperar(/D0220/)(c)
  },
}

/* Una fila desplegada: el detalle con sus bloques, sin botón de registro completo. */
export const ExpandedRow: Story = {
  name: 'Expanded row',
  play: async (c) => {
    const canvas = within(c.canvasElement)
    await userEvent.click(await canvas.findByRole('tab', { name: 'Procedures' }))
    await userEvent.click(await canvas.findByText(/Extraction – erupted tooth/))
    await esperar(/Bridge Option/)(c)
  },
}

/* Del detalle de un procedimiento a su hallazgo: cambia a Problem List con la fila abierta. */
export const JumpToFinding: Story = {
  name: 'Jump to finding',
  play: async (c) => {
    const canvas = within(c.canvasElement)
    await userEvent.click(await canvas.findByRole('tab', { name: 'Procedures' }))
    await userEvent.click(await canvas.findByText(/Incisional biopsy/))
    await userEvent.click(await canvas.findByRole('button', { name: /Abscess \(morphologic abnormality\)/ }))
    await esperar(/Source exam/)(c)
  },
}

/* Búsqueda sin resultados: estado vacío "No problems found". */
export const NoResults: Story = { play: secuencia(escribir(/search/i, 'zzzz'), esperar(/no problems found/i)) }

/* El ⋮ de una condición activa: Edit │ Monitor · Refer · Clinic declined │ los resultados │ Delete (accionesCondicion). */
export const RowMenu: Story = {
  play: async (c) => {
    const [primera] = await within(c.canvasElement).findAllByRole('button', { name: /actions for abscess/i })
    await userEvent.click(primera)
    await esperar(/Patient declined/)(c)
  },
}

/* Las piezas de cada fila: la nota (con y sin texto) y la pieza. */
export const Parts: Story = {
  render: () => (
    <TooltipProvider>
      <div className="flex flex-wrap items-center gap-6">
        <NoteCell nota="Reports fatigue for the last week; no fever." />
        <NoteCell />
        <ToothCell pieza={14} />
        <ToothCell />
      </div>
    </TooltipProvider>
  ),
}

/* El filtro de estado (Components / Forms and input / Filter) abierto: Active por defecto, con la cantidad y el color de cada estado. */
export const StatusFilterOpen: Story = {
  play: async (c) => {
    await userEvent.click(await within(c.canvasElement).findByRole('button', { name: /filter problems by status/i }))
    await esperar(/clinic declined/i)(c)
  },
}

/* Estados de la tabla. */
export const States: Story = {
  parameters: { layout: 'padded', controls: { disable: true }, docs: { story: { inline: true } } },
  render: () => (
    <Lienzo>
      <Bloque titulo="States">
        <Tabla encabezado={["State", "When", "Story"]} minimo={560}>
          <tr><td className="font-semibold">Default</td><td>Problem List con el filtro en Active.</td><td>Playground</td></tr>
          <tr><td className="font-semibold">Procedures</td><td>La otra pestaña, con el filtro en All.</td><td>Procedures</td></tr>
          <tr><td className="font-semibold">Empty</td><td>Búsqueda o filtro sin resultados: No problems found.</td><td>No Results</td></tr>
          <tr><td className="font-semibold">Row menu</td><td>Condition: Edit │ Reactivate · Monitor · Refer · Clinic declined │ Treated · Treated externally · No treatment needed · Patient declined │ Delete (sólo Delete en rojo; Treated gris sin un procedimiento Completed). Procedure: la botonera de Procedure actions.</td><td>Row Menu</td></tr>
          <tr><td className="font-semibold">Expanded row</td><td>Clic en la fila: el detalle (RecordDetail) y, arriba, Collapse all / Expand all.</td><td>Expanded Row</td></tr>
          <tr><td className="font-semibold">Jump</td><td>Un link a un registro de la otra pestaña: cambia de pestaña, ajusta el filtro y abre esa fila.</td><td>Jump To Finding</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
  ),
}

/* Medidas. */
export const Specs: Story = {
  parameters: { layout: 'padded', controls: { disable: true }, docs: { story: { inline: true } } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Specs">
        <Tabla encabezado={["Item", "Value"]} minimo={560}>
          <tr><td className="font-semibold">Rows per page</td><td>5, con Show para cambiarlo.</td></tr>
          <tr><td className="font-semibold">Text</td><td>12px, para que entre a 1440 sin scroll.</td></tr>
          <tr><td className="font-semibold">Note and tooth</td><td>NoteCell muestra la nota en un tooltip; ToothCell la pieza o un guion.</td></tr>
          <tr><td className="font-semibold">Columns</td><td>Date 72 · Location 80 · Tooth 44 · Surface 56 · Exam 84 · Provider 88 · Note 36 · Status 104; Condition / Procedure se estira. Con el chevron del detalle las dos pestañas entran a 1440 sin scroll.</td></tr>
          <tr><td className="font-semibold">Row detail</td><td>Ver Modules / Clinical / RecordDetail → Specs.</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
  ),
}
