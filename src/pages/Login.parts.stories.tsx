import type { Meta, StoryObj } from '@storybook/react-vite'
import { PanelAgenda, PanelLedger, PanelOdontograma } from './Login'

const meta = { title: 'Screens/Parts/Login', parameters: { layout: 'padded' } } satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/* Los tres widgets animados del panel de la derecha del login. */
export const AgendaWidget: Story = { render: () => <div className="w-[360px]"><PanelAgenda /></div> }
export const LedgerWidget: Story = { render: () => <div className="w-[360px]"><PanelLedger /></div> }
export const OdontogramWidget: Story = { render: () => <div className="w-[360px]"><PanelOdontograma /></div> }
