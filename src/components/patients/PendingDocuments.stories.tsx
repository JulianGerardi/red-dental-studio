import type { Meta, StoryObj } from '@storybook/react-vite'
import { PendingDocuments } from './PendingDocuments'
import { DOCS_PENDIENTES } from '@/data/pendingDocuments'
import { Bloque, Lienzo, Muestra, SpecsMedidas, Tabla, TablaPartes, Token } from '@/design-system/kit'

/* Estructura de Buttons (design-system.md, 2026-12-01). Decisiones en patient-dashboard.md (2026-10-05 a 2026-11-30). */
type Args = { cantidad: 'pocos' | 'mock' | 'muchos'; enCaja: boolean; ancho: number }
const MUCHOS = [0, 1, 2].flatMap((k) => DOCS_PENDIENTES.map((d) => ({ ...d, id: `${d.id}-${k}` })))
const RESUELTOS = DOCS_PENDIENTES.map((d) => ({ ...d, resuelto: 'Oct 5, 2026' }))
const docsDe = (c: Args['cantidad']) => (c === 'muchos' ? MUCHOS : c === 'pocos' ? DOCS_PENDIENTES.slice(0, 2) : DOCS_PENDIENTES)

const meta = {
  title: 'Modules/Patients/PendingDocuments',
  parameters: {
    layout: 'padded',
    docs: {
      decisionsFrom: 'components/patients/PendingDocuments.tsx',
      description: {
        component: [
          'Los **documentos del paciente que alguien tiene que resolver** (firmar, subir, actualizar o revisar), en el Patient Dashboard en lugar de la tabla de Insurance (`PendingDocuments`).',
          '',
          '- **Pestañas por urgencia** (Overdue · Due this week · Later, con su cuenta), las mismas categorías que Pending Task; dentro, un rótulo gris por grupo con su `Globo`.',
          '- **Cada fila como una tarea:** el ícono del tipo en el cuadrado celeste (`CAJA_ICONO`, #254), el nombre con la pill del motivo, el detalle, el vencimiento (rojo sólo si está vencido) y quién actúa, y la acción siempre primaria sm.',
          '- **Fechas en columna** (#258): el hueco del botón mide lo de la acción más ancha, así los vencimientos quedan alineados aunque cada fila diga otra cosa.',
          '- **Alto fijo con scroll adentro** desde `lg` (`enCaja`); en celular y tablet, sin columna de la que tirar, va con *Show N more* (#294).',
          '',
          '**Probalo:** en *Playground* resolvé un documento, cambiá de pestaña y probá la cantidad y el ancho desde *Controls*.',
        ].join('\n'),
      },
    },
  },
  args: { cantidad: 'mock', enCaja: true, ancho: 860 },
  argTypes: {
    cantidad: { control: 'inline-radio', options: ['pocos', 'mock', 'muchos'], description: 'Cuántos documentos pendientes hay.' },
    enCaja: { control: 'boolean', description: 'Alto fijo con scroll adentro (escritorio); sin caja, Show N more.' },
    ancho: { control: { type: 'range', min: 320, max: 960, step: 20 }, description: 'Ancho de la columna.', table: { category: 'Preview' } },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>
const sinControles = { controls: { disable: true } }

const Caja = ({ ancho = 860, alto, children }: { ancho?: number; alto?: number; children: React.ReactNode }) => (
  <div className="flex flex-col rounded-lg bg-white p-5 shadow-panel" style={{ width: ancho, maxWidth: '100%', height: alto }}>{children}</div>
)

export const Playground: Story = {
  render: (a) => <Caja ancho={a.ancho} alto={a.enCaja ? 460 : undefined}><PendingDocuments key={a.cantidad + a.enCaja} docs={docsDe(a.cantidad)} enCaja={a.enCaja} /></Caja>,
}

export const Parts: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <Bloque><Caja alto={460}><PendingDocuments /></Caja></Bloque>
      <TablaPartes partes={[
        ['Title and tabs', 'El título y las pestañas por urgencia en la misma fila; cada pestaña con su cuenta.', 'ui/tabs sm'],
        ['Group label', 'Overdue / Due this week / Later en gris, con el total en el globo.', 'Globo'],
        ['Icon', 'El tipo de documento en el cuadrado celeste de Pending task. El color no dice el estado.', 'CAJA_ICONO size-9'],
        ['Name and reason', 'El documento y la pill del motivo (Pending signature, Expired, Missing, Needs review).', 'Pill sm'],
        ['Due and who', 'Vencimiento (rojo si venció) y quién tiene que actuar, en columna.', '—'],
        ['Action', 'Sign, Upload, Send reminder, Request update o Review: siempre primaria sm; el aviso dice qué se hizo.', 'Button sm'],
      ]} />
    </Lienzo>
  ),
}

export const States: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo className="max-w-[1100px]">
      <div className="flex flex-wrap items-start gap-6">
        <Muestra titulo="Many documents (scroll inside)" nota="Alto fijo: los primeros 4 y el resto se carga al acercarse al final del scroll." ancho={520}>
          <Caja ancho={520} alto={420}><PendingDocuments docs={MUCHOS} /></Caja>
        </Muestra>
        <Muestra titulo="Without box (tablet, phone)" nota="enCaja=false: Show N more, sin alto fijo." ancho={520}>
          <Caja ancho={520}><PendingDocuments docs={MUCHOS} enCaja={false} /></Caja>
        </Muestra>
        <Muestra titulo="Narrow column (380px)" nota="Vencimiento y botón bajan a otro renglón en vez de aplastar el nombre." ancho={380}>
          <Caja ancho={380} alto={460}><PendingDocuments /></Caja>
        </Muestra>
        <Muestra titulo="Empty" nota="Todo resuelto: el estado vacío." ancho={520}>
          <Caja ancho={520}><PendingDocuments docs={RESUELTOS} /></Caja>
        </Muestra>
      </div>
    </Lienzo>
  ),
}

const fila = <Caja ancho={760}><PendingDocuments docs={DOCS_PENDIENTES.slice(0, 1)} enCaja={false} /></Caja>

export const Specs: Story = {
  parameters: sinControles,
  render: () => (
    <>
      <SpecsMedidas piezas={[
        { nombre: 'Row', selector: 'li', children: fila },
        { nombre: 'Icon box', selector: 'li > span', children: fila },
        { nombre: 'Action', selector: 'li button', children: fila },
      ]} />
      <Lienzo>
        <Bloque titulo="Colors">
          <Tabla encabezado={['Part', 'Token']} minimo={360}>
            <tr><td className="font-semibold">Icon box</td><td><Token nombre="info-bg" /> · <Token nombre="dash-busy-fg" /></td></tr>
            <tr><td className="font-semibold">Overdue</td><td><Token nombre="dash-bad-fg" /></td></tr>
            <tr><td className="font-semibold">Detail · who · group label</td><td><Token nombre="ink-muted" /></td></tr>
            <tr><td className="font-semibold">Row divider</td><td><Token nombre="line-soft" /></td></tr>
          </Tabla>
        </Bloque>
      </Lienzo>
    </>
  ),
}
