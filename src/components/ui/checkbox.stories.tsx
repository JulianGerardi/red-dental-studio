import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from './checkbox'

const meta = {
  title: 'Components/Forms and input/Checkbox',
  component: Checkbox,
  args: { label: 'Select row', on: false, onChange: () => {} },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

function Interactivo(args: React.ComponentProps<typeof Checkbox>) {
  const [on, setOn] = useState(false)
  return <Checkbox {...args} on={on} onChange={setOn} />
}

export const Interactive: Story = { render: (args) => <Interactivo {...args} /> }

export const States: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      <Checkbox {...args} on={false} label="Unchecked" />
      <Checkbox {...args} on label="Checked" />
    </div>
  ),
}

/* Deshabilitada: gris y sin respuesta, marcada o no. La usan las filas
   deshabilitadas de las tablas. */
export const Disabled: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      <Checkbox {...args} on={false} disabled label="Disabled" />
      <Checkbox {...args} on disabled label="Disabled, checked" />
    </div>
  ),
}
