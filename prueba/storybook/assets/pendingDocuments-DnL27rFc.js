import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { PendingTask } from '@/components/dashboard/PendingTaskCard'
import { enDias } from '@/lib/fechasRelativas'

/* Los consentimientos pedidos que esperan una firma: los únicos documentos de Pending documents (dashboard.md,
   2026-12-22). El del plan lo firman el paciente y el provider; el del procedimiento, sólo el paciente (red.dev,
   clinical-mode.md, 2026-11-29). */
export const CONSENT_PLAN = 'Consent – Treatment plan'
export const CONSENT_PROC = 'Consent – Procedures'
export const TIPOS_DOCUMENTO = [CONSENT_PLAN, CONSENT_PROC]
export const esConsentimiento = (t: Pick<PendingTask, 'kind'>) => TIPOS_DOCUMENTO.includes(t.kind)

const FIRMANTES: Record<string, ('Patient' | 'Provider')[]> = { [CONSENT_PLAN]: ['Patient', 'Provider'], [CONSENT_PROC]: ['Patient'] }
/** Las firmas que faltan. */
export const firmasQueFaltan = (t: Pick<PendingTask, 'kind' | 'firmas'>) => (FIRMANTES[t.kind] ?? []).filter((r) => !t.firmas?.[r])

/* \`vence\` y \`creado\` en días desde hoy; sin \`vence\`, no tiene fecha límite. */
type Ejemplo = { plan?: string; proc?: [codigo: string, nombre: string]; creado: number; vence?: number; firmo?: 'Patient' | 'Provider' }
const EJEMPLOS: Ejemplo[] = [
  { plan: 'Restorative Plan', creado: -12, vence: -5, firmo: 'Patient' },
  { proc: ['D2950', 'Core buildup, including any pins when required'], creado: -9, vence: -1 },
  { proc: ['D7140', 'Extraction – erupted tooth or exposed root (elevation and/or forceps removal)'], creado: -4, vence: 2 },
  { plan: 'Endodontic Treatment', creado: -3, vence: 5 },
  { plan: 'Bridge Option', creado: -2, vence: 14, firmo: 'Provider' },
  { proc: ['D2391', 'Resin-based composite – one surface, posterior'], creado: -8 },
]

type Persona = { name: string; provider: string }
/** \`n\` consentimientos pedidos, repartidos entre \`gente\`, con fechas contra \`base\`. */
export const consentimientos = (clave: string, n: number, base: Date, gente: Persona[]): PendingTask[] =>
  Array.from({ length: n }, (_, i) => {
    const e = EJEMPLOS[i % EJEMPLOS.length]!
    const p = gente[i % gente.length]!
    /* Cada vuelta corre las fechas dos días, para que no se repitan. */
    const corre = Math.floor(i / EJEMPLOS.length) * 2 * (i % 2 ? 1 : -1)
    const creado = e.creado - Math.abs(corre)
    return {
      id: \`\${clave}-consent-\${i + 1}\`, kind: e.plan ? CONSENT_PLAN : CONSENT_PROC, state: 'Requested',
      person: p.name, initials: p.name.split(' ').map((x) => x[0]).slice(0, 2).join('').toUpperCase(),
      patientId: p.name.toLowerCase().replace(/\\s+/g, '-'), provider: p.provider,
      register: enDias(base, creado), expiration: e.vence === undefined ? '' : enDias(base, e.vence + corre), pdf: true,
      consent: e.plan ? { nombre: e.plan } : { codigo: e.proc![0], nombre: e.proc![1] },
      firmas: e.firmo ? { [e.firmo]: enDias(base, creado + 1) } : {},
    }
  })

/** Los del paciente de la ficha. */
const DEL_PACIENTE = [{ name: 'John Smith', provider: 'Dr. Elena Martinez' }]
export const docsPendientes = (n: number) => consentimientos(\`paciente-\${n}\`, n, new Date(), DEL_PACIENTE)
export const DOCS_PENDIENTES: PendingTask[] = docsPendientes(EJEMPLOS.length)
`})))()}export{r as n,n as r,i as t};