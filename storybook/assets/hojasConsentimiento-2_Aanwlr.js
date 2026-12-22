import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { completar, type Datos } from '@/pdfs/marco'
import { COMUNES, EJEMPLO_DISCUSION, PDFS, htmlDe } from '@/pdfs/plantillas'
import { dinero, filasDeVisitas, importe, totales } from '@/data/estimaciones'
import { DOCUMENTO_CONSENTIMIENTO, PACIENTE, type Caso, type Firma, type Procedimiento, type Rubrica } from '@/data/treatment-plan'

/* Los consentimientos de Treatment plan con las plantillas de src/pdfs: lo que se ve en la app es lo que se imprime
   (clinical-mode.md, 2026-11-29). Fechas y datos del paciente de ejemplo, como tenía la hoja anterior. */

const hoja = (id: string) => htmlDe(PDFS.find((p) => p.id === id)!)
const PACIENTE_DATOS: Datos = { ...COMUNES, patient_name: PACIENTE, patient_birth_date: '04/02/1991', patient_id: '12345432' }
const ENVIADO = '09/23/2026 — 10:30 AM'
/* Las descripciones de tipo de plan que se vieron en red.dev (2026-11-29). */
const DESCRIPCION_TIPO: Record<string, string> = {
  'Definitive / Rehabilitation': 'Definitive restorative/rehabilitative care after disease is controlled; may include elective care.',
  Maintenance: 'Ongoing recall and preventive care after active treatment; monitor outcomes.',
}

const firmado = (prefijo: 'patient' | 'provider', fecha?: string, rubrica?: Rubrica): Datos =>
  fecha ? { [\`\${prefijo}_signed_date\`]: fecha, [\`\${prefijo}_signature_image\`]: rubrica?.imagen ?? '' } : {}

/** El consentimiento de un procedimiento: la plantilla procedure-consent. */
export function hojaConsentimientoProcedimiento(p: Pick<Procedimiento, 'codigo' | 'nombre'> & Partial<Pick<Procedimiento, 'proveedor' | 'firmas' | 'rubricas'>> & { /** Quién firma; por defecto, el paciente de la ficha. */ paciente?: string }) {
  const proveedor = p.proveedor ?? 'Perez Martinez'
  return completar(hoja('procedure-consent'), {
    ...PACIENTE_DATOS, ...(p.paciente && { patient_name: p.paciente }), provider_name: proveedor,
    consent_title: \`\${DOCUMENTO_CONSENTIMIENTO.titulo} – \${p.nombre}\`, procedure_name: \`\${p.codigo} · \${p.nombre}\`,
    appointment: '10/15/2026 · 9:00 AM', sent_date: ENVIADO,
    diagnosis: 'Non-restorable tooth with recurrent infection.',
    clinical_findings: 'Extensive decay affecting tooth structure and surrounding tissue.',
    nature_of_procedure: DOCUMENTO_CONSENTIMIENTO.naturaleza,
    risks: DOCUMENTO_CONSENTIMIENTO.riesgos.split('\\n').filter(Boolean).map((text) => ({ text })),
    ...firmado('patient', p.firmas?.Patient, p.rubricas?.Patient),
    ...firmado('provider', p.firmas?.Provider, p.rubricas?.Provider),
  })
}

/** Aceptación o rechazo: el caso descartado lleva el Informed refusal (como red.dev). */
export const rechazaCaso = (c: Pick<Caso, 'estado'>) => c.estado === 'Discarded'
export const tituloConsentimientoCaso = (c: Pick<Caso, 'estado' | 'nombre'>) =>
  \`\${rechazaCaso(c) ? 'Informed Refusal of Dental Treatment' : 'Informed Consent for Dental Treatment'} – \${c.nombre}\`

/** El consentimiento del caso: el plan por visita, la estimación y las firmas que ya hay. */
export function hojaConsentimientoCaso(caso: Caso, firmas: Firma[]) {
  const t = totales(filasDeVisitas(caso.visitas).flatMap((g) => g.filas))
  const de = (rol: Firma['rol']) => firmas.find((f) => f.rol === rol && f.estado === 'Signed')
  return completar(hoja(rechazaCaso(caso) ? 'treatment-refusal' : 'treatment-acceptance'), {
    ...PACIENTE_DATOS, patient_name: firmas.find((f) => f.rol === 'Patient')?.nombre ?? PACIENTE,
    provider_name: firmas.find((f) => f.rol === 'Provider')?.nombre ?? 'Perez Martinez',
    case_name: caso.nombre, plan_date: caso.creado, sent_date: ENVIADO,
    /* El tipo de plan es la Treatment Plan Category del caso; las listas de Plan discussion son las del ejemplo. */
    ...EJEMPLO_DISCUSION,
    plan_type: caso.categoria ?? EJEMPLO_DISCUSION.plan_type,
    plan_type_description: DESCRIPCION_TIPO[caso.categoria ?? EJEMPLO_DISCUSION.plan_type] ?? '',
    visits: caso.visitas.map((v, i) => ({
      visit_name: v.nombre, visit_fee: v.total,
      procedures: v.procedimientos.filter((p) => p.estado !== 'Removed').map((p) => ({
        phase: String(i + 1), code: p.codigo, description: p.nombre, anatomic_area: p.pieza || '-', fee: dinero(importe(p.fee)), findings: [], diagnoses: [],
      })),
    })),
    case_total: dinero(t.cobrado), total_insurance_portion: dinero(t.seguro), deductible_applied: dinero(t.deducible),
    total_insurance_adjustments: dinero(t.ajuste), total_patient_portion: dinero(t.paciente),
    ...firmado('patient', de('Patient')?.fecha), ...firmado('provider', de('Provider')?.fecha),
  })
}
`})))()}export{n,i as r,r as t};