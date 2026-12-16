import type { Meta, StoryObj } from '@storybook/react-vite'
import { Fecha } from './fecha'
import { Pill } from './pill'
import { Bloque, Lienzo, Muestra, SpecsMedidas, Tabla, TablaPartes, Token } from '@/design-system/kit'

/* Estructura de Buttons (design-system.md, 2026-12-01). Decisión en clinical-mode.md (2026-11-30). */
type Args = { fecha: string; rotulo: string; conPill: boolean }

const meta = {
  title: 'Components/Text and data display/Date',
  component: Fecha,
  parameters: {
    layout: 'padded',
    docs: {
      decisionsFrom: 'components/ui/fecha.tsx',
      description: {
        component: [
          'La **fecha de un registro** al lado de su pill (`@/components/ui/fecha`): findings, condiciones de un caso de Treatment plan. Gris, con el calendario, en MM/DD/YYYY.',
          '',
          '- **Es un dato, no un link:** no va en azul ni subrayada. Julián la eligió entre tres opciones (clinical-mode.md, 2026-11-30).',
          '- **`rotulo`** dice qué fecha es (*Created on* por defecto): lo leen el tooltip y el lector de pantalla. El `<time>` lleva la fecha en ISO.',
          '- No se corta: `shrink-0`, la pill y la fecha quedan siempre juntas.',
          '',
          '**Probalo:** en *Playground* cambiá la fecha, el rótulo y si va al lado de una pill desde *Controls*.',
        ].join('\n'),
      },
    },
  },
  args: { fecha: '05/14/2026', rotulo: 'Created on', conPill: true },
  argTypes: {
    fecha: { control: 'text', description: 'MM/DD/YYYY.' },
    rotulo: { control: 'text', description: 'Qué fecha es (tooltip y lector de pantalla).' },
    conPill: { control: 'boolean', description: 'Al lado de la pill del estado, como en la app.', table: { category: 'Preview' } },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>
const sinControles = { controls: { disable: true } }

const ConPill = ({ estado = 'Existing', tono = 'neutral' as const, fecha = '05/14/2026' }: { estado?: string; tono?: 'neutral' | 'info' | 'success' | 'warning'; fecha?: string }) => (
  <div className="flex items-center gap-2"><Pill tone={tono} size="sm">{estado}</Pill><Fecha fecha={fecha} /></div>
)

export const Playground: Story = {
  render: (a) => a.conPill
    ? <div className="flex items-center gap-2"><Pill tone="info" size="sm">Planned</Pill><Fecha fecha={a.fecha} rotulo={a.rotulo} /></div>
    : <Fecha fecha={a.fecha} rotulo={a.rotulo} />,
}

export const Parts: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <Bloque nota="Como en la card de un finding: la pill del estado y, al lado, cuándo se cargó."><ConPill estado="Planned" tono="info" /></Bloque>
      <TablaPartes partes={[
        ['Icon', 'El calendario de 14 px, en el mismo gris del texto.', 'CalendarDays'],
        ['Date', '12 Medium, cifras tabulares; MM/DD/YYYY.', '<time dateTime>'],
        ['Label', 'Oculto: lo lee el lector de pantalla y el tooltip ("Created on 05/14/2026").', 'sr-only · title'],
      ]} />
    </Lienzo>
  ),
}

export const States: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <div className="flex flex-wrap items-start gap-8">
        <Muestra titulo="Alone"><Fecha fecha="05/14/2026" /></Muestra>
        <Muestra titulo="Next to a pill" nota="Findings y condiciones del caso."><ConPill /></Muestra>
        <Muestra titulo="Other label" nota='rotulo="Diagnosed on".'><Fecha fecha="11/02/2025" rotulo="Diagnosed on" /></Muestra>
        <Muestra titulo="Narrow space" nota="No se corta: la fila entera baja." ancho={150}>
          <div className="flex flex-wrap items-center gap-2"><Pill tone="warning" size="sm">In treatment</Pill><Fecha fecha="05/14/2026" /></div>
        </Muestra>
      </div>
    </Lienzo>
  ),
}

export const Specs: Story = {
  parameters: sinControles,
  render: () => (
    <>
      <SpecsMedidas piezas={[
        { nombre: 'Date', selector: 'time', children: <Fecha fecha="05/14/2026" /> },
        { nombre: 'Icon', selector: 'svg', children: <Fecha fecha="05/14/2026" /> },
      ]} />
      <Lienzo>
        <Bloque titulo="Colors">
          <Tabla encabezado={['Part', 'Token']} minimo={360}>
            <tr><td className="font-semibold">Text and icon</td><td><Token nombre="ink-muted" /></td></tr>
          </Tabla>
        </Bloque>
      </Lienzo>
    </>
  ),
}
