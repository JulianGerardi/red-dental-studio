import type { Meta, StoryObj } from '@storybook/react-vite'
import { PendingDocuments } from './PendingDocuments'
import { DOCS_PENDIENTES } from '@/data/pendingDocuments'
import { Bloque, Lienzo, Muestra, SpecsMedidas, Tabla, TablaPartes, Token } from '@/design-system/kit'

/* Estructura de Buttons (design-system.md, 2026-12-01). Decisiones en patient-dashboard.md (2026-12-28). */
type Args = { cantidad: 'pocos' | 'mock' | 'muchos'; enCaja: boolean; ancho: number }
const MUCHOS = [0, 1, 2].flatMap((k) => DOCS_PENDIENTES.map((d) => ({ ...d, id: `${d.id}-${k}` })))
const docsDe = (c: Args['cantidad']) => (c === 'muchos' ? MUCHOS : c === 'pocos' ? DOCS_PENDIENTES.slice(0, 2) : DOCS_PENDIENTES)

const meta = {
  title: 'Modules/Patients/PendingDocuments',
  parameters: {
    layout: 'padded',
    docs: {
      jira: ['CON-4321'],
      decisionsFrom: 'components/patients/PendingDocuments.tsx',
      description: {
        component: [
          'Los **consentimientos del paciente que esperan una firma**, sólo en su ficha (`PendingDocuments`, CON-4321). No van en el Dashboard.',
          '',
          '- **Sin pestañas:** *Filter* por tipo con su cuenta; el tipo elegido queda como un chip con ✕ a la izquierda del botón.',
          '- **Orden:** primero los que tienen fecha de expiración, del más atrasado al menos urgente; después los que no, del más antiguo al más reciente.',
          '- **La fila** es la de Pending tasks (`TaskRow`): el título con el plan o el procedimiento y su pill, qué firma falta, el tiempo, el documento, el botón y el ⋮. Sin documento o sin botón, su lugar queda vacío.',
          '- **Firmas:** *Sign* es la del profesional; el paciente firma dentro del documento. Con las dos sale de la lista. El punto rojo del documento avisa que falta alguna.',
          '- **Alto fijo con scroll adentro** desde `lg` (`enCaja`); en celular y tablet, sin columna de la que tirar, va con *Show N more* (#294).',
          '',
          '**Probalo:** en *Playground* firmá un consentimiento, filtrá por tipo y probá la cantidad y el ancho desde *Controls*.',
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
        ['Title and filter', 'El título y Filter en la misma fila; con un tipo elegido, su chip con ✕.', 'FilterMenu · Chip'],
        ['Icon', 'El consentimiento en el cuadrado celeste de Pending tasks. El color no dice el estado.', 'CAJA_ICONO size-9'],
        ['Title and state', 'Consent – Treatment plan – {plan} o Consent – Procedures – {CDT} - {procedure}, y la pill Pending o Requested.', 'Pill'],
        ['Meta', 'El provider y qué firma falta.', 'filaDe'],
        ['Time', 'Overdue, Due in o, sin fecha de expiración, Pending N days. Rojo si venció, vence hoy o en 3 días o menos.', 'filaDe'],
        ['Document', 'Abre el documento; con el punto rojo, falta una firma.', 'ICONO_SUELTO · Globo punto'],
        ['Action and ⋮', 'Request en Pending; Sign en Requested si falta la firma del profesional. En el ⋮, Edit │ el mismo paso │ Discard.', 'Button sm · MenuTarea'],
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
        <Muestra titulo="Empty" nota="Sin consentimientos pendientes." ancho={520}>
          <Caja ancho={520}><PendingDocuments docs={[]} /></Caja>
        </Muestra>
        <Muestra titulo="Error" nota="La carga falló: el aviso con Try again." ancho={520}>
          <Caja ancho={520}><PendingDocuments onReintentar={() => {}} /></Caja>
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
            <tr><td className="font-semibold">Overdue · due in 3 days or less</td><td><Token nombre="dash-bad-fg" /></td></tr>
            <tr><td className="font-semibold">Meta · date</td><td><Token nombre="ink-muted" /></td></tr>
            <tr><td className="font-semibold">Row divider</td><td><Token nombre="line-soft" /></td></tr>
          </Tabla>
        </Bloque>
      </Lienzo>
    </>
  ),
}
