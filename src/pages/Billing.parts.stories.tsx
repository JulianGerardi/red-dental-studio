import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { userEvent, within } from 'storybook/test'
import Billing from './Billing'
import { AccionesPaciente, ActividadReciente, coincideFiltro, BuscarPaciente, PacienteElegido, ResultadoPaciente, Stat } from './Billing'
import { Bloque, Forzar, Lienzo, Tabla, Token, medidasDe, type Medidas } from '@/design-system/kit'
import { EnSede } from '@/design-system/sede'
import {
  ACTIVIDAD_RECIENTE, FILTROS_ACTIVIDAD, PACIENTES_BILLING, STATS_BILLING, STATS_HOY, VISTAS_PACIENTE, grupoDeGarante, saldoDe,
  type FiltroActividad, type VistaPaciente,
} from '@/data/billing'

/* Playground, Parts, States y Specs de Billing; decisiones en design-reference/figma/modulos/billing.md (2026-10-09). */

const NOMBRES = PACIENTES_BILLING.map((p) => p.nombre)

type Args = {
  selectedPatient: 'None' | (typeof NOMBRES)[number]
  view: VistaPaciente
  filter: FiltroActividad
  search: string
  emptyActivity: boolean
}

const meta = {
  title: 'Screens/Parts/Billing',
  parameters: {
    layout: 'padded',
    docs: {
      jira: ['CON-1060', 'CON-4147'],
      decisionsFrom: 'pages/Billing.tsx',
      description: {
        component: [
          'Los cobros de la clínica (`@/pages/Billing`). Tiene **dos modos** en la misma pantalla:',
          '',
          '- **Resumen** (sin paciente): los cinco números, **Recent Billing Activity** de toda la clínica con las Tabs de red.dev (All, Payments, Adjustments, Today), **Columns** y **Export CSV** (CON-4147), **Find Patient** y **Today**. No hay botones de pago.',
          '- **Paciente** (elegido desde una fila o desde Find Patient): su card baja arriba de Find Patient con una animación corta, el título dice su nombre, las Tabs pasan a **Patient View / Guarantor View**, la tabla muestra **sólo sus movimientos** (o los de todo su garante) y aparecen los botones de pago. **Cada fila se despliega** con el detalle del Ledger según el tipo: contexto, *Location*, *Financial details* y las transacciones relacionadas (2026-10-14; *Modules / Ledger / LedgerRowDetail*). La X de la card vuelve al resumen.',
          '',
          '**Permisos (CON-4218, CON-4131):** sin `export.billing` en la Location, *Export CSV* queda apagado con el motivo del backend en el tooltip (igual que con un paciente elegido, con otro motivo): ver *Export CSV · without permission* y *Patterns / Permissions*.',
          '',
          '**Cards:** los paneles son `Panel` (título de 15px sin ícono, como Patients y el Dashboard); lo que va adentro (resultados y números de Today) es `InnerCard`. La pantalla completa está en *Screens*.',
          '',
          '**Probalo:** en *Playground* elegí paciente, vista, filtro, búsqueda y actividad vacía desde *Controls*, o tocá filas, resultados y la X. *Parts* dice qué hace cada parte, *States* muestra cada una en cada estado y *Specs* trae medidas y colores.',
        ].join('\n'),
      },
    },
  },
  args: { selectedPatient: 'Maria Abril Viola', view: 'Patient view', filter: 'All', search: '', emptyActivity: false },
  argTypes: {
    selectedPatient: { control: 'select', options: ['None', ...NOMBRES], description: 'None es el resumen de la clínica; un nombre abre la vista de ese paciente.' },
    view: { control: 'inline-radio', options: [...VISTAS_PACIENTE], description: 'Con paciente: sólo lo suyo o todo lo de su garante.' },
    filter: { control: 'inline-radio', options: [...FILTROS_ACTIVIDAD], description: 'En el resumen: las Tabs de tipo.' },
    search: { control: 'text', description: 'Lo escrito en Find Patient. “zzz” muestra el vacío.' },
    emptyActivity: { control: 'boolean', description: 'Todavía no se posteó nada.' },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>

const sinControles = { controls: { disable: true } }
const nada = () => {}
const [john, maria, , diego] = PACIENTES_BILLING
const porTipo = (f: FiltroActividad) => ACTIVIDAD_RECIENTE.filter((m) => coincideFiltro(m, f))

const Fondo = ({ children }: { children: ReactNode }) => <div className="bg-page-background p-4 sm:p-6">{children}</div>

/* La pantalla con lo que se eligió en Controls. En su propio iframe, para que los drawers de pago y ajuste se abran adentro. */
export const Playground: Story = {
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, iframeHeight: 1180 } } },
  render: (a) => (
    <div className="bg-page-background min-h-screen">
      <Billing
        key={JSON.stringify(a)}
        inicial={{ seleccionado: a.selectedPatient === 'None' ? undefined : a.selectedPatient, vista: a.view, filtro: a.filter, busqueda: a.search, vacia: a.emptyActivity }}
      />
    </div>
  ),
}

/* ── Parts ─────────────────────────────────────────────────────────── */

const PARTES: [string, string, string][] = [
  ['Title', 'Billing, sin botones: los pagos y ajustes son de un paciente.', 'PageTitle'],
  ['Bento', 'Izquierda: los números y la actividad. Derecha (280px desde 1024px): Find Patient arriba, a la altura de los números, y Today abajo, cada uno con su alto natural. La tabla va de a 8 filas: a 1440 × 900 la pantalla se ve entera, sin scroll. Con un paciente el bento guarda el alto del resumen.', 'Billing'],
  ['Summary numbers', 'Cinco números de toda la clínica, cada uno en una card de página (sombra, sin borde). Cinco en fila desde 1280px, 3 + 2 antes, 2 + 2 + 1 en el celular; etiqueta, número y bajada alineados entre cards (subgrid). No cambian con el paciente.', 'Stat enFila'],
  ['Info circle', 'Arriba a la derecha de cada número de arriba y de Today: al pasar el mouse, tocar o llegar con Tab explica qué cuenta (los textos de red.dev).', 'InfoTip'],
  ['Recent billing activity', 'Resumen: toda la clínica y las Tabs de tipo. Paciente: los botones arriba del título, su nombre en el título, Patient View / Guarantor View y sólo sus movimientos (sin saldos: son de la cuenta entera, no de la location).', 'ActividadReciente · Panel'],
  ['Patient actions', 'Sólo con paciente, arriba del título y a la izquierda: Patient Payment, Credit Adjustment y Charge Adjustment (cada uno abre su drawer, como red.dev: CON-4147) y Export statement. Button md.', 'AccionesPaciente · Panel top'],
  ['Activity table', 'La tabla de la app, compacta. En el resumen, clic en una fila abre la vista de ese paciente. Con paciente, la fila se despliega (chevron, Collapse all / Expand all).', 'DataTable'],
  ['Row detail', 'Con paciente: el detalle del Ledger según el tipo (Procedure, Charge Adjustment, Patient Payment, Credit Adjustment; el pago del seguro con los datos de siempre). La acción del pie y los links abren el registro de sólo lectura.', 'DetalleMovimiento · LedgerRowModal'],
  ['Patient card', 'Sólo con paciente: de borde a borde arriba de Find Patient, con iniciales (sin borde), nombre, rol (y su garante si es Patient) y la X que vuelve al resumen. Entra sutil, estilo Apple: 2px, un desenfoque leve que se aclara y opacidad (360ms).', 'PacienteElegido · Panel top'],
  ['Find patient', 'Panel con el buscador (nombre, apellido o email) y los resultados: se ven tres y "Show N more" abre el resto con scroll adentro, sin estirar el panel (ui/show-more, como Patients).', 'BuscarPaciente · Panel · ShowMore'],
  ['Patient result', 'InnerCard con iniciales, nombre, último pago y saldo. Hover gris; el elegido queda en celeste.', 'ResultadoPaciente'],
  ['Today', 'Panel con tres números del día, cada uno en una InnerCard baja (p-2.5, como las cards de Patients): etiqueta con su círculo de info y bajada a la izquierda, el número a la derecha.', 'Panel · Stat compacta'],
  ['Payment and adjustment drawers', 'New Patient Payment (-), Credit Adjustment (-) y Enter Charge (+) Adjustment: un drawer por botón (CON-4147).', 'PostPaymentDialog'],
]

export const Parts: Story = {
  parameters: { ...sinControles, layout: 'fullscreen' },
  render: () => (
    <div className="flex flex-col gap-6 bg-page-background pb-6">
      <Billing inicial={{ seleccionado: 'Maria Abril Viola' }} />
      <div className="px-4 sm:px-6">
        <Tabla encabezado={['Part', 'What it does', 'Component']} minimo={760} arriba>
          {PARTES.map(([parte, que, componente]) => (
            <tr key={parte}>
              <td className="font-semibold whitespace-nowrap">{parte}</td>
              <td className="text-ink-medium">{que}</td>
              <td className="font-mono text-[12px] text-ink-muted">{componente}</td>
            </tr>
          ))}
        </Tabla>
      </div>
    </div>
  ),
}

/* ── States ────────────────────────────────────────────────────────── */

function Estado({ titulo, nota, ancho, children }: { titulo: string; nota: string; ancho: number; children: ReactNode }) {
  return (
    <figure className="m-0 flex max-w-full flex-col gap-2" style={{ width: ancho }}>
      <figcaption className="flex flex-col gap-0.5">
        <span className="text-[12.5px] font-semibold text-ink">{titulo}</span>
        <span className="text-[11.5px] leading-snug text-ink-muted">{nota}</span>
      </figcaption>
      {children}
    </figure>
  )
}

const Fila = ({ children }: { children: ReactNode }) => <div className="flex flex-wrap items-start gap-x-6 gap-y-8">{children}</div>

function Resultado({ elegido, forzar, largo }: { elegido?: boolean; forzar?: 'hover' | 'focus-visible'; largo?: boolean }) {
  const p = largo ? { ...diego!, nombre: 'Maria Fernanda Abril Viola de la Torre' } : elegido ? maria! : john!
  const card = <ResultadoPaciente paciente={p} saldo={saldoDe(p.nombre)} elegido={elegido} onElegir={nada} />
  /* Sobre el blanco del panel, como en la pantalla. */
  return <div className="rounded-lg bg-white p-4">{forzar ? <Forzar selector="button" estado={forzar}>{card}</Forzar> : card}</div>
}

/* Find Patient con su estado: elegir muestra la card arriba, la X la saca. */
function Buscador({ q, elegido }: { q: string; elegido?: string }) {
  const [busqueda, setBusqueda] = useState(q)
  const [sel, setSel] = useState(elegido ?? null)
  const paciente = PACIENTES_BILLING.find((p) => p.nombre === sel)
  return <BuscarPaciente busqueda={busqueda} onBusqueda={setBusqueda} paciente={paciente} saldoDe={saldoDe} onElegir={setSel} onCerrar={() => setSel(null)} />
}

/* Recent Billing Activity con su estado. `sinCoincidencias`: hay actividad pero ninguna del tipo elegido (con los datos
   de ejemplo cada tipo tiene filas). `sinMovimientos`: un paciente sin nada posteado. */
function Actividad({ filtro: inicialFiltro = 'All', elegido, vista: inicialVista = 'Patient view', vacia, sinCoincidencias, sinMovimientos, abierta }: {
  filtro?: FiltroActividad; elegido?: string; vista?: VistaPaciente; vacia?: boolean; sinCoincidencias?: boolean; sinMovimientos?: boolean; abierta?: string
}) {
  const [filtro, setFiltro] = useState(inicialFiltro)
  const [sel, setSel] = useState<string | null>(elegido ?? null)
  const [vista, setVista] = useState(inicialVista)
  const paciente = PACIENTES_BILLING.find((p) => p.nombre === sel)
  const grupo = sel ? grupoDeGarante(sel) : []
  const quienes = vista === 'Guarantor view' ? grupo.map((p) => p.nombre) : [sel]
  const filas = vacia || sinCoincidencias || sinMovimientos ? [] : sel ? ACTIVIDAD_RECIENTE.filter((m) => quienes.includes(m.paciente)) : porTipo(filtro)
  return (
    <ActividadReciente
      filas={filas} sinActividad={vacia} filtro={filtro} onFiltro={setFiltro} paciente={paciente} vista={vista} onVista={setVista}
      onElegir={(n) => { setSel(n); setVista('Patient view') }}
      onAccion={nada} onExportar={nada}
      abierta={abierta}
    />
  )
}

export const States: Story = {
  parameters: sinControles,
  render: () => (
    <Fondo>
      <div className="flex flex-col gap-10">
        <Bloque titulo="Patient actions" nota="Sin paciente no hay botones (ni arriba ni en el panel): los pagos y ajustes son de un paciente.">
          <Fila>
            <Estado titulo="Patient selected" nota="Arriba del título de su actividad, alineados con la tabla. Entran con la misma entrada sutil que la card del paciente." ancho={720}><div className="rounded-lg bg-white pb-4"><AccionesPaciente onAccion={nada} onExportar={nada} /></div></Estado>
            <Estado titulo="Narrow" nota="En el celular bajan de a uno o de a dos; Export statement queda al lado del último." ancho={343}><div className="rounded-lg bg-white pb-4"><AccionesPaciente onAccion={nada} onExportar={nada} /></div></Estado>
          </Fila>
        </Bloque>
        <Bloque titulo="Patient card">
          <Fila>
            <Estado titulo="Patient" nota="Rol y quién paga. Entra sutil: 2px, un desenfoque leve que se aclara y opacidad, 360ms con una curva que frena suave. La X vuelve al resumen." ancho={280}><div className="overflow-hidden rounded-lg bg-white"><PacienteElegido paciente={maria!} onCerrar={nada} /></div></Estado>
            <Estado titulo="Guarantor" nota="El garante: sólo su rol." ancho={280}><div className="overflow-hidden rounded-lg bg-white"><PacienteElegido paciente={john!} onCerrar={nada} /></div></Estado>
            <Estado titulo="Long name" nota="El nombre se corta con “…” (completo al pasar el mouse); el rol baja a otra línea si no entra." ancho={280}><div className="overflow-hidden rounded-lg bg-white"><PacienteElegido paciente={{ ...diego!, nombre: 'Maria Fernanda Abril Viola de la Torre' }} onCerrar={nada} /></div></Estado>
          </Fila>
        </Bloque>
        <Bloque titulo="Patient result">
          <Fila>
            <Estado titulo="Default" nota="InnerCard: línea de medio pixel y sombra suave, sobre el panel blanco." ancho={280}><Resultado /></Estado>
            <Estado titulo="Hover" nota="Fondo gris, como la fila de una tabla: se puede elegir." ancho={280}><Resultado forzar="hover" /></Estado>
            <Estado titulo="Selected" nota="El paciente que se está viendo: celeste dash-count-bg (el del rango nuevo de Coverage Table)." ancho={280}><Resultado elegido /></Estado>
            <Estado titulo="Focus" nota="Con el teclado: anillo azul por fuera de la card." ancho={280}><Resultado forzar="focus-visible" /></Estado>
            <Estado titulo="Long name" nota="El nombre se corta con “…”; el saldo no se mueve." ancho={280}><Resultado largo /></Estado>
          </Fila>
        </Bloque>
        <Bloque titulo="Find patient">
          <Fila>
            <Estado titulo="Overview" nota="Sin paciente: el buscador y tres recientes; 'Show N more' abre el resto (ver Show more open). Tocá uno." ancho={280}><Buscador q="" /></Estado>
            <Estado titulo="Patient selected" nota="Su card arriba de todo y su resultado en celeste. La X lo suelta." ancho={280}><Buscador q="" elegido="Maria Abril Viola" /></Estado>
            <Estado titulo="Searching" nota="Filtra por nombre mientras se escribe; la X del buscador limpia la búsqueda." ancho={280}><Buscador q="ma" /></Estado>
            <Estado titulo="No results" nota="Nada coincide con lo escrito." ancho={280}><Buscador q="zzz" /></Estado>
          </Fila>
        </Bloque>
        <Bloque titulo="Recent billing activity" nota="Tocá una fila del resumen para abrir la vista de ese paciente, y las Tabs para cambiar de vista.">
          <Fila>
            <Estado titulo="Overview" nota="Toda la clínica, con las Tabs de tipo. Hover gris en cada fila." ancho={960}><Actividad /></Estado>
            <Estado titulo="Patient view" nota="Su nombre en el título y sólo sus movimientos, sin saldos ni columna Balance. Las filas ya no eligen." ancho={960}><Actividad elegido="Maria Abril Viola" /></Estado>
            <Estado titulo="Patient View, payment open" nota="Un pago desplegado: Scope, la sede, cuánto se recibió y aplicó, y el cargo al que fue (el link abre su registro)." ancho={960}><Actividad elegido="Maria Abril Viola" abierta="act-Maria Abril Viola-1" /></Estado>
            <Estado titulo="Patient View, charge open" nota="Un cargo: lo cobrado, lo que pagaron el seguro y el paciente, y lo que falta de ese cargo." ancho={960}><Actividad elegido="Brent Crosby" abierta="act-Brent Crosby-0" /></Estado>
            <Estado titulo="Guarantor view" nota="Todo lo que paga su garante (acá John Hayes y Maria Abril Viola), con la columna Patient para distinguirlos." ancho={960}><Actividad elegido="Maria Abril Viola" vista="Guarantor view" /></Estado>
            <Estado titulo="Patient without activity" nota="Un paciente sin nada posteado: se puede registrar el primer pago desde los botones de arriba." ancho={960}><Actividad elegido="Brent Crosby" sinMovimientos /></Estado>
            <Estado titulo="Filtered, no entries" nota="Resumen: hay actividad pero ninguna del tipo elegido en las Tabs." ancho={960}><Actividad filtro="Adjustments" sinCoincidencias /></Estado>
            <Estado titulo="Empty" nota="Todavía no se posteó nada en la clínica." ancho={960}><Actividad vacia /></Estado>
            <Estado titulo="Narrow" nota="En el celular las Tabs bajan abajo del título y la tabla scrollea de costado adentro de su caja." ancho={343}><Actividad elegido="John Hayes" /></Estado>
          </Fila>
        </Bloque>
        <Bloque titulo="Numbers">
          <Fila>
            <Estado titulo="In a row" nota="Los cinco de arriba a 880px (1280px de pantalla): una etiqueta en dos líneas no baja el número; etiqueta, número y bajada quedan alineados entre cards (subgrid)." ancho={880}>
              <div className="grid grid-cols-5 gap-3">{STATS_BILLING.map((x) => <Stat key={x.label} {...x} enFila />)}</div>
            </Estado>
            <Estado titulo="On the page" nota="Card de página, sombra y sin borde, con ícono y el círculo de info." ancho={248}><Stat {...STATS_BILLING[0]!} /></Estado>
            <Estado titulo="Inside a panel" nota="Today: la misma card como InnerCard, apilada en el panel." ancho={248}><div className="flex flex-col gap-3 rounded-lg bg-white px-4 pb-4">{STATS_HOY.map((s) => <Stat key={s.label} interna {...s} />)}</div></Estado>
          </Fila>
        </Bloque>
      </div>
    </Fondo>
  ),
}

/* Bayside Dental no exporta billing: Export CSV apagado, con el motivo al pasar el mouse. */
export const ExportWithoutPermission: Story = {
  name: 'Export CSV · without permission',
  parameters: { ...sinControles, layout: 'fullscreen', docs: { story: { inline: false, iframeHeight: 420 } } },
  render: () => <EnSede sede="Bayside Dental"><div className="bg-page-background min-h-screen"><Billing /></div></EnSede>,
  play: async (c) => {
    await userEvent.hover(await within(c.canvasElement).findByRole('button', { name: /Export CSV/i }))
  },
}

/* ── Specs ─────────────────────────────────────────────────────────── */

const MEDIDAS: [string, string][] = [
  ['Panel header', 'section header'],
  ['Panel title', 'section h2'],
  ['Patient card', '[aria-live] > div'],
  ['Patient card · initials', '[aria-live] > div > span'],
  ['Find Patient search', 'input[aria-label="Find patient"]'],
  ['Patient result', 'button[aria-current="true"]'],
  ['Table row (compact)', '[role="row"]:not([data-tabla-header])'],
]

function Medir() {
  const ref = useRef<HTMLDivElement>(null)
  const [filas, setFilas] = useState<(Medidas | null)[]>([])
  useLayoutEffect(() => {
    setFilas(MEDIDAS.map(([, sel]) => {
      const el = ref.current?.querySelector<HTMLElement>(sel)
      return el ? medidasDe(el) : null
    }))
  }, [])
  return (
    <div className="flex flex-col gap-8">
      <div ref={ref} className="grid grid-cols-[minmax(0,1fr)_280px] gap-4 overflow-x-auto">
        <Actividad elegido="Maria Abril Viola" />
        <Buscador q="" elegido="Maria Abril Viola" />
      </div>
      <Lienzo>
        <Bloque titulo="Sizes" nota="Medidas leídas de los paneles de arriba, ya dibujados.">
          <Tabla encabezado={['Part', 'Width', 'Height', 'Padding', 'Text', 'Radius']} minimo={620}>
            {MEDIDAS.map(([parte], i) => {
              const m = filas[i]
              return (
                <tr key={parte}>
                  <td className="font-semibold whitespace-nowrap">{parte}</td>
                  <td className="tabular-nums">{m?.ancho ?? '—'}</td>
                  <td className="tabular-nums">{m?.alto ?? '—'}</td>
                  <td className="tabular-nums">{m?.padding ?? '—'}</td>
                  <td className="tabular-nums">{m ? `${m.texto} · ${m.peso}` : '—'}</td>
                  <td className="tabular-nums">{m?.radio ?? '—'}</td>
                </tr>
              )
            })}
          </Tabla>
        </Bloque>
        <Bloque titulo="Colors" nota="Los tokens de cada parte. Salen de Billing.tsx y su valor de src/index.css.">
          <Tabla encabezado={['Part', 'Token']} minimo={480}>
            <tr><td className="font-semibold">Panels and summary numbers</td><td><Token nombre="white" /> · <code>shadow-panel</code>, no border</td></tr>
            <tr><td className="font-semibold">Results and numbers inside a panel</td><td><Token nombre="white" /> · <code>shadow-inner-card</code></td></tr>
            <tr><td className="font-semibold">Patient card</td><td><Token nombre="dash-count-bg" /> · name <Token nombre="dash-blue" /> · line <Token nombre="line-row" /></td></tr>
            <tr><td className="font-semibold">Hover (result, row)</td><td><Token nombre="surface-subtle" /></td></tr>
            <tr><td className="font-semibold">Selected result</td><td><Token nombre="dash-count-bg" /></td></tr>
            <tr><td className="font-semibold">Focus ring</td><td><Token nombre="dash-blue" /> · outline 2px</td></tr>
            <tr><td className="font-semibold">Initials</td><td><Token nombre="dash-blue" /> · text <Token nombre="white" /></td></tr>
          </Tabla>
        </Bloque>
        <Bloque titulo="Shared rules">
          <ul className="flex list-disc flex-col gap-1 pl-5 text-[13px] text-ink-medium">
            <li>Two modes on one screen: the clinic overview (no patient) and one patient. The X on the patient card goes back to the overview exactly as it was (tab filter included).</li>
            <li>With a patient the table shows only their entries (Patient View) or everything their guarantor pays for (Guarantor View). Each new patient opens in Patient View.</li>
            <li>With a patient each row expands with the Ledger’s row detail for its type: the same transaction reads the same in Billing and in the Ledger. In the overview a row picks the patient instead.</li>
            <li>Payment and adjustment buttons only show with a patient selected, above the title of their activity: they always post for that patient.</li>
            <li>The patient card, the guarantor numbers and the buttons enter subtly, Apple-style: 2px, a slight blur that clears and a fade, 360ms on a curve that eases out gently. Without motion (reduced motion) they just appear. Screen readers hear the name (aria-live).</li>
            <li>Every number at the top and in Today has its info circle (InfoTip) explaining what it counts; the guarantor numbers have none.</li>
            <li>Bento from 1024px: left 1fr (numbers + activity), right 280px (Find Patient + Today). Each column has its natural height: the table goes eight rows a page, so the whole screen is visible at 1440 × 900 without scrolling; with a patient the bento keeps the overview height. Below 1024px, one column. On the phone, picking in Find Patient scrolls up to the patient’s buttons.</li>
            <li>The five numbers: five in a row from 1280px, 3 + 2 before, 2 + 2 + 1 on the phone; label, number and caption line up across cards and nothing is cut (two lines at most).</li>
            <li>Panel titles have no icon (Panel, 15px Bold). A card on the grey page has a shadow and no border; anything inside a panel is an InnerCard.</li>
          </ul>
        </Bloque>
      </Lienzo>
    </div>
  )
}

/* Find Patient con "Show N more" abierto: el resto con scroll adentro y el panel con el mismo alto. */
export const ShowMoreOpen: Story = {
  name: 'Show more open',
  parameters: { controls: { disable: true }, docs: { story: { inline: false, iframeHeight: 520 } } },
  render: () => <Fondo><div className="w-[280px]"><Buscador q="" /></div></Fondo>,
  play: async (c) => {
    await userEvent.click(await within(c.canvasElement).findByRole('button', { name: /Show \d+ more/ }))
    await within(c.canvasElement).findByRole('region', { name: 'All patients' })
  },
}

/* Medidas y colores, leídos de los paneles dibujados y de src/index.css. */
export const Specs: Story = {
  parameters: sinControles,
  render: () => <Fondo><Medir /></Fondo>,
}
