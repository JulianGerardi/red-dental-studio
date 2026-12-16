import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bloque, ConRotulo, Lienzo, Muestras, TablaPartes } from '@/design-system/kit'
import { PROCEDIMIENTOS_CITA } from '@/data/ejecucion'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { DialogosProcedimientoCita, EndEncounterDrawer, FilaProcedimientoCita, HistorialEjecucion, MenuProcedimientoCita } from './EndEncounterDrawer'
import { EncabezadoFicha } from './FichaClinica'

const meta = {
  title: 'Modules/Clinical/End encounter',
  parameters: {
    layout: 'padded',
    docs: {
      story: { inline: false, iframeHeight: 760 },
      jira: ['CON-4153', 'CON-4156', 'CON-4157'],
      description: {
        component: [
          '**End encounter** (`EndEncounterDrawer`): un solo drawer con tres vistas, sin salir de él: la lista de procedimientos del turno (cada uno con su fase en una línea y su ⋮), *Edit procedure* (el mismo Edit de las tablas, `useEdicionProcedimiento`) y *Execution history* (las fases en orden, cada una con la nota de su encuentro).',
          '',
          'Ejecutar un procedimiento antes de tiempo pregunta (`DialogosProcedimientoCita`); Refer, Discard y Discontinue usan los diálogos de estado de *Procedure actions*. Sin rótulo ni bajada (CON-4157).',
          '',
          '**Probalo:** en *Playground* abrí el ⋮ de un procedimiento, entrá a *Edit* o a *Execution history* y volvé.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const nada = () => {}
const p = PROCEDIMIENTOS_CITA.find((x) => x.registros.length > 0) ?? PROCEDIMIENTOS_CITA[0]!
const sinHistorial = PROCEDIMIENTOS_CITA.find((x) => x.registros.length === 0) ?? p

export const Playground: Story = { render: () => <EndEncounterDrawer open onClose={nada} onEnd={nada} /> }

export const Parts: Story = {
  render: () => (
    <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[
          ['Fila', 'Código, nombre, diente y la fase en una línea; el ⋮ a la derecha.', 'FilaProcedimientoCita'],
          ['⋮', 'Botonera de Procedure, sin encabezados (README, 2026-12-01): Edit · View history │ Start o la fase, Complete (o Complete at phase N), Refer │ Discard o Discontinue (rojos), según el estado.', 'MenuProcedimientoCita · RowActionsItems'],
          ['Preguntas', 'Ejecutar antes de tiempo y los cambios de estado.', 'DialogosProcedimientoCita'],
          ['Historial', 'Las fases en orden, cada una con su encuentro.', 'HistorialEjecucion'],
          ['Título de ficha', 'Volver, nombre y estado; a la derecha quién y cuándo y las acciones (también en Lab order, Prescription y Referral).', 'EncabezadoFicha'],
        ]} />
      </Bloque>
      <Bloque titulo="Row and menu">
        <div className="flex max-w-[640px] flex-col gap-3">
          <FilaProcedimientoCita p={p} onDialogo={nada} />
          <Muestras><ConRotulo rotulo="⋮ (open)"><div className="h-[260px]"><DropdownMenu open modal={false}><DropdownMenuTrigger asChild><Button variant="secondary" size="sm">Options</Button></DropdownMenuTrigger><DropdownMenuContent align="start"><MenuProcedimientoCita p={p} onDialogo={nada} /></DropdownMenuContent></DropdownMenu></div></ConRotulo></Muestras>
        </div>
      </Bloque>
      <Bloque titulo="Execution history"><div className="max-w-[640px]"><HistorialEjecucion p={p} onNota={nada} /></div></Bloque>
      <Bloque titulo="Record title">
        <div className="max-w-[900px]"><EncabezadoFicha titulo="Lab order" estado="Pending" tono="warning" onVolver={nada} volverA="lab orders" datos={[['Ordering provider', 'Dr. Elena Martinez'], ['Order date', '11/28/2026']]} /></div>
      </Bloque>
    </Lienzo>
  ),
}

export const EarlyExecution: Story = {
  name: 'Execute before time',
  render: () => <DialogosProcedimientoCita dialogo={{ tipo: 'anticipado', p }} onClose={nada} />,
}

export const EmptyHistory: Story = {
  name: 'Execution history: empty',
  render: () => <div className="max-w-[640px]"><HistorialEjecucion p={sinHistorial} onNota={nada} /></div>,
}
