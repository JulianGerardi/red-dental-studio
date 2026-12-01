import type { Meta, StoryObj } from '@storybook/react-vite'
import { Plus } from 'lucide-react'
import { BotonEncuentro } from './ClinicalTopBar'
import { MotivoSinEncuentro, SIN_ENCUENTRO_ACCIONES } from './AvisoEncuentro'
import { Button } from '@/components/ui/button'
import { BOTON_ENCUENTRO, NOMBRE_ESTADO, type EstadoEncuentro } from '@/lib/encuentro'
import { Bloque, Forzar, Lienzo, Muestra, SpecsMedidas, Tabla, TablaPartes, Token } from '@/design-system/kit'

/* Estructura de Buttons (design-system.md, 2026-12-01). Lógica de red.dev en clinical-mode.md (2026-11-30, #277). */
const ESTADOS: Exclude<EstadoEncuentro, 'sinEncuentro'>[] = ['sinEmpezar', 'enCurso', 'enPausa', 'completado']
const nada = () => {}
type Args = { estado: EstadoEncuentro; ancho: boolean; abierto: boolean }

const meta = {
  title: 'Modules/Clinical/Encounter button',
  parameters: {
    layout: 'padded',
    docs: {
      jira: ['CON-1612'],
      decisionsFrom: ['components/clinical/ClinicalTopBar.tsx', 'components/clinical/AvisoEncuentro.tsx'],
      description: {
        component: [
          'El **botón del encuentro** (`BotonEncuentro` en `ClinicalTopBar.tsx`): uno solo para la barra de Clinical Mode y para la ficha del paciente, con los estados de red.dev.',
          '',
          '- **Sin encuentro no hay botón.** *Planned* dice *Start encounter* (verde, con el trazo del foco en verde al pasar el mouse) y su menú sólo ofrece *Cancel encounter*, que pide el motivo.',
          '- *In progress* dice *Complete encounter*; el menú da *Pause encounter* y *Discharge patient*. *On hold* dice *Resume encounter* (ámbar) y sólo da el alta. *Completed* queda apagado, sin menú.',
          '- **Sin encuentro en curso**, las acciones de un examen se apagan y `MotivoSinEncuentro` pone en cada una el tooltip de red.dev: *You cannot perform actions without an active encounter.*',
          '',
          '**Probalo:** en *Playground* elegí el estado y si va a todo el ancho (la ficha) desde *Controls*; tocá la flecha para ver el menú.',
        ].join('\n'),
      },
    },
  },
  args: { estado: 'sinEmpezar', ancho: false, abierto: false },
  argTypes: {
    estado: { control: 'select', options: ['sinEncuentro', ...ESTADOS], description: 'sinEncuentro · sinEmpezar (Planned) · enCurso · enPausa (On hold) · completado.' },
    ancho: { control: 'boolean', description: 'A todo el ancho, como en la ficha del paciente.' },
    abierto: { control: 'boolean', description: 'Deja el menú abierto.', table: { category: 'Preview' } },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>
const sinControles = { controls: { disable: true } }

const Boton = ({ estado, ancho, abierto }: { estado: EstadoEncuentro; ancho?: boolean; abierto?: boolean }) => (
  <BotonEncuentro estado={estado} ancho={ancho} abierto={abierto} onCambiar={nada} onCompletar={nada} />
)

export const Playground: Story = {
  render: (a) => (
    <div className={a.ancho ? 'w-[320px]' : ''} style={{ minHeight: a.abierto ? 160 : undefined }}>
      {a.estado === 'sinEncuentro' ? <p className="text-[12px] text-ink-muted italic">Sin encuentro: no hay botón.</p> : <Boton key={a.estado + a.abierto} {...a} />}
    </div>
  ),
}

export const Parts: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <Bloque nota="El encuentro en curso, con su menú abierto."><div className="h-36"><Boton estado="enCurso" abierto /></div></Bloque>
      <TablaPartes partes={[
        ['Main action', 'Start, Complete, Resume o Completed (apagado). El color dice el estado.', 'button · BOTON_ENCUENTRO'],
        ['Chevron', 'Abre las otras opciones del estado; gira al abrir. Completed no lo tiene.', 'DropdownMenuTrigger'],
        ['Options', 'Planned: Cancel encounter (rojo). In progress: Pause y Discharge. On hold: Discharge.', 'OpcionesEncuentro'],
        ['Cancel dialog', 'Pregunta con el motivo obligatorio (el enum de red.dev).', 'ConfirmDialog · SelectField'],
        ['Reason tooltip', 'Sin encuentro en curso, cada control apagado del examen dice por qué.', 'MotivoSinEncuentro'],
      ]} />
    </Lienzo>
  ),
}

export const States: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <div className="flex flex-wrap items-start gap-8">
        {ESTADOS.map((e) => (
          <Muestra key={e} titulo={NOMBRE_ESTADO[e]} nota={BOTON_ENCUENTRO[e].label}>
            <Boton estado={e} />
          </Muestra>
        ))}
        <Muestra titulo="No encounter" nota="Sin botón."><span className="text-[12px] text-ink-faint">—</span></Muestra>
      </div>
      <div className="flex flex-wrap items-start gap-8">
        <Muestra titulo="Hover on Start (anillo)" nota="El trazo del foco en verde, sin mover la flecha.">
          <Forzar selector="span" estado="hover"><Boton estado="sinEmpezar" /></Forzar>
        </Muestra>
        <Muestra titulo="Focus (keyboard)">
          <Forzar selector="button" estado="focus-visible"><Boton estado="enCurso" /></Forzar>
        </Muestra>
        <Muestra titulo="Planned menu" nota="Sólo Cancel encounter, en rojo.">
          <div className="h-24"><Boton estado="sinEmpezar" abierto /></div>
        </Muestra>
        <Muestra titulo="On hold menu" nota="Sólo el alta.">
          <div className="h-24"><Boton estado="enPausa" abierto /></div>
        </Muestra>
        <Muestra titulo="Full width (patient record)" ancho={300}><Boton estado="sinEmpezar" ancho /></Muestra>
      </div>
      <Bloque titulo="Disabled without an encounter" nota="MotivoSinEncuentro envuelve el control apagado: el span recibe el hover y muestra el motivo.">
        <div className="flex flex-wrap items-start gap-8">
          <Muestra titulo="Control apagado">
            <MotivoSinEncuentro activo><Button size="sm" variant="secondary" disabled><Plus />Add finding</Button></MotivoSinEncuentro>
          </Muestra>
          <Muestra titulo="Tooltip" nota={SIN_ENCUENTRO_ACCIONES}>
            <div className="pb-12"><Forzar selector="span" estado="click"><MotivoSinEncuentro activo><Button size="sm" variant="secondary" disabled><Plus />Add finding</Button></MotivoSinEncuentro></Forzar></div>
          </Muestra>
          <Muestra titulo="With an encounter" nota="activo=false: el control queda como está.">
            <MotivoSinEncuentro activo={false}><Button size="sm" variant="secondary"><Plus />Add finding</Button></MotivoSinEncuentro>
          </Muestra>
        </div>
      </Bloque>
    </Lienzo>
  ),
}

export const Specs: Story = {
  parameters: sinControles,
  render: () => (
    <>
      <SpecsMedidas piezas={ESTADOS.map((e) => ({ nombre: NOMBRE_ESTADO[e], selector: 'span', children: <Boton estado={e} /> }))} />
      <Lienzo>
        <Bloque titulo="Colors">
          <Tabla encabezado={['State', 'Fill', 'Text']} minimo={420}>
            <tr><td className="font-semibold">Planned · In progress</td><td><Token nombre="green" /></td><td><Token nombre="white" /></td></tr>
            <tr><td className="font-semibold">On hold</td><td><Token nombre="amber" /></td><td><Token nombre="amber-fg" /></td></tr>
            <tr><td className="font-semibold">Completed</td><td><Token nombre="surface-muted" /></td><td><Token nombre="ink-faint" /></td></tr>
          </Tabla>
        </Bloque>
      </Lienzo>
    </>
  ),
}
