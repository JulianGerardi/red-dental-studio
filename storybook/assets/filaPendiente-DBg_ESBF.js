import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { PillTone } from '@/components/ui/pill'
import { resumenDe } from '@/components/clinical/registros'
import { tituloConsentimiento } from '@/components/clinical/ConsentPendiente'
import { esConsentimiento, firmasQueFaltan } from '@/data/pendingDocuments'
import { diasHasta } from '@/lib/fechasRelativas'
import type { PendingTask } from './PendingTaskCard'
import { TONO_ESTADO, nombreTarea } from './tareas'

/* Qué dice cada fila de Pending task y Pending documents según su entidad. Una sola estructura para las dos (Julián,
   2026-12-22): título con su estado y aviso, chips, meta y tiempo en dos líneas. Ver dashboard.md (2026-12-22). */

export const URGENCIAS = ['Overdue', 'Due this week', 'Later'] as const
export type Urgencia = (typeof URGENCIAS)[number]

/** Rojo desde esta cantidad de días antes de vencer. Umbral por confirmar. */
const DIAS_EN_ROJO = 3

/* La nota de un encuentro cerrado pasa sola a Fulfilled a las 48 h (CON-1700, CON-3127): nunca queda vencida. */
export const alDia = (t: PendingTask, hoy: Date): PendingTask =>
  t.kind === 'Clinical note' && t.state !== 'Fulfilled' && (diasHasta(t.expiration, hoy) ?? 0) < 0 ? { ...t, state: 'Fulfilled' } : t

/* La Referral no tiene fecha límite, y la nota ya Fulfilled tampoco: cuentan desde que se crearon. */
const vence = (t: PendingTask) => (t.kind === 'Referrals' || (t.kind === 'Clinical note' && t.state === 'Fulfilled') ? '' : t.expiration)

export function urgenciaDe(t: PendingTask, hoy: Date): Urgencia {
  const d = diasHasta(vence(t), hoy)
  return d === null || d > 6 ? 'Later' : d < 0 ? 'Overdue' : 'Due this week'
}

/** Los más atrasados primero: las que no tienen fecha límite, por antigüedad, y después por vencimiento (CON-2641, CA4). */
export function porUrgencia(hoy: Date) {
  const peso = (t: PendingTask) => { const d = diasHasta(vence(t), hoy); return d === null ? [0, diasHasta(t.register, hoy) ?? 0] as const : [1, d] as const }
  return (a: PendingTask, b: PendingTask) => {
    const [x, y] = [peso(a), peso(b)]
    return x[0] - y[0] || x[1] - y[1] || a.person.localeCompare(b.person)
  }
}

const dias = (n: number) => \`\${n} day\${n === 1 ? '' : 's'}\`

function tiempoDe(t: PendingTask, hoy: Date) {
  const limite = vence(t)
  const d = diasHasta(limite, hoy)
  if (d === null) return { linea1: \`Pending \${dias(Math.max(0, -(diasHasta(t.register, hoy) ?? 0)))}\`, linea2: \`Since \${t.register}\`, rojo: false }
  return {
    linea1: d < 0 ? \`Overdue \${dias(-d)}\` : d === 0 ? 'Due today' : \`Due in \${dias(d)}\`,
    linea2: \`\${t.kind === 'Clinical note' ? 'Auto-fulfills' : 'Due'} \${limite}\`,
    rojo: d <= DIAS_EN_ROJO,
  }
}

const TONO_NOTA: Record<string, PillTone> = { Completed: 'info', Discharged: 'neutral', Fulfilled: 'success' }
const faltan = (roles: string[]) => (roles.length ? \`Missing: \${roles.map((r) => r.toLowerCase()).join(' and ')} \${roles.length > 1 ? 'signatures' : 'signature'}\` : undefined)

export type FilaPendiente = {
  titulo: string
  estado: { texto: string; tono: PillTone }
  aviso?: { texto: string; tono: PillTone }
  chips: string[]
  /** Qué son los chips, para "+N" ("Show 2 more procedures"). */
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
      meta: unir(t.state === 'Fulfilled' ? faltan(['Provider']) : \`Ended \${t.register}\`), faltaFirma: t.state === 'Fulfilled',
    }
  }
  const estado = { texto: t.state, tono: TONO_ESTADO[t.state] ?? 'neutral' }
  if (esConsentimiento(t)) return { titulo: tituloConsentimiento(t), estado, chips: [], chipsDe: '', meta: unir(faltan(firmasQueFaltan(t))), faltaFirma: firmasQueFaltan(t).length > 0, tiempo }
  const r = resumenDe(t)
  return {
    titulo: [nombreTarea(t), [r.con, r.especialidad].filter(Boolean).join(', ')].filter(Boolean).join(' · '),
    estado,
    aviso: r.asap ? { texto: 'ASAP', tono: 'warning' } : r.controlada ? { texto: 'Controlled', tono: 'neutral' } : undefined,
    chips: r.chips, chipsDe: t.kind === 'Prescriptions' ? 'medications' : 'procedures',
    meta: unir(t.kind === 'Referrals' ? undefined : \`Registered \${t.register}\`),
    tiempo,
  }
}
`})))()}export{n,i as r,r as t};