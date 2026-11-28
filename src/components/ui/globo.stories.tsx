import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bell, ChevronDown, Clipboard, ListFilter, PersonStanding, Pill as PillIcon } from 'lucide-react'
import { GLOBO_TAMANOS, Globo } from './globo'
import { Bloque, ConRotulo, Lienzo, Muestras, Tabla, Token, useMedidas } from '@/design-system/kit'
import { TARJETA_PANEL } from '@/lib/estilos'
import { cn } from '@/lib/utils'

const meta = {
  title: 'Elements/Counts',
  component: Globo,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'El único contador de la app (`@/components/ui/globo`), el de la campana: azul con el número en blanco. En cero no se muestra, arriba de 99 dice "99+" y el lector de pantalla oye qué se cuenta (`texto`). *md* (20 px) va junto a un título; *sm* (16 px) sobre un ícono o dentro de un botón.',
          '',
          '**Probalo:** en *Playground* cambiá el número, el tamaño y *invertido* desde *Controls*.',
        ].join('\n'),
      },
    },
  },
  args: { n: 4, texto: ['item', 'items'], size: 'md', invertido: false, sinTooltip: false },
  argTypes: {
    n: { control: 'number', description: 'Lo que se cuenta. En cero no se dibuja; arriba de 99, "99+".' },
    size: { control: 'inline-radio', options: ['md', 'sm'], description: 'md junto a un título; sm sobre un ícono o dentro de un botón.' },
    invertido: { control: 'boolean', description: 'Sobre un fondo azul: fondo claro y número azul.' },
    sinTooltip: { control: 'boolean', description: 'Dentro de un botón: sin tooltip, sólo el texto para el lector.' },
    valor: { control: 'text', description: 'Lo que se ve en vez del número, para una proporción ("7/9").' },
    texto: { table: { disable: true } },
    className: { table: { disable: true } },
  },
} satisfies Meta<typeof Globo>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque nota="El ancho se adapta al número. En cero no hay globo; con valor (una proporción) sí.">
        <Muestras>
          <ConRotulo rotulo="Zero"><span className="text-[11px] text-ink-faint">(hidden)</span><Globo n={0} texto={['item', 'items']} /></ConRotulo>
          <ConRotulo rotulo="One digit"><Globo n={4} texto={['item', 'items']} /></ConRotulo>
          <ConRotulo rotulo="Two digits"><Globo n={12} texto={['item', 'items']} /></ConRotulo>
          <ConRotulo rotulo="Over 99"><Globo n={140} texto={['item', 'items']} /></ConRotulo>
          <ConRotulo rotulo="Ratio"><Globo n={9} valor="7/9" texto={['column visible', 'columns visible']} /></ConRotulo>
          <ConRotulo rotulo="Small"><Globo n={8} size="sm" texto={['item', 'items']} /></ConRotulo>
          <ConRotulo rotulo="Inverted">
            <span className="flex h-9 items-center rounded-lg bg-dash-blue px-3"><Globo n={4} invertido texto={['item', 'items']} /></span>
          </ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
  ),
}

const CARDS = [
  { titulo: 'Allergies', Icono: PersonStanding, cuenta: 4 },
  { titulo: 'Medical conditions', Icono: Clipboard, cuenta: 4 },
  { titulo: 'Medication', Icono: PillIcon, cuenta: 12 },
]
export const InContext: Story = {
  name: 'In context',
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque nota="El mismo globo en la campana, en un botón de filtro y junto al título de las cards clínicas.">
        <Muestras>
          <ConRotulo rotulo="Bell"><span className="relative inline-flex p-1 text-ink-soft"><Bell className="size-5" /><Globo n={8} size="sm" sinTooltip className="absolute -top-0.5 -right-0.5" texto={['unread notification', 'unread notifications']} /></span></ConRotulo>
          <ConRotulo rotulo="Filter"><span className="inline-flex h-8 items-center gap-1.5 rounded-md border border-dash-blue bg-info-bg px-3 text-[13px] text-dash-blue"><ListFilter className="size-4" />Filter<Globo n={2} size="sm" sinTooltip texto={['filter applied', 'filters applied']} /></span></ConRotulo>
        </Muestras>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {CARDS.map(({ titulo, Icono, cuenta }, i) => (
            <div key={titulo} className={cn(TARJETA_PANEL, 'flex items-center gap-2.5 px-4 py-3', i === 0 && 'bg-dash-blue')}>
              <Icono className={cn('size-4 shrink-0', i === 0 ? 'text-white' : 'text-ink')} />
              <span className={cn('truncate text-[13px] font-semibold', i === 0 ? 'text-white' : 'text-ink')}>{titulo}</span>
              <Globo n={cuenta} invertido={i === 0} sinTooltip texto={['item on record', 'items on record']} />
              <ChevronDown className={cn('ml-auto size-4 shrink-0', i === 0 ? 'rotate-180 text-white' : 'text-ink-muted')} />
            </div>
          ))}
        </div>
      </Bloque>
    </Lienzo>
  ),
}

function FilaMedidas({ rotulo, n, size }: { rotulo: string; n: number; size: keyof typeof GLOBO_TAMANOS }) {
  const { ref, m } = useMedidas()
  return (
    <tr>
      <td><div ref={ref} className="inline-block"><Globo n={n} size={size} sinTooltip texto={['item', 'items']} /></div></td>
      <td className="font-semibold">{rotulo}</td>
      <td className="tabular-nums">{m?.alto}</td>
      <td className="tabular-nums">{m?.ancho}</td>
      <td className="tabular-nums">{m?.padding}</td>
      <td className="tabular-nums">{m?.texto} · {m?.peso}</td>
      <td className="tabular-nums">{m?.radio}</td>
    </tr>
  )
}

export const Specs: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Size" nota="Medidas leídas del globo dibujado. El ancho mínimo es igual al alto: un dígito es un círculo.">
        <Tabla encabezado={['Sample', 'Case', 'Height', 'Width', 'Padding', 'Text', 'Radius']} minimo={700}>
          <FilaMedidas rotulo="md · one digit" n={4} size="md" />
          <FilaMedidas rotulo="md · two digits" n={12} size="md" />
          <FilaMedidas rotulo="sm · one digit" n={4} size="sm" />
          <FilaMedidas rotulo="sm · 99+" n={140} size="sm" />
        </Tabla>
      </Bloque>
      <Bloque titulo="Colors" nota="Tokens de globo.tsx y src/index.css.">
        <Tabla encabezado={['Case', 'Sample', 'Fill', 'Text']} minimo={560}>
          <tr><td className="font-semibold">Default</td><td><Globo n={4} sinTooltip texto={['item', 'items']} /></td><td><Token nombre="dash-blue" /></td><td><Token nombre="white" /></td></tr>
          <tr><td className="font-semibold">Inverted</td><td><span className="inline-flex rounded-md bg-dash-blue p-1.5"><Globo n={4} invertido sinTooltip texto={['item', 'items']} /></span></td><td><Token nombre="info-bg" /></td><td><Token nombre="dash-blue" /></td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
  ),
}
