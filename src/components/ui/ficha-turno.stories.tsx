import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'
import { DoorOpen, IdCard, User } from 'lucide-react'
import { FICHA_ACCION, FICHA_TURNO, FichaCabecera, FichaFila } from './ficha-turno'
import { Button } from './button'
import { Pill } from './pill'
import { Bloque, Lienzo } from '@/design-system/kit'

const meta = {
  title: 'Components/Overlays/Appointment popover',
  component: FichaCabecera,
  decorators: [(S) => <MemoryRouter><S /></MemoryRouter>],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'La ficha flotante de un turno (`@/components/ui/ficha-turno`): el detalle de Scheduling y la ficha rápida del Dashboard son la misma card. Barra del color del estado al costado, cabecera con avatar, nombre que lleva a la ficha, estado y acciones, filas de datos y la acción principal abajo.',
          '',
          '**Probalo:** en *States* se ve la ficha armada con sus partes.',
        ].join('\n'),
      },
    },
  },
  args: { iniciales: 'NJ', nombre: 'Noah James', to: '/patients/noah-james', onClose: () => {} },
} satisfies Meta<typeof FichaCabecera>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque nota="Booked: barra y pill azules.">
        <div className={`${FICHA_TURNO} w-[340px] border-l-dash-busy-fg`}>
          <FichaCabecera
            iniciales="NJ" nombre="Noah James" to="/patients/noah-james" detalle="33 yrs · ID 4471"
            estado={<Pill tone="info">Booked</Pill>}
            acciones={<span className={FICHA_ACCION}><IdCard /></span>}
            onClose={() => {}}
          />
          <div className="flex flex-col gap-3 px-4 pb-4">
            <div className="flex flex-col gap-2.5">
              <FichaFila icono={User}>Dr. Elena Martinez</FichaFila>
              <FichaFila icono={DoorOpen} valor="Operatory 5">Room</FichaFila>
            </div>
            <Button className="w-full">Check in</Button>
          </div>
        </div>
      </Bloque>
    </Lienzo>
  ),
}
