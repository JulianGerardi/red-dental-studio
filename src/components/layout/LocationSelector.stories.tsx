import type { Meta, StoryObj } from '@storybook/react-vite'
import { LOCATIONS, LocationSelector } from './LocationSelector'

const meta = {
  title: 'Modules/Layout/LocationSelector',
  component: LocationSelector,
  parameters: { docs: { description: { component: 'La Location del usuario, en el header. Elegir otra cambia la agenda (carga por clínica) y **vuelve a pedir los permisos** (CON-4218): mientras llegan, lo que depende de ellos se apaga con *Loading permissions...*, sin avisos, y después cada acción queda habilitada o apagada con su motivo según los grants de esa Location. Qué permite cada una del mock y cómo se ve lo que no se puede, en *Patterns / Permissions*.' } } },
  decorators: [(Story) => <div className="h-[420px] w-[340px]"><Story /></div>],
} satisfies Meta<typeof LocationSelector>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/* Abierto: el botón toma el fondo gris, aparece el buscador y la ubicación elegida queda marcada, con la estrella de
   favorita. */
export const Open: Story = {
  play: async (c) => {
    const { userEvent, within } = await import('storybook/test')
    await userEvent.click(await within(c.canvasElement).findByRole('button', { expanded: false }))
  },
}

/* Con una sola sede: se muestra sin flecha y no abre nada (header-sidebar.md, 2026-11-30). */
export const SingleLocation: Story = { args: { locations: [LOCATIONS[0]!] } }

