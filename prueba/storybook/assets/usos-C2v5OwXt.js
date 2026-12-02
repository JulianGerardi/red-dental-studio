import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { ReactNode } from 'react'
import { ChevronRight, FileText, MoreVertical, Plus, Search, Users } from 'lucide-react'
import { Alert } from '@/components/ui/alert'
import { Avatar } from '@/components/ui/avatar'
import { Breadcrumb } from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Chip, ChipMas } from '@/components/ui/chip'
import { DateNav } from '@/components/ui/date-nav'
import { EmptyState } from '@/components/ui/empty-state'
import { FilterTrigger } from '@/components/ui/filter-menu'
import { Globo } from '@/components/ui/globo'
import { PageTitle } from '@/components/ui/page-title'
import { Pill } from '@/components/ui/pill'
import { RadioMark } from '@/components/ui/radio-mark'
import { StatCard } from '@/components/ui/stat-card'
import { StepIndicator } from '@/components/ui/step-indicator'
import { Switch } from '@/components/ui/switch'
import { Tabs } from '@/components/ui/tabs'
import { SelectField, TextField } from '@/components/patients/form'
import { ICONO_SUELTO, SELECCIONADO, TARJETA_CON_BARRA, TARJETA_INTERNA, TARJETA_PANEL, TABLA_ENCABEZADO } from '@/lib/estilos'
import { cn } from '@/lib/utils'

/* El Do / Don't de cada página de Components, como la pestaña Usage de atlassian.design: lo dibuja DocsPage en Guidelines
   ("Do and don't"). Clave: el título de la página. Ver design-reference/design-system.md (2026-11-29). */

export type Uso = { si: { texto: ReactNode; ejemplo: ReactNode }; no: { texto: ReactNode; ejemplo: ReactNode } }

const nada = () => {}
const fila = (a: ReactNode) => <div className="flex flex-wrap items-center gap-2">{a}</div>
/* Un diálogo o drawer dibujado en el lugar, sin portal: la pieza real está en el Playground de su página. */
const Caja = ({ titulo, children, pie, ancho = 300 }: { titulo: string; children?: ReactNode; pie?: ReactNode; ancho?: number }) => (
  <div className="flex flex-col gap-3 rounded-xl bg-surface p-4 shadow-floating" style={{ width: ancho }}>
    <p className="m-0 text-[15px] font-semibold text-ink">{titulo}</p>
    {children}
    {pie}
  </div>
)
const pieDos = (a: string, b: string, peligro = false) => <div className="flex gap-2"><Button variant="secondary" className="flex-1">{a}</Button><Button variant={peligro ? 'destructive' : 'primary'} className="flex-1">{b}</Button></div>
const Celda = ({ children, className }: { children: ReactNode; className?: string }) => <div className={cn('flex min-h-11 items-center gap-3 border-t border-line-row px-4 text-[13px] text-ink-soft', className)}>{children}</div>
const Tabla = ({ children, enc }: { children: ReactNode; enc: ReactNode }) => (
  <div className="w-[300px] overflow-hidden rounded-lg border border-line-row bg-surface">
    <div className={cn('flex h-11 gap-3', TABLA_ENCABEZADO)}>{enc}</div>
    {children}
  </div>
)

export const USOS: Record<string, Uso[]> = {
  /* ── Actions ── */
  Buttons: [
    { si: { texto: 'Una sola acción primaria por vista; la otra, secondary.', ejemplo: fila(<><Button variant="secondary">Cancel</Button><Button>Save changes</Button></>) },
      no: { texto: 'Dos primarias compitiendo.', ejemplo: fila(<><Button>Cancel</Button><Button>Save changes</Button></>) } },
    { si: { texto: 'Celeste para una acción que se destaca sin ser la principal: variant tonal.', ejemplo: <Button variant="tonal">Clinical Mode</Button> },
      no: { texto: 'Un botón celeste armado a mano con otros colores.', ejemplo: <button type="button" className="h-9 rounded-md border border-info-line bg-dash-count-bg px-4 text-[13px] text-dash-blue">Clinical Mode</button> } },
  ],
  DropdownMenu: [{ si: { texto: 'Ítems con ícono a la izquierda y verbo corto; Delete al final, en rojo y separado.', ejemplo: <div className="flex w-[180px] flex-col rounded-lg bg-surface p-1 text-[13px] shadow-floating"><span className="rounded-md px-2 py-1.5 hover:bg-surface-muted">Edit</span><span className="rounded-md px-2 py-1.5 hover:bg-surface-muted">Duplicate</span><span className="my-1 h-px bg-line" /><span className="rounded-md px-2 py-1.5 text-dash-bad-fg">Delete</span></div> },
    no: { texto: 'Resaltar en celeste al pasar el mouse: el celeste es estado.', ejemplo: <div className="flex w-[180px] flex-col rounded-lg bg-surface p-1 text-[13px] shadow-floating"><span className="rounded-md bg-dash-count-bg px-2 py-1.5">Edit</span><span className="rounded-md px-2 py-1.5">Delete</span></div> } }],
  RowActionsMenu: [{ si: { texto: 'El ⋮ como última columna de la fila.', ejemplo: <Tabla enc={<><span className="flex-1">Name</span><span className="w-6" /></>}><Celda><span className="flex-1">Sarah Stone</span><span className={ICONO_SUELTO}><MoreVertical className="size-4" /></span></Celda></Tabla> },
    no: { texto: 'Acciones sueltas en cada fila o el ⋮ en el medio.', ejemplo: <Tabla enc={<><span className="w-6" /><span className="flex-1">Name</span></>}><Celda><span className={ICONO_SUELTO}><MoreVertical className="size-4" /></span><span className="flex-1">Sarah Stone</span><Button size="sm" variant="secondary">Edit</Button></Celda></Tabla> } }],
  SearchButton: [{ si: { texto: 'Al lado del buscador, a su misma altura.', ejemplo: fila(<><span className="flex h-8 w-44 items-center gap-2 rounded-md border border-line bg-surface px-3 text-[13px] text-ink-faint shadow-xs"><Search className="size-4" />Search patients</span><Button size="md">Search</Button></>) },
    no: { texto: 'Un tamaño distinto del campo.', ejemplo: fila(<><span className="flex h-8 w-44 items-center gap-2 rounded-md border border-line bg-surface px-3 text-[13px] text-ink-faint shadow-xs"><Search className="size-4" />Search patients</span><Button size="lg">Search</Button></>) } }],

  /* ── Forms and input ── */
  Fields: [{ si: { texto: 'Rótulo arriba, error debajo del campo y en sus palabras.', ejemplo: <div className="w-[240px]"><TextField label="Email" required value="sarah@" error="Enter a valid email." /></div> },
    no: { texto: 'El placeholder como único rótulo.', ejemplo: <div className="w-[240px]"><TextField label="Email" hideLabel placeholder="Email *" /></div> } }],
  Field: [{ si: { texto: 'De a dos por fila, del mismo ancho.', ejemplo: <div className="grid w-[300px] grid-cols-2 gap-3"><TextField label="First name" placeholder="John" /><TextField label="Last name" placeholder="Smith" /></div> },
    no: { texto: 'Tres por fila o anchos desparejos.', ejemplo: <div className="grid w-[300px] grid-cols-[2fr_1fr_1fr] gap-2"><TextField label="Name" placeholder="John" /><TextField label="MI" placeholder="A" /><TextField label="Last" placeholder="S" /></div> } }],
  Input: [{ si: { texto: 'En formularios de la app, TextField de patients/form (rótulo, ayuda y error).', ejemplo: <div className="w-[220px]"><TextField label="Phone" placeholder="(305) 555-0100" /></div> },
    no: { texto: 'El Input base de shadcn suelto, sin rótulo ni error.', ejemplo: <input aria-label="Phone" placeholder="Phone" className="h-9 w-[220px] rounded-md border border-line px-3 text-[13px]" /> } }],
  Label: [{ si: { texto: 'Sentence case, sin dos puntos; el asterisco marca lo obligatorio.', ejemplo: <span className="text-[12px] font-medium text-ink">Date of birth <span className="text-dash-bad-fg">*</span></span> },
    no: { texto: 'Title Case, mayúsculas o dos puntos.', ejemplo: <span className="text-[12px] font-medium text-ink">DATE OF BIRTH:</span> } }],
  Checkbox: [{ si: { texto: 'La casilla del sistema, con el texto a la derecha.', ejemplo: <label className="flex items-center gap-2 text-[13px]"><Checkbox on label="Copy contact information" onChange={nada} />Copy contact information</label> },
    no: { texto: 'La casilla nativa del navegador.', ejemplo: <label className="flex items-center gap-2 text-[13px]"><input type="checkbox" defaultChecked />Copy contact information</label> } }],
  Switch: [{ si: { texto: 'Para algo que se aplica en el momento (Enabled).', ejemplo: <label className="flex items-center gap-2 text-[13px]"><Switch checked onCheckedChange={nada} aria-label="Enabled" />Enabled</label> },
    no: { texto: 'Para algo que espera un Save: ahí va una casilla.', ejemplo: <div className="flex flex-col gap-3"><label className="flex items-center gap-2 text-[13px]"><Switch checked onCheckedChange={nada} aria-label="Send reminders" />Send reminders</label><Button size="sm">Save</Button></div> } }],
  'Radio mark': [{ si: { texto: 'Una opción de varias, con el punto del sistema.', ejemplo: <div className="flex flex-col gap-2 text-[13px]"><span className="flex items-center gap-2"><RadioMark on />Percentage</span><span className="flex items-center gap-2"><RadioMark on={false} />Copayment</span></div> },
    no: { texto: 'Casillas para opciones que se excluyen.', ejemplo: <div className="flex flex-col gap-2 text-[13px]"><span className="flex items-center gap-2"><Checkbox on label="Percentage" onChange={nada} />Percentage</span><span className="flex items-center gap-2"><Checkbox on label="Copayment" onChange={nada} />Copayment</span></div> } }],
  DatePicker: [{ si: { texto: 'Un día en un formulario: DatePicker; filtrar una lista por fecha: DateNav.', ejemplo: <div className="w-[220px]"><SelectField label="Date of birth" options={['01/28/1999']} value="01/28/1999" /></div> },
    no: { texto: 'Pedir la fecha escrita en texto libre.', ejemplo: <div className="w-[220px]"><TextField label="Date of birth" placeholder="Write the date" /></div> } }],
  'Date filter': [{ si: { texto: 'Sin uso desde el 2026-12-02: para filtrar una lista por fecha, la DateNav como filtro (All dates, un día o un rango, y la ✕).', ejemplo: fila(<><Tabs aria-label="Ejemplo" value="a" onChange={nada} tabs={[{ value: 'a', label: 'Inbox' }, { value: 'b', label: 'Unread' }]} /><DateNav value={null} onChange={nada} vacio="All dates" onClear={nada} label="Filter by date" /></>) },
    no: { texto: 'Otro campo de fecha distinto del de Dashboard y Scheduling.', ejemplo: fila(<><Tabs aria-label="Ejemplo" value="a" onChange={nada} tabs={[{ value: 'a', label: 'Inbox' }, { value: 'b', label: 'Unread' }]} /><Button variant="secondary" size="md">Last 30 days</Button></>) } }],
  DateNav: [{ si: { texto: 'Today en azul pleno cuando ya se ve hoy.', ejemplo: fila(<span className={cn('inline-flex h-8 items-center rounded-md px-3 text-[13px] font-medium', SELECCIONADO)}>Today</span>) },
    no: { texto: 'Today igual que las flechas, sin decir dónde estás.', ejemplo: fila(<Button variant="secondary" size="md">Today</Button>) } },
  { si: { texto: 'Para filtrar por fecha, la misma DateNav: All dates sin fecha, rango con dos clics si la lista lo pide, y la ✕ para sacarla.', ejemplo: fila(<DateNav value={null} onChange={nada} vacio="All dates" onClear={nada} label="Filter by date" />) },
    no: { texto: 'Un campo de fecha propio para el filtro de una pantalla.', ejemplo: fila(<Button variant="secondary" size="md">Last 30 days</Button>) } }],
  Filter: [{ si: { texto: 'Aplicado, en azul con la cuenta; sin nada, neutro.', ejemplo: fila(<><FilterTrigger /><FilterTrigger count={2} /></>) },
    no: { texto: 'Un botón propio con otro dibujo por pantalla.', ejemplo: <Button variant="tonal" size="md">Filters (2)</Button> } }],
  SearchInput: [{ si: { texto: 'El placeholder dice qué lista y por qué campo.', ejemplo: <span className="flex h-8 w-60 items-center gap-2 rounded-md border border-line bg-surface px-3 text-[13px] text-ink-faint shadow-xs"><Search className="size-4" />Search patients by name</span> },
    no: { texto: 'Un "Search..." genérico.', ejemplo: <span className="flex h-8 w-60 items-center gap-2 rounded-md border border-line bg-surface px-3 text-[13px] text-ink-faint shadow-xs"><Search className="size-4" />Search...</span> } }],
  SearchPicker: [{ si: { texto: 'Resultados en cards con la acción a la derecha; lo elegido, abajo.', ejemplo: <div className={cn(TARJETA_INTERNA, 'flex w-[260px] items-center gap-2 p-3 text-[13px]')}><span className="flex-1">Aetna · 60054</span><Plus className="size-4 text-dash-blue" /></div> },
    no: { texto: 'Un select largo sin buscador.', ejemplo: <div className="w-[260px]"><SelectField label="Carrier" hideLabel options={['Aetna', 'Cigna', 'Delta']} /></div> } }],
  CountryFlag: [{ si: { texto: 'La bandera acompaña el código: no lo reemplaza.', ejemplo: <span className="text-[13px]">🇺🇸 +1</span> },
    no: { texto: 'Sólo la bandera, sin el código.', ejemplo: <span className="text-[13px]">🇺🇸</span> } }],
  EditableAvatar: [{ si: { texto: 'La foto se cambia desde el avatar de la persona, al pasar el mouse.', ejemplo: <Avatar initials="SS" size={56} /> },
    no: { texto: 'Un botón Upload photo suelto lejos del avatar.', ejemplo: <div className="flex items-center gap-3"><Avatar initials="SS" size={56} /><Button variant="secondary" size="sm">Upload photo</Button></div> } }],

  /* ── Navigation ── */
  Breadcrumb: [{ si: { texto: 'El último tramo es la pantalla y el H1 dice lo mismo.', ejemplo: <div className="flex flex-col gap-2"><Breadcrumb items={[{ label: 'Settings', to: '/' }, { label: 'Consents' }]} /><PageTitle>Consents</PageTitle></div> },
    no: { texto: 'Un título distinto del último tramo.', ejemplo: <div className="flex flex-col gap-2"><Breadcrumb items={[{ label: 'Settings', to: '/' }, { label: 'Consents' }]} /><PageTitle>Consent templates</PageTitle></div> } }],
  Navigation: [{ si: { texto: 'El ítem actual en azul pleno; el resto, gris con hover.', ejemplo: <div className="flex w-[180px] flex-col gap-1 text-[13px]"><span className={cn('rounded-md px-3 py-2', SELECCIONADO)}>Patients</span><span className="rounded-md px-3 py-2 text-ink-soft hover:bg-surface-muted">Scheduling</span></div> },
    no: { texto: 'Marcar el actual sólo con negrita.', ejemplo: <div className="flex w-[180px] flex-col gap-1 text-[13px]"><span className="px-3 py-2 font-bold">Patients</span><span className="px-3 py-2 text-ink-soft">Scheduling</span></div> } }],
  'Page header': [{ si: { texto: 'Rastro, título y la acción de la pantalla a la derecha, en md.', ejemplo: <div className="flex w-[320px] items-center justify-between"><PageTitle>Patients</PageTitle><Button size="md"><Plus /> New patient</Button></div> },
    no: { texto: 'La acción debajo del título o en lg.', ejemplo: <div className="flex w-[320px] flex-col items-start gap-2"><PageTitle>Patients</PageTitle><Button size="lg"><Plus /> New patient</Button></div> } }],
  PageTitle: [{ si: { texto: 'El nombre del menú, en sentence case.', ejemplo: <PageTitle>Ledger options</PageTitle> },
    no: { texto: 'Un verbo o Title Case.', ejemplo: <PageTitle>Manage Ledger Options</PageTitle> } }],
  'Patient menu': [{ si: { texto: 'Las secciones del paciente con el mismo nombre que su rastro y su título.', ejemplo: <div className="flex w-[180px] flex-col gap-1 text-[13px]"><span className={cn('rounded-md px-3 py-2', SELECCIONADO)}>Ledger</span><span className="rounded-md px-3 py-2 text-ink-soft">Insurance</span></div> },
    no: { texto: 'Otra palabra en el menú que en el título.', ejemplo: <div className="flex w-[180px] flex-col gap-1 text-[13px]"><span className={cn('rounded-md px-3 py-2', SELECCIONADO)}>Account history</span><span className="rounded-md px-3 py-2 text-ink-soft">Insurance</span></div> } }],
  StepIndicator: [{ si: { texto: 'Pasos con nombre de lo que se completa.', ejemplo: <StepIndicator total={3} current={2} labels={['General', 'Contact', 'Address']} /> },
    no: { texto: 'Step 1, Step 2, Step 3.', ejemplo: <StepIndicator total={3} current={2} labels={['Step 1', 'Step 2', 'Step 3']} /> } }],
  Tabs: [
    { si: { texto: 'Cambiar de vista dentro de una pantalla; con la cuenta como · n.', ejemplo: <Tabs aria-label="Ejemplo" value="a" onChange={nada} tabs={[{ value: 'a', label: 'All' }, { value: 'b', label: 'Unread' }]} /> },
      no: { texto: 'Botones sueltos que imitan pestañas.', ejemplo: fila(<><Button size="sm">All</Button><Button size="sm" variant="ghost">Unread</Button></>) } },
    { si: { texto: 'Si cada opción es otra pantalla, TabLinks (links con aria-current).', ejemplo: <span className="text-[13px] text-ink-muted">Fee schedules · Carriers · Coverage tables</span> },
      no: { texto: 'Tabs que navegan sin ser links: no se abren en otra pestaña.', ejemplo: <span className="text-[13px] text-ink-muted">onChange → navigate()</span> } },
  ],

  /* ── Messaging ── */
  Alert: [{ si: { texto: 'Un solo aviso por bloque, en el tono de lo que pasa.', ejemplo: <div className="w-[300px]"><Alert tone="warning" title="This patient is under 18.">Add a guardian to continue.</Alert></div> },
    no: { texto: 'Varios avisos apilados o rojo para algo informativo.', ejemplo: <div className="flex w-[300px] flex-col gap-2"><Alert tone="danger" title="Note">Address is optional.</Alert><Alert tone="info" title="Note">Phone is optional.</Alert></div> } }],
  EmptyState: [{ si: { texto: 'Qué falta y, si se puede, la acción que lo resuelve.', ejemplo: <div className={cn(TARJETA_PANEL, 'w-[260px]')}><EmptyState icon={Users} title="No patients yet" accion={{ label: 'New patient', onClick: nada }} /></div> },
    no: { texto: 'Una lista vacía sin explicación.', ejemplo: <div className={cn(TARJETA_PANEL, 'h-[120px] w-[260px]')} /> } }],
  InfoTip: [{ si: { texto: 'Toda métrica lleva su ⓘ con qué cuenta.', ejemplo: <div className="w-[220px]"><StatCard label="Open charges" value="8" info="Charges with a balance." /></div> },
    no: { texto: 'Explicar el número en una bajada larga debajo.', ejemplo: <div className={cn(TARJETA_PANEL, 'w-[220px] p-4 text-[13px]')}><b className="text-[22px]">8</b><p className="m-0 text-ink-muted">Open charges are charges that still have a balance after insurance and payments.</p></div> } }],
  Toast: [{ si: { texto: 'Lo que pasó, en pasado; Undo si se borró algo.', ejemplo: <div className="flex w-[280px] items-center gap-3 rounded-lg bg-surface px-4 py-3 text-[13px] shadow-floating"><span className="flex-1">Room deleted.</span><Button variant="link" size="sm">Undo</Button></div> },
    no: { texto: 'Un toast para un error de un campo: el error va en el campo.', ejemplo: <div className="w-[280px] rounded-lg bg-surface px-4 py-3 text-[13px] text-dash-bad-fg shadow-floating">Email is invalid.</div> } }],

  /* ── Overlays ── */
  Dialog: [{ si: { texto: 'Sólo para lo que no es un formulario (el visor de una radiografía).', ejemplo: <Caja titulo="Panoramic · 11/02/2026"><div className="h-20 rounded bg-surface-muted" /></Caja> },
    no: { texto: 'Un formulario en un diálogo centrado: va en un Drawer.', ejemplo: <Caja titulo="New patient" pie={pieDos('Cancel', 'Save')}><TextField label="First name" placeholder="John" /></Caja> } }],
  ConfirmDialog: [{ si: { texto: 'La pregunta en el título y el verbo en el botón.', ejemplo: <Caja titulo="Delete room?" pie={pieDos('Cancel', 'Delete', true)}><p className="m-0 text-[13px] text-ink-muted">Room 3 has no appointments.</p></Caja> },
    no: { texto: '"Are you sure?" con OK.', ejemplo: <Caja titulo="Are you sure?" pie={pieDos('Cancel', 'OK')}><p className="m-0 text-[13px] text-ink-muted">This action cannot be undone.</p></Caja> } }],
  Drawer: [{ si: { texto: 'Crear con varias secciones: pasos con nombre y pie de dos botones iguales.', ejemplo: <Caja titulo="New patient" pie={pieDos('Cancel', 'Next step')}><StepIndicator total={3} current={1} labels={['General', 'Contact', 'Address']} /></Caja> },
    no: { texto: 'Una bajada debajo del título y botones de distinto ancho.', ejemplo: <Caja titulo="New patient" pie={<div className="flex justify-end gap-2"><Button variant="ghost" size="sm">Cancel</Button><Button>Next</Button></div>}><p className="m-0 text-[12px] text-ink-muted">Fill in the form below to create a new patient record.</p></Caja> } }],
  DocumentViewer: [{ si: { texto: 'Back dice adónde vuelve; View PDF apagado dice por qué.', ejemplo: <div className="flex w-[300px] items-center gap-2 rounded-lg bg-surface px-3 py-2 text-[13px] shadow-floating"><ChevronRight className="size-4 rotate-180" />Back to lab orders<span className="flex-1" /><Button variant="secondary" size="sm"><FileText /> View PDF</Button></div> },
    no: { texto: 'Abrir el PDF en otra pestaña sin pasar por el visor.', ejemplo: <span className="text-[13px] text-dash-blue underline">lab-order-0193.pdf ↗</span> } }],
  Popover: [{ si: { texto: 'Información o una elección rápida, junto a lo que la abre.', ejemplo: <div className={cn(TARJETA_PANEL, 'w-[220px] p-3 text-[13px]')}>Patient details<p className="m-0 mt-1 text-ink-muted">DOB 01/28/1999 · Aetna PPO</p></div> },
    no: { texto: 'Un formulario largo adentro de un popover.', ejemplo: <div className={cn(TARJETA_PANEL, 'flex w-[220px] flex-col gap-2 p-3')}><TextField label="Name" /><TextField label="Email" /><TextField label="Phone" /></div> } }],
  HoverCard: [{ si: { texto: 'Una vista previa que no tiene acciones.', ejemplo: <div className={cn(TARJETA_PANEL, 'w-[220px] p-3 text-[13px]')}>Tooth 19 · Lower left first molar</div> },
    no: { texto: 'Botones adentro: con el mouse se escapan.', ejemplo: <div className={cn(TARJETA_PANEL, 'flex w-[220px] flex-col gap-2 p-3 text-[13px]')}>Tooth 19<Button size="sm">Add condition</Button></div> } }],
  Tooltip: [{ si: { texto: 'Una línea que nombra o explica un ícono o algo apagado.', ejemplo: <span className="rounded-md bg-ink px-2 py-1 text-[12px] text-white">Only pending orders can be edited.</span> },
    no: { texto: 'Información que hace falta para usar la pantalla.', ejemplo: <span className="max-w-[240px] rounded-md bg-ink px-2 py-1 text-[12px] text-white">Fill the 3 required fields and then press Save at the bottom of the drawer to continue.</span> } }],
  'Appointment popover': [{ si: { texto: 'La ficha única del turno: barra del estado, cabecera y la acción abajo a lo ancho.', ejemplo: <div className={cn(TARJETA_CON_BARRA, 'flex w-[260px] flex-col gap-2 border-l-dash-ok-fg p-3 text-[13px]')}><b>Noah James</b><span className="text-ink-muted">10:00 · Operatory 5</span><Button variant="success" size="sm" className="w-full">Check in</Button></div> },
    no: { texto: 'Otra card por pantalla para el mismo turno.', ejemplo: <div className="flex w-[260px] flex-col gap-2 rounded-lg border-t-4 border-t-dash-ok-fg bg-surface-muted p-3 text-[13px]"><Button variant="success" size="sm">Check in</Button><b>Noah James</b></div> } }],

  /* ── Status indicators ── */
  Pills: [{ si: { texto: 'md en celdas de tabla, sm en cards y listas; el tono dice el estado.', ejemplo: fila(<><Pill tone="success">Active</Pill><Pill tone="warning" size="sm">Pending</Pill></>) },
    no: { texto: 'Una pill hecha a mano o el mismo tono para estados distintos.', ejemplo: fila(<><span className="rounded-full bg-surface-muted px-2 py-[2px] text-[11px]">Active</span><span className="rounded-full bg-surface-muted px-2 py-[2px] text-[11px]">Cancelled</span></>) } }],
  Badge: [{ si: { texto: 'En la app, el estado va en una Pill (tokens del sistema).', ejemplo: <Pill tone="success">Active</Pill> },
    no: { texto: 'Badge con colores fijos de Tailwind: queda sólo en Help.', ejemplo: <span className="inline-flex rounded-full border px-2.5 py-0.5 text-xs">Active</span> } }],
  Chips: [{ si: { texto: 'Algo elegido que se saca, con la ✕ a la derecha; +N despliega el resto.', ejemplo: fila(<><Chip onRemove={nada} removeLabel="Remove D0140">D0140</Chip><ChipMas n={2} label="Show 2 more" /></>) },
    no: { texto: 'Un chip para un estado (eso es una Pill).', ejemplo: <Chip>Active</Chip> } }],
  Counts: [{ si: { texto: 'Punto y número azul junto al título; en cero no se muestra.', ejemplo: <span className="flex items-center text-[15px] font-bold">Appointments <Globo n={9} texto={['appointment', 'appointments']} /></span> },
    no: { texto: 'Un globo rojo para una cuenta: el rojo es sólo la campana.', ejemplo: <span className="flex items-center gap-2 text-[15px] font-bold">Appointments <span className="flex size-5 items-center justify-center rounded-full bg-dash-bad-fg text-[11px] text-white">9</span></span> } }],

  /* ── Text and data display ── */
  Tables: [{ si: { texto: 'Importes a la derecha y el ⋮ al final.', ejemplo: <Tabla enc={<><span className="flex-1">Name</span><span className="w-20 text-right">Balance</span></>}><Celda><span className="flex-1">Sarah Stone</span><span className="w-20 text-right tabular-nums">$120.00</span></Celda></Tabla> },
    no: { texto: 'Importes a la izquierda: no se comparan.', ejemplo: <Tabla enc={<><span className="flex-1">Name</span><span className="w-20">Balance</span></>}><Celda><span className="flex-1">Sarah Stone</span><span className="w-20">$120.00</span></Celda></Tabla> } }],
  DetailList: [{ si: { texto: 'Lo que cuelga de una fila, como lista sin cards.', ejemplo: <div className="w-[260px] text-[13px]"><p className="m-0 font-semibold">Findings · 2</p><p className="m-0 text-ink-muted">Deep caries · #19 O, D</p><p className="m-0 text-ink-muted">Fracture · #3</p></div> },
    no: { texto: 'Una card por ítem dentro del detalle.', ejemplo: <div className="flex w-[260px] flex-col gap-2"><div className={cn(TARJETA_PANEL, 'p-3 text-[13px]')}>Deep caries</div><div className={cn(TARJETA_PANEL, 'p-3 text-[13px]')}>Fracture</div></div> } }],
  'List group': [{ si: { texto: 'Rótulo del grupo con su cuenta y las filas en caja.', ejemplo: <div className="w-[240px] text-[13px]"><p className="m-0 mb-1 text-[11px] font-semibold text-ink-muted uppercase">Clinical note <Globo n={2} texto={['note', 'notes']} /></p><div className={cn(TARJETA_INTERNA, 'p-3')}>John Smith</div></div> },
    no: { texto: 'Un título de grupo sin decir cuántos hay.', ejemplo: <div className="w-[240px] text-[13px]"><p className="m-0 mb-1 font-bold">Clinical notes</p><div className={cn(TARJETA_INTERNA, 'p-3')}>John Smith</div></div> } }],
  'Show more': [{ si: { texto: 'Unos pocos y Show N more abre el resto con scroll adentro.', ejemplo: <div className="flex w-[220px] flex-col gap-2 text-[13px]"><div className={cn(TARJETA_INTERNA, 'p-3')}>Noah James</div><div className={cn(TARJETA_INTERNA, 'p-3')}>Sophia Collins</div><Button variant="link" size="sm">Show 4 more</Button></div> },
    no: { texto: 'Un +N que no despliega nada.', ejemplo: <div className="flex w-[220px] flex-col gap-2 text-[13px]"><div className={cn(TARJETA_INTERNA, 'p-3')}>Noah James</div><span className="text-ink-muted">+4</span></div> } }],
  Cards: [{ si: { texto: 'Sobre el fondo gris, TARJETA_PANEL; adentro de otra, TARJETA_INTERNA.', ejemplo: <div className={cn(TARJETA_PANEL, 'w-[240px] p-4')}><div className={cn(TARJETA_INTERNA, 'p-3 text-[13px]')}>Inner card</div></div> },
    no: { texto: 'Bordes y sombras sueltos, distintos en cada card.', ejemplo: <div className="w-[240px] rounded-xl border-2 border-line bg-surface p-4 shadow-lg"><div className="rounded border border-ink-faint p-3 text-[13px]">Inner card</div></div> } }],
  'Appointment cards': [{ si: { texto: 'Barra del color del estado y la pill con su nombre.', ejemplo: <div className={cn(TARJETA_CON_BARRA, 'flex w-[240px] items-center gap-2 border-l-dash-ok-fg p-3 text-[13px]')}><span className="flex-1">10:00 · Noah James</span><Pill tone="success" size="sm">Checked in</Pill></div> },
    no: { texto: 'Sólo el color, sin decir el estado.', ejemplo: <div className="w-[240px] rounded-lg bg-green-tint p-3 text-[13px]">10:00 · Noah James</div> } }],
  Avatars: [{ si: { texto: 'Toda persona con ui/avatar: iniciales o foto, esquina proporcional.', ejemplo: fila(<><Avatar initials="SS" size={36} /><Avatar initials="JS" size={28} /></>) },
    no: { texto: 'Avatar para algo que no es una persona (una locación).', ejemplo: <Avatar initials="AB" size={36} /> } }],
  StatCard: [{ si: { texto: 'Rótulo, ⓘ y el valor destacado.', ejemplo: <div className="w-[220px]"><StatCard label="Patient balance" value="$10,998.00" info="What the patient owes." /></div> },
    no: { texto: 'Una métrica sin explicar qué cuenta.', ejemplo: <div className={cn(TARJETA_PANEL, 'w-[220px] p-4')}><b className="text-[22px]">$10,998.00</b></div> } }],
}
`})))()}export{r as n,n as r,i as t};