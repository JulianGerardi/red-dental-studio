import type { Meta, StoryObj } from '@storybook/react-vite'
import { CalendarDays, Mail, Phone } from 'lucide-react'
import { FichaFila } from '@/components/ui/ficha-turno'

const meta = { title: 'Components/Dashboard/PatientDetailsPopover parts' } satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/* Fila de dato de la ficha (ui/ficha-turno): ícono, texto y valor a la derecha; lo largo se recorta. */
export const DataRow: Story = {
  render: () => (
    <div className="flex w-[260px] flex-col gap-2">
      <FichaFila icono={CalendarDays} valor="May 14, 1982">Date of birth</FichaFila>
      <FichaFila icono={Phone} valor="(555) 123-4567">Phone</FichaFila>
      <FichaFila icono={Mail}>a-very-long-email-address@example-clinic.com</FichaFila>
    </div>
  ),
}
