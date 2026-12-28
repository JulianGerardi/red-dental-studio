import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { Ban, CheckCheck, CircleCheck, CircleX, Clock, Eye, FileText, PackageCheck, PenLine, Pencil, Power, Send, TimerOff, Trash2, type LucideIcon } from 'lucide-react'
import { aviso } from '@/components/ui/toaster'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { RowActionsItems, RowActionsMenu, bloqueDe } from '@/components/ui/row-actions-menu'
import type { PillTone } from '@/components/ui/pill'
import type { PendingTask } from './PendingTaskCard'
import { abrirDocumento, abrirHoja, documentoTarea } from './documentoTarea'
/* Ciclo a propósito (registros usa tareaViva): se llaman sólo dentro de funciones. */
import { hojaDeRegistro } from '@/components/clinical/registros'
import { ConsentPendiente, hojaDeConsentimiento } from '@/components/clinical/ConsentPendiente'
import { CONSENT_PLAN, CONSENT_PROC, esConsentimiento, firmasQueFaltan } from '@/data/pendingDocuments'
import { canEn, motivoDe, useSede } from '@/lib/permisos'
import type { Grant } from '@/data/permisos'

/* Lo que hacen los botones de una tarea de Pending tasks, en el Dashboard, en el Patient Dashboard y en el detalle de la
   orden en Clinical Mode. Sale de los videos de red.dev de Julián (sólo lo que muestran); ver
   design-reference/figma/modulos/dashboard.md (2026-11-20). */

/* \`Finish\` es el *Complete* de una Referral pedida (CON-2398). */
export type AccionTarea = 'Edit' | 'View' | 'Sign' | 'Fulfill' | 'Discard' | 'Request' | 'Activate' | 'Deliver' | 'Delay' | 'Finish' | 'Expire' | 'Reject' | 'Cancel' | 'Delete'
export type AccionUI = AccionTarea | 'PDF'

const SINGULAR: Record<string, string> = { 'Clinical note': 'Clinical note', 'Lab orders': 'Lab order', Prescriptions: 'Prescription', Referrals: 'Referral', [CONSENT_PLAN]: 'Consent', [CONSENT_PROC]: 'Consent' }
export const nombreTarea = (t: Pick<PendingTask, 'kind'>) => SINGULAR[t.kind] ?? t.kind

/* La pestaña de Clinical Mode que abre Edit. La Clinical Note abre su propia pantalla. */
export const PESTANA_TAREA: Record<string, string> = { 'Lab orders': 'Lab order', Prescriptions: 'Prescription', Referrals: 'Referral' }

/* Un color por estado, el mismo en Pending tasks, en las tres tablas de Clinical Mode y en sus fichas. Requested, violeta en
   toda la app (Julián, 2026-12-22; antes azul acá y ámbar en los consentimientos). */
export const TONO_ESTADO: Record<string, PillTone> = {
  Pending: 'warning', Requested: 'purple', Delayed: 'warning', Fulfilled: 'success', Active: 'success', Delivered: 'success',
  Completed: 'success', Accepted: 'success', Rejected: 'danger', Cancelled: 'danger', Expired: 'neutral',
}

/* La máquina de estados de cada registro, como red.dev (recorrido del 2026-11-27) y Jira: sólo se edita y se borra en
   Pending. Lab order (CON-2222): Pending → Requested → Delivered / Delayed / Rejected, y se cancela mientras esté
   abierta. Prescription (CON-2357): Pending → Active, que se puede dar por vencida (Expire) y se cancela en Pending o Active (CON-2355). Referral (CON-2324):
   Pending → Requested → Completed / Rejected. Un estado final no tiene acciones. El orden es el del ⋮ de red.dev
   (recorrido del 2026-11-28). Ver clinical-mode.md (2026-11-27 y 2026-11-28). */
/* Con la guía de botoneras (README, 2026-12-01 y 2026-12-26): el acceso siempre primero, Edit en Pending y View después,
   Delivered antes que Delayed y sin Expire en Prescription (lo pone el sistema). */
/* El consentimiento (CON-4321): Accepted y Rejected salen de la firma del paciente (CON-2927, CON-2928), no hay Accept ni Reject. */
const CONSENTIMIENTO: Record<string, AccionTarea[]> = { Pending: ['Request', 'Discard'], Requested: ['Sign', 'Discard'] }
const MAQUINA: Record<string, Record<string, AccionTarea[]>> = {
  'Lab orders': { Pending: ['Request', 'Cancel', 'Delete'], Requested: ['Deliver', 'Delay', 'Reject', 'Cancel'], Delayed: ['Deliver', 'Reject', 'Cancel'] },
  Prescriptions: { Pending: ['Activate', 'Cancel', 'Delete'], Active: ['Cancel'] },
  Referrals: { Pending: ['Request', 'Cancel', 'Delete'], Requested: ['Finish', 'Reject', 'Cancel'] },
  /* El encuentro cerrado se da por Fulfilled (CON-2383); ya Fulfilled, queda firmar la nota (CON-2727). No lleva Edit. */
  'Clinical note': { Completed: ['Fulfill'], Discharged: ['Fulfill'], Fulfilled: ['Sign'] },
  [CONSENT_PLAN]: CONSENTIMIENTO,
  [CONSENT_PROC]: CONSENTIMIENTO,
}
export function accionesDe(t: PendingTask): AccionTarea[] {
  if (!MAQUINA[t.kind]) return []
  const propias = MAQUINA[t.kind]![t.state] ?? []
  if (t.kind === 'Clinical note') return propias
  /* Sign es la firma del provider: si ya firmó, o el documento no la lleva, no está. */
  return [soloLectura(t) ? 'View' : 'Edit', ...(esConsentimiento(t) && !firmasQueFaltan(t).includes('Provider') ? propias.filter((a) => a !== 'Sign') : propias)]
}
export const etiquetaDe = (a: AccionTarea) => ETIQUETA[a] ?? a
/** Lo que el usuario puede hacer con una fila de Pending: sin permiso, la acción no está; sin ninguna, sólo View (CON-4321). */
export function accionesPermitidas(sede: string, t: PendingTask): AccionTarea[] {
  const puede = accionesDe(t).filter((a) => !motivoAccion(sede, t, a))
  return t.kind === 'Clinical note' || puede.some((a) => a !== 'Edit' && a !== 'View') ? puede : ['View']
}
/** El botón de la fila: el primer paso que hace avanzar la tarea, si el usuario puede darlo. */
export const accionPrincipal = (sede: string, t: PendingTask) => accionesPermitidas(sede, t).find((a) => bloqueDe(etiquetaDe(a)) === 1)
/** El registro todavía se puede editar: sólo en Pending (CON-2218, CON-2354, CON-2323). */
export const esEditable = (t: PendingTask) => !!MAQUINA[t.kind] && t.state === 'Pending'
/** Lab order, Prescription o Referral ya fuera de Pending: el ⋮ dice View y la ficha no lleva Save (README, 2026-12-26). */
export const soloLectura = (t: PendingTask) => t.kind in PESTANA_TAREA && !esEditable(t)
/** El título de la ficha: "New / Edit / View lab order". */
export const tituloFicha = (t: PendingTask, nuevo?: boolean) => \`\${nuevo ? 'New' : soloLectura(t) ? 'View' : 'Edit'} \${nombreTarea(t).toLowerCase()}\`

/* A qué estado lleva cada acción y si el registro sigue siendo una tarea pendiente (CON-2643). */
const DESTINO: Partial<Record<AccionTarea, string>> = {
  Request: 'Requested', Activate: 'Active', Deliver: 'Delivered', Delay: 'Delayed', Finish: 'Completed', Expire: 'Expired', Reject: 'Rejected', Cancel: 'Cancelled', Fulfill: 'Fulfilled', Discard: 'Discarded',
}
const PENDIENTES: Record<string, string[]> = { 'Lab orders': ['Pending', 'Requested', 'Delayed'], Prescriptions: ['Pending'], Referrals: ['Pending', 'Requested'], 'Clinical note': ['Completed', 'Discharged', 'Fulfilled'], [CONSENT_PLAN]: ['Pending', 'Requested'], [CONSENT_PROC]: ['Pending', 'Requested'] }

/* Los íconos del ⋮ de red.dev (lucide): pencil, send, power, package-check, clock, check-check, timer-off, circle-x, ban, trash-2. */
const ICONO: Record<AccionTarea, LucideIcon> = {
  Edit: Pencil, View: Eye, Sign: PenLine, Fulfill: CircleCheck, Discard: CircleX, Request: Send, Activate: Power, Deliver: PackageCheck, Delay: Clock, Finish: CheckCheck, Expire: TimerOff, Reject: CircleX, Cancel: Ban, Delete: Trash2,
}
const ETIQUETA: Partial<Record<AccionTarea, string>> = { Finish: 'Complete', Deliver: 'Delivered', Delay: 'Delayed' }

/* ── Estado de las tareas, fuera de React como el del encuentro (lib/encuentro): un cambio hecho en el Dashboard se ve
   en Clinical Mode y al revés. ── */
/* \`fuera\`: dejó de ser una tarea pendiente (sigue en su tabla de Clinical Mode con el estado nuevo). \`borrada\`: se
   eliminó (Delete) y no se ve en ningún lado. */
type Cambio = { firmas?: PendingTask['firmas']; state?: string; pdf?: boolean; fuera?: boolean; borrada?: boolean; updated?: string }
let cambios: Record<string, Cambio> = {}
const oyentes = new Set<() => void>()
const guardar = (id: string, c: Cambio | undefined) => {
  cambios = { ...cambios }
  if (c) cambios[id] = c
  else delete cambios[id]
  oyentes.forEach((f) => f())
}

export const tareaViva = <T extends PendingTask>(t: T): T & { fuera?: boolean; borrada?: boolean; updated?: string } => ({ ...t, ...(t.id ? cambios[t.id] : undefined) })

/** Para los almacenes que dependen del estado de las tareas (clinical/registros). */
export const suscribirTareas = (f: () => void) => { oyentes.add(f); return () => { oyentes.delete(f) } }
export const avisarTareas = () => oyentes.forEach((f) => f())


/** Las tareas con sus cambios; las que dejaron de estar pendientes salen de la lista (CON-2643, CA8). */
export function useTareasVivas(base: PendingTask[]) {
  const [, redibujar] = useState(0)
  useEffect(() => {
    const f = () => redibujar((n) => n + 1)
    oyentes.add(f)
    return () => { oyentes.delete(f) }
  }, [])
  return base.map(tareaViva).filter((t) => !t.fuera)
}

/** Vuelve todas las tareas a como estaban (Storybook y tests). */
export const reiniciarTareas = () => { cambios = {}; oyentes.forEach((f) => f()) }

const HOY = () => new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' })

/* El documento existe según el estado, como red.dev: la Lab order desde que se pide (CON-2584: cancelada desde Pending
   no tiene), la Prescription mientras está Active (CON-2287) y la Referral mientras está Requested (el código de
   red.dev: \`documentId: "REQUESTED" === status ? … : undefined\`). */
export const conPdf = (t: PendingTask, estado: string) =>
  t.kind === 'Prescriptions' ? estado === 'Active' : t.kind === 'Referrals' ? estado === 'Requested' : estado === 'Requested' || (estado !== 'Pending' && !!t.pdf)

/* Los avisos, con el texto de Jira ("The lab order has been successfully marked as Requested.", CON-2221). */
const HECHO: Partial<Record<AccionTarea, string>> = {
  Request: 'marked as Requested', Activate: 'marked as Active', Deliver: 'marked as Delivered', Delay: 'marked as Delayed',
  Finish: 'completed', Expire: 'marked as Expired', Reject: 'rejected', Cancel: 'canceled', Delete: 'deleted',
}
/* Lab order y Prescription avisan el estado como red.dev ("…successfully marked as Canceled."); Referral, la acción. */
const MARCADO: Partial<Record<AccionTarea, string>> = { Reject: 'marked as Rejected', Cancel: 'marked as Canceled' }

/** Aplica la acción ya confirmada: cambia el estado, el documento y si sigue pendiente, y avisa. */
export function aplicarAccion(t: PendingTask, accion: AccionTarea) {
  if (!t.id) return
  const id = t.id
  const antes = cambios[id]
  if (accion === 'Sign') { guardar(id, { ...antes, fuera: true }); aviso.ok('Clinical note signed.'); return }
  if (accion === 'Edit' || accion === 'View') return
  const viva = tareaViva(t)
  const nombre = nombreTarea(t).toLowerCase()
  if (accion === 'Delete') guardar(id, { ...antes, fuera: true, borrada: true })
  else {
    const estado = DESTINO[accion]!
    guardar(id, { ...antes, state: estado, pdf: conPdf(viva, estado), fuera: !PENDIENTES[t.kind]?.includes(estado), updated: HOY() })
  }
  /* Textos de CON-2248 y del consentimiento del caso (ConsentBlock). */
  if (accion === 'Fulfill') { aviso.ok('The encounter status has been updated to Fulfilled.'); return }
  if (accion === 'Discard') { aviso.ok('Consent discarded.'); return }
  const hecho = (t.kind !== 'Referrals' && MARCADO[accion]) || HECHO[accion]
  aviso.ok(\`The \${nombre} has been successfully \${hecho}.\`)
}

/** Una firma de un consentimiento: con todas, pasa a Accepted y deja de estar pendiente (CON-2927). */
export function firmarConsentimiento(t: PendingTask, rol: 'Patient' | 'Provider') {
  if (!t.id) return
  const firmas = { ...tareaViva(t).firmas, [rol]: HOY() }
  const listo = firmasQueFaltan({ kind: t.kind, firmas }).length === 0
  guardar(t.id, { ...cambios[t.id], firmas, state: listo ? 'Accepted' : 'Requested', fuera: listo, updated: HOY() })
  aviso.ok(\`Consent for \${t.person} signed as \${rol.toLowerCase()}.\`)
}

/* El PDF de la tarea (formato de red.dev, documentoTarea.ts) en una pestaña nueva. */
export function abrirPdf(t: PendingTask) {
  const alFallar = () => aviso.error("We couldn't open the PDF. Allow pop-ups for this site and try again.")
  /* Lab order, Prescription y Referral salen de las plantillas de PDF (src/pdfs); la Clinical note, del PDF de la tarea. */
  const hoja = esConsentimiento(t) ? hojaDeConsentimiento(tareaViva(t)) : hojaDeRegistro(tareaViva(t))
  if (hoja) abrirHoja(hoja, alFallar)
  else abrirDocumento(documentoTarea(t), alFallar)
}

type Pregunta = { t: PendingTask; accion: Exclude<AccionTarea, 'Edit' | 'View' | 'Sign'> }
type TextoPregunta = { title: string; texto: string }

/* Toda acción que cambia el estado pregunta antes, con el título y el texto de red.dev (recorridos del 2026-11-27 y 28)
   o de Jira cuando red.dev no lo tiene (CON-2356, CON-3436). Como red.dev, todas se contestan con Cancel / Confirm y el
   Confirm va en el azul de la marca, también en Reject, Cancel y Delete (Julián, 2026-11-28). */
const PREGUNTAS_CONSENTIMIENTO: Partial<Record<Pregunta['accion'], TextoPregunta>> = {
  Request: { title: 'Request consent', texto: 'Are you sure you want to mark this consent as Requested?' },
  Discard: { title: 'Discard consent', texto: 'Are you sure you want to discard this consent?' },
}
const PREGUNTAS: Record<string, Partial<Record<Pregunta['accion'], TextoPregunta>>> = {
  'Lab orders': {
    Request: { title: 'Request lab order', texto: 'Are you sure you want to mark this order as Requested? Once marked as Requested, you will no longer be able to edit this order.' },
    Deliver: { title: 'Deliver lab order', texto: 'Are you sure you want to mark this lab order as Delivered?' },
    Delay: { title: 'Delay lab order', texto: 'Are you sure you want to mark this lab order as Delayed?' },
    Reject: { title: 'Reject lab order', texto: 'Are you sure you want to mark this order as Rejected?' },
    Cancel: { title: 'Cancel lab order', texto: 'Are you sure you want to mark this lab order as Canceled?' },
    Delete: { title: 'Delete lab order', texto: 'Are you sure you want to delete this lab order? This action cannot be undone.' },
  },
  Prescriptions: {
    Activate: { title: 'Activate prescription', texto: 'Are you sure you want to mark this prescription as Active? Once marked as Active, you will no longer be able to edit this prescription.' },
    Expire: { title: 'Expire prescription', texto: 'Are you sure you want to mark this prescription as Expired?' },
    Cancel: { title: 'Cancel prescription', texto: 'Are you sure you want to mark this prescription as Canceled?' },
    Delete: { title: 'Delete prescription', texto: 'Are you sure you want to delete this prescription? This action cannot be undone.' },
  },
  Referrals: {
    Request: { title: 'Request referral', texto: 'Are you sure you want to mark this referral as Requested? Once marked as Requested, you will no longer be able to edit this referral.' },
    Finish: { title: 'Complete referral', texto: 'Are you sure you want to complete this referral?' },
    Reject: { title: 'Reject referral', texto: 'Are you sure you want to reject this referral?' },
    Cancel: { title: 'Cancel referral', texto: 'Are you sure you want to cancel this referral?' },
    Delete: { title: 'Delete referral', texto: 'Are you sure you want to delete this referral? This action cannot be undone.' },
  },
  'Clinical note': { Fulfill: { title: 'Fulfill encounter', texto: 'Are you sure you want to fulfill this encounter?' } },
  [CONSENT_PLAN]: PREGUNTAS_CONSENTIMIENTO,
  [CONSENT_PROC]: PREGUNTAS_CONSENTIMIENTO,
}

/** Lo que hace cada botón de la tarea y las preguntas que abre. \`paciente\` fuerza la ficha (Patient Dashboard);
 *  \`alAbrir\` corre antes de ir a Clinical Mode (el Dashboard deja el encuentro de ese paciente). */
export function useAccionesTarea({ paciente, alAbrir }: { paciente?: string; alAbrir?: (t: PendingTask) => void } = {}) {
  const navegar = useNavigate()
  const [pregunta, setPregunta] = useState<Pregunta | null>(null)
  /* El consentimiento abierto acá mismo; con \`firmar\`, directo en la firma del provider. */
  const [consent, setConsent] = useState<{ t: PendingTask; firmar: boolean } | null>(null)

  const abrir = (t: PendingTask) => {
    alAbrir?.(t)
    const ficha = paciente ?? t.patientId ?? 'john-smith'
    /* La Clinical Note abre su pantalla (Back to History, View PDF, Sign Clinical Note), como red.dev. */
    if (t.kind === 'Clinical note') { navegar(\`/patients/\${ficha}/clinical-note/\${t.id ?? ''}\`); return }
    const pestana = PESTANA_TAREA[t.kind] ?? 'Lab order'
    navegar(\`/patients/\${ficha}/clinical-mode?tab=\${encodeURIComponent(pestana)}\${t.id ? \`&task=\${t.id}\` : ''}\`)
  }

  const hacer = (t: PendingTask, accion: AccionUI) => {
    if (accion === 'PDF') abrirPdf(t)
    else if (esConsentimiento(t) && (accion === 'Edit' || accion === 'View' || accion === 'Sign')) setConsent({ t, firmar: accion === 'Sign' })
    else if (accion === 'Edit' || accion === 'View' || accion === 'Sign') abrir(t)
    else setPregunta({ t, accion })
  }

  const texto = pregunta && PREGUNTAS[pregunta.t.kind]?.[pregunta.accion]
  const dialogo: ReactNode = pregunta && texto ? (
    <ConfirmDialog
      title={texto.title} confirmLabel="Confirm" cancelLabel="Cancel" icon="warning"
      onCancel={() => setPregunta(null)}
      onConfirm={() => { aplicarAccion(pregunta.t, pregunta.accion); setPregunta(null) }}
    >
      <p>{texto.texto}</p>
    </ConfirmDialog>
  ) : consent ? (
    <ConsentPendiente
      task={tareaViva(consent.t)} firmar={consent.firmar} onClose={() => setConsent(null)} onPdf={() => abrirPdf(consent.t)}
      onFirmar={(rol) => { firmarConsentimiento(consent.t, rol); if (consent.firmar) setConsent(null) }}
    />
  ) : null

  return { hacer, dialogo }
}

/* Las acciones de un registro según su estado, como ítems de menú: las usan el ⋮ de Pending tasks, el de la ficha y el
   de las tablas de Clinical Mode. Ninguna pide un encuentro abierto (dashboard.md, 2026-11-27). */
type PropsMenu = {
  task: PendingTask; onAccion: (t: PendingTask, a: AccionUI) => void; sin?: AccionTarea[]
  /** Suma View PDF cuando el registro ya tiene documento (tablas de Clinical Mode, clinical-mode.md, 2026-12-22). */
  pdf?: boolean
  /** Pending tasks y Pending documents muestran sólo lo que el usuario puede hacer; el resto de la app, gris con el motivo. */
  acciones?: AccionTarea[]
}

/* Sin permiso de update, Edit sigue (abre la ficha de sólo lectura: canRead) y el resto queda gris con el motivo. */
const GRANT_UPDATE: Record<string, Grant> = { 'Lab orders': 'update.labOrder', Prescriptions: 'update.prescription', Referrals: 'update.referral' }
const VERBO: Partial<Record<AccionTarea, string>> = { Deliver: 'mark as delivered', Delay: 'mark as delayed', Finish: 'complete' }

/** El motivo por el que el usuario no puede hacer esa acción sobre el registro en la Location actual. */
export function motivoAccion(sede: string, t: PendingTask, a: AccionTarea) {
  const grant = GRANT_UPDATE[t.kind]
  if (!grant || a === 'Edit' || a === 'View') return undefined
  return motivoDe(canEn(sede, grant, \`You do not have permission to \${VERBO[a] ?? a.toLowerCase()} this \${nombreTarea(t).toLowerCase()}.\`))
}

export function ItemsTarea({ task, onAccion, sin = [], pdf, acciones: todas = accionesDe(task) }: PropsMenu) {
  const { sede } = useSede()
  const acciones = todas.filter((a) => !sin.includes(a))
  const items = acciones.map((a) => ({ label: etiquetaDe(a), icon: ICONO[a], onSelect: () => onAccion(task, a), motivo: motivoAccion(sede, task, a) }))
  /* View PDF, segundo: el acceso (Edit o View) va siempre primero. */
  if (pdf && task.pdf) items.splice(1, 0, { label: 'View PDF', icon: FileText, onSelect: () => onAccion(task, 'PDF'), motivo: undefined })
  return <RowActionsItems items={items} />
}

/** El ⋮ de un registro: no se dibuja si no tiene acciones. */
export function MenuTarea({ task, onAccion, sin = [], acciones = accionesDe(task) }: PropsMenu) {
  if (!acciones.some((a) => !sin.includes(a))) return null
  return (
    <RowActionsMenu label={\`\${nombreTarea(task)} for \${task.person}\`}>
      <ItemsTarea task={task} onAccion={onAccion} sin={sin} acciones={acciones} />
    </RowActionsMenu>
  )
}
`})))()}export{r as n,n as r,i as t};