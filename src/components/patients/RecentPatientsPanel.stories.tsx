import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecentPatientsPanel, LIMITE_RECIENTES } from './RecentPatientsPanel'
import { PatientCard } from './PatientCard'
import type { PatientRow } from './PatientsTable'
import { SEMILLA } from '@/data/patientsStore'
import { Bloque, Forzar, Lienzo, Muestra, SpecsMedidas, Tabla, TablaPartes, Token } from '@/design-system/kit'

/* La página de Recent patients sigue la estructura de Buttons (design-system.md, 2026-11-30). */
const RECIENTES = SEMILLA.slice(0, 10)
const LARGO: PatientRow = { id: 'maria-de-los-angeles', name: 'María de los Ángeles Fernández-Castillo', initials: 'mf', birthday: '09/12/1990', email: 'maria.delosangeles.fernandez@clinicamail.com', status: 'Active' }
const editar = () => {}

type Args = { patients: number; limit: number; inactive: boolean }

const meta = {
  title: 'Modules/Patients/Recent patients',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'El panel **Recent patients** de la barra de Patients (`@/components/patients/RecentPatientsPanel`, patients.md, 2026-11-30): los últimos pacientes cargados, cada uno en su card (`PatientCard`), para volver a uno sin buscarlo en la tabla.',
          '',
          '- **Igual que Today appointments:** el mismo `Panel` del Dashboard, el globo azul con el total, su buscador y **4 cards fijas**; "Show N more" abre el resto con scroll adentro y va al pie del panel, así la barra termina en el borde de la tabla.',
          '- **La card:** avatar (o la foto, si se cargó), el nombre que abre el dashboard del paciente, la pill de estado, el mail y el ⋮ con *Overview*, *Edit patient* y, si está Active, *Deactivate patient*. El cumpleaños queda afuera: ya está en la tabla de al lado.',
          '- **Los recientes:** los 10 primeros del store (los nuevos entran primero). El buscador filtra sólo este panel, no la tabla.',
          '',
          '**Probalo:** en *Playground* cambiá cuántos pacientes hay y el tope desde *Controls*; escribí en el buscador y usá "Show N more".',
        ].join('\n'),
      },
    },
  },
  args: { patients: 10, limit: LIMITE_RECIENTES, inactive: true },
  argTypes: {
    patients: { control: { type: 'range', min: 0, max: 10 }, description: 'Cuántos pacientes recientes hay (0 muestra el vacío).' },
    limit: { control: { type: 'range', min: 1, max: 10 }, description: 'Cuántas cards se ven antes de "Show N more". En la app, 4.' },
    inactive: { control: 'boolean', description: 'Incluir pacientes inactivos (pill gris).' },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>
const sinControles = { controls: { disable: true } }

/* El ancho de la barra en la app (lg:w-[336px]). */
const Barra = ({ children }: { children: React.ReactNode }) => <div className="w-[336px] max-w-full">{children}</div>

export const Playground: Story = {
  render: (a) => {
    const lista = (a.inactive ? RECIENTES : RECIENTES.filter((r) => r.status === 'Active')).slice(0, a.patients)
    return <Barra><RecentPatientsPanel key={`${a.patients}-${a.limit}-${a.inactive}`} patients={lista} limit={a.limit} onEdit={editar} /></Barra>
  },
}

export const Parts: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <Bloque nota="El panel con sus 10 recientes: se ven 4 y el resto detrás de Show 6 more.">
        <Barra><RecentPatientsPanel patients={RECIENTES} onEdit={editar} /></Barra>
      </Bloque>
      <TablaPartes partes={[
        ['Panel', 'La caja blanca del Dashboard, con el título y el total en el globo azul (tooltip "N recent patients"; en cero no se ve).', 'Panel · Globo'],
        ['Search', 'Filtra por nombre sólo este panel. Sin resultados muestra el vacío con "Try a different name."', 'SearchInput sm'],
        ['Card', 'Un paciente por card: avatar o foto, nombre, pill de estado, mail y ⋮.', 'PatientCard'],
        ['Name', 'Link azul al dashboard del paciente; si no entra, se corta con "…".', 'Link'],
        ['Status', 'Active en verde, Inactive en gris: la misma pill de la tabla.', 'Pill sm · STATUS_TONO'],
        ['Actions', 'Overview abre la ficha; Edit patient, su formulario; Deactivate patient lo desactiva al momento, con Undo en el aviso (sólo en un paciente Active).', 'RowActionsMenu'],
        ['Show more', 'Las 4 primeras y el resto con scroll adentro; va al pie del panel.', 'ShowMore enCaja alPie'],
      ]} />
    </Lienzo>
  ),
}

export const States: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <div className="flex flex-wrap items-start gap-6">
        <Muestra titulo="Default" nota="4 cards y Show 6 more." ancho={336}>
          <RecentPatientsPanel patients={RECIENTES} onEdit={editar} />
        </Muestra>
        <Muestra titulo="Show more open" nota="El resto con scroll adentro, sin estirar la barra; Show less vuelve." ancho={336}>
          <Forzar selector="[data-show-more]" estado="click"><RecentPatientsPanel patients={RECIENTES} onEdit={editar} /></Forzar>
        </Muestra>
        <Muestra titulo="Few patients" nota="Con 4 o menos no hay Show more." ancho={336}>
          <RecentPatientsPanel patients={RECIENTES.slice(0, 3)} onEdit={editar} />
        </Muestra>
        <Muestra titulo="Empty" nota="Todavía no se cargó ningún paciente." ancho={336}>
          <RecentPatientsPanel patients={[]} onEdit={editar} />
        </Muestra>
      </div>
      <Bloque titulo="Card">
        <div className="flex flex-wrap items-start gap-6">
          <Muestra titulo="Active" ancho={312}><PatientCard row={RECIENTES[0]!} onEdit={editar} /></Muestra>
          <Muestra titulo="Inactive" ancho={312}><PatientCard row={RECIENTES[2]!} onEdit={editar} /></Muestra>
          <Muestra titulo="Hover on the name" nota="Subrayado: abre el dashboard del paciente." ancho={312}>
            <Forzar selector="a" estado="hover"><PatientCard row={RECIENTES[0]!} onEdit={editar} /></Forzar>
          </Muestra>
          <Muestra titulo="Long name and email" nota="Se cortan con …; la pill y el ⋮ no se mueven." ancho={312}>
            <PatientCard row={LARGO} onEdit={editar} />
          </Muestra>
          <Muestra titulo="Actions open" nota="Un paciente Active: las tres acciones." ancho={312}>
            <div className="pb-14"><PatientCard row={RECIENTES[1]!} onEdit={editar} menuAbierto /></div>
          </Muestra>
        </div>
      </Bloque>
    </Lienzo>
  ),
}

const panel = <Barra><RecentPatientsPanel patients={RECIENTES} onEdit={editar} /></Barra>
/* La card al ancho que tiene adentro del panel (336 menos el padding). */
const card = <div className="w-[312px]"><PatientCard row={RECIENTES[0]!} onEdit={editar} /></div>

export const Specs: Story = {
  parameters: sinControles,
  render: () => (
    <>
      <SpecsMedidas
        nota="Medidas leídas del panel y de la card ya dibujados, al ancho de la barra (336px). Entre cards, 8px."
        piezas={[
          { nombre: 'Panel', selector: 'section, div', children: panel },
          { nombre: 'Card', selector: 'article', children: card },
          { nombre: 'Avatar', selector: 'article > :first-child', children: card },
          { nombre: 'Name', selector: 'article a', children: card },
          { nombre: 'Email', selector: 'article > span > span:last-child', children: card },
          { nombre: 'Status pill', selector: 'article a + *', children: card },
        ]}
      />
      <Lienzo>
        <Bloque titulo="Colors">
          <Tabla encabezado={['Part', 'Token']} minimo={420}>
            <tr><td className="font-semibold">Card</td><td><Token nombre="white" /> · hairline and soft shadow (TARJETA_INTERNA)</td></tr>
            <tr><td className="font-semibold">Name</td><td><Token nombre="dash-blue" /></td></tr>
            <tr><td className="font-semibold">Email and icon</td><td><Token nombre="ink-muted" /></td></tr>
            <tr><td className="font-semibold">Count</td><td>Globo · <Token nombre="dash-blue" /></td></tr>
          </Tabla>
        </Bloque>
      </Lienzo>
    </>
  ),
}
