import type { Meta, StoryObj } from '@storybook/react-vite'
import { FileText, MapPin, User } from 'lucide-react'
import { AppointmentDetailsDrawer } from './AppointmentDetailsDrawer'
import { FichaFila as Fila } from '@/components/ui/ficha-turno'

const meta = {
  title: 'Components/Scheduling/AppointmentDetailsDrawer',
  component: AppointmentDetailsDrawer,
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, iframeHeight: 620 } } },
  args: {
    patient: 'Maria Abril Viola',
    estado: 'Check-in',
    inicio: 8.25,
    duracion: 2.5,
    fecha: new Date(2022, 4, 30),
    provider: 'Dr. Elena Martinez',
    room: 'Operatory 2',
    reason: 'Routine cleaning appointment',
    anchor: new DOMRect(80, 140, 240, 120),
    onClose: () => {},
  },
  decorators: [(Story) => <div className="relative h-[560px]"><Story /></div>],
} satisfies Meta<typeof AppointmentDetailsDrawer>

export default meta
type Story = StoryObj<typeof meta>

export const CheckIn: Story = {}
export const Booked: Story = { args: { estado: 'Booked' } }
export const Proposed: Story = { args: { estado: 'Proposed' } }
export const Cancelled: Story = { args: { estado: 'Cancelled' } }

/* La fila de dato con ícono del detalle: profesional, consultorio y motivo. */
export const DetailRows: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div className="flex w-[280px] flex-col gap-2.5">
      <Fila icono={User}>Dr. Elena Martinez</Fila>
      <Fila icono={MapPin}>Operatory 2</Fila>
      <Fila icono={FileText}>Routine cleaning appointment with a long reason that truncates</Fila>
    </div>
  ),
}

/* Delete (scheduling.md, 2026-11-10): sólo un turno Proposed o Waiting List se borra. Con otro estado el botón queda
   disabled (aria-disabled) y su tooltip explica por qué. */
export const DeleteEnabled: Story = { args: { estado: 'Proposed', onDelete: () => {} } }
export const DeleteDisabled: Story = { args: { estado: 'Check-in', onDelete: () => {} } }
