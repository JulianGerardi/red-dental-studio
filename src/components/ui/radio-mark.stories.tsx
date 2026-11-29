import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioMark } from './radio-mark'
import { Bloque, ConRotulo, Lienzo, Muestras } from '@/design-system/kit'

const meta = {
  title: 'Components/Forms and input/Radio mark',
  component: RadioMark,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'El círculo de una opción única (`@/components/ui/radio-mark`): 16 px, borde gris y punto azul de 8 px. Es sólo el dibujo; la fila que lo lleva tiene `role="radio"` y `aria-checked`. Reemplaza las seis copias que había a mano (puntos de 7, 8 y 10 px).',
          '',
          '**Probalo:** en *Playground* prendé y apagá *on* desde *Controls*.',
        ].join('\n'),
      },
    },
  },
  args: { on: true },
  argTypes: { on: { control: 'boolean', description: 'Elegida.' }, className: { table: { disable: true } } },
} satisfies Meta<typeof RadioMark>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque nota="Sin elegir y elegida.">
        <Muestras>
          <ConRotulo rotulo="Off"><RadioMark on={false} /></ConRotulo>
          <ConRotulo rotulo="On"><RadioMark on /></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
  ),
}
