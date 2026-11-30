import type { Meta, StoryObj } from '@storybook/react-vite'
import { NOTIFICACIONES } from '@/data/notificaciones'
import { Campana, MenuCuenta } from './Topbar'

const meta = { title: 'Modules/Layout/Topbar parts', parameters: { layout: 'padded' } } satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const AccountMenu: Story = { render: () => <div className="h-72 w-[260px]"><MenuCuenta /></div> }
export const Bell: Story = { render: () => <div className="h-72"><Campana items={NOTIFICACIONES} ocultas={[]} /></div> }
export const BellWithHidden: Story = { render: () => <div className="h-72"><Campana items={NOTIFICACIONES} ocultas={[NOTIFICACIONES[0].id]} onVolverAlBanner={() => {}} /></div> }
export const BellEmpty: Story = { render: () => <div className="h-40"><Campana items={[]} ocultas={[]} /></div> }
