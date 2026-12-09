import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextField } from '@/components/patients/form'
import { Bloque, ConRotulo, Lienzo, Muestras, TablaPartes } from '@/design-system/kit'
import { EnSede } from '@/design-system/sede'
import { MOVIMIENTOS } from '@/data/ledger'
import { opcionesAplicaA } from '@/lib/ledgerAplicacion'
import { AccionesLedger } from '@/pages/patients/Ledger'
import { ApplyToSelect } from './ApplyToSelect'
import { CampoFecha, SeccionLedger, ShellLedger } from './formulario'
import { PillTipo } from './LedgerRowDetail'

const meta = {
  title: 'Modules/Ledger/Ledger drawers parts',
  parameters: {
    layout: 'padded',
    docs: {
      jira: ['CON-3738', 'CON-4147', 'CON-3732'],
      description: {
        component: [
          'Las piezas que comparten los tres drawers del Ledger y de Billing (*New patient payment (-)*, *Credit adjustment (-)* y *Enter charge (+) adjustment*), como red.dev: los tres botones de la fila del título (`AccionesLedger`), el armado del drawer (`ShellLedger`, con o sin pasos), la card de datos (`SeccionLedger`), *Transaction date* (`CampoFecha`) y *Apply payment to* (`ApplyToSelect`: cada opción con su nombre y quién es; elegir otra recarga los cargos abiertos, CON-3738).',
          '',
          '`PillTipo` es la pill de *Type* de las tablas del Ledger y de Billing; en una celda de tabla va en md (auditoría del 2026-11-28).',
          '',
          '**Probalo:** en *Playground* cambiá a quién se aplica el pago y la fecha.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const OPCIONES = opcionesAplicaA('John Smith', ['Emma Smith', 'Liam Smith'])
const nada = () => {}

function Datos() {
  const [a, setA] = useState(OPCIONES[0]!.clave)
  const [f, setF] = useState<Date | null>(new Date())
  return (
    <SeccionLedger titulo="Payment information">
      <div className="grid gap-4 sm:grid-cols-2">
        <CampoFecha value={f} onChange={setF} />
        <ApplyToSelect opciones={OPCIONES} value={a} onChange={setA} />
        <TextField label="Amount" required placeholder="$0.00" numero />
      </div>
    </SeccionLedger>
  )
}

export const Playground: Story = { render: () => <div className="max-w-[640px]"><Datos /></div> }

export const Parts: Story = {
  render: () => (
    <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[
          ['Acciones', 'Patient payment (-), Credit adjustment (-) y Charge adjustment (+), en la fila del título. Sin permiso de postear en la Location, los tres apagados con el motivo (CON-4218, CON-4131; ver Title actions · without permission).', 'AccionesLedger'],
          ['Drawer', 'Título, pasos (Payment / Apply) o todo junto, y el pie del sistema.', 'ShellLedger'],
          ['Card de datos', 'El título de red.dev (Payment information), sin ícono ni plegado.', 'SeccionLedger'],
          ['Fecha', 'Transaction date, la de hoy de entrada.', 'CampoFecha'],
          ['Aplicar a', 'Whole household, Self o un dependiente, con quién es debajo.', 'ApplyToSelect'],
          ['Type', 'La pill del tipo de movimiento en las tablas.', 'PillTipo'],
        ]} />
      </Bloque>
      <Bloque titulo="Title actions"><AccionesLedger onAccion={nada} /></Bloque>
      <Bloque titulo="Type pills">
        <Muestras>{[...new Map(MOVIMIENTOS.map((m) => [m.tipo + (m.monto > 0), m])).values()].slice(0, 6).map((m) => <ConRotulo key={m.id} rotulo={m.tipo}><PillTipo m={m} /></ConRotulo>)}</Muestras>
      </Bloque>
    </Lienzo>
  ),
}

export const States: Story = {
  render: () => (
    <Lienzo>
      <Bloque titulo="States">
        <Muestras>
          <ConRotulo rotulo="Date required"><div className="w-[260px]"><CampoFecha value={null} onChange={nada} error="This field is required." /></div></ConRotulo>
          <ConRotulo rotulo="Apply to with error"><div className="w-[260px]"><ApplyToSelect opciones={OPCIONES} value="" onChange={nada} error="This field is required." /></div></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
  ),
}

/* Riverside Care no postea transacciones: los tres botones apagados, con el motivo del backend al pasar el mouse. */
export const ActionsWithoutPermission: Story = {
  name: 'Title actions · without permission',
  parameters: { docs: { story: { inline: false, iframeHeight: 160 } } },
  render: () => <EnSede sede="Riverside Care"><div className="p-4"><AccionesLedger onAccion={nada} /></div></EnSede>,
}

export const Drawer: Story = {
  name: 'ShellLedger (two steps)',
  parameters: { docs: { story: { inline: false, iframeHeight: 720 } } },
  render: () => <ShellLedger titulo="Credit adjustment (-)" pasos={['Credit', 'Apply']} primero={<Datos />} segundo={<p className="text-[13px] text-ink-muted">Open charges table.</p>} onGuardar={nada} onCancelar={nada} />,
}
