import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { PillTone } from '@/components/ui/pill'
import { resumenDe } from '@/components/clinical/registros'
import { tituloConsentimiento } from '@/components/clinical/ConsentPendiente'
import { esConsentimiento, firmasQueFaltan } from '@/data/pendingDocuments'
import { diasHasta } from '@/lib/fechasRelativas'
import type { PendingTask } from './PendingTaskCard'
import { TONO_ESTADO, nombreTarea } from './tareas'

/* Qué dice cada fila de Pending tasks y Pending documents según su entidad, en qué orden van y cómo se acotan por tiempo
   (CON-4321, CON-4323). Ver dashboard.md (2026-12-28). */

const POR_LIMITE = ['Overdue', 'Due this week', 'Later']
const POR_ESPERA = ['Up to 2 days', '3–7 days', 'Over 7 days']
/** Rojo desde esta cantidad de días antes de vencer (CON-4321). */
const DIAS_EN_ROJO = 3

/* La Referral y la nota no tienen fecha límite: cuentan desde que se creó una y desde que terminó el encuentro de la otra. */
const sinLimite = (kind: string) => kind === 'Referrals' || kind === 'Clinical note'
const limiteDe = (t: PendingTask, hoy: Date) => (sinLimite(t.kind) ? null : diasHasta(t.expiration, hoy))
const esperaDe = (t: PendingTask, hoy: Date) => Math.max(0, -(diasHasta(t.register, hoy) ?? 0))

/* Un encuentro Completed pasa solo a Fulfilled 48 h después del final de ese día: \`expiration\` es el último día en Completed. */
export const alDia = (t: PendingTask, hoy: Date): PendingTask =>
  t.kind === 'Clinical note' && t.state === 'Completed' && (diasHasta(t.expiration, hoy) ?? 0) < 0 ? { ...t, state: 'Fulfilled' } : t

/** Los rangos del filtro de tiempo de cada tipo, con el rótulo que los presenta. */
export const rangosDe = (kind: string) => (sinLimite(kind) ? { rotulo: 'Pending since', rangos: POR_ESPERA } : { rotulo: undefined, rangos: POR_LIMITE })

export function rangoDe(t: PendingTask, hoy: Date) {
  if (sinLimite(t.kind)) { const n = esperaDe(t, hoy); return POR_ESPERA[n <= 2 ? 0 : n <= 7 ? 1 : 2]! }
  const d = limiteDe(t, hoy)
  return POR_LIMITE[d === null || d > 6 ? 2 : d < 0 ? 0 : 1]!
}

/** Las ASAP primero; después, por fecha límite, y las que no tienen, de la más antigua a la más reciente. */
export function porPrioridad(lista: PendingTask[], hoy: Date) {
  const asap = (t: PendingTask) => (t.kind === 'Lab orders' || t.kind === 'Referrals') && !!resumenDe(t).asap
  return lista
    .map((t) => { const d = limiteDe(t, hoy); return { t, peso: [asap(t) ? 0 : 1, d === null ? 1 : 0, d ?? -esperaDe(t, hoy)] as const } })
    .sort((a, b) => a.peso[0] - b.peso[0] || a.peso[1] - b.peso[1] || a.peso[2] - b.peso[2] || a.t.person.localeCompare(b.t.person))
    .map(({ t }) => t)
}

const dias = (n: number) => \`\${n} day\${n === 1 ? '' : 's'}\`

function tiempoDe(t: PendingTask, hoy: Date) {
  const d = limiteDe(t, hoy)
  if (d === null) { const n = esperaDe(t, hoy); return { linea1: \`Pending \${n ? dias(n) : 'today'}\`, linea2: \`Since \${t.register}\`, rojo: false } }
  return { linea1: d < 0 ? \`Overdue \${dias(-d)}\` : d === 0 ? 'Due today' : \`Due in \${dias(d)}\`, linea2: \`Due \${t.expiration}\`, rojo: d <= DIAS_EN_ROJO }
}

const TONO_NOTA: Record<string, PillTone> = { Completed: 'success', Discharged: 'neutral', Fulfilled: 'success' }
const faltan = (roles: string[]) => (roles.length ? \`Missing: \${roles.map((r) => r.toLowerCase()).join(' and ')} \${roles.length > 1 ? 'signatures' : 'signature'}\` : undefined)

export type FilaPendiente = {
  titulo: string
  estado: { texto: string; tono: PillTone }
  aviso?: { texto: string; tono: PillTone }
  chips: string[]
  /** Qué son los chips: el encabezado del popover ("Procedures · 3"). */
  chipsDe: string
  meta: string
  /** Al documento le falta una firma: su ícono lleva el punto rojo. */
  faltaFirma?: boolean
  tiempo: { linea1: string; linea2: string; rojo: boolean }
}

export function filaDe(t: PendingTask, hoy: Date, conPaciente: boolean): FilaPendiente {
  const tiempo = tiempoDe(t, hoy)
  const unir = (...partes: (string | undefined)[]) => [conPaciente ? t.person : undefined, t.provider, ...partes].filter(Boolean).join(' · ')
  if (t.kind === 'Clinical note') {
    return {
      titulo: 'Clinical note', estado: { texto: \`Encounter \${t.state.toLowerCase()}\`, tono: TONO_NOTA[t.state] ?? 'neutral' }, chips: [], chipsDe: '', tiempo,
      meta: unir(), faltaFirma: t.state === 'Fulfilled',
    }
  }
  const estado = { texto: t.state, tono: TONO_ESTADO[t.state] ?? 'neutral' }
  if (esConsentimiento(t)) return { titulo: tituloConsentimiento(t), estado, chips: [], chipsDe: '', meta: unir(faltan(firmasQueFaltan(t))), faltaFirma: firmasQueFaltan(t).length > 0, tiempo }
  const r = resumenDe(t)
  return {
    titulo: [nombreTarea(t), [r.con, r.especialidad].filter(Boolean).join(', ')].filter(Boolean).join(' · '),
    estado,
    aviso: r.asap ? { texto: 'ASAP', tono: 'danger' } : r.controlada ? { texto: 'Controlled', tono: 'neutral' } : undefined,
    chips: r.chips, chipsDe: t.kind === 'Prescriptions' ? 'Medications' : 'Procedures',
    meta: unir(t.kind === 'Referrals' ? undefined : \`Registered \${t.register}\`),
    tiempo,
  }
}
`})))()}export{n,i as r,r as t};