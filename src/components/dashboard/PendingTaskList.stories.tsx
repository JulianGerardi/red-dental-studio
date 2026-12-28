import type { Meta, StoryObj } from '@storybook/react-vite'
import { PendingTaskList, SinPendientes } from './PendingTaskList'
import { usePendientes } from './usePendientes'
import { porPrioridad } from './filaPendiente'
import { useAccionesTarea, useTareasVivas } from './tareas'
import { TAREAS_PACIENTE, TASK_KINDS, TASK_KINDS_DASHBOARD, esBorrador } from './dashboard-data'
import { Bloque, Lienzo, Muestra, Tabla, TablaPartes } from '@/design-system/kit'
import { TARJETA_PANEL } from '@/lib/estilos'
import { cn } from '@/lib/utils'

/* Estructura de Buttons. Decisiones en dashboard.md (2026-12-28). */
const HOY = new Date()
const de = (kind: string) => porPrioridad(TAREAS_PACIENTE.filter((t) => t.kind === kind), HOY)

type Args = { where: 'Patient' | 'Dashboard'; width: number; empty: boolean; error: boolean }

const meta = {
  title: 'Modules/Dashboard/Pending task list',
  parameters: {
    layout: 'padded',
    docs: {
      jira: ['CON-4323'],
      description: {
        component: [
          '**Pending tasks**: lo que hay que resolver, en la ficha del paciente y en el Dashboard (`usePendientes` y `PendingTaskList`, CON-4323).',
          '',
          '- **Una pestaña por tipo**, con su cuenta: Clinical note, Lab order, Prescription y Referral. Abre la primera que tiene algo. En el Dashboard no van Prescription ni los borradores en Pending.',
          '- **Filtro de tiempo en chips**, ninguno elegido al abrir; se toca otra vez para sacarlo y se borra al cambiar de pestaña. Lab order y Prescription: *Overdue*, *Due this week*, *Later*. Clinical note y Referral, que no tienen fecha límite: *Up to 2 days*, *3–7 days*, *Over 7 days*.',
          '- **Orden:** las ASAP primero, después lo que vence antes; sin fecha límite, lo que más tiempo lleva.',
          '- **La fila** es la misma de Pending documents (`TaskRow`): sin documento o sin botón, su lugar queda vacío.',
          '',
          '**Probalo:** en *Playground* cambiá de pestaña, tocá un rango y resolvé una tarea; desde *Controls*, el lugar, el ancho, el vacío y el error.',
        ].join('\n'),
      },
    },
  },
  args: { where: 'Patient', width: 860, empty: false, error: false },
  argTypes: {
    where: { control: 'inline-radio', options: ['Patient', 'Dashboard'], description: 'En el Dashboard cada fila suma el paciente y se van Prescription y los borradores.' },
    width: { control: { type: 'range', min: 340, max: 1300, step: 10 }, description: 'Ancho de la card. Angosta, el tiempo y el botón bajan de renglón.' },
    empty: { control: 'boolean', description: 'Sin ninguna tarea.' },
    error: { control: 'boolean', description: 'La carga falló.' },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>
const sinControles = { controls: { disable: true } }

const Caja = ({ ancho, children }: { ancho: number; children: React.ReactNode }) => (
  <div className={cn(TARJETA_PANEL, 'max-w-full p-5')} style={{ width: ancho }}>{children}</div>
)

function Card({ where = 'Patient', width = 860, empty, error }: Partial<Args>) {
  const enDashboard = where === 'Dashboard'
  const acciones = useAccionesTarea()
  const vivas = useTareasVivas(TAREAS_PACIENTE)
  const { controles, cuerpo } = usePendientes({
    items: empty ? [] : enDashboard ? vivas.filter((t) => !esBorrador(t)) : vivas, tipos: enDashboard ? TASK_KINDS_DASHBOARD : TASK_KINDS,
    hoy: HOY, clave: where, enDashboard, enCaja: false, limit: 5, onAccion: acciones.hacer, onReintentar: error ? () => {} : undefined,
  })
  return (
    <Caja ancho={width}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h2 className="text-[15px] font-bold text-ink">Pending tasks</h2>{controles}</div>
      {cuerpo}{acciones.dialogo}
    </Caja>
  )
}

export const Playground: Story = { render: (a) => <Card {...a} /> }

export const Parts: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <Bloque><Card /></Bloque>
      <TablaPartes partes={[
        ['Tabs', 'Un tipo por pestaña, con su cuenta. En celular bajan a su renglón y scrollean.', 'ui/tabs sm'],
        ['Time filter', 'Chips con cuenta; el elegido va en azul. En cero, sin número.', 'CHIP_OPCION · Globo'],
        ['Rows', 'Una caja con divisores finos y scroll adentro.', 'PendingTaskList · ShowMore'],
        ['Row', 'Ícono, título con estado y aviso, chips, meta, tiempo, documento, botón y ⋮.', 'TaskRow'],
      ]} />
    </Lienzo>
  ),
}

export const States: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo className="max-w-[1100px]">
      <div className="grid gap-6">
        <Muestra titulo="Clinical note" nota="Fulfill con el encuentro Completed o Discharged; Sign cuando ya está Fulfilled. Sin ⋮ y nunca vencida."><Caja ancho={860}><PendingTaskList tasks={de('Clinical note')} hoy={HOY} conPaciente={false} onAccion={() => {}} /></Caja></Muestra>
        <Muestra titulo="Lab order" nota="Rojo si venció, vence hoy o en 3 días o menos. La que está en Pending todavía no tiene documento: su lugar queda vacío."><Caja ancho={860}><PendingTaskList tasks={de('Lab orders')} hoy={HOY} conPaciente={false} onAccion={() => {}} /></Caja></Muestra>
        <Muestra titulo="Prescription" nota="Las medicaciones en chips. Activate sigue habilitado aunque haya vencido."><Caja ancho={860}><PendingTaskList tasks={de('Prescriptions')} hoy={HOY} conPaciente={false} onAccion={() => {}} /></Caja></Muestra>
        <Muestra titulo="Referral" nota="Cuenta desde que se creó, sin rojo."><Caja ancho={860}><PendingTaskList tasks={de('Referrals')} hoy={HOY} conPaciente={false} onAccion={() => {}} /></Caja></Muestra>
        <Muestra titulo="Dashboard" nota="Con el paciente en cada fila, sin Prescription ni borradores."><Card where="Dashboard" width={1040} /></Muestra>
        <Muestra titulo="Narrow (360px)" nota="El tiempo y el botón bajan a su renglón; los chips largos se cortan."><Card width={360} /></Muestra>
        <Muestra titulo="Empty"><Caja ancho={600}><SinPendientes que="tasks" /></Caja></Muestra>
        <Muestra titulo="Error"><Caja ancho={600}><SinPendientes que="tasks" onReintentar={() => {}} /></Caja></Muestra>
      </div>
    </Lienzo>
  ),
}

export const Specs: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <Bloque titulo="Order and time" nota="De filaPendiente.ts.">
        <Tabla encabezado={['Task', 'Order', 'Time filter', 'Time']} minimo={680}>
          <tr><td className="font-semibold">Clinical note</td><td>La más antigua primero</td><td>Pending since</td><td>Pending N days · Since (fin del encuentro)</td></tr>
          <tr><td className="font-semibold">Lab order</td><td>ASAP, después la que vence antes</td><td>Overdue · Due this week · Later</td><td>Overdue / Due in N days · Due</td></tr>
          <tr><td className="font-semibold">Prescription</td><td>La que vence antes</td><td>Overdue · Due this week · Later</td><td>Overdue / Due in N days · Due</td></tr>
          <tr><td className="font-semibold">Referral</td><td>ASAP, después la más antigua</td><td>Pending since</td><td>Pending N days · Since (creación)</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
  ),
}
