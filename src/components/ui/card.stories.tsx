import type { ReactNode } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { composeStories } from '@storybook/react-vite'
import { MoreVertical, UserCog } from 'lucide-react'
import { Button } from './button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './card'
import { SectionCard, TextField } from '@/components/patients/form'
import { Bloque, Lienzo, Tabla, Token, useMedidas } from '@/design-system/kit'
import { InnerCard } from '@/components/dashboard/primitives'
import { TARJETA_CON_BARRA, TARJETA_INTERNA, TARJETA_PANEL, TARJETA_SELECCIONADA } from '@/lib/estilos'
import { StatCard } from '@/components/ui/stat-card'
import * as AppointmentCardStories from '@/components/dashboard/AppointmentCard.stories'
import { OperatoryCard } from '@/components/dashboard/OperatoryCard'
import { TaskRow } from '@/components/dashboard/DashboardRows'
import { TAREAS_PACIENTE } from '@/components/dashboard/dashboard-data'
import { PatientCard } from '@/components/patients/PatientCard'
import { SEMILLA } from '@/data/patientsStore'
import * as PatientAppointmentCardStories from '@/components/patients/PatientAppointmentCard.stories'
import { SettingsSectionCard } from '@/components/settings/SettingsSectionCard'
import { cn } from '@/lib/utils'

type Args = {
  title: string
  description: string
  action: 'none' | 'button' | 'menu'
  content: string
  footer: boolean
  state: 'default' | 'hover' | 'selected'
  width: number
}

const meta = {
  title: 'Components/Text and data display/Cards',
  component: Card,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'Una **card** es la caja blanca que agrupa **un solo tema** sobre el fondo gris de la pantalla: los datos de contacto de un paciente, un número del día, una cita. Sirve para separar bloques y que la pantalla se lea por partes.',
          '',
          '**Partes** (`@/components/ui/card`): `Card` (la caja) · `CardHeader` con `CardTitle` y `CardDescription` · `CardContent` · `CardFooter` para las acciones.',
          '',
          '**Dos superficies, en toda la app:** la card que va sobre el fondo gris lleva **sombra y no borde** (`Card`, `TARJETA_PANEL`, como los paneles del Dashboard); la card que va **adentro** de otra lleva un stroke de medio pixel en gris tenue y sombra suave (`InnerCard`, `TARJETA_INTERNA`). Las tablas y la grilla del calendario mantienen su borde.',
          '',
          '**Probalo:** en *Playground* armá tu card desde *Controls*: título, bajada, acción, contenido, pie y estado.',
        ].join('\n'),
      },
    },
  },
  args: {
    title: 'Contact information',
    description: 'How the clinic reaches the patient.',
    action: 'button',
    content: 'sarah.stone@mail.com · (555) 010-2233',
    footer: false,
    state: 'default',
    width: 380,
  },
  argTypes: {
    title: { control: 'text', description: 'Título de la card.' },
    description: { control: 'text', description: 'Bajada debajo del título. Vacía = sin bajada.' },
    action: { control: 'inline-radio', options: ['none', 'button', 'menu'], description: 'Acción arriba a la derecha.' },
    content: { control: 'text', description: 'Contenido.' },
    footer: { control: 'boolean', description: 'Pie con Cancel y Save.' },
    state: { control: 'inline-radio', options: ['default', 'hover', 'selected'], description: 'hover: la card entera es clickeable (gris surface-muted). selected: está elegida (TARJETA_SELECCIONADA, regla de Seleccionado).' },
    width: { control: { type: 'range', min: 240, max: 640, step: 20 }, description: 'Ancho en px.' },
  },
  /* Las cards viven sobre el fondo gris de la pantalla: se muestran así. */
  decorators: [(Story) => <div className="bg-page-background rounded-xl p-6"><Story /></div>],
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>

function Armada({ title, description, action, content, footer, state, width }: Args) {
  return (
    <Card
      style={{ width }}
      className={cn(
        state === 'hover' && 'pseudo-hover cursor-pointer transition-colors hover:bg-surface-muted',
        state === 'selected' && TARJETA_SELECCIONADA,
      )}
    >
      <CardHeader>
        <div className="min-w-0">
          <CardTitle>{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </div>
        {action === 'button' && <Button variant="link" size="sm">Edit</Button>}
        {action === 'menu' && <Button variant="ghost" size="sm" iconOnly aria-label="Actions"><MoreVertical /></Button>}
      </CardHeader>
      <CardContent>{content}</CardContent>
      {footer && (
        <CardFooter>
          <Button variant="secondary" size="md">Cancel</Button>
          <Button size="md">Save</Button>
        </CardFooter>
      )}
    </Card>
  )
}

/* Armá la card desde Controls. */
export const Playground: Story = { render: (args) => <Armada {...args} /> }

/* Cada parte, marcada. */
function Parte({ nombre, children, className }: { nombre: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn('relative outline outline-1 outline-dashed outline-dash-blue/50 -outline-offset-1', className)}>
      <span className="bg-dash-blue absolute -top-2 right-2 rounded px-1.5 text-[10px] leading-4 font-semibold text-white">{nombre}</span>
      {children}
    </div>
  )
}

export const Anatomy: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Card className="w-[420px]">
      <Parte nombre="CardHeader">
        <CardHeader className="pb-1">
          <div>
            <Parte nombre="CardTitle" className="inline-block"><CardTitle>Contact information</CardTitle></Parte>
            <CardDescription>How the clinic reaches the patient.</CardDescription>
          </div>
          <Button variant="link" size="sm">Edit</Button>
        </CardHeader>
      </Parte>
      <Parte nombre="CardContent"><CardContent>sarah.stone@mail.com · (555) 010-2233</CardContent></Parte>
      <Parte nombre="CardFooter">
        <CardFooter><Button variant="secondary" size="md">Cancel</Button><Button size="md">Save</Button></CardFooter>
      </Parte>
    </Card>
  ),
}

/* Las cards que ya usa la app, con sus datos de ejemplo. */
const { Default: Appointment } = composeStories(AppointmentCardStories)
const tarea = TAREAS_PACIENTE[0]!
const { Booked: PatientAppointment } = composeStories(PatientAppointmentCardStories)

const EN_LA_APP: { nombre: string; uso: string; ancho: number; nodo: ReactNode }[] = [
  { nombre: 'SettingsSectionCard', uso: 'One section of Settings on its home page. The whole card is the link.', ancho: 320, nodo: <SettingsSectionCard to="/settings/accounts" icon={UserCog} title="Accounts" description="Manage your account and their access." /> },
  { nombre: 'SectionCard', uso: 'A block of a form: groups related fields under a title.', ancho: 340, nodo: <SectionCard title="General"><TextField label="Name" placeholder="Name" /></SectionCard> },
  { nombre: 'StatCard', uso: 'A metric with what it counts (Ledger, Billing).', ancho: 260, nodo: <StatCard label="Patient balance" value="$10,998.00" info="What the patient owes." /> },
  { nombre: 'AppointmentCard', uso: 'One appointment in Today appointments (Patients). The Dashboard uses rows (DashboardRows).', ancho: 360, nodo: <Appointment /> },
  { nombre: 'OperatoryCard', uso: 'One room and who is in it.', ancho: 300, nodo: <OperatoryCard room={{ name: 'Operatory 2', status: 'Available', patientsToday: 4, provider: 'Daniel Anderson' }} /> },
  { nombre: 'TaskRow', uso: 'A pending task in Pending tasks (Dashboard and Patient Dashboard), in its inner card.', ancho: 420, nodo: <div className={TARJETA_INTERNA}><TaskRow task={tarea} /></div> },
  { nombre: 'PatientCard', uso: 'A patient in Recent patients (Patients). Its page: Modules / Patients / Recent patients.', ancho: 340, nodo: <PatientCard row={SEMILLA[0]!} onEdit={() => {}} /> },
  { nombre: 'PatientAppointmentCard', uso: 'One appointment in the Patient Dashboard. Same card as the appointment requests in Scheduling (TarjetaTurno): bar and pill in the status color.', ancho: 280, nodo: <PatientAppointment /> },
]

export const InTheApp: Story = {
  name: 'Cards in the app',
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {EN_LA_APP.map((c) => (
          <div key={c.nombre} className="flex flex-col gap-2">
            <p className="text-[13px] font-semibold">{c.nombre}</p>
            <p className="text-[12px] text-ink-muted">{c.uso}</p>
            <div style={{ width: c.ancho, maxWidth: '100%' }}>{c.nodo}</div>
          </div>
        ))}
      </div>
    </Lienzo>
  ),
}

function Medida({ nombre, children, selector }: { nombre: string; children: ReactNode; selector?: string }) {
  const { ref, m } = useMedidas(selector)
  return (
    <tr>
      <td className="font-semibold">{nombre}</td>
      <td><div ref={ref}>{children}</div></td>
      <td className="tabular-nums">{m?.radio}</td>
      <td className="tabular-nums">{m?.borde}</td>
      <td className="tabular-nums">{m?.padding}</td>
    </tr>
  )
}

export const Specs: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Box" nota="Medidas leídas de la card dibujada.">
        <Tabla encabezado={['Part', 'Sample', 'Radius', 'Border', 'Padding']} minimo={640}>
          <Medida nombre="Card"><Card className="h-12 w-40" /></Medida>
          <Medida nombre="CardHeader" selector=":scope > div > div"><Card className="w-40"><CardHeader><CardTitle>Title</CardTitle></CardHeader></Card></Medida>
          <Medida nombre="CardContent" selector=":scope > div > div"><Card className="w-40"><CardContent>Content</CardContent></Card></Medida>
          <Medida nombre="CardFooter" selector=":scope > div > div"><Card className="w-40"><CardFooter><Button size="sm">Save</Button></CardFooter></Card></Medida>
        </Tabla>
      </Bloque>
      <Bloque titulo="Card on the page" nota="La card que va sobre el fondo gris, en toda la app (Card, TARJETA_PANEL en lib/estilos, la Card de Settings y SectionCard): los paneles del Dashboard, el Patient Dashboard y las pantallas del paciente, Clinical Mode, Billing, Help, Notifications y Settings. Blanca, con sombra y sin borde. Clickeable, gris al pasar el mouse; elegida, TARJETA_SELECCIONADA (regla de Seleccionado, 2026-11-28).">
        <div className="flex flex-wrap gap-4 rounded-lg bg-page-background p-6">
          <div className={`${TARJETA_PANEL} flex h-24 w-56 items-center justify-center text-[12px] text-ink-muted`}>Card on the page</div>
          <div className={`${TARJETA_PANEL} flex w-72 flex-col gap-3 p-4`}>
            <span className="text-[12px] font-semibold text-ink">With cards inside</span>
            <InnerCard className="h-10" />
            <InnerCard className="h-10" />
          </div>
        </div>
        <Tabla encabezado={['Part', 'Value']} minimo={560}>
          <tr><td className="font-semibold">Background</td><td><Token nombre="white" /></td></tr>
          <tr><td className="font-semibold">Border</td><td>None</td></tr>
          <tr><td className="font-semibold">Shadow</td><td className="tabular-nums">shadow-panel · 0 1px 2px rgb(16 24 40 / 6%), 0 1px 3px rgb(16 24 40 / 8%). Almost flat: only the contact shadow that marks the edge. The Dashboard numbers use it too</td></tr>
          <tr><td className="font-semibold">Radius</td><td className="tabular-nums">8px</td></tr>
        </Tabla>
      </Bloque>
      <Bloque titulo="Shadow room" nota="La sombra sale unos pocos px por fuera de la card: un contenedor con overflow-hidden de su mismo ancho la recorta y la card pierde el canto contra el fondo, como pasaba con Today Appointments en Patients (2026-10-10). Para topar el alto, el scroll va adentro de la card, no en quien la envuelve.">
        <div className="flex flex-wrap gap-8 rounded-lg bg-page-background p-6">
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-ink">Do · the card scrolls inside</span>
            <div className={`${TARJETA_PANEL} flex h-28 w-56 flex-col overflow-hidden`}>
              <span className="px-4 pt-3 text-[12px] font-semibold text-ink">Panel</span>
              <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-3">
                {[1, 2, 3, 4].map((n) => <InnerCard key={n} className="h-8 shrink-0" />)}
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-field-error">Don't · clipped by overflow-hidden</span>
            <div className="w-56 overflow-hidden">
              <div className={`${TARJETA_PANEL} flex h-28 flex-col overflow-hidden`}>
                <span className="px-4 pt-3 text-[12px] font-semibold text-ink">Panel</span>
                <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-3">
                  {[1, 2, 3, 4].map((n) => <InnerCard key={n} className="h-8 shrink-0" />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Bloque>
      <Bloque titulo="Floating pop up" nota="Lo que se abre desde un elemento y queda por encima de la pantalla lleva más altura que una card (Julián, 2026-10-10): shadow-floating. Lo usan el detalle del paciente de la card de turno (Dashboard) y el de Scheduling, el selector de locación, los filtros de Scheduling, Appointment requests, el menú lateral de Billing y Settings, Patient in session, los flotantes de Clinical Mode, Confibot y los CoachMark. Las listas de opciones, los toasts y los drawers no cambian.">
        <div className="relative h-44 rounded-lg bg-page-background p-6">
          <div className={`${TARJETA_PANEL} flex h-28 w-72 flex-col gap-2 p-4`}>
            <span className="text-[12px] font-semibold text-ink">Card on the page</span>
            <InnerCard className="h-10" />
          </div>
          <div className="shadow-floating absolute top-14 left-48 flex w-60 flex-col gap-1 rounded-2xl bg-white p-4">
            <span className="text-[12px] font-semibold text-ink">Floating pop up</span>
            <span className="text-[11.5px] text-ink-muted">Opens from the card and floats over the page.</span>
          </div>
        </div>
        <Tabla encabezado={['Part', 'Value']} minimo={560}>
          <tr><td className="font-semibold">Shadow</td><td className="tabular-nums">shadow-floating · 0 1px 2px rgb(16 24 40 / 4%), 0 4px 16px -2px rgb(16 24 40 / 10%). Contact shadow plus a soft one that falls downwards</td></tr>
          <tr><td className="font-semibold">Before</td><td>Each pop up had its own shadow: 0 8px 24–28px or 0 12px 32px, black at 12% to 22%</td></tr>
        </Tabla>
      </Bloque>
      <Bloque titulo="Card inside a panel" nota="La misma superficie para todas las cards que van adentro de un panel (InnerCard): Appointments, Waiting Room, Rooms y Pending tasks del Dashboard, los turnos y las tareas del Patient Dashboard y las cards chicas de Patients. Antes cada una tenía su sombra y la del Dashboard (0 4px 2px) se veía dura.">
        <div className="flex flex-wrap gap-4 rounded-lg bg-surface-subtle p-5">
          <InnerCard className="flex h-20 w-48 items-center justify-center text-[12px] text-ink-muted">InnerCard</InnerCard>
          <InnerCard className="flex h-20 w-48 items-center justify-center text-[12px] text-ink-muted">InnerCard</InnerCard>
          <div className={cn(TARJETA_INTERNA, 'flex h-20 w-48 items-center justify-center bg-surface-muted text-[12px] text-ink-muted')}>Clickable · hover</div>
          <div className={cn(TARJETA_INTERNA, 'flex h-20 w-48 items-center justify-center bg-dash-count-bg text-[12px] text-ink-muted')}>Selected</div>
        </div>
        <Tabla encabezado={['Part', 'Value']} minimo={560}>
          <tr><td className="font-semibold">Background</td><td><Token nombre="white" /></td></tr>
          <tr><td className="font-semibold">Stroke</td><td className="tabular-nums">0.5px, negro al 12%, por dentro de la card (sombra inset: un border de 0.5px se redondea a 1px y una línea por fuera la recorta una lista con scroll). En retina, medio pixel; en una pantalla común, 1px en #eeeeee; igual en los cuatro lados</td></tr>
          <tr><td className="font-semibold">Shadow</td><td className="tabular-nums">shadow-inner-card · inset 0 0 0 0.5px rgb(0 0 0 / 12%), 0 1px 2px rgb(0 0 0 / 4%)</td></tr>
          <tr><td className="font-semibold">Radius</td><td className="tabular-nums">8px</td></tr>
          <tr><td className="font-semibold">Hover (clickable)</td><td><Token nombre="surface-muted" />: el único gris de hover (regla de Globos y hovers, 2026-11-28)</td></tr>
          <tr><td className="font-semibold">Selected</td><td><Token nombre="dash-count-bg" /> con el mismo filo gris: <code>TARJETA_SELECCIONADA</code>. El turno con su ficha abierta, la fila del Dashboard, las opciones de un selector, Find patient en Billing</td></tr>
        </Tabla>
      </Bloque>
      <Bloque titulo="Card with a color bar" nota="La única card con barra de color (TARJETA_CON_BARRA, 2026-11-28): la interna con una barra de 3px que sigue el redondeo; el color va aparte. El turno del calendario, Reason for visit, hallazgos, radiografías, consentimientos y Treatment panel. Antes convivían barras de 2, 3 y 4px, esquinas rectas y bordes de 1px.">
        <div className="flex flex-wrap gap-4 rounded-lg bg-surface-subtle p-5">
          <div className={cn(TARJETA_CON_BARRA, 'flex h-20 w-48 items-center justify-center border-l-dash-ok-fg text-[12px] text-ink-muted')}>Signed</div>
          <div className={cn(TARJETA_CON_BARRA, 'flex h-20 w-48 items-center justify-center border-l-warn-fg text-[12px] text-ink-muted')}>Pending</div>
          <div className={cn(TARJETA_CON_BARRA, 'flex h-20 w-48 items-center justify-center border-l-dash-bad-fg text-[12px] text-ink-muted')}>Expired</div>
        </div>
      </Bloque>
      <Bloque titulo="Rules">
        <ul className="flex list-disc flex-col gap-1 pl-5 text-[13px] text-ink-medium">
          <li>One topic per card. If it needs two titles, it is two cards.</li>
          <li>The action that edits the card goes top right; the ones that save or cancel go in the footer.</li>
          <li>Cards sit on the grey page background, 16–24px apart, with a shadow and no border.</li>
          <li>Never wrap a card in an overflow-hidden container: it clips the shadow. To cap the height, scroll inside the card.</li>
          <li>Two heights only: every page card has shadow-panel (the Dashboard numbers too); every pop up that floats over the page has shadow-floating. Never a hand-written shadow.</li>
          <li>A card inside another card has a half-pixel stroke in a faint grey and a soft shadow (InnerCard). That includes the numbers inside a panel (Today and the guarantor numbers in Billing).</li>
          <li>A panel title has no icon: Panel, 15px Bold. The icon only goes inside the card, next to what it explains.</li>
          <li>A clickable inner card goes grey on hover (surface-muted); the chosen one uses TARJETA_SELECCIONADA. Never a blue ring or a blue border.</li>
          <li>A color bar only with TARJETA_CON_BARRA: 3px, following the radius.</li>
          <li>Tables and the calendar grid keep their border: they are not cards.</li>
        </ul>
      </Bloque>
    </Lienzo>
  ),
}
