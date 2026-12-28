import type { Meta, StoryObj } from '@storybook/react-vite'
import { userEvent, within } from 'storybook/test'
import { aviso } from '@/components/ui/toaster'
import { Bloque, Lienzo, Tabla, Token } from '@/design-system/kit'
import { esperar } from '@/design-system/play'
import { SIN_COMPLETADO } from '../accionesCondicion'
import { FindingActionsMenu } from './FindingActionsMenu'
import type { Finding, FindingStatus } from './data'

const FINDING: Finding = {
  id: 'F-1', area: 'Tooth 3', condition: 'chronic enamel dental caries', descriptor: 'Deep', date: 'May 14, 2026',
  status: 'Active', tooth: 3, provider: 'Elena Martinez', surfaces: ['O'], notes: '', linked: [], diagnoses: [],
}
const ESTADOS: FindingStatus[] = ['Active', 'Monitoring', 'In treatment', 'Treated', 'Externally treated', 'No treatment needed', 'Patient declined', 'Clinic declined', 'Discarded']

type Args = { status: FindingStatus; conCompletado: boolean; sinEncuentro: boolean }

/* El menú con el trigger a la vista; las stories con play lo abren. */
function Menu({ status, conCompletado, sinEncuentro }: Args) {
  return (
    <div className="flex h-[440px] w-64 justify-end">
      <FindingActionsMenu
        finding={{ ...FINDING, status }}
        conCompletado={conCompletado}
        bloqueo={sinEncuentro ? 'Start an encounter to change this finding.' : undefined}
        onEdit={() => aviso.info('Opens Edit Finding.')}
        onAction={(a) => aviso.info(`Asks to confirm: ${a}.`)}
      />
    </div>
  )
}

const abrir = async (c: { canvasElement: HTMLElement }) => {
  await userEvent.click(await within(c.canvasElement).findByRole('button', { name: /Actions for Tooth 3/ }))
}

const meta = {
  title: 'Modules/Clinical/Dental/FindingActionsMenu',
  parameters: {
    layout: 'padded',
    docs: {
      story: { inline: false, iframeHeight: 480 },
      description: {
        component: [
          'El ⋮ de cada finding, en el panel de **Findings** de los exámenes (`ExamLayout`). Es el mismo menú de una condición en la Problem List: los dos salen de `accionesCondicion` (`clinical/accionesCondicion.ts`) y se dibujan con `RowActionsItems` (Components / Overlays / RowActionsMenu).',
          '',
          '**Botonera de Finding** (README, *botoneras por entidad y estado*, 2026-12-01): *Edit* │ *Reactivate* · *Monitor* · *Refer* · *Clinic declined* │ *Treated* · *Treated externally* · *No treatment needed* · *Patient declined* · *Discard* │ *Delete*. Los resultados que cierran la condición van en su propio bloque; en rojo, *Discard* y *Delete*. Sin *View*, *Start treatment* (In treatment lo pone el sistema) ni "Mark as".',
          '',
          '**Por estado:** las acciones sólo en una condición abierta (Active, In treatment, Monitoring, Referred, Clinic declined), sin la que lleva al estado en que ya está. *Reactivate* en Monitoring, Patient declined y No treatment needed. *Discard* en Active, In treatment y Monitoring; en Discarded queda sólo *Edit*. *Delete* en todos menos In treatment, Treated, Externally treated y Discarded. *Treated* queda gris con tooltip si no hay un procedimiento vinculado Completed.',
          '',
          '**Probalo:** en *Playground* cambiá el estado, si tiene un procedimiento Completed y si hay encuentro desde *Controls*, y abrí el menú.',
        ].join('\n'),
      },
    },
  },
  args: { status: 'Active', conCompletado: true, sinEncuentro: false },
  argTypes: {
    status: { control: 'select', options: ESTADOS, description: 'El estado del finding: decide qué acciones aparecen.' },
    conCompletado: { name: 'Completed procedure', control: 'boolean', description: 'Sin un procedimiento vinculado Completed, *Treated* queda gris con su motivo.' },
    sinEncuentro: { name: 'Without encounter', control: 'boolean', description: 'Sin encuentro en curso: el motivo arriba y todo apagado menos Edit.' },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>

/* Cambiá el estado, el procedimiento Completed y el encuentro desde Controls. */
export const Playground: Story = { render: (a) => <Menu {...a} /> }

export const Parts: Story = {
  parameters: { controls: { disable: true }, docs: { story: { inline: true } } },
  render: () => (
    <Lienzo>
      <Bloque titulo="What each part is">
        <Tabla encabezado={['Part', 'What it does']} minimo={600} arriba>
          <tr><td className="font-semibold">Trigger</td><td>Los tres puntos en la esquina de la card del finding; su nombre accesible es "Actions for" y el área (Tooth 3, Soft Palate).</td></tr>
          <tr><td className="font-semibold">Acceso</td><td><em>Edit</em>, siempre primero y habilitado: abre Edit Finding.</td></tr>
          <tr><td className="font-semibold">Avanzar</td><td><em>Reactivate</em>, <em>Monitor</em>, <em>Refer</em>, <em>Clinic declined</em>: cambios reversibles. Cada uno pide confirmación.</td></tr>
          <tr><td className="font-semibold">Resultados</td><td><em>Treated</em>, <em>Treated externally</em>, <em>No treatment needed</em>, <em>Patient declined</em>: cierran la condición. Bloque propio, en color normal.</td></tr>
          <tr><td className="font-semibold">Borrar</td><td><em>Delete</em>, al final y en rojo. Se deshace desde el aviso.</td></tr>
          <tr><td className="font-semibold">Without encounter</td><td>El motivo arriba de los ítems y todo apagado menos Edit (`bloqueo`).</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
  ),
}

export const States: Story = {
  parameters: { controls: { disable: true }, docs: { story: { inline: true } } },
  render: () => (
    <Lienzo>
      <Bloque titulo="States" nota="Cada uno abierto en su story.">
        <Tabla encabezado={['State', 'Menu', 'Story']} minimo={640}>
          <tr><td className="font-semibold">Active</td><td>Edit │ Monitor · Refer · Clinic declined │ los cuatro resultados │ Delete.</td><td>Open</td></tr>
          <tr><td className="font-semibold">Monitoring</td><td>Reactivate en lugar de Monitor.</td><td>Monitoring</td></tr>
          <tr><td className="font-semibold">In treatment</td><td>Sin Delete: la condición tiene un caso aceptado.</td><td>In Treatment</td></tr>
          <tr><td className="font-semibold">Treated blocked</td><td>Treated gris; el tooltip dice que falta un procedimiento Completed.</td><td>Treated Blocked</td></tr>
          <tr><td className="font-semibold">Closed</td><td>Treated o Externally treated: sólo Edit.</td><td>Closed</td></tr>
          <tr><td className="font-semibold">Without encounter</td><td>El motivo arriba; todo disabled menos Edit.</td><td>Disabled Without Encounter</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
  ),
}

/* Un finding activo: los cuatro bloques. */
export const Open: Story = { render: (a) => <Menu {...a} />, play: async (c) => { await abrir(c); await esperar(/Patient declined/)(c) } }

/* En Monitoring vuelve con Reactivate. */
export const Monitoring: Story = { args: { status: 'Monitoring' }, render: (a) => <Menu {...a} />, play: async (c) => { await abrir(c); await esperar(/Reactivate/)(c) } }

/* In treatment: sin Delete. */
export const InTreatment: Story = { name: 'In treatment', args: { status: 'In treatment' }, render: (a) => <Menu {...a} />, play: async (c) => { await abrir(c); await esperar(/Treated externally/)(c) } }

/* Sin un procedimiento Completed, Treated queda gris con su tooltip. */
export const TreatedBlocked: Story = {
  name: 'Treated blocked',
  args: { conCompletado: false },
  render: (a) => <Menu {...a} />,
  play: async (c) => {
    await abrir(c)
    await userEvent.hover(await within(document.body).findByRole('menuitem', { name: /^Treated$/ }))
    await esperar(new RegExp(SIN_COMPLETADO.slice(0, 30)))(c)
  },
}

/* Treated: sólo Edit. */
export const Closed: Story = { args: { status: 'Treated' }, render: (a) => <Menu {...a} />, play: async (c) => { await abrir(c); await esperar(/^Edit$/)(c) } }

/* Sin encuentro en curso: el motivo arriba y todo apagado menos Edit. */
export const DisabledWithoutEncounter: Story = {
  name: 'Disabled without encounter',
  args: { sinEncuentro: true },
  render: (a) => <Menu {...a} />,
  play: async (c) => { await abrir(c); await esperar(/Start an encounter/)(c) },
}

export const Specs: Story = {
  parameters: { controls: { disable: true }, docs: { story: { inline: true } } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Layout">
        <Tabla encabezado={['Item', 'Value']} minimo={560}>
          <tr><td className="font-semibold">Trigger</td><td>28px, ícono de 14px, <Token nombre="ink-muted" />; fondo <Token nombre="surface-muted" /> al pasar el mouse.</td></tr>
          <tr><td className="font-semibold">Menu</td><td>El de RowActionsMenu, alineado al borde derecho del trigger. Ítems con ícono de 16px.</td></tr>
          <tr><td className="font-semibold">Blocks</td><td>Acceso │ Avanzar │ Resultados │ Borrar, cada uno tras una línea; un bloque vacío no se dibuja.</td></tr>
          <tr><td className="font-semibold">Destructive</td><td>Sólo Delete, en <Token nombre="destructive" />; al pasar el mouse, fondo <Token nombre="dash-bad-bg" />.</td></tr>
          <tr><td className="font-semibold">Blocked</td><td>Texto <Token nombre="ink-faint" /> y tooltip con el motivo (`ItemBloqueado`).</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
  ),
}
