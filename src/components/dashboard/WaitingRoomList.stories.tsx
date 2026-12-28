import type { Meta, StoryObj } from '@storybook/react-vite'
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Bloque, ConRotulo, Lienzo, Muestras, TablaPartes } from '@/design-system/kit'
import { pulsar } from '@/design-system/play'
import { EnSede } from '@/design-system/sede'
import { TARJETA_PANEL } from '@/lib/estilos'
import { CancelAppointmentDialog, NoShowDialog } from './AppointmentStatusDialogs'
import { DIAS, claveTurno } from './dashboard-data'
import { ItemsTarea, MenuTarea } from './tareas'
import { TAREAS_PACIENTE } from './dashboard-data'
import { WaitingRoomList } from './WaitingRoomList'

type Args = { limit: number; ahora: string }

const meta = {
  title: 'Modules/Dashboard/Waiting room and task menu',
  parameters: {
    layout: 'padded',
    docs: {
      jira: ['CON-4178', 'CON-1827', 'CON-1828', 'CON-2641', 'CON-2643'],
      description: {
        component: [
          '**Waiting room** del Dashboard, alineada con Appointments: las visitas agrupadas por etapa (*Checked in*, *On hold*, *Ready to check out*) con el rótulo de cada una y su contador (`· n`), los minutos de espera en una pill y *Check out* en la última etapa. Vacía de verdad o vaciada por el filtro, con su `EmptyState` (CON-4178).',
          '',
          '**El ⋮ de una tarea** (`MenuTarea` / `ItemsTarea`): *Edit* primero o, en Lab order, Prescription y Referral fuera de Pending, *View* (la ficha de sólo lectura) y las acciones de su estado en los bloques de toda botonera (README, 2026-12-01), iguales en el Dashboard, el Patient Dashboard y Clinical Mode; funciona siempre, sin encuentro abierto. Un estado final no tiene menú. **Sin permiso de update** en la Location (CON-4218, CON-4131), las acciones del estado quedan grises con el motivo del backend y *Edit* sigue, porque abre la ficha de sólo lectura: ver *Task menu · without permission* y *Patterns / Permissions*.',
          '',
          '**Cancel** y **No-show** de un turno (CON-1827, CON-1828): Cancel pide el motivo; No show sólo en Booked y no libera el lugar.',
          '',
          '**Probalo:** en *Playground* cambiá cuántas filas se ven antes de *Show N more* y la hora del día.',
        ].join('\n'),
      },
    },
  },
  args: { limit: 4, ahora: '11:30' },
  argTypes: {
    limit: { control: { type: 'number', min: 1, max: 12 }, description: 'Filas antes de Show N more.' },
    ahora: { control: 'text', description: 'Hora del día (HH:MM) para contar los minutos de espera.' },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>

const espera = Object.values(DIAS).find((d) => d.waiting.length > 0)?.waiting ?? []
const nada = () => {}
const tarea = TAREAS_PACIENTE.find((t) => t.kind === 'Lab orders') ?? TAREAS_PACIENTE[0]!

export const Playground: Story = {
  render: ({ limit, ahora }) => <div className={`${TARJETA_PANEL} w-[420px] p-4`}><WaitingRoomList pacientes={espera} ahora={ahora || null} limit={limit} onAccion={nada} /></div>,
}

export const Parts: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[
          ['Rótulo de etapa', 'Checked in · 3: el nombre y el contador azul.', 'ListGroup · Globo'],
          ['Fila', 'Hora, paciente (abre la ficha rápida), provider y sala; la espera en una pill.', 'DashboardRows'],
          ['Check out', 'El botón, sólo en Ready to check out. En el ⋮ de una visita On hold, en gris con su motivo.', 'Button success'],
          ['⋮ de tarea', 'Edit o View │ las acciones del estado │ Reject · Cancel en rojo │ Delete.', 'MenuTarea · ItemsTarea'],
        ]} />
      </Bloque>
      <Bloque titulo="Task menu">
        <Muestras>
          <ConRotulo rotulo={`⋮ (${tarea.kind} · ${tarea.state})`}><MenuTarea task={tarea} onAccion={nada} /></ConRotulo>
          <ConRotulo rotulo="Items inside another menu">
            <DropdownMenu><DropdownMenuTrigger asChild><Button variant="secondary" size="sm">Options</Button></DropdownMenuTrigger><DropdownMenuContent><ItemsTarea task={tarea} onAccion={nada} /></DropdownMenuContent></DropdownMenu>
          </ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
  ),
}

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="States">
        <Muestras>
          <ConRotulo rotulo="Another day (no wait time)"><div className={`${TARJETA_PANEL} w-[380px] p-4`}><WaitingRoomList pacientes={espera.slice(0, 3)} ahora={null} onAccion={nada} /></div></ConRotulo>
          <ConRotulo rotulo="Selected row"><div className={`${TARJETA_PANEL} w-[380px] p-4`}><WaitingRoomList pacientes={espera.slice(0, 3)} ahora="11:30" seleccionada={espera[0] ? `wait-${claveTurno(espera[0])}` : undefined} onAccion={nada} /></div></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
  ),
}

/* Riverside Care no actualiza lab orders: Request, Cancel y Delete grises con su motivo; Edit sigue. */
export const TaskMenuWithoutPermission: Story = {
  name: 'Task menu · without permission',
  parameters: { controls: { disable: true }, docs: { story: { inline: false, iframeHeight: 320 } } },
  render: () => (
    <EnSede sede="Riverside Care">
      <div className="flex justify-end pr-2" style={{ height: 260 }}><MenuTarea task={tarea} onAccion={nada} /></div>
    </EnSede>
  ),
  play: pulsar(/^Actions for Lab order/),
}

export const CancelDialog: Story = {
  name: 'Cancel appointment',
  parameters: { controls: { disable: true } },
  render: () => <CancelAppointmentDialog nombre="Noah James" onConfirm={nada} onCancel={nada} />,
}

export const NoShow: Story = {
  name: 'No show',
  parameters: { controls: { disable: true } },
  render: () => <NoShowDialog nombre="Noah James" hora="10:00" onConfirm={nada} onCancel={nada} />,
}
