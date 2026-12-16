import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card, Toggle } from './primitives'
import { Bloque, ConRotulo, Lienzo, SpecsMedidas, Tabla, TablaPartes } from '@/design-system/kit'

type Args = { label: string; on: boolean; inline: boolean; disabled: boolean; conTitulo: boolean }

const meta = {
  title: 'Modules/Settings/Card and Toggle',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          '`Card` es la card de Settings (título opcional y cuerpo). `Toggle` es el switch con rótulo de Settings y de las fichas, sobre `ui/switch`.',
          '',
          '**Toggle, dos formas (#310, 2026-12-01):** por defecto, rótulo arriba y *Yes / No* al lado, para un formulario; con `inline`, rótulo a la izquierda y el switch después, sin *Yes / No*. Sin `label` y con `ariaLabel`, sólo el switch, para el borde de una fila con título. Ver *Components / Forms and input / Switch*.',
          '',
          '**Probalo:** en *Playground* cambiá el rótulo, la forma y el estado desde *Controls*.',
        ].join('\n'),
      },
    },
  },
  args: { label: 'Send appointment reminders', on: true, inline: false, disabled: false, conTitulo: true },
  argTypes: {
    label: { control: 'text', description: 'Qué prende o apaga.' },
    on: { control: 'boolean', description: 'Cómo arranca. Se puede tocar.' },
    inline: { control: 'boolean', description: 'Rótulo a la izquierda, sin Yes / No (fuera de un formulario).' },
    disabled: { control: 'boolean' },
    conTitulo: { control: 'boolean', name: 'card title', description: 'La card con o sin título.' },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>

function Demo({ label, on, inline, disabled, conTitulo }: Args) {
  const [valor, setValor] = useState(on)
  const [visto, setVisto] = useState(on)
  if (visto !== on) { setVisto(on); setValor(on) }
  return (
    <Card title={conTitulo ? 'Preferences' : undefined} className="w-[360px]">
      <Toggle label={label} on={valor} onChange={setValor} inline={inline} disabled={disabled} />
    </Card>
  )
}

export const Playground: Story = { render: (args) => <Demo {...args} /> }

export const Parts: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Card" nota="Título opcional arriba y el contenido debajo.">
        <div className="flex flex-wrap gap-4">
          <Card title="Preferences" className="w-[280px]">With a title.</Card>
          <Card className="w-[280px]">Plain card body.</Card>
        </div>
      </Bloque>
      <TablaPartes partes={[
        ['Card title', 'Nombra el grupo de ajustes. Opcional.', 'Card title'],
        ['Label', 'Arriba (formulario) o a la izquierda (inline).', 'Toggle label'],
        ['Switch', 'El control; toca toda la fila del rótulo.', 'ui/switch'],
        ['Yes / No', 'Sólo con el rótulo arriba.', 'Toggle'],
      ]} />
    </Lienzo>
  ),
}

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Tabla encabezado={['State', 'Form', 'Inline']} minimo={640}>
      <tr><td className="font-semibold">On</td><td><Toggle label="Send reminders" on onChange={() => {}} /></td><td><Toggle inline label="Send reminders" on onChange={() => {}} /></td></tr>
      <tr><td className="font-semibold">Off</td><td><Toggle label="Send reminders" on={false} onChange={() => {}} /></td><td><Toggle inline label="Send reminders" on={false} onChange={() => {}} /></td></tr>
      <tr><td className="font-semibold">Disabled</td><td><Toggle label="Send reminders" on onChange={() => {}} disabled /></td><td><Toggle inline label="Send reminders" on onChange={() => {}} disabled /></td></tr>
    </Tabla>
  ),
}

export const Specs: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Placement" nota="En un formulario, la forma por defecto; en una fila u opción suelta, inline; al borde de una fila con título y bajada, sólo el switch con ariaLabel (#310).">
        <div className="flex flex-col gap-5">
          <ConRotulo rotulo="Form · label above, Yes / No"><Toggle label="Is active" on onChange={() => {}} /></ConRotulo>
          <ConRotulo rotulo="inline · label first"><Toggle inline label="Is clinical practitioner" on onChange={() => {}} /></ConRotulo>
          <ConRotulo rotulo="ariaLabel only · at the row's edge"><Toggle on onChange={() => {}} ariaLabel="Use this location as a billing provider" /></ConRotulo>
        </div>
      </Bloque>
      <SpecsMedidas piezas={[
        { nombre: 'Form label', selector: 'span', children: <Toggle label="Is active" on onChange={() => {}} /> },
        { nombre: 'Switch', selector: 'button', children: <Toggle label="Is active" on onChange={() => {}} /> },
        { nombre: 'Yes / No', selector: 'label > span', children: <Toggle label="Is active" on onChange={() => {}} /> },
        { nombre: 'Inline label', selector: 'span', children: <Toggle inline label="Is clinical practitioner" on onChange={() => {}} /> },
      ]} />
    </Lienzo>
  ),
}
