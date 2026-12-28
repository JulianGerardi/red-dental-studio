import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { PendingTask } from '@/components/dashboard/PendingTaskCard'
import { enDias } from '@/lib/fechasRelativas'

/* Los consentimientos en Pending o que esperan una firma: los únicos documentos de Pending documents (CON-4321;
   patient-dashboard.md, 2026-12-28). Los dos los firman el paciente y el provider. */
export const CONSENT_PLAN = 'Consent – Treatment plan'
export const CONSENT_PROC = 'Consent – Procedures'
export const TIPOS_DOCUMENTO = [CONSENT_PLAN, CONSENT_PROC]
export const esConsentimiento = (t: Pick<PendingTask, 'kind'>) => TIPOS_DOCUMENTO.includes(t.kind)

export const FIRMANTES = ['Patient', 'Provider'] as const
/** Las firmas que le faltan a un consentimiento. */
export const firmasQueFaltan = (t: Pick<PendingTask, 'kind' | 'firmas'>) => (esConsentimiento(t) ? FIRMANTES.filter((r) => !t.firmas?.[r]) : [])

/* \`vence\` y \`creado\` en días desde hoy; sin \`vence\`, no tiene fecha límite. \`borrador\`: en Pending, todavía sin documento. */
type Ejemplo = { plan?: string; proc?: [codigo: string, nombre: string]; creado: number; vence?: number; firmo?: 'Patient' | 'Provider'; borrador?: boolean }
const EJEMPLOS: Ejemplo[] = [
  { plan: 'Restorative Plan', creado: -12, vence: -5, firmo: 'Patient' },
  { proc: ['D2950', 'Core buildup, including any pins when required'], creado: -9, vence: -1 },
  { proc: ['D7140', 'Extraction – erupted tooth or exposed root (elevation and/or forceps removal)'], creado: -4, vence: 2, firmo: 'Provider' },
  { plan: 'Endodontic Treatment', creado: -3 },
  { plan: 'Bridge Option', creado: -2, vence: 14, firmo: 'Provider' },
  { proc: ['D2391', 'Resin-based composite – one surface, posterior'], creado: -8 },
  { plan: 'Crown Option', creado: -1, borrador: true },
]

/** \`n\` consentimientos del paciente de la ficha, con fechas contra hoy. */
export const docsPendientes = (n: number): PendingTask[] => {
  const base = new Date()
  return Array.from({ length: n }, (_, i) => {
    const e = EJEMPLOS[i % EJEMPLOS.length]!
    /* Cada vuelta corre las fechas dos días, para que no se repitan. */
    const corre = Math.floor(i / EJEMPLOS.length) * 2 * (i % 2 ? 1 : -1)
    const creado = e.creado - Math.abs(corre)
    return {
      id: \`paciente-\${n}-consent-\${i + 1}\`, kind: e.plan ? CONSENT_PLAN : CONSENT_PROC, state: e.borrador ? 'Pending' : 'Requested',
      person: 'John Smith', initials: 'JS', patientId: 'john-smith', provider: 'Dr. Elena Martinez',
      register: enDias(base, creado), expiration: e.vence === undefined ? '' : enDias(base, e.vence + corre), pdf: !e.borrador,
      consent: e.plan ? { nombre: e.plan } : { codigo: e.proc![0], nombre: e.proc![1] },
      firmas: e.firmo ? { [e.firmo]: enDias(base, creado + 1) } : {},
    }
  })
}
export const DOCS_PENDIENTES: PendingTask[] = docsPendientes(EJEMPLOS.length)
`})))()}export{r as n,n as r,i as t};