import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { Fragment, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  AlertTriangle, Bookmark, Calculator, FileText, ChevronDown, ChevronRight, Captions, Check, Save, Link2, ClipboardList, Scan, GripVertical, Trash2, TimerOff, Ban, Presentation, CircleCheck, CircleX, CalendarX2, Clock, User, type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { aviso } from '@/components/ui/toaster'
import { ConsentBlock } from '@/components/clinical/ConsentBlock'
import { ItemLista, PanelLista, useListaPlegada } from '@/components/settings/ListaEditor'
import { useEstadoEncuentro } from '@/lib/encuentro'
import { registrosDe, type Registro } from '@/components/clinical/registros'
import { Avatar } from '@/components/ui/avatar'
import { hojaConsentimientoCaso, tituloConsentimientoCaso } from '@/components/clinical/hojasConsentimiento'
import { DocumentHtml } from '@/components/ui/document-html'
import { DocumentViewer } from '@/components/ui/document-viewer'
import { ResumenConsentimiento, sinPedir, useFlujoConsentimiento } from '@/components/clinical/ConsentRequiredDialog'
import { ConsentDetail, EstadoConsentimiento, estadoTrasFirma, hoy, tieneDocumento, type Firmante } from '@/components/clinical/ConsentDetail'
import {
  ACCION, BLOQUEO_EJECUCION, SIN_ENCUENTRO, DialogoBorrar, conColumnaConsent, DialogoCambioEstado, ItemsAcciones, TONO_PROCEDIMIENTO,
  accionesDe, completarDe, contextoDeCaso, type AccionProcedimiento, type ItemAccion,
} from '@/components/clinical/accionesProcedimiento'
import { PROBLEMAS, VINCULOS_PROCEDIMIENTO, type EstadoProcedimiento } from '@/data/clinical-mode'
import { EditFindingDrawer } from '@/components/clinical/dental/EditFindingDrawer'
import type { Finding } from '@/components/clinical/dental/data'
import { bloqueoEstimadoDe, cambiosDeProcedimiento, findingDeProblema, findingDeProcedimiento } from '@/components/clinical/dental/registroComoFinding'
import {
  AYUDA_CONSENTIMIENTO, sumaFees, CASOS, NO_ASIGNADOS, CATEGORIAS, DIALOGOS, OPCIONES_BORRAR_CASO, OPCIONES_BORRAR_PLAN, MOVER,
  NUEVO_GRUPO, COMPLETAR, MENU_PROCEDIMIENTO, ordenFecha,
  type Caso, type Cita, type EstadoCaso, type Procedimiento, type ClaveDialogo, type Rubrica, type Visita,
} from '@/data/treatment-plan'
import { ICONO_DATO, ICONO_SUELTO, ROTULO_DATO, TABLA_LINK, TARJETA_CON_BARRA, TARJETA_INTERNA, TARJETA_SELECCIONADA, TARJETA_PANEL } from '@/lib/estilos'
import { useMedia } from '@/lib/media'
import { EncabezadoFicha } from '@/components/clinical/FichaClinica'
import { FieldLabel, SelectField, control } from '@/components/patients/form'
import { PartesFecha, fechaTriggerClasses } from '@/components/ui/date-picker'
import { FICHA_TURNO, FichaCabecera, FichaFila } from '@/components/ui/ficha-turno'
import { BLOCK_STYLE } from '@/components/scheduling/calendar-data'
import { slug } from '@/data/patientsStore'
import { Pill, type PillTone } from '@/components/ui/pill'
import { Button } from '@/components/ui/button'
import { Alert } from '@/components/ui/alert'
import { Drawer, DrawerActions } from '@/components/ui/drawer'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { DropdownMenuSeparator } from '@/components/ui/dropdown-menu'
import { RowActionsEmpty, RowActionsGroup, RowActionsItems, RowActionsMenu } from '@/components/ui/row-actions-menu'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { ConAyuda } from '@/components/clinical/dental/ProcedureRow'
import { BotonExpandirTodo } from '@/components/patients/ledger/LedgerRowDetail'
import { useAnchoVisible } from '@/components/patients/ledger/useAnchoColumnas'
import { PieTabla, RowChevron, usePaginas } from '@/components/ui/data-table'
import { DetalleRegistro, NavegacionClinica, registroDePlan, useVerRegistro, type DestinoClinico } from '@/components/clinical/RecordDetail'
import { EstimateDetails, PrototypeControls, situacionDe, type Escenario } from '@/components/clinical/EstimateDetails'
import { estimacionesIniciales, type Estimacion } from '@/data/estimaciones'
import { OBLIGATORIO } from '@/lib/validacion'
import { RadioMark } from '@/components/ui/radio-mark'
import { Fecha } from '@/components/ui/fecha'

/* Figma 4118:220403 "Treatment Plan — Section (Cases, Workflow & Dialogs)":
   el rail de estados, la tabla de no asignados, el caso con sus visitas y los
   diálogos. */

/* Mismo orden y nombres que Procedures: Created date y Tooth antes de Surface; Fee y Actions a la derecha (tablas
   estandarizadas v2, 2026-11-24). */
const COLUMNAS = ['Created date', 'Location', 'Tooth', 'Surface', 'Procedure', 'Provider', 'Fee', 'Status']
const A_LA_DERECHA = ['Fee', 'Actions']

/* La caja del total, igual abierta (en la fila de campos) y plegada (en el encabezado). Es un botón: abre Estimate
   details (clinical-mode.md, 2026-10-28). */
const CAJA_TOTAL = 'bg-dash-count-bg flex h-9 shrink-0 items-center rounded-md px-3 text-[13px] font-semibold whitespace-nowrap text-ink'
const BOTON_TOTAL = \`\${CAJA_TOTAL} group/total gap-1 transition-colors hover:bg-brand-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue\`

/* Total Amount del caso: lleva a Estimate details. */
export function BotonTotal({ total, onClick }: { total: string; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label={\`Total amount \${total}. View estimate details\`} className={BOTON_TOTAL}>
      Total amount: <span className="text-dash-blue ml-1">{total}</span>
      <ChevronRight className="size-4 text-ink-muted transition-transform group-hover/total:translate-x-0.5" aria-hidden />
    </button>
  )
}

/* CON-2529: el aviso de que cambió algo que afecta las estimaciones. Pregunta antes de recalcular, con la copia de la
   historia. */
export function AvisoEstimacion({ onActualizar }: { onActualizar: () => void }) {
  const [abierto, setAbierto] = useState(false)
  return (
    <>
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className="border-warn-fg bg-warn-bg text-warn-fg flex h-9 shrink-0 items-center gap-1.5 rounded-md border px-3 text-[12px] font-semibold whitespace-nowrap transition-colors hover:bg-warn-fg/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue"
      >
        <AlertTriangle className="size-3.5" aria-hidden /> Ins. est. update available
      </button>
      {abierto && (
        <ConfirmDialog
          title="Insurance estimate update available"
          confirmLabel="Update"
          onCancel={() => setAbierto(false)}
          onConfirm={() => { setAbierto(false); onActualizar() }}
        >
          <p>Changes have been detected that affect insurance estimates.</p>
          <p className="mt-1">You can update the estimates for all unpaid procedures to reflect the most current insurance plan rules.</p>
        </ConfirmDialog>
      )}
    </>
  )
}

/* El estado de la estimación en el caso, como red.dev: antes de aceptar, sin calcular (con Calculate mientras se planea)
   o al día. Desactualizada sigue con el aviso de CON-2529. Ver clinical-mode.md (2026-11-29). */
export function EstadoEstimacion({ estado, onCalcular }: { estado: Estimacion['estado']; onCalcular?: () => void }) {
  const sin = estado === 'sin-calcular'
  return (
    <div className={cn(TARJETA_INTERNA, 'flex items-center gap-3 px-3 py-2.5')}>
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface-muted">
        {sin ? <Calculator className="size-4 text-ink-muted" aria-hidden /> : <CircleCheck className="size-4 text-dash-ok-fg" aria-hidden />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] font-semibold text-ink">{sin ? 'Estimates not calculated' : 'Estimates status'}</span>
        <span className="block text-[12px] text-ink-muted">
          {sin ? 'Calculate the insurance estimates for this plan.' : estado === 'calculando' ? 'Updating estimates…' : 'Estimates are up to date.'}
        </span>
      </span>
      {sin && onCalcular && <Button variant="secondary" size="sm" onClick={onCalcular}><Calculator /> Calculate</Button>}
    </div>
  )
}

/* Expire y Cancel, como red.dev: con lab orders o referrals activos (Requested) no se confirman; el diálogo los lista
   para resolverlos antes. Ver clinical-mode.md (2026-11-29). */
export const registrosActivos = () =>
  (['Lab orders', 'Referrals'] as const).map((kind) => ({ kind, filas: registrosDe(kind).filter((r) => r.state === 'Requested') })).filter((g) => g.filas.length > 0)

export function DialogoCierreBloqueado({ accion, grupos, onClose }: {
  accion: 'expire' | 'cancel'
  grupos: { kind: string; filas: Registro[] }[]
  onClose: () => void
}) {
  const expira = accion === 'expire'
  return (
    <ConfirmDialog
      title={expira ? 'Expire treatment plan' : 'Cancel treatment plan'}
      confirmLabel="Confirm (Resolve items first)"
      confirmDisabled
      onCancel={onClose}
      onConfirm={onClose}
    >
      <p>There are active lab orders or referrals associated with this treatment. You must resolve their status before {expira ? 'expiring' : 'cancelling'} the plan.</p>
      <Alert tone="warning" className="mt-3" title={\`Resolve all items below before you can confirm the \${expira ? 'expiry' : 'cancellation'}.\`} />
      {grupos.map((g) => (
        <section key={g.kind} className="mt-3">
          <p className="mb-1.5 text-[12px] font-medium text-ink-muted">{g.kind === 'Lab orders' ? 'Lab orders' : 'Referrals'}</p>
          <ul className="flex flex-col gap-2">
            {g.filas.map((f) => (
              <li key={f.id} className={cn(TARJETA_INTERNA, 'flex items-center gap-3 px-3 py-2 text-[13px]')}>
                <Avatar initials={(f.provider ?? '').replace(/^Dr\\.\\s*/, '').split(/\\s+/).map((x) => x[0]).join('').slice(0, 2)} size={28} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium text-ink">{f.provider}</span>
                  <span className="block truncate text-[12px] text-ink-muted">{f.lab?.laboratorio ?? f.derivacion?.proveedor ?? '-'}</span>
                </span>
                <span className="flex shrink-0 flex-col items-end gap-1">
                  <Pill tone="info" size="sm">{f.state}</Pill>
                  <span className="text-[11px] text-ink-muted">Created <span className="text-dash-blue">{f.register}</span></span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </ConfirmDialog>
  )
}

/* El tooltip sólo cuando el botón está apagado: dice por qué (como red.dev). */
function AyudaSi({ texto, activo, children }: { texto: string; activo: boolean; children: React.ReactElement }) {
  if (!activo) return children
  return <TooltipProvider delayDuration={150}><ConAyuda texto={texto}>{children}</ConAyuda></TooltipProvider>
}

/* Los mismos tonos que en Procedures del Overview; Removed es quitarlo del caso. */
const ESTADO_TONO: Record<Procedimiento['estado'], PillTone> = { ...TONO_PROCEDIMIENTO, Removed: 'neutral' }

/* La columna Consent: sigue exportada desde acá para las stories y RecordDetail. */
export { EstadoConsentimiento }

export const TONO_CASO: Record<EstadoCaso, PillTone> = {
  Planning: 'warning', Pending: 'purple', Presented: 'info', 'Waiting for consent': 'neutral', Accepted: 'success', 'In progress': 'info',
  Discarded: 'danger', Cancelled: 'danger', Expired: 'neutral',
}

/* Lo que cada diálogo del menú hace con el estado del caso. */
const ESTADO_TRAS: Partial<Record<ClaveDialogo, EstadoCaso>> = {
  finish: 'Pending', present: 'Presented', accept: 'Waiting for consent', discard: 'Discarded', expire: 'Expired', cancel: 'Cancelled',
}

/* El menú del caso, como en la app real: grupos Case y Treatment (antes "Actions case" y "Actions treatment"; README, menú ⋮
   estándar y botoneras). Ver clinical-mode.md. */
type AccionMenu = { label: string; clave: ClaveDialogo | 'delete' | 'deleteTreatment'; icono: LucideIcon }
const EXPIRAR: AccionMenu = { label: 'Expire', clave: 'expire', icono: TimerOff }
const CANCELAR: AccionMenu = { label: 'Cancel', clave: 'cancel', icono: Ban }
/* Antes de aceptar el plan no hay consentimiento ni turno (Julián, 2026-10-06): en Planning, Pending y Presented no se
   muestran el bloque de consentimiento, la columna Consent ni el turno de cada visita. */
export const SIN_CONSENTIMIENTO_NI_TURNO: EstadoCaso[] = ['Planning', 'Pending', 'Presented']

/* Como la guía de botoneras (README, 2026-12-01): Case con Accept · Discard en Presented y Delete en Planning; Treatment
   con Present en Planning, Expire de Presented a In progress, Cancel de Planning a In progress y Delete en Planning. */
const PRESENTAR: AccionMenu = { label: 'Present', clave: 'present', icono: Presentation }
const PLANEANDO: EstadoCaso[] = ['Planning', 'Pending']
const ABIERTO: EstadoCaso[] = [...PLANEANDO, 'Presented', 'Waiting for consent', 'Accepted', 'In progress']
const accionesCaso = (e: EstadoCaso): AccionMenu[] => [
  ...(e === 'Presented' ? [{ label: 'Accept', clave: 'accept', icono: Check }, { label: 'Discard', clave: 'discard', icono: CircleX }] as AccionMenu[] : []),
  ...(e === 'Planning' ? [{ label: 'Delete', clave: 'delete', icono: Trash2 } as AccionMenu] : []),
]
const accionesTratamiento = (e: EstadoCaso): AccionMenu[] => [
  ...(PLANEANDO.includes(e) ? [PRESENTAR] : []),
  ...(ABIERTO.includes(e) && !PLANEANDO.includes(e) ? [EXPIRAR] : []),
  ...(ABIERTO.includes(e) ? [CANCELAR] : []),
  ...(e === 'Planning' ? [{ label: 'Delete', clave: 'deleteTreatment', icono: Trash2 } as AccionMenu] : []),
]
/** El ⋮ del caso, igual en su card de la lista y en su encabezado: con acciones de las dos entidades, una sección Case y
    otra Treatment; con una sola, sin encabezado; sin ninguna, "No actions available". */
export function ItemsCaso({ estado, onElegir }: { estado: EstadoCaso; onElegir: (a: AccionMenu) => void }) {
  const items = (l: AccionMenu[]) => l.map((a) => ({ label: a.label, icon: a.icono, onSelect: () => onElegir(a) }))
  const caso = accionesCaso(estado)
  const tratamiento = accionesTratamiento(estado)
  if (!caso.length || !tratamiento.length) return <RowActionsItems items={items([...caso, ...tratamiento])} />
  return (
    <>
      <RowActionsGroup>Case</RowActionsGroup>
      <RowActionsItems items={items(caso)} />
      <DropdownMenuSeparator />
      <RowActionsGroup>Treatment</RowActionsGroup>
      <RowActionsItems items={items(tratamiento)} />
    </>
  )
}

/* Ícono de acción del encabezado del caso. Fuera de su estado no se esconde:
   queda deshabilitado y el tooltip dice cuándo se puede usar. El botón
   deshabilitado no recibe el hover, así que el tooltip cuelga del span. */
export function AccionCaso({
  habilitado, tooltip, tooltipDeshabilitado, className, claseBoton, children, ...boton
}: {
  habilitado: boolean
  tooltip: string
  tooltipDeshabilitado: string
  claseBoton?: string
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className={cn('shrink-0', className)}>
          <button
            {...boton}
            disabled={!habilitado}
            className={cn(
              'flex items-center rounded-md enabled:hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40',
              claseBoton,
            )}
          >
            {children}
          </button>
        </span>
      </TooltipTrigger>
      <TooltipContent side="top" sideOffset={4} className="bg-tooltip text-white">
        {habilitado ? tooltip : tooltipDeshabilitado}
      </TooltipContent>
    </Tooltip>
  )
}

/* ── Diálogos ─────────────────────────────────────────────────────── */

/* Con contenido para elegir (Move to, New group, Complete, Delete case) se abre como drawer; si es sólo una pregunta
   (Discard, Expire, Present…) es una confirmación chica. Ver Components / Overlays / Drawer. */
export function Dialogo({
  titulo, bajada, texto, children, onConfirm, onClose, confirmar = 'Confirm', cierra = true,
}: {
  titulo: string
  /** Bajada del título. */
  bajada?: readonly string[]
  texto?: readonly string[]
  children?: React.ReactNode
  onConfirm: () => void
  onClose: () => void
  confirmar?: string
  /** false: queda abierto al confirmar y el que lo abrió decide (Complete espera el chequeo del consentimiento). */
  cierra?: boolean
}) {
  const confirmarYCerrar = () => { onConfirm(); if (cierra) onClose() }
  if (!children) {
    return (
      <ConfirmDialog title={titulo} confirmLabel={confirmar} onCancel={onClose} onConfirm={confirmarYCerrar}>
        {[...(bajada ?? []), ...(texto ?? [])].map((t) => <p key={t} className="mt-1 first:mt-0">{t}</p>)}
      </ConfirmDialog>
    )
  }
  return (
    <Drawer open onClose={onClose} title={titulo} description={bajada?.join(' ')} footer={<DrawerActions onCancel={onClose} onSave={confirmarYCerrar} saveLabel={confirmar} />}>
      {texto?.map((t) => (
        <p key={t} className="mb-3 text-[13px] text-ink-muted">{t}</p>
      ))}
      {children}
    </Drawer>
  )
}

/* Tarjeta con radio: la usan Delete Case y Move Procedure. */
export function OpcionRadio({
  on, titulo, detalle, onClick,
}: { on: boolean; titulo: string; detalle: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex gap-3 rounded-lg px-3.5 py-3 text-left transition-colors',
        on ? TARJETA_SELECCIONADA : 'bg-surface shadow-inner-card hover:bg-surface-muted',
      )}
    >
      <RadioMark on={on} className="mt-0.5" />
      <span className="min-w-0">
        <span className="block text-[13px] font-semibold text-ink">{titulo}</span>
        <span className="mt-1 block text-[12px] leading-[1.5] text-ink-muted">{detalle}</span>
      </span>
    </button>
  )
}

/* Figma 4122:246942. El mismo modal sale de New Alternative Case y de Move to. */
export function DialogoMover({ onClose }: { onClose: () => void }) {
  const [caso, setCaso] = useState('')
  const [op, setOp] = useState(MOVER.opciones[0].id)
  const [intentado, setIntentado] = useState(false)

  return (
    <Dialogo
      titulo={MOVER.titulo}
      bajada={[MOVER.bajada]}
      onClose={onClose}
      confirmar="Save"
      onConfirm={() => {
        setIntentado(true)
        if (!caso) return
        aviso.ok(
          op === 'mover'
            ? \`Procedure moved to \${caso}.\`
            : \`Procedure added to \${caso} and kept in the original plan.\`,
        )
      }}
    >
      <div className="mt-5">
        <SelectField
          label="Case name"
          value={caso}
          onChange={setCaso}
          options={CASOS.map((c) => c.nombre)}
          error={intentado && !caso ? OBLIGATORIO : undefined}
        />
      </div>
      <p className="mt-5 text-xs font-medium text-ink">Select destination case</p>
      <div className="mt-2.5 flex flex-col gap-2.5">
        {MOVER.opciones.map((o) => (
          <OpcionRadio key={o.id} on={op === o.id} titulo={o.titulo} detalle={o.detalle} onClick={() => setOp(o.id)} />
        ))}
      </div>
    </Dialogo>
  )
}

/* Figma 4122:246100. Un solo campo. */
export function DialogoNuevoGrupo({ onClose }: { onClose: () => void }) {
  const [nombre, setNombre] = useState('')
  const [intentado, setIntentado] = useState(false)
  return (
    <Dialogo
      titulo={NUEVO_GRUPO.titulo}
      onClose={onClose}
      confirmar="Save"
      onConfirm={() => {
        setIntentado(true)
        if (!nombre) return
        aviso.ok('The case has been successfully created.')
      }}
    >
      <div className="mt-4">
        <SelectField
          label={NUEVO_GRUPO.campo}
          value={nombre}
          onChange={setNombre}
          options={CASOS.map((c) => c.nombre)}
          error={intentado && !nombre ? OBLIGATORIO : undefined}
        />
      </div>
    </Dialogo>
  )
}

/* El aviso de Complete: cuántos procedimientos y cuántas condiciones quedaron tratadas. */
const textoCompletado = (procs: number, tratadas: number) =>
  \`\${procs > 1 ? \`\${procs} procedures\` : 'Procedure'} completed\${tratadas ? \` and \${tratadas} condition\${tratadas > 1 ? 's' : ''} marked as treated\` : ''}.\`

/* Figma 4122:250957. Las tarjetas llevan casilla: el texto pide seleccionar
   las condiciones y en el frame no había con qué. */
/* El favorito del caso, en el amarillo de la marca de la lista de casos (Julián, 2026-12-02: un solo color). */
const FAVORITO = 'border border-warning-border bg-warning text-white hover:bg-warning-hover active:bg-warning-active'

export function DialogoCompletar({ onClose, onConfirm }: {
  onClose: () => void
  /** Con las condiciones marcadas; el drawer queda abierto hasta que el que lo abrió aplica el estado. */
  onConfirm?: (tratadas: number) => void
}) {
  const [marcadas, setMarcadas] = useState<string[]>([])
  return (
    <Dialogo
      titulo={COMPLETAR.titulo}
      bajada={COMPLETAR.texto}
      onClose={onClose}
      cierra={!onConfirm}
      onConfirm={() => (onConfirm ? onConfirm(marcadas.length) : aviso.ok(textoCompletado(1, marcadas.length)))}
    >
      <div className="mt-4 flex max-h-[340px] flex-col gap-3 overflow-y-auto">
        {COMPLETAR.condiciones.map((c) => {
          const on = marcadas.includes(c.id)
          return (
            <div
              key={c.id}
              className={cn(
                TARJETA_CON_BARRA, 'border-l-dash-ok-fg p-3 transition-colors',
                on && TARJETA_SELECCIONADA,
              )}
            >
              <div className="flex items-center gap-2">
                <Casilla
                  on={on}
                  label={\`Mark \${c.zona} as treated\`}
                  onChange={(v) => setMarcadas((m) => (v ? [...m, c.id] : m.filter((x) => x !== c.id)))}
                />
                <Pill tone="success" size="sm">{c.estado}</Pill>
                <Fecha fecha={c.fecha} />
                <RowActionsMenu label={c.zona} className="ml-auto">
                  <RowActionsEmpty>No actions available</RowActionsEmpty>
                </RowActionsMenu>
              </div>
              <p className="mt-2 text-[13px] font-bold text-ink">{c.zona}</p>
              <p className="text-[12px] text-ink-medium">
                Condition: <span className="text-ink-muted">{c.condicion}</span>
              </p>
              <p className="text-[12px] text-ink-medium">
                Descriptors: <span className="text-ink-muted">{c.descriptores}</span>
              </p>
              <button
                onClick={() => aviso.info('The procedure detail is not available in this release.')}
                className="text-dash-blue mt-1 ml-auto block text-[12px] font-medium hover:underline"
              >
                Go to procedure ›
              </button>
            </div>
          )
        })}
      </div>
    </Dialogo>
  )
}

/* Delete del caso y Delete Treatment del plan, como red.dev: "Select deletion type" y Delete apagado hasta elegir. */
export function DialogoBorrarCaso({ nombre, plan, onConfirm, onClose }: { nombre?: string; plan?: boolean; onConfirm: (op: string) => void; onClose: () => void }) {
  const [op, setOp] = useState<string | null>(null)
  const opciones = plan ? OPCIONES_BORRAR_PLAN : OPCIONES_BORRAR_CASO
  return (
    <ConfirmDialog
      title={plan ? 'Delete treatment plan' : \`Delete \${nombre ?? 'case'}\`}
      confirmLabel="Delete"
      tone="danger"
      icon="delete"
      confirmMissing={!op && 'Select a deletion type.'}
      onCancel={onClose}
      onConfirm={() => { if (op) { onConfirm(op); onClose() } }}
    >
      <p>{plan ? 'Are you sure you want to delete this treatment plan?' : 'Are you sure you want to delete this treatment case?'}</p>
      <p className="mt-4 text-[13px] font-semibold text-ink">Select deletion type</p>
      <div className="mt-2 flex flex-col gap-2">
        {opciones.map((o) => (
          <OpcionRadio key={o.id} on={op === o.id} titulo={o.titulo} detalle={o.detalle} onClick={() => setOp(o.id)} />
        ))}
      </div>
    </ConfirmDialog>
  )
}

/* ── Rail de estados ──────────────────────────────────────────────── */

/* La decisión del caso (una fecha), aparte del estado de cada treatment group: red.dev ACCEPTED | DISCARDED | UNKNOWN,
   y UNKNOWN se escribe Pending decision. Ver clinical-mode.md (2026-12-02). */
export type DecisionCaso = 'Accepted' | 'Discarded' | 'Pending decision'
export const TONO_DECISION: Record<DecisionCaso, PillTone> = { Accepted: 'success', Discarded: 'danger', 'Pending decision': 'neutral' }
export const estadoGrupo = (casos: Caso[]): DecisionCaso =>
  casos.some((c) => c.aceptado || c.estado === 'Accepted' || c.estado === 'In progress') ? 'Accepted'
    : casos.every((c) => c.estado === 'Discarded' || c.estado === 'Cancelled' || c.estado === 'Expired') ? 'Discarded'
      : 'Pending decision'


/* Como en la app real (red.dev): arriba Unassigned Items y debajo los planes agrupados por fecha de creación, la más
   nueva primero. Cada fecha lleva la decisión del caso y se despliega con sus casos (las alternativas). Ver
   clinical-mode.md. */
export function Rail({
  casos, vista, casoId, onUnassigned, onCaso, sueltos = 0, onAccion,
}: {
  casos: Caso[]
  vista: 'unassigned' | 'caso'
  casoId: string
  onUnassigned: () => void
  onCaso: (id: string) => void
  /** Cuántos procedimientos hay sin caso (el dato chico de Unassigned items). */
  sueltos?: number
  /** Una acción del ⋮ de un caso: abre el caso y su diálogo. */
  onAccion?: (id: string, a: AccionMenu) => void
}) {
  const [q, setQ] = useState('')
  /* Las fechas se pliegan con su chevron (son muchas): arranca abierta la del caso elegido. */
  const fechaElegida = casos.find((c) => c.id === casoId)?.creado
  const [abiertas, setAbiertas] = useState<string[]>(() => (fechaElegida ? [fechaElegida] : []))
  const alternar = (f: string) => setAbiertas((xs) => (xs.includes(f) ? xs.filter((x) => x !== f) : [...xs, f]))
  /* Al elegir otro caso su fecha se abre; después se puede cerrar como cualquier otra. */
  useEffect(() => {
    if (vista === 'caso' && fechaElegida) setAbiertas((xs) => (xs.includes(fechaElegida) ? xs : [...xs, fechaElegida]))
  }, [casoId, vista, fechaElegida])
  const filtrados = casos.filter((c) => !q.trim() || c.nombre.toLowerCase().includes(q.trim().toLowerCase()))
  const fechas = [...new Set(filtrados.map((c) => c.creado))].sort((x, y) => ordenFecha(y) - ordenFecha(x))
  const procedimientos = (c: Caso) => c.visitas.flatMap((v) => v.procedimientos).filter((p) => p.estado !== 'Removed').length
  /* Plegada (PanelLista), la lista es una tira con todos los casos, sin plegar por fecha (clinical-mode.md, 2026-12-11). */
  const [plegada] = useListaPlegada('Treatment plans')
  return (
    /* El mismo panel de lista que Settings › Consents y Fee schedules (settings/ListaEditor); los casos van agrupados por
       la fecha del plan, como red.dev. Ver clinical-mode.md (2026-11-29). */
    <nav aria-label="Treatment plans" className={cn('flex w-full min-w-0 shrink-0 flex-col gap-3 self-start', !plegada && 'lg:w-[340px]')}>
      <PanelLista
        titulo="Treatment plans" q={q} onQ={setQ} placeholder="Search cases" vacio={filtrados.length === 0 && !!q.trim()}
        /* El Collapse all / Expand all del Ledger para las fechas; buscando, todo queda abierto. */
        pestanas={!q.trim() && fechas.some((f) => abiertas.includes(f)) && (
          <div className="flex justify-end">
            <BotonExpandirTodo
              todasAbiertas={fechas.every((f) => abiertas.includes(f))}
              hayAlgunaAbierta
              onExpandirTodo={() => setAbiertas(fechas)}
              onColapsarTodo={() => setAbiertas([])}
            />
          </div>
        )}
      >
        {!q.trim() && (
          <ItemLista
            nombre="Unassigned items"
            activo
            estado={{ nombre: 'Unassigned', tono: 'neutral' }}
            extra={<span className="text-[12px] text-ink-muted">{sueltos} {sueltos === 1 ? 'procedure' : 'procedures'}</span>}
            elegido={vista === 'unassigned'}
            onElegir={onUnassigned}
            etiqueta="Unassigned items"
            icono={<Captions className="mt-0.5 size-4 shrink-0 text-ink-muted" aria-hidden />}
            sinMenu
          />
        )}
        {fechas.map((f) => {
          const delDia = filtrados.filter((c) => c.creado === f)
          const estado = estadoGrupo(casos.filter((c) => c.creado === f))
          /* Buscando, todo abierto. */
          const abierta = plegada || !!q.trim() || abiertas.includes(f)
          return (
            <Fragment key={f}>
              {plegada ? <li className="shrink-0 pl-1 text-[11px] font-semibold tracking-wide text-ink-muted tabular-nums">{f}</li> : <li>
                <button
                  type="button"
                  onClick={() => alternar(f)}
                  aria-expanded={abierta}
                  aria-label={\`\${f}, \${estado}, \${delDia.length} \${delDia.length === 1 ? 'case' : 'cases'}\`}
                  className="flex w-full items-center gap-2 rounded-md px-1 py-1.5 text-left transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-dash-blue"
                >
                  <RowChevron open={abierta} />
                  <span className="text-[11px] font-semibold tracking-wide text-ink-muted tabular-nums">{f}</span>
                  <Pill tone={TONO_DECISION[estado]} size="sm">{estado}</Pill>
                  <span className="ml-auto text-[11px] text-ink-muted">{delDia.length} {delDia.length === 1 ? 'case' : 'cases'}</span>
                </button>
              </li>}
              {abierta && delDia.map((c) => {
                return (
                  <ItemLista
                    key={c.id}
                    nombre={c.nombre}
                    activo
                    estado={{ nombre: c.estado, tono: TONO_CASO[c.estado] }}
                    extra={<span className="text-[12px] text-ink-muted">{procedimientos(c)} {procedimientos(c) === 1 ? 'procedure' : 'procedures'}</span>}
                    elegido={vista === 'caso' && c.id === casoId}
                    onElegir={() => onCaso(c.id)}
                    etiqueta={\`\${c.nombre}, \${c.estado}\`}
                    icono={<span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded bg-warning text-white"><Bookmark className="size-3" fill="currentColor" aria-hidden /></span>}
                    acciones={<ItemsCaso estado={c.estado} onElegir={(a) => onAccion?.(c.id, a)} />}
                  />
                )
              })}
            </Fragment>
          )
        })}
      </PanelLista>
    </nav>
  )
}

/* ── Tablas ───────────────────────────────────────────────────────── */

/* Casilla del sistema: cuadrada, azul cuando está marcada. */
export function Casilla({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={cn(
        'relative flex size-4 shrink-0 items-center justify-center rounded border transition-colors pointer-coarse:after:absolute pointer-coarse:after:-inset-2.5',
        on ? 'border-dash-blue bg-dash-blue text-white' : 'border-line-strong bg-surface hover:border-ink-faint',
      )}
    >
      {on && <Check className="size-3" strokeWidth={3} />}
    </button>
  )
}

export function TablaProcedimientos({
  filas, iconos, consentimiento, seleccion, onSeleccion, acciones, onAccion, onConsentimiento, arrastrable, detalle, abiertas, onAlternar,
}: {
  filas: Procedimiento[]
  /** Los íconos de la fila de un caso: Complete, Imaging y Link to finding. */
  iconos?: boolean
  /** Mientras se planea: cada fila se arrastra a otra visita o a una nueva. */
  arrastrable?: boolean
  /** Suma la columna Consent: sólo en los casos, los sueltos no tienen consentimiento. */
  consentimiento?: boolean
  /** Con selección, la tabla suma la columna de casillas. */
  seleccion?: string[]
  onSeleccion?: (ids: string[]) => void
  /** El menú ⋮ de cada fila, según el estado del procedimiento y el del plan (CON-4052). Sin esto no hay menú. */
  acciones?: (p: Procedimiento) => ItemAccion[][]
  onAccion?: (p: Procedimiento, a: AccionProcedimiento) => void
  /** La columna Consent abre el detalle del consentimiento, donde se firma. */
  onConsentimiento?: (p: Procedimiento) => void
  /** Lo que se despliega debajo de la fila, como en la Problem List: chevron al inicio y clic en la fila. */
  detalle?: (p: Procedimiento) => ReactNode
  /** Las filas abiertas, cuando las maneja quien tiene el Collapse all / Expand all; sin esto, la tabla las maneja sola. */
  abiertas?: string[]
  onAlternar?: (id: string) => void
}) {
  const conCasillas = !!seleccion && !!onSeleccion
  const todas = conCasillas && filas.length > 0 && filas.every((f) => seleccion.includes(f.id))
  const columnas = [...COLUMNAS, ...(consentimiento ? ['Consent'] : []), 'Actions']
  const propias = useFilasAbiertas(filas.map((f) => f.id))
  const abiertasDe = abiertas ?? propias.abiertas
  const alternar = onAlternar ?? propias.alternar
  const refVisible = useAnchoVisible<HTMLDivElement>()
  /* Si la tabla no entra, Actions queda fija a la derecha con su línea, como en ui/data-table (clinical-mode.md, 2026-12-10). */
  const [desborda, setDesborda] = useState(false)
  useEffect(() => {
    const el = refVisible.current
    if (!el) return
    const medir = () => setDesborda(el.scrollWidth > el.clientWidth + 1)
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    if (el.firstElementChild) ro.observe(el.firstElementChild)
    return () => ro.disconnect()
  }, [refVisible])
  const fija = desborda && 'sticky right-0 z-[1] border-l border-line-row'
  const total = columnas.length + (arrastrable ? 1 : 0) + (detalle ? 1 : 0) + (conCasillas ? 1 : 0)
  /* La fila se abre con un clic en cualquier lado menos en sus controles (casilla, menú, íconos). */
  const alClic = (id: string) => (e: React.MouseEvent) => {
    /* Lo que se elige en el menú (va en un portal) también llega acá por React: sólo cuenta lo que está en la fila. */
    const el = e.target as HTMLElement
    if (e.currentTarget.contains(el) && !el.closest('button, a, input, textarea')) alternar(id)
  }

  /* El ⋮ y los íconos de un procedimiento: los mismos en la tabla y en las cards del celular. */
  const botones = (p: Procedimiento) => {
    const grupos = acciones?.(p) ?? []
    const completar = completarDe(grupos)
    return (
      <>
      {grupos.length > 0 && (
                    <RowActionsMenu label={p.codigo}>
                      <ItemsAcciones grupos={grupos} onElegir={(a) => onAccion?.(p, a)} />
                    </RowActionsMenu>
                  )}
                  {iconos && (
                    <>
                      {/* El atajo de Complete sigue al menú: está si el menú lo ofrece y bloqueado si allá lo está. */}
                      {completar && (
                        <ConAyuda texto={completar.bloqueada ? BLOQUEO_EJECUCION : 'Complete procedure'}>
                          <button
                            onClick={completar.bloqueada ? undefined : () => onAccion?.(p, 'complete')}
                            aria-disabled={completar.bloqueada || undefined}
                            aria-label={\`Complete \${p.codigo}\`}
                            className={cn(ICONO_SUELTO, completar.bloqueada && 'cursor-not-allowed text-ink-faint hover:bg-transparent')}
                          >
                            <ClipboardList className="size-4" />
                          </button>
                        </ConAyuda>
                      )}
                      <ConAyuda texto="Imaging">
                        <button onClick={() => aviso.info('Imaging is not available in this release.')} aria-label={\`Imaging for \${p.codigo}\`} className={ICONO_SUELTO}>
                          <Scan className="size-4" />
                        </button>
                      </ConAyuda>
                      <ConAyuda texto="Link to finding">
                        <button onClick={() => aviso.info('Linking is not available in this release.')} aria-label={\`Link \${p.codigo}\`} className={ICONO_SUELTO}>
                          <Link2 className="size-4" />
                        </button>
                      </ConAyuda>
                    </>
                  )}
      </>
    )
  }
  /* Celular: una card por procedimiento, con los mismos datos y acciones; la tabla pedía 860 px y dejaba Procedure
     fuera de la vista (clinical-mode.md, 2026-12-11). Estado junto al título y datos en dos renglones, como la card de
     \`ui/data-table\` (2026-12-14). */
  const movil = useMedia('(max-width: 767px)')
  if (movil) return (
    <TooltipProvider delayDuration={200}>
      {conCasillas && filas.length > 0 && (
        <div className="flex items-center gap-3 border-y border-line-soft bg-surface-alt px-4 py-2 text-[12px] font-semibold text-ink-muted">
          <Casilla on={todas} label="Select all procedures" onChange={(v) => onSeleccion(v ? filas.map((f) => f.id) : [])} />
          Select all
        </div>
      )}
      <ul aria-label="Procedures" className={cn(!conCasillas && 'border-t border-line-soft')}>
        {filas.map((p) => {
          const abierta = !!detalle && abiertasDe.includes(p.id)
          const elegida = conCasillas && seleccion.includes(p.id)
          return (
            <li key={p.id} onClick={detalle ? alClic(p.id) : undefined}
              className={cn('border-b border-line-soft last:border-0', elegida ? 'bg-dash-count-bg' : abierta && 'bg-surface-subtle')}>
              <div className="flex flex-col gap-2.5 px-4 py-3">
                <div className="flex items-start gap-3">
                  {conCasillas && (
                    <span className="mt-0.5 flex"><Casilla on={seleccion.includes(p.id)} label={\`Select \${p.codigo} from \${p.fecha}\`} onChange={(v) => onSeleccion(v ? [...seleccion, p.id] : seleccion.filter((x) => x !== p.id))} /></span>
                  )}
                  <p className="min-w-0 flex-1 text-[14px] leading-relaxed font-semibold text-ink">
                    <span className="tabular-nums">{p.codigo}</span> {p.nombre}{'\\u2002'}
                    <span className="inline-flex items-center gap-2 align-middle">
                      <Pill tone={ESTADO_TONO[p.estado]} className="whitespace-nowrap">{p.estado}</Pill>
                      {consentimiento && p.consentimiento && <EstadoConsentimiento estado={p.consentimiento} de={p.codigo} nombre={\`\${p.codigo} \${p.nombre}\`} onAbrir={onConsentimiento && (() => onConsentimiento(p))} />}
                    </span>
                  </p>
                  {detalle && (
                    <button type="button" aria-expanded={abierta} aria-label={\`Toggle details for \${p.codigo}\`} onClick={(e) => { e.stopPropagation(); alternar(p.id) }}
                      className="relative flex size-7 shrink-0 items-center justify-center rounded after:absolute after:-inset-1.5 focus-visible:outline-2 focus-visible:outline-dash-blue">
                      <RowChevron open={abierta} />
                    </button>
                  )}
                  {!iconos && <span className="-mr-1.5 flex shrink-0">{botones(p)}</span>}
                </div>
                <dl className="grid grid-cols-4 gap-x-3 gap-y-2.5">
                  {([['Tooth', p.pieza], ['Surface', p.superficie], ['Location', p.ubicacion], ['Fee', p.fee], ['Provider', p.proveedor], ['Created date', p.fecha]] as const).map(([rotulo, valor], i) => (
                    <div key={rotulo} className={cn('min-w-0', i > 3 && 'col-span-2')}>
                      <dt className={ROTULO_DATO}>{rotulo}</dt>
                      <dd className="truncate text-[13px] text-ink tabular-nums" title={String(valor)}>{valor}</dd>
                    </div>
                  ))}
                </dl>
                {iconos && <div className="-my-1 flex items-center justify-end gap-1.5">{botones(p)}</div>}
              </div>
              {abierta && <div className="bg-surface-subtle px-4 pt-1 pb-3 text-[13px] text-ink-soft">{detalle(p)}</div>}
            </li>
          )
        })}
      </ul>
    </TooltipProvider>
  )

  return (
    <TooltipProvider delayDuration={200}>
    <div ref={refVisible} className="overflow-x-auto">
      <table className="w-full min-w-[860px] border-collapse">
        <thead>
          <tr className="border-y border-line-soft bg-surface-alt">
            {arrastrable && <th className="w-8"><span className="sr-only">Drag</span></th>}
            {detalle && <th className="w-7" aria-hidden />}
            {conCasillas && (
              <th className="w-10 px-3">
                <Casilla
                  on={todas}
                  label="Select all procedures"
                  onChange={(v) => onSeleccion(v ? filas.map((f) => f.id) : [])}
                />
              </th>
            )}
            {columnas.map((c) => (
              <th key={c} className={cn('h-10 px-3 text-[11px] font-semibold whitespace-nowrap text-ink-muted', A_LA_DERECHA.includes(c) ? 'text-right' : 'text-left', c === 'Actions' && fija && cn(fija, 'bg-surface-alt'))}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filas.map((p) => {
            const abierta = !!detalle && abiertasDe.includes(p.id)
            const elegida = conCasillas && seleccion.includes(p.id)
            return (
            <Fragment key={p.id}>
            <tr
              draggable={arrastrable}
              onDragStart={arrastrable ? (e) => { e.dataTransfer.setData('text/plain', p.id); e.dataTransfer.effectAllowed = 'move' } : undefined}
              onClick={detalle ? alClic(p.id) : undefined}
              className={cn(
                'group/fila border-b border-line-soft last:border-0',
                elegida ? 'bg-dash-count-bg' : abierta && 'bg-surface-subtle',
                detalle && 'cursor-pointer transition-colors hover:bg-surface-muted focus-within:bg-surface-muted',
                arrastrable && 'cursor-grab active:cursor-grabbing',
              )}
            >
              {arrastrable && (
                <td className="pl-3 text-ink-muted" aria-label={\`Drag \${p.codigo} to another visit\`}><GripVertical className="size-4" /></td>
              )}
              {detalle && (
                <td className="pl-3">
                  {/* Con teclado la fila se abre desde este botón: un <tr> no admite aria-expanded (WCAG 4.1.2). */}
                  <button type="button" aria-expanded={abierta} aria-label={\`Toggle details for \${p.codigo}\`}
                    onClick={(e) => { e.stopPropagation(); alternar(p.id) }}
                    className="relative -m-1 flex rounded p-1 pointer-coarse:after:absolute pointer-coarse:after:-inset-1.5 focus-visible:outline-2 focus-visible:outline-dash-blue">
                    <RowChevron open={abierta} />
                  </button>
                </td>
              )}
              {conCasillas && (
                <td className="px-3">
                  <Casilla
                    on={seleccion.includes(p.id)}
                    label={\`Select \${p.codigo} from \${p.fecha}\`}
                    onChange={(v) =>
                      onSeleccion(v ? [...seleccion, p.id] : seleccion.filter((x) => x !== p.id))
                    }
                  />
                </td>
              )}
              <td className="h-12 px-3 text-[13px] whitespace-nowrap text-ink-soft tabular-nums">{p.fecha}</td>
              <td className="px-3 text-[13px] whitespace-nowrap text-ink-soft">{p.ubicacion}</td>
              <td className="px-3 text-[13px] text-ink-soft">{p.pieza}</td>
              <td className="px-3 text-[13px] text-ink-soft">{p.superficie}</td>
              {/* La celda corta los nombres largos (D7140 Extraction…) en vez de estirar la tabla; el nombre entero está en
                  el tooltip y en el detalle, como en la tabla del Overview. */}
              <td className="w-full max-w-0 min-w-[120px] px-3 text-[13px] text-ink-soft">
                <span className="block truncate" title={\`\${p.codigo} \${p.nombre}\`}>{p.codigo} {p.nombre}</span>
              </td>
              <td className="px-3 text-[13px] whitespace-nowrap text-ink-soft">{p.proveedor}</td>
              <td className="px-3 text-right text-[13px] whitespace-nowrap text-ink-soft tabular-nums">{p.fee}</td>
              <td className="px-3"><Pill tone={ESTADO_TONO[p.estado]} className="whitespace-nowrap">{p.estado}</Pill></td>
              {consentimiento && (
                <td className="px-3">
                  {p.consentimiento && <EstadoConsentimiento estado={p.consentimiento} de={p.codigo} nombre={\`\${p.codigo} \${p.nombre}\`} onAbrir={onConsentimiento && (() => onConsentimiento(p))} />}
                </td>
              )}
              <td className={cn('px-3', fija && cn(fija, elegida ? 'bg-dash-count-bg' : abierta ? 'bg-surface-subtle' : 'bg-surface', detalle && 'transition-colors group-focus-within/fila:bg-surface-muted group-hover/fila:bg-surface-muted'))}>
                <span className="flex items-center justify-end gap-1">{botones(p)}</span>
              </td>
            </tr>
            {/* Con la tabla más ancha que la vista, el detalle queda fijo en la parte que se ve (como en DataTable). */}
            {abierta && (
              <tr className="border-b border-line-soft last:border-0">
                <td colSpan={total} className="p-0">
                  <div className="sticky left-0 w-[var(--tabla-visible,100%)] bg-surface-subtle px-4 py-3 pl-11 text-[13px] text-ink-soft">{detalle(p)}</div>
                </td>
              </tr>
            )}
            </Fragment>
            )
          })}
        </tbody>
      </table>
    </div>
    </TooltipProvider>
  )
}

/* Las filas abiertas de una o varias tablas, con Collapse all / Expand all como en DataTable (desde que hay una abierta). */
function useFilasAbiertas(ids: string[]) {
  const [abiertas, setAbiertas] = useState<string[]>([])
  const hay = ids.some((id) => abiertas.includes(id))
  const alternar = (id: string) => setAbiertas((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]))
  const boton = hay && (
    <div className="flex">
      <BotonExpandirTodo
        todasAbiertas={ids.every((id) => abiertas.includes(id))}
        hayAlgunaAbierta
        onExpandirTodo={() => setAbiertas((a) => [...new Set([...a, ...ids])])}
        onColapsarTodo={() => setAbiertas((a) => a.filter((x) => !ids.includes(x)))}
      />
    </div>
  )
  return { abiertas, alternar, boton }
}

/* ── Caso ─────────────────────────────────────────────────────────── */

/* Mueve un procedimiento a otra visita, o a una nueva con \`destino\` null. Las visitas vacías se van y se renumeran. */
function moverEnVisitas(visitas: Visita[], id: string, destino: string | null): Visita[] {
  const proc = visitas.flatMap((v) => v.procedimientos).find((p) => p.id === id)
  const origen = visitas.find((v) => v.procedimientos.some((p) => p.id === id))
  if (!proc || !origen || origen.id === destino) return visitas
  let siguientes = visitas.map((v) => ({ ...v, procedimientos: v.procedimientos.filter((p) => p.id !== id) }))
  siguientes = destino
    ? siguientes.map((v) => (v.id === destino ? { ...v, procedimientos: [...v.procedimientos, proc] } : v))
    : [...siguientes, { id: \`v\${Date.now()}\`, nombre: '', total: '', procedimientos: [proc] }]
  return siguientes
    .filter((v) => v.procedimientos.length > 0)
    .map((v, i) => ({
      ...v,
      nombre: \`Visit \${i + 1}\`,
      total: \`$\${sumaFees(v.procedimientos)}\`,
    }))
}

/* El turno de la visita (como "No appointment" en la app real): sin turno, avisa que el encuentro no tiene uno activo;
   con turno, muestra la fecha y abre el detalle. Con la forma del selector de fecha del Dashboard (clinical-mode.md, 2026-12-02). */
/** "Wednesday, September 2, 2026": la fecha del turno como en la ficha de Scheduling. */
const fechaLarga = (mdy: string) => new Date(mdy).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })

export function CitaVisita({ cita, paciente = 'John Smith' }: { cita?: Cita; paciente?: string }) {
  const [abierto, setAbierto] = useState(false)
  if (!cita) {
    return (
      <button type="button" onClick={() => aviso.error('No active appointment. There is no active appointment in the current encounter.')} className={cn(fechaTriggerClasses('toolbar'), 'shrink-0 text-ink-muted')}>
        <PartesFecha texto="No appointment" icono={CalendarX2} sinFlecha />
      </button>
    )
  }
  return (
    <Popover open={abierto} onOpenChange={setAbierto}>
      <PopoverTrigger asChild>
        <button type="button" aria-label={\`Appointment on \${cita.fecha} at \${cita.hora}\`} className={cn(fechaTriggerClasses('toolbar'), 'shrink-0')}>
          <PartesFecha texto={\`\${cita.fecha} · \${cita.hora}\`} abierto={abierto} />
        </button>
      </PopoverTrigger>
      {/* La ficha de turno de Scheduling (ui/ficha-turno): paciente, estado con el color del calendario, hora y fecha, y el
          profesional. Sin Edit ni ✕: se abre y se cierra desde la fecha (clinical-mode.md, 2026-12-02). */}
      <PopoverContent align="end" style={{ borderLeftColor: BLOCK_STYLE.Booked.bar }} className={cn(FICHA_TURNO, 'w-[336px] gap-0 p-0 ring-0 max-md:border-l-0 max-md:px-0')}>
        <FichaCabecera
          iniciales={paciente.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()}
          nombre={paciente}
          to={\`/patients/\${slug(paciente)}\`}
          detalle="34 yrs"
          estado={<Pill className="shrink-0" style={{ backgroundColor: BLOCK_STYLE.Booked.bg, borderColor: BLOCK_STYLE.Booked.fg, color: BLOCK_STYLE.Booked.fg }}>Booked</Pill>}
        />
        <div className="flex flex-col gap-3 px-4 pb-4">
          <div className="flex items-start gap-2.5 rounded-lg bg-surface-muted px-3 py-2">
            <Clock className={\`mt-0.5 \${ICONO_DATO}\`} />
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-semibold whitespace-nowrap text-ink">{cita.hora}</span>
              <span className="mt-0.5 block text-[11px] text-ink-medium">{fechaLarga(cita.fecha)}</span>
            </span>
          </div>
          <FichaFila icono={User}>{cita.proveedor}</FichaFila>
        </div>
      </PopoverContent>
    </Popover>
  )
}

/* Qué se ve según el estado (Julián, 2026-10-05). Planning: todo se edita (nombre, alternativa, Move to, categoría,
   visitas). Pending: sólo el ojo, para ver el plan antes de presentarlo. Desde Presented, nada de eso: la categoría
   queda como texto. Lo que no corresponde no se muestra, en vez de quedar deshabilitado. Un caso de una ubicación sin
   permiso (\`sinPermiso\`) lleva el aviso de acceso limitado y tampoco se edita. Las filas de las visitas se marcan
   siempre; lo que se hace con ellas depende del estado. */
export function VistaCaso({
  caso, favorito, onFavorito, onDialogo, onMover, onCompletar, onAccion, onConsentimiento, onNuevaAlternativa, onVisitas, detalle, estimacion, onEstimado, onActualizar,
  categoria: categoriaInicial, onCategoria,
}: {
  caso: Caso
  favorito: boolean
  onFavorito: () => void
  onDialogo: (d: ClaveDialogo | 'delete' | 'deleteTreatment') => void
  onMover: () => void
  /** Complete de la barra, con los procedimientos marcados. */
  onCompletar: (ids: string[]) => void
  /** Una acción del menú de una fila (CON-4052). */
  onAccion?: (p: Procedimiento, a: AccionProcedimiento) => void
  /** Abre el consentimiento de la fila. */
  onConsentimiento?: (p: Procedimiento) => void
  onNuevaAlternativa?: () => void
  onVisitas?: (visitas: Visita[]) => void
  /** El detalle de cada fila de las visitas (el de la Problem List). */
  detalle?: (p: Procedimiento) => ReactNode
  estimacion?: Estimacion
  /** Abre Estimate details desde el Total Amount. */
  onEstimado?: () => void
  /** Recalcula desde el aviso de CON-2529. */
  onActualizar?: () => void
  /** Treatment Plan Category del caso; sin ella no se presenta. */
  categoria?: string
  onCategoria?: (v: string) => void
}) {
  const [categoria, setCategoriaLocal] = useState(categoriaInicial ?? '')
  const setCategoria = (v: string) => { setCategoriaLocal(v); onCategoria?.(v) }
  const [encuentro] = useEstadoEncuentro()
  const conEncuentro = encuentro === 'enCurso'
  /* Un solo Collapse all / Expand all para las filas de todas las visitas. */
  const filas = useFilasAbiertas(caso.visitas.flatMap((v) => v.procedimientos.map((p) => p.id)))
  const [notas, setNotas] = useState('')
  const [colapsado, setColapsado] = useState(false)
  const [soltando, setSoltando] = useState<string | null>(null)
  const [seleccion, setSeleccion] = useState<string[]>([])
  const planificando = caso.estado === 'Planning' && !caso.sinPermiso
  /* Preview, como red.dev: el consentimiento del caso que va a firmar el paciente, sin firmas, una vez presentado. */
  const conPreview = caso.estado === 'Presented'
  const [previa, setPrevia] = useState(false)
  /* Las acciones de cada fila según el plan (CON-4052); un caso de otra ubicación no se toca. Complete en la barra, sólo
     con el plan listo para hacerse. */
  const contexto = caso.sinPermiso ? null : contextoDeCaso(caso.estado)
  const completable = contexto === 'ejecutable'
  /* Cada tabla marca y desmarca sólo sus filas: las de las otras visitas quedan como estaban. */
  const marcarEn = (ids: string[]) => (nuevos: string[]) => setSeleccion((sel) => [...new Set([...sel.filter((x) => !ids.includes(x)), ...nuevos])])
  const elegir = (a: AccionMenu) => {
    onDialogo(a.clave)
  }

  const soltar = (destino: string | null) => (e: React.DragEvent) => {
    e.preventDefault()
    setSoltando(null)
    const id = e.dataTransfer.getData('text/plain')
    if (id) onVisitas?.(moverEnVisitas(caso.visitas, id, destino))
  }
  const sobre = (destino: string) => (e: React.DragEvent) => { e.preventDefault(); setSoltando(destino) }

  return (
    <div className="flex flex-col gap-4">
      <div className={cn(TARJETA_PANEL, 'p-4 sm:p-5')}>
        {caso.sinPermiso && (
          <Alert tone="warning" title="Limited access to this treatment case" className="mb-4">
            You do not have permission to update treatment plans for this location.
          </Alert>
        )}
        {/* Propuesta (2026-11-30): el encabezado de las fichas (EncabezadoFicha, como Lab order y Prescription): nombre y
            estado, los datos rótulo / valor y las acciones; debajo, categoría y notas de a dos. Ver clinical-mode.md. */}
        <EncabezadoFicha
          datosAbajo
          titulo={caso.nombre}
          estado={caso.estado}
          tono={TONO_CASO[caso.estado]}
          datos={[
            ['Created on', caso.creado],
            ['Created by', caso.creadoPor],
            ['Total amount', (
              <button type="button" onClick={onEstimado} aria-label={\`Total amount \${caso.total}. View estimate details\`} className={cn(TABLA_LINK, 'inline-flex items-center gap-0.5 rounded focus-visible:outline-2 focus-visible:outline-dash-blue')}>
                \${caso.total}<ChevronRight className="size-3.5" aria-hidden />
              </button>
            )],
            /* Fuera de Planning la categoría es un dato más de la fila. Ver clinical-mode.md (2026-12-02). */
            ...(!planificando ? [['Treatment plan category', categoria || '—'] as [string, string]] : []),
          ]}
          acciones={(
            <TooltipProvider delayDuration={150}>
              <button
                onClick={onFavorito}
                aria-label={\`\${favorito ? 'Unmark' : 'Mark'} \${caso.nombre} as favourite\`}
                aria-pressed={favorito}
                className={cn('flex size-8 shrink-0 items-center justify-center rounded-md transition-colors max-md:ml-auto', favorito ? FAVORITO : ICONO_SUELTO)}
              >
                <Bookmark className="size-4" fill={favorito ? 'currentColor' : 'none'} />
              </button>
              {/* Como red.dev: New Alternative Case y Move to piden filas marcadas y un encuentro en curso. */}
              {/* Celular: los dos botones siempre en su fila, debajo del título y los íconos. */}
              <span aria-hidden className="order-last -mt-3 hidden h-0 w-full max-md:block" />
              <AyudaSi texto={!conEncuentro ? SIN_ENCUENTRO : 'Select procedures first.'} activo={!(planificando && conEncuentro && seleccion.length > 0)}>
                <span className="max-md:order-last max-md:flex-1 max-md:*:w-full">
                  <Button size="md" disabled={!(planificando && conEncuentro && seleccion.length > 0)} onClick={onNuevaAlternativa}>
                    New alternative case
                  </Button>
                </span>
              </AyudaSi>
              <AyudaSi texto={SIN_ENCUENTRO} activo={planificando && !conEncuentro}>
                <span className="max-md:order-last max-md:flex-1 max-md:*:w-full">
                  <Button size="md" disabled={!(planificando && conEncuentro)} onClick={onMover}>Move to</Button>
                </span>
              </AyudaSi>
              <RowActionsMenu label="this case">
                <ItemsCaso estado={caso.estado} onElegir={elegir} />
              </RowActionsMenu>
              <button
                onClick={() => setColapsado((v) => !v)}
                aria-expanded={!colapsado}
                aria-label={colapsado ? 'Expand case' : 'Collapse case'}
                className={\`\${ICONO_SUELTO} size-8\`}
              >
                <ChevronDown className={cn('size-4 transition-transform', colapsado && '-rotate-90')} />
              </button>
            </TooltipProvider>
          )}
        />

        {!colapsado && (<>
        {/* Campos de a dos, del mismo ancho: la categoría (combo, sólo en Planning) y las notas. */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {planificando && (
            <SelectField
              label="Treatment plan category"
              required
              value={categoria}
              onChange={setCategoria}
              options={CATEGORIAS}
            />
          )}
          {/* El rótulo y el campo de los formularios (FieldLabel + control, como TextArea); el guardar va adentro. */}
          <label className="flex min-w-0 flex-col gap-2">
            <FieldLabel required>Additional discussion notes</FieldLabel>
            <div className="relative">
              <textarea
                value={notas}
                onChange={(e) => setNotas(e.target.value)}
                rows={2}
                placeholder="Include patient history, previous treatments, and specific questions for the specialist..."
                className={cn(control(), 'block resize-none py-2 pr-10 pl-3')}
              />
              <button
                onClick={() => aviso.ok('Discussion notes saved.')}
                aria-label="Save notes"
                className={cn(ICONO_SUELTO, 'absolute right-1.5 bottom-2.5 text-ink-medium')}
              >
                <Save className="size-4" />
              </button>
            </div>
          </label>
        </div>
        {/* Lo que sigue al plan: Preview (presentado, como red.dev) y el aviso de CON-2529 si cambió algo. */}
        {(conPreview || (planificando && estimacion?.estado === 'desactualizada' && onActualizar)) && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {conPreview && <Button variant="secondary" onClick={() => setPrevia(true)}><FileText /> Preview</Button>}
            {planificando && estimacion?.estado === 'desactualizada' && onActualizar && <AvisoEstimacion onActualizar={onActualizar} />}
          </div>
        )}
        {previa && (
          <DocumentViewer title={tituloConsentimientoCaso(caso)} backLabel="Back to case" onBack={() => setPrevia(false)} onPdf={() => aviso.info('View PDF is not available in this release.')}>
            <DocumentHtml html={hojaConsentimientoCaso({ ...caso, categoria: categoria || undefined }, [])} title={tituloConsentimientoCaso(caso)} />
          </DocumentViewer>
        )}
        {SIN_CONSENTIMIENTO_NI_TURNO.includes(caso.estado) && estimacion && ['sin-calcular', 'al-dia', 'calculando'].includes(estimacion.estado) && (
          <div className="mt-4 max-w-[480px]">
            <EstadoEstimacion estado={estimacion.estado} onCalcular={planificando ? onActualizar : undefined} />
          </div>
        )}
        </>)}
      </div>

      {/* Con filas marcadas, la barra dice cuántas y qué se puede hacer con ellas en este estado. */}
      {seleccion.length > 0 && (
        <div className="bg-dash-count-bg flex flex-wrap items-center gap-3 rounded-md px-3 py-2">
          <span className="text-dash-blue-hover text-[13px] font-semibold">{seleccion.length} selected</span>
          {planificando && (
            <>
              <button onClick={onMover} className="text-dash-blue text-[13px] font-semibold hover:underline">Move to</button>
              <button onClick={() => onDialogo('removeProcedure')} className="text-[13px] font-semibold text-dash-bad-fg hover:underline">Remove</button>
            </>
          )}
          {completable && (
            <button onClick={() => onCompletar(seleccion)} className="text-dash-blue text-[13px] font-semibold hover:underline">Complete</button>
          )}
          <button onClick={() => setSeleccion([])} className="ml-auto text-[13px] font-medium text-ink-muted hover:underline">Clear</button>
        </div>
      )}

      {filas.boton}

      {/* El turno de la visita va afuera de su tabla, arriba a la derecha; la visita queda como estaba. */}
      {caso.visitas.map((v) => (
        <section key={v.id} aria-label={v.nombre} className="flex flex-col gap-2">
          <div
            onDragOver={planificando ? sobre(v.id) : undefined}
            onDragLeave={planificando ? () => setSoltando(null) : undefined}
            onDrop={planificando ? soltar(v.id) : undefined}
            className={cn('overflow-hidden rounded-xl border bg-surface transition-colors', soltando === v.id ? 'border-dash-blue ring-dash-blue/30 ring-2' : 'border-line')}
          >
            {/* La visita encabeza su tabla (como la barra de antes, con los colores del sistema): "Visit 1 - $220" de red.dev
                y el turno a la derecha (clinical-mode.md, 2026-11-30). */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-row px-4 py-2.5">
              <h3 className="text-[14px] font-semibold text-ink">{v.nombre} - {v.total}</h3>
              <CitaVisita cita={v.cita} />
            </div>
            <TablaProcedimientos
              filas={v.procedimientos}
              iconos
              consentimiento={conColumnaConsent(caso)}
              arrastrable={planificando}
              seleccion={seleccion}
              onSeleccion={marcarEn(v.procedimientos.map((p) => p.id))}
              acciones={contexto ? (p) => accionesDe(p.estado, contexto, true) : undefined}
              onAccion={onAccion}
              onConsentimiento={onConsentimiento}
              detalle={detalle}
              abiertas={filas.abiertas}
              onAlternar={filas.alternar}
            />
          </div>
        </section>
      ))}

      {/* Mientras se planea, soltar un procedimiento acá arma una visita nueva con él. */}
      {planificando && (
        <div
          onDragOver={sobre('nueva')}
          onDragLeave={() => setSoltando(null)}
          onDrop={soltar(null)}
          className={cn(
            'flex h-16 items-center justify-center rounded-xl border-2 border-dashed text-[13px] font-medium transition-colors',
            soltando === 'nueva' ? 'border-dash-blue bg-dash-count-bg text-dash-blue' : 'border-line bg-surface-subtle text-ink-muted',
          )}
        >
          Drag procedure here to create new visit
        </div>
      )}
      {/* Fuera de Planning, el pie dice por qué no se suman visitas (como red.dev). */}
      {!planificando && (
        <p className="flex h-14 items-center justify-center rounded-xl bg-surface-subtle px-4 text-center text-[13px] text-ink-muted">
          {['Waiting for consent', 'Accepted', 'In progress'].includes(caso.estado)
            ? 'New visits cannot be created for an accepted treatment case.'
            : 'You cannot create new visits on a treatment plan that has already been presented, accepted, or discarded.'}
        </p>
      )}
    </div>
  )
}

/* ── Sección ──────────────────────────────────────────────────────── */

export function TreatmentPlanSection({ casoInicial, estimadoInicial, consentimientoInicial, accionInicial }: {
  casoInicial?: string
  /** Entra directo a Estimate details del caso (el Total amount de la card del Overview). */
  estimadoInicial?: boolean
  /** Entra directo al consentimiento de ese procedimiento del caso (la columna Consent de Procedures). */
  consentimientoInicial?: string
  /** Llegó por Sign now desde Procedures: con las firmas se confirma este Start o Complete. */
  accionInicial?: 'Start' | 'Complete'
}) {
  /* Se entra por Unassigned, como el frame por defecto (4118:220406), salvo que se llegue desde una card del Overview. */
  const [vista, setVista] = useState<'unassigned' | 'caso' | 'estimado' | 'consentimiento'>(
    casoInicial ? (consentimientoInicial ? 'consentimiento' : estimadoInicial ? 'estimado' : 'caso') : 'unassigned',
  )
  const [casoId, setCasoId] = useState(casoInicial ?? CASOS[0].id)
  const [consentId, setConsentId] = useState(consentimientoInicial)
  /* Sign now: el cambio pedido espera a que se firme. \`cola\` son los consentimientos que faltan firmar (el primero es el
     que está abierto); con todos firmados, \`firmado\` pide confirmar el cambio. */
  const [pendiente, setPendiente] = useState<{ verbo: 'Start' | 'Complete'; ids: string[]; cola: string[]; suelto: boolean; firmado?: boolean } | null>(
    () => (accionInicial && consentimientoInicial ? { verbo: accionInicial, ids: [consentimientoInicial], cola: [consentimientoInicial], suelto: false } : null),
  )
  const [dialogo, setDialogo] = useState<ClaveDialogo | 'delete' | 'deleteTreatment' | null>(null)
  const [categorias, setCategorias] = useState<Record<string, string>>(() => Object.fromEntries(CASOS.flatMap((c) => (c.categoria ? [[c.id, c.categoria]] : []))))
  const [encuentroSeccion] = useEstadoEncuentro()
  const conEncuentroSeccion = encuentroSeccion === 'enCurso'
  const [mover, setMover] = useState(false)
  const [grupo, setGrupo] = useState(false)
  /* Complete: los procedimientos del drawer y, si falta una firma, el diálogo de consentimiento encima. Start pasa
     directo al chequeo del consentimiento. */
  /* La acción del menú ⋮ que está abierta (Edit, Refer, Discard, Discontinue o Delete). */
  const [menu, setMenu] = useState<{ p: Procedimiento; a: AccionProcedimiento; suelto: boolean } | null>(null)
  const [favoritos, setFavoritos] = useState<string[]>([])
  const [seleccion, setSeleccion] = useState<string[]>([])
  /* Sign now desde Procedures: el documento que faltaba ya se generó allá, acá llega pedido (Requested). */
  const [casos, setCasos] = useState<Caso[]>(() => (accionInicial && consentimientoInicial ? CASOS.map((c) => ({
    ...c,
    visitas: c.visitas.map((v) => ({
      ...v,
      procedimientos: v.procedimientos.map((p) => (p.id === consentimientoInicial && sinPedir(p.consentimiento) ? { ...p, consentimiento: 'Requested' as const, firmas: {} } : p)),
    })),
  })) : CASOS))
  const [sueltos, setSueltos] = useState<Procedimiento[]>(NO_ASIGNADOS)
  const caso = casos.find((c) => c.id === casoId) ?? casos[0]!
  const cambiarCaso = (cambio: Partial<Caso>) => setCasos((cs) => cs.map((c) => (c.id === caso.id ? { ...c, ...cambio } : c)))
  const delCaso = caso.visitas.flatMap((v) => v.procedimientos)
  /* Cambia procedimientos del caso abierto. */
  const conProcs = (ids: string[], cambio: (p: Procedimiento) => Procedimiento) =>
    caso.visitas.map((v) => ({ ...v, procedimientos: v.procedimientos.map((p) => (ids.includes(p.id) ? cambio(p) : p)) }))

  /* Estimaciones por caso (CON-3710, CON-2529). Calcular actualiza todas las alternativas en Planning del grupo; mover
     un procedimiento de visita deja la estimación desactualizada. Ver clinical-mode.md (2026-10-28). */
  const [estimaciones, setEstimaciones] = useState<Record<string, Estimacion>>(() => estimacionesIniciales(CASOS))
  const estimacion = estimaciones[caso.id] ?? { estado: 'sin-calcular' }
  const ponerEstimacion = (e: Estimacion) => setEstimaciones((es) => ({ ...es, [caso.id]: e }))
  /* Prototype controls: el próximo cálculo falla y deja el anterior a la vista. */
  const [fallar, setFallar] = useState(false)
  const calcular = () => {
    const alternativas = casos.filter((c) => c.grupo === caso.grupo && c.creado === caso.creado && c.estado === 'Planning' && !c.sinPermiso)
    const grupo = alternativas.some((c) => c.id === caso.id) ? alternativas : [caso, ...alternativas]
    const marcar = (cambio: (c: Caso) => Partial<Estimacion>) =>
      setEstimaciones((es) => ({ ...es, ...Object.fromEntries(grupo.map((c) => [c.id, { ...es[c.id], ...cambio(c) } as Estimacion])) }))
    const falla = fallar
    marcar(() => ({ estado: 'calculando' }))
    window.setTimeout(() => {
      if (falla) {
        setFallar(false)
        marcar(() => ({ estado: 'fallo' }))
        return aviso.error('Update failed. Previous calculation preserved.')
      }
      marcar((c) => ({ estado: 'al-dia', visitas: c.visitas, calculado: new Date().toLocaleString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric', hour: 'numeric', minute: '2-digit' }).replace(',', '') }))
      aviso.ok(grupo.length > 1 ? \`Estimates updated for \${grupo.length} treatment alternatives.\` : 'Estimates updated.')
    }, 1200)
  }
  const cambiarVisitas = (visitas: Visita[]) => {
    cambiarCaso({ visitas })
    if (estimacion.visitas) ponerEstimacion({ ...estimacion, estado: 'desactualizada' })
  }
  const elegirEscenario = (e: Escenario) => {
    const foto = estimacion.visitas ?? caso.visitas
    ponerEstimacion({
      'Update needed': { estado: 'desactualizada', visitas: foto, forzar: 'editable' },
      'Up to date': { estado: 'al-dia', visitas: caso.visitas, forzar: 'editable' },
      'Not calculated': { estado: 'sin-calcular', forzar: 'editable' },
      'Update failed': { estado: 'fallo', visitas: foto, forzar: 'editable' },
      'Presented / locked': { estado: 'al-dia', visitas: foto, forzar: 'bloqueada' },
    }[e] as Estimacion)
  }
  const simularCambio = () => {
    ponerEstimacion({ ...estimacion, estado: 'desactualizada' })
    aviso.info('Plan change detected. Previous estimates remain unchanged.')
  }

  /* Cada fila se despliega con el detalle de la Problem List (Julián, 2026-10-13). Un hallazgo o procedimiento
     vinculado se abre en el drawer de View full record; el link a un caso lo abre acá mismo. Ver clinical-mode.md. */
  const { contexto, drawer } = useVerRegistro()
  const noAsignadas = useFilasAbiertas(sueltos.map((p) => p.id))
  const paginaSueltos = usePaginas(sueltos)
  const alternativas = casos.filter((c) => c.grupo === caso.grupo && c.creado === caso.creado)
  const detalle = (deCaso?: Caso) => (p: Procedimiento) => (
    <DetalleRegistro registro={registroDePlan(p, deCaso, deCaso && alternativas)} contexto={contexto} />
  )
  /* El historial del bloque sigue abierto si el consentimiento se abrió desde él: Back vuelve al drawer. */
  const [historial, setHistorial] = useState(false)
  const abrirConsentimiento = (id: string, desdeHistorial = false) => { setConsentId(id); setHistorial(desdeHistorial); setVista('consentimiento') }
  const fuera = useContext(NavegacionClinica)
  const ir = (d: DestinoClinico) => {
    if (d.pestana === 'Treatment plan') {
      if (d.caso) setCasoId(d.caso)
      if (d.consentimiento) {
        if (d.accion) setPendiente({ verbo: d.accion, ids: [d.consentimiento], cola: [d.consentimiento], suelto: false })
        abrirConsentimiento(d.consentimiento)
      }
      else if (d.caso) setVista('caso')
    }
    else if (fuera) fuera(d)
    else aviso.info(\`Opens \${d.pestana}.\`)
  }

  /* La alternativa nace como copia del caso, en Planning y con la misma fecha: queda al lado en la lista. */
  const nuevaAlternativa = () => {
    const id = \`\${caso.id}-alt-\${Date.now()}\`
    const n = casos.filter((c) => c.grupo === caso.grupo).length
    setCasos((cs) => [...cs, { ...caso, id, nombre: \`\${caso.nombre.replace(/ Alternative( \\d+)?$/, '')} Alternative \${n}\`, estado: 'Planning' }])
    setEstimaciones((es) => ({ ...es, [id]: { estado: 'sin-calcular' } }))
    setCasoId(id)
    aviso.ok('Alternative case created.')
  }

  /* Los que se pueden completar de los pedidos: lo ya cerrado se saltea. */
  const porCompletar = (ids: string[]) => delCaso.filter((p) => ids.includes(p.id) && ['Planned', 'Pending', 'In progress'].includes(p.estado))

  /* Cambia procedimientos por id, estén en el caso abierto o en Unassigned (los ids no se repiten). */
  const mapear = (ids: string[], fn: (p: Procedimiento) => Procedimiento) => {
    setCasos((cs) => cs.map((c) => (c.id !== caso.id ? c : {
      ...c, visitas: c.visitas.map((v) => ({ ...v, procedimientos: v.procedimientos.map((p) => (ids.includes(p.id) ? fn(p) : p)) })),
    })))
    setSueltos((ps) => ps.map((p) => (ids.includes(p.id) ? fn(p) : p)))
  }
  const buscar = (id: string) => delCaso.find((p) => p.id === id) ?? sueltos.find((p) => p.id === id)

  /* Cambia el estado, con Undo. Con \`enviar\`, el consentimiento que faltaba se genera y sale al paciente (Requested). El
     primer Start de un plan aceptado lo pasa a In progress (CON-4052). */
  const aplicarEstado = (ids: string[], destino: EstadoProcedimiento, { enviar = false, nota = '' } = {}) => {
    const [antesCasos, antesSueltos] = [casos, sueltos]
    const empieza = destino === 'In progress' && caso.estado === 'Accepted' && ids.some((id) => delCaso.some((p) => p.id === id))
    mapear(ids, (p) => ({ ...p, estado: destino, ...(enviar && sinPedir(p.consentimiento) && { consentimiento: 'Requested' as const, firmas: {} }) }))
    if (empieza) cambiarCaso({ estado: 'In progress' })
    const texto = destino === 'Completed' ? textoCompletado(ids.length, 0)
      : destino === 'In progress' ? \`\${ids.length > 1 ? \`\${ids.length} procedures\` : 'Procedure'} started.\`
      : \`\${ids.length > 1 ? \`\${ids.length} procedures\` : buscar(ids[0]!)?.codigo} moved to \${destino}.\`
    aviso.ok(\`\${texto}\${nota}\${empieza ? \` \${caso.nombre} is now In progress.\` : ''}\`, {
      label: 'Undo', onClick: () => { setCasos(antesCasos); setSueltos(antesSueltos) },
    })
  }

  /* Start y Complete pasan por el consentimiento del procedimiento, con caso o suelto (prototipo de CON-4052). */
  const flujo = useFlujoConsentimiento({
    onAplicar: (ids, verbo, { enviar, nota }) => aplicarEstado(ids, verbo === 'Start' ? 'In progress' : 'Completed', { enviar, nota }),
    onGenerar: (ids) => mapear(ids, (p) => ({ ...p, consentimiento: 'Requested', firmas: {} })),
    /* Sign now: al detalle del consentimiento, donde se firma; el cambio se confirma con las firmas. */
    onFirmar: (ids, verbo) => {
      if (ids.length === 0) return
      setPendiente({ verbo, ids: [...ids], cola: ids, suelto: sueltos.some((p) => p.id === ids[0]) })
      abrirConsentimiento(ids[0]!)
    },
  })
  const pedirEjecutar = (ids: string[], verbo: 'Start' | 'Complete', suelto = false) =>
    flujo.pedir(verbo, (suelto ? sueltos : delCaso).filter((p) => ids.includes(p.id)), suelto ? undefined : caso.nombre)

  /* Complete, de la fila o de la barra con las marcadas: directo al consentimiento, como en el prototipo de CON-4052 (ya no
     pasa antes por Complete Procedure). Lo ya cerrado se saltea. */
  const pedirCompletar = (ids: string[], suelto = false) => {
    const procs = (suelto ? sueltos.filter((p) => ids.includes(p.id)) : porCompletar(ids))
    if (procs.length === 0) return aviso.info('The selected procedures are already completed.')
    pedirEjecutar(procs.map((p) => p.id), 'Complete', suelto)
  }

  /* El menú ⋮ de cada fila (CON-4052). Start y Complete van al consentimiento; Edit, Refer,
     Discard, Discontinue y Delete abren lo suyo (abajo). */
  const elegirAccion = (suelto: boolean) => (p: Procedimiento, a: AccionProcedimiento) => {
    if (a === 'complete') return pedirCompletar([p.id], suelto)
    if (a === 'start') return pedirEjecutar([p.id], 'Start', suelto)
    setMenu({ p, a, suelto })
  }

  /* Lo que confirma cada diálogo del menú. Edit abre Edit Procedure, el mismo del examen y de Procedures
     (clinical-mode.md, 2026-11-25); el finding se arma una vez al abrir para que el drawer no se reinicie. */
  const editando = useMemo(() => {
    if (menu?.a !== 'edit') return null
    const vinculo = Object.values(VINCULOS_PROCEDIMIENTO).find((v) => v.caso?.procedimiento === menu.p.id)
    return findingDeProcedimiento({ ...menu.p, pieza: menu.p.pieza, vinculados: menu.p.vinculados ?? vinculo?.problemas })
  }, [menu])
  const guardarEdicion = (p: Procedimiento, patch: Partial<Finding>) => {
    mapear([p.id], (x) => ({ ...x, ...cambiosDeProcedimiento(patch) }))
    aviso.ok(\`\${p.codigo} updated. The status has not changed.\`)
  }
  const cambiarDesdeMenu = (p: Procedimiento, a: 'refer' | 'discard' | 'discontinue') => aplicarEstado([p.id], ACCION[a].a!)
  /* Delete: suelto, se borra. En un caso, Delete from Tx lo saca del caso y lo deja en Unassigned (con su
     consentimiento); Delete Procedure lo borra del paciente. Como dice el diálogo, no se deshace. */
  const borrarDesdeMenu = (p: Procedimiento, alcance: 'caso' | 'paciente', suelto: boolean) => {
    if (suelto) setSueltos((ps) => ps.filter((x) => x.id !== p.id))
    else {
      cambiarCaso({ visitas: caso.visitas.map((v) => ({ ...v, procedimientos: v.procedimientos.filter((x) => x.id !== p.id) })).filter((v) => v.procedimientos.length > 0) })
      /* Arriba de todo: con la lista paginada, al final quedaba en otra página (tablas estandarizadas v2, 2026-11-24). */
      if (alcance === 'caso') { setSueltos((ps) => [p, ...ps]); paginaSueltos.setPagina(1) }
    }
    aviso.ok(alcance === 'caso' ? \`\${p.codigo} removed from the case and moved to Unassigned.\` : \`\${p.codigo} deleted.\`)
  }

  /* Remove from visit: sale de la primera visita que lo tiene; si no queda en otra, vuelve a Unassigned. */
  const quitarDeVisita = (p: Procedimiento) => {
    const i = caso.visitas.findIndex((v) => v.procedimientos.some((x) => x.id === p.id))
    const visitas = caso.visitas.map((v, j) => (j === i ? { ...v, procedimientos: v.procedimientos.filter((x) => x.id !== p.id) } : v))
    if (visitas.some((v) => v.procedimientos.some((x) => x.id === p.id))) {
      cambiarCaso({ visitas: visitas.filter((v) => v.procedimientos.length > 0) })
      aviso.ok(\`\${p.codigo} removed from the visit.\`)
    } else borrarDesdeMenu(p, 'caso', false)
    setMenu(null)
  }

  /* Firmar desde el detalle del consentimiento (después, sin repetir el cambio clínico). Con las dos firmas queda Accepted. */
  const firmar = (id: string, rol: Firmante, rubrica: Rubrica) => {
    const p = buscar(id)
    const firmas = { ...p?.firmas, [rol]: hoy() }
    /* Como red.dev: con la firma del paciente el consentimiento del procedimiento queda firmado. */
    const completo = estadoTrasFirma(firmas) === 'Accepted'
    mapear([id], (x) => ({ ...x, firmas, consentimiento: estadoTrasFirma(firmas), rubricas: { ...x.rubricas, [rol]: rubrica } }))
    if (completo && pendiente?.cola.includes(id)) {
      const resto = pendiente.cola.filter((x) => x !== id)
      if (resto.length) {
        setPendiente({ ...pendiente, cola: resto })
        setConsentId(resto[0])
        return aviso.ok(\`\${p?.codigo} signed. Next: \${buscar(resto[0]!)?.codigo}.\`)
      }
      return setPendiente({ ...pendiente, cola: [], firmado: true })
    }
    aviso.ok(completo ? 'Procedure consent signed. The procedure has not changed.' : \`Consent signed as \${rol.toLowerCase()}.\`)
  }
  /* Back del consentimiento: si venía de Sign now, el procedimiento queda como estaba. */
  const volverDeConsentimiento = (suelto: boolean) => {
    if (pendiente) aviso.info('The procedure has not changed. Its consent keeps what was signed.')
    setPendiente(null)
    setVista(suelto ? 'unassigned' : 'caso')
  }


  /* La columna Consent: con documento abre el detalle; sin documento dice qué pasa. */
  const tocarConsentimiento = (p: Procedimiento) => {
    if (tieneDocumento(p.consentimiento)) return abrirConsentimiento(p.id)
    const texto = p.consentimiento && AYUDA_CONSENTIMIENTO[p.consentimiento]
    if (texto) aviso.info(texto)
  }

  /* El consentimiento del caso (el bloque de arriba): con las dos firmas, un caso esperando el consentimiento pasa solo
     a Accepted (CON-2980). Firmar el de un procedimiento no lo cambia. */
  const casoFirmado = () => {
    if (caso.estado !== 'Waiting for consent') return
    cambiarCaso({ estado: 'Accepted' })
    aviso.ok({ titulo: 'All consents signed', texto: \`\${caso.nombre} is now Accepted: its procedures can be started.\` })
  }

  const alternarFavorito = (id: string) =>
    setFavoritos((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))

  const enConsentimiento = vista === 'consentimiento' ? buscar(consentId ?? '') : undefined

  return (
    <NavegacionClinica.Provider value={ir}>
    {enConsentimiento ? (
      /* A todo el ancho, sin el rail: la hoja y las firmas. Se vuelve con Back to Case. */
      <ConsentDetail
        key={enConsentimiento.id}
        procedimiento={enConsentimiento}
        pendiente={pendiente && !pendiente.firmado ? { verbo: pendiente.verbo, restantes: pendiente.cola.length - 1 } : undefined}
        onVolver={() => volverDeConsentimiento(sueltos.some((p) => p.id === enConsentimiento.id))}
        onFirmar={(rol, r) => firmar(enConsentimiento.id, rol, r)}
      />
    ) : vista === 'estimado' ? (
      /* A todo el ancho, sin el rail: la tabla tiene nueve columnas. Se vuelve con Back to Case. */
      <div className="flex flex-col gap-4">
        <PrototypeControls
          situacion={situacionDe(caso, estimacion)}
          onEscenario={elegirEscenario}
          onSimular={simularCambio}
          fallar={fallar}
          onFallar={setFallar}
        />
        <EstimateDetails caso={caso} estimacion={estimacion} onVolver={() => setVista('caso')} onCalcular={calcular} />
      </div>
    ) : (
    <div className="flex flex-col gap-4 lg:not-has-[[data-lista-plegada]]:flex-row">
      <Rail
        casos={casos}
        vista={vista === 'unassigned' ? 'unassigned' : 'caso'}
        casoId={caso.id}
        sueltos={sueltos.length}
        onUnassigned={() => setVista('unassigned')}
        onCaso={(id) => { setCasoId(id); setVista('caso') }}
        onAccion={(id, a) => {
          setCasoId(id); setVista('caso')
          setDialogo(a.clave)
        }}
      />

      <div className="flex min-w-0 flex-1 flex-col gap-4">
        {vista === 'caso' && !SIN_CONSENTIMIENTO_NI_TURNO.includes(caso.estado) && (
          <ConsentBlock key={\`consentimiento-\${caso.id}\`} caso={{ ...caso, categoria: categorias[caso.id] }} firmado={caso.estado !== 'Waiting for consent'} onFirmado={casoFirmado} procedimientos={delCaso} onAbrirProcedimiento={(id) => abrirConsentimiento(id, true)} historial={historial} onHistorial={setHistorial} />
        )}

        {vista === 'unassigned' ? (
          <div className={cn(TARJETA_PANEL, 'p-4 sm:p-5')}>
            <div className="flex flex-wrap items-center gap-3 max-md:gap-2">
              <p className="min-w-0 flex-1 text-[17px] font-bold text-ink">Unassigned</p>
              {/* Celular: Move to queda con el título y los dos New, de a dos en su fila (clinical-mode.md, 2026-12-12). */}
              <span aria-hidden className="order-last hidden h-0 w-full max-md:block" />
              {/* Como red.dev: New Treatment Group con filas marcadas; nada sin un encuentro en curso. */}
              {([['New treatment group', () => setGrupo(true)], ['New alternative case', () => setMover(true)], ['Move to', () => setMover(true)]] as const).map(([t, f]) => {
                const activo = conEncuentroSeccion && seleccion.length > 0
                return (
                  <AyudaSi key={t} texto={conEncuentroSeccion ? 'Select procedures first.' : SIN_ENCUENTRO} activo={!activo}>
                    <span className={cn(t !== 'Move to' && 'max-md:order-last max-md:flex-1 max-md:*:w-full')}><Button size="md" disabled={!activo} onClick={f}>{t}</Button></span>
                  </AyudaSi>
                )
              })}
            </div>
            {/* Con filas marcadas, la barra dice cuántas y ofrece qué hacer
                con ellas: seleccionar sin acción no sirve de nada. */}
            {seleccion.length > 0 && (
              <div className="bg-dash-count-bg mt-3 flex flex-wrap items-center gap-3 rounded-md px-3 py-2">
                <span className="text-dash-blue-hover text-[13px] font-semibold">
                  {seleccion.length} selected
                </span>
                <button
                  onClick={() => setMover(true)}
                  className="text-dash-blue text-[13px] font-semibold hover:underline"
                >
                  Move to
                </button>
                <button
                  onClick={() => setDialogo('removeProcedure')}
                  className="text-[13px] font-semibold text-dash-bad-fg hover:underline"
                >
                  Remove
                </button>
                <button
                  onClick={() => setSeleccion([])}
                  className="ml-auto text-[13px] font-medium text-ink-muted hover:underline"
                >
                  Clear
                </button>
              </div>
            )}
            {noAsignadas.boton && <div className="mt-3">{noAsignadas.boton}</div>}
            <div className="mt-4 -mx-4 sm:-mx-5">
              <TablaProcedimientos
                filas={paginaSueltos.visibles}
                seleccion={seleccion}
                onSeleccion={setSeleccion}
                acciones={(p) => accionesDe(p.estado, 'sin-plan').map((g) => g.map((i) => (conEncuentroSeccion || i.accion === 'edit' ? i : { ...i, bloqueada: true, motivo: SIN_ENCUENTRO })))}
                onAccion={elegirAccion(true)}
                detalle={detalle()}
                abiertas={noAsignadas.abiertas}
                onAlternar={noAsignadas.alternar}
              />
              {/* El pie de todas las tablas; el frame decía "insurances" (tablas estandarizadas v2, 2026-11-24). */}
              <PieTabla {...paginaSueltos.pie} />
            </div>
          </div>
        ) : (
          <VistaCaso
            key={caso.id}
            caso={caso}
            favorito={favoritos.includes(caso.id)}
            onFavorito={() => alternarFavorito(caso.id)}
            onDialogo={setDialogo}
            onMover={() => setMover(true)}
            onCompletar={(ids) => pedirCompletar(ids)}
            onAccion={elegirAccion(false)}
            onConsentimiento={tocarConsentimiento}
            onNuevaAlternativa={nuevaAlternativa}
            onVisitas={cambiarVisitas}
            categoria={categorias[caso.id]}
            onCategoria={(v) => setCategorias((cs) => ({ ...cs, [caso.id]: v }))}
            detalle={detalle(caso)}
            estimacion={estimacion}
            onEstimado={() => setVista('estimado')}
            onActualizar={calcular}
          />
        )}
      </div>

      {mover && <DialogoMover onClose={() => setMover(false)} />}
      {grupo && <DialogoNuevoGrupo onClose={() => setGrupo(false)} />}
      {flujo.elemento}
      {menu && (() => {
        const { p, a, suelto } = menu
        const cerrar = () => setMenu(null)
        const deCaso = suelto ? undefined : caso.nombre
        if (a === 'edit' && editando) {
          return (
            <EditFindingDrawer
              finding={editando} findings={PROBLEMAS.map(findingDeProblema)}
              estado={{ texto: p.estado, tono: p.estado === 'Removed' ? 'neutral' : TONO_PROCEDIMIENTO[p.estado] }}
              bloqueoEstimado={suelto ? undefined : bloqueoEstimadoDe(caso)}
              onClose={cerrar} onSave={(patch) => guardarEdicion(p, patch)}
            />
          )
        }
        if (a === 'remove-visit') {
          const visita = caso.visitas.find((v) => v.procedimientos.some((x) => x.id === p.id))?.nombre ?? 'this visit'
          return <Dialogo titulo="Remove from visit" texto={[\`This procedure will be removed from \${visita}. If it is not in another visit of this case, it returns to Unassigned. It stays in the patient's clinical record.\`]} onClose={cerrar} onConfirm={() => quitarDeVisita(p)} />
        }
        if (a === 'remove') {
          const visita = caso.visitas.find((v) => v.procedimientos.some((x) => x.id === p.id))?.nombre ?? 'this visit'
          return <Dialogo titulo="Remove from case" texto={[\`This procedure only appears in \${visita}, so it will be removed from this case and return to Unassigned. It stays in the patient's clinical record.\`]} onClose={cerrar} onConfirm={() => borrarDesdeMenu(p, 'caso', false)} />
        }
        if (a === 'delete') return <DialogoBorrar procedimiento={p} caso={deCaso} onCancel={cerrar} onConfirm={(al) => { cerrar(); borrarDesdeMenu(p, al, suelto) }} />
        if (a === 'refer' || a === 'discard' || a === 'discontinue') {
          return <DialogoCambioEstado accion={a} procedimiento={p} desde={p.estado} caso={deCaso} onCancel={cerrar} onConfirm={() => { cerrar(); cambiarDesdeMenu(p, a) }} />
        }
        return null
      })()}
      {dialogo === 'delete' && (
        <DialogoBorrarCaso
          nombre={caso.nombre}
          onClose={() => setDialogo(null)}
          onConfirm={(op) =>
            aviso.ok(op === 'solo-caso' ? 'Case deleted.' : 'Case and procedures deleted.')
          }
        />
      )}
      {dialogo === 'deleteTreatment' && (
        <DialogoBorrarCaso
          plan
          onClose={() => setDialogo(null)}
          onConfirm={(op) => aviso.ok(op === 'solo-plan' ? 'Treatment plan deleted.' : 'Treatment plan and procedures deleted.')}
        />
      )}
      {(dialogo === 'expire' || dialogo === 'cancel') && registrosActivos().length > 0 ? (
        <DialogoCierreBloqueado accion={dialogo} grupos={registrosActivos()} onClose={() => setDialogo(null)} />
      ) : dialogo && dialogo !== 'delete' && dialogo !== 'deleteTreatment' && (
        <Dialogo
          titulo={DIALOGOS[dialogo].titulo}
          texto={DIALOGOS[dialogo].texto}
          confirmar={(DIALOGOS[dialogo] as { confirmar?: string }).confirmar}
          onClose={() => setDialogo(null)}
          onConfirm={() => {
            if (dialogo === 'present' && !categorias[caso.id]) {
              return aviso.error('The case status cannot be changed to presented because no Treatment Plan Category has been selected.')
            }
            const nuevo = ESTADO_TRAS[dialogo]
            /* Al aceptar, los procedimientos Planned pasan a Pending (CON-4052). */
            if (nuevo === 'Waiting for consent') {
              cambiarCaso({
                estado: nuevo,
                aceptado: true,
                visitas: conProcs(delCaso.map((p) => p.id), (p) => ({
                  ...p,
                  estado: p.estado === 'Planned' ? 'Pending' : p.estado,
                })),
              })
            } else if (nuevo) cambiarCaso({ estado: nuevo })
            aviso.ok((DIALOGOS[dialogo] as { ok?: string }).ok ?? \`\${DIALOGOS[dialogo].titulo} confirmed.\`)
          }}
        />
      )}
      {drawer}
    </div>
    )}
    {pendiente?.firmado && (
      <ConfirmDialog
        title={MENU_PROCEDIMIENTO.firmado.titulo}
        cancelLabel="Cancel clinical change"
        confirmLabel={\`Confirm \${pendiente.verbo}\`}
        onCancel={() => { setPendiente(null); setVista(pendiente.suelto ? 'unassigned' : 'caso'); aviso.info('Procedure consent signed. The procedure has not changed.') }}
        onConfirm={() => {
          aplicarEstado(pendiente.ids, pendiente.verbo === 'Start' ? 'In progress' : 'Completed', { nota: ' Consent signed.' })
          setPendiente(null)
          setVista(pendiente.suelto ? 'unassigned' : 'caso')
        }}
      >
        <p>{MENU_PROCEDIMIENTO.firmado.texto}</p>
        <ResumenConsentimiento procedimientos={pendiente.ids.map(buscar).filter((p): p is Procedimiento => !!p)} caso={pendiente.suelto ? undefined : caso.nombre} />
      </ConfirmDialog>
    )}
    </NavegacionClinica.Provider>
  )
}
`})))()}export{n,i as r,r as t};