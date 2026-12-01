import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bell, FileText, ListFilter } from 'lucide-react'
import { Button } from './button'
import { Globo } from './globo'
import { Bloque, ConRotulo, Lienzo, Muestras, Tabla, Token } from '@/design-system/kit'

const meta = {
  title: 'Components/Status indicators/Counts',
  component: Globo,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'El contador de la app (`@/components/ui/globo`): punto y número azul al lado de lo que cuenta ("Appointments · 9"), con la estructura del rótulo de la Waiting Room. Toma el tamaño de letra del texto que acompaña. En cero no se muestra, arriba de 99 dice "99+" y el lector de pantalla oye qué se cuenta (`texto`). Sólo la campana va en globo rojo (`aviso`).',
          '',
          '**Probalo:** en *Playground* cambiá el número y probá *invertido* y *aviso* desde *Controls*.',
        ].join('\n'),
      },
    },
  },
  args: { n: 4, texto: ['item', 'items'], invertido: false, sinTooltip: false, aviso: false, punto: false },
  argTypes: {
    n: { control: 'number', description: 'Lo que se cuenta. En cero no se dibuja; arriba de 99, "99+".' },
    invertido: { control: 'boolean', description: 'Sobre un fondo azul: punto y número en blanco.' },
    aviso: { control: 'boolean', description: 'El globo rojo de la campana.' },
    punto: { control: 'boolean', description: 'El rojo de la campana sin número: algo pendiente en un botón de ícono (#257).' },
    sinTooltip: { control: 'boolean', description: 'Dentro de un botón: sin tooltip, sólo el texto para el lector.' },
    valor: { control: 'text', description: 'Lo que se ve en vez del número, para una proporción ("7/9").' },
    texto: { table: { disable: true } },
    className: { table: { disable: true } },
  },
} satisfies Meta<typeof Globo>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: (args) => <span className="text-[15px] font-semibold text-ink">Appointments <Globo {...args} /></span>,
}

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque nota="Al lado de un título, de un rótulo o adentro de un botón aplicado. En cero no hay contador; con valor (una proporción) sí.">
        <Muestras>
          <ConRotulo rotulo="Title"><span className="text-[15px] font-semibold text-ink">Appointments <Globo n={9} texto={['appointment', 'appointments']} /></span></ConRotulo>
          <ConRotulo rotulo="Label"><span className="text-[10px] font-semibold tracking-wide text-ink-muted uppercase">Checked in&nbsp;<Globo n={1} sinTooltip texto={['patient', 'patients']} /></span></ConRotulo>
          <ConRotulo rotulo="Over 99"><span className="text-[13px] font-semibold text-ink">Patients <Globo n={140} texto={['patient', 'patients']} /></span></ConRotulo>
          <ConRotulo rotulo="Ratio"><span className="text-[12px] font-semibold text-ink">Scheduling <Globo n={12} valor="3/12" sinTooltip texto={['permission', 'permissions']} /></span></ConRotulo>
          <ConRotulo rotulo="Inverted"><span className="inline-flex h-8 items-center gap-1.5 rounded-md bg-dash-blue px-3 text-[13px] font-medium text-white"><ListFilter className="size-4" />Filter <Globo n={2} invertido sinTooltip texto={['filter applied', 'filters applied']} /></span></ConRotulo>
          <ConRotulo rotulo="Dot (punto)"><span className="relative inline-flex"><Button size="sm" variant="secondary" iconOnly aria-label="Open document"><FileText /></Button><Globo n={1} punto sinTooltip className="absolute -top-0.5 -right-0.5" texto={['pending document', 'pending documents']} /></span></ConRotulo>
          <ConRotulo rotulo="Bell (aviso)"><span className="relative inline-flex p-1 text-ink-soft"><Bell className="size-5" /><Globo n={8} aviso sinTooltip className="absolute -top-0.5 -right-0.5" texto={['unread notification', 'unread notifications']} /></span></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
  ),
}

export const Specs: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Colors" nota="Tokens de globo.tsx y src/index.css. El tamaño de letra es el del texto que acompaña.">
        <Tabla encabezado={['Case', 'Dot', 'Number', 'Fill']} minimo={560}>
          <tr><td className="font-semibold">Default</td><td><Token nombre="ink-faint" /></td><td><Token nombre="dash-blue" /></td><td>—</td></tr>
          <tr><td className="font-semibold">Inverted</td><td>white 70%</td><td>white</td><td>—</td></tr>
          <tr><td className="font-semibold">Dot (punto)</td><td>8px</td><td>—</td><td><Token nombre="dash-bad-fg" /></td></tr>
          <tr><td className="font-semibold">Bell (aviso)</td><td>—</td><td>white</td><td><Token nombre="dash-bad-fg" /></td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
  ),
}
