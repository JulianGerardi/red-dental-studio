import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { completar, type Datos } from '@/pdfs/marco'
import { EJEMPLO_DISCUSION, FUENTE_FIRMA, PDFS, htmlDe } from '@/pdfs/plantillas'
import { areaDePdf, comunesPdf, conFechasEscritas } from '@/components/dashboard/documentoTarea'
import { dinero, filasDeVisitas, importe, totales, type FilaEstimacion } from '@/data/estimaciones'
import { DOCUMENTO_CONSENTIMIENTO, PACIENTE, type Caso, type Firma, type Procedimiento, type Rubrica } from '@/data/treatment-plan'

/* Los consentimientos de Treatment plan con las plantillas de src/pdfs: lo que se ve en la app es lo que se imprime
   (clinical-mode.md, 2026-11-29; pdfs.md, 2026-12-29). */

const hoja = (id: string) => htmlDe(PDFS.find((p) => p.id === id)!)
const ENVIADO = '09/23/2026 · 10:30 AM'

const firmado = (prefijo: 'patient' | 'provider', fecha?: string, rubrica?: Rubrica): Datos =>
  fecha ? { [\`\${prefijo}_signed_date\`]: fecha, [\`\${prefijo}_signature_image\`]: rubrica?.imagen ?? '' } : {}

/** La firma escrita: el nombre y su letra. */
const escrita = (prefijo: 'patient' | 'provider', firma?: Firma): Datos => ({ [\`\${prefijo}_signature_text\`]: firma?.nombre ?? '', [\`\${prefijo}_signature_font\`]: FUENTE_FIRMA })

/** El consentimiento de un procedimiento: la plantilla procedure-consent (CON-4337). Los textos llegan como el HTML del editor. */
export function hojaConsentimientoProcedimiento(p: Pick<Procedimiento, 'codigo' | 'nombre'> & Partial<Pick<Procedimiento, 'proveedor' | 'firmas' | 'rubricas' | 'pieza' | 'superficie' | 'ubicacion'>> & { /** Quién firma; por defecto, el paciente de la ficha. */ paciente?: string }) {
  const paciente = p.paciente ?? PACIENTE
  const area = areaDePdf(p)
  return completar(hoja('procedure-consent'), conFechasEscritas({
    ...comunesPdf(paciente, p.proveedor ?? 'Perez Martinez'),
    consent_title: DOCUMENTO_CONSENTIMIENTO.titulo, procedure_name: \`\${p.codigo} - \${p.nombre}\`, anatomic_area: area === '—' ? '' : area,
    appointment: '10/15/2026 · 9:00 AM', consent_date: ENVIADO,
    diagnoses: [{ code: 'K04.7', description: 'Periapical abscess without sinus' }],
    findings: [{ description: 'Extensive decay affecting tooth structure and surrounding tissue' }],
    nature_of_procedure: \`<p>\${DOCUMENTO_CONSENTIMIENTO.naturaleza}</p>\`,
    risks_and_complications: \`<ul>\${DOCUMENTO_CONSENTIMIENTO.riesgos.split('\\n').map((r) => \`<li>\${r}</li>\`).join('')}</ul>\`,
    patient_signer_name: p.firmas?.Patient ? paciente : '', patient_signer_label: 'Patient', patient_signature_text: p.rubricas?.Patient?.texto ?? paciente, patient_signature_font: FUENTE_FIRMA,
    ...firmado('patient', p.firmas?.Patient, p.rubricas?.Patient),
  }))
}

const porciones = (f?: FilaEstimacion): Datos => ({ insurance_portion: f ? dinero(f.seguro) : '—', patient_portion: f ? dinero(f.paciente) : '—' })

/** Aceptación o rechazo: el caso descartado lleva el Informed refusal (como red.dev). */
export const rechazaCaso = (c: Pick<Caso, 'estado'>) => c.estado === 'Discarded'
export const tituloConsentimientoCaso = (c: Pick<Caso, 'estado' | 'nombre'>) =>
  \`\${rechazaCaso(c) ? 'Informed Refusal of Dental Treatment' : 'Informed Consent for Dental Treatment'} – \${c.nombre}\`

/** El consentimiento del caso: el plan por visita, la estimación y las firmas que ya hay. La aceptación y el rechazo
    llevan las mismas variables (CON-4335, CON-4336). */
export function hojaConsentimientoCaso(caso: Caso, firmas: Firma[]) {
  const filas = filasDeVisitas(caso.visitas).flatMap((g) => g.filas)
  const t = totales(filas)
  const de = (rol: Firma['rol']) => firmas.find((f) => f.rol === rol && f.estado === 'Signed')
  return completar(hoja(rechazaCaso(caso) ? 'treatment-refusal' : 'treatment-acceptance'), conFechasEscritas({
    ...comunesPdf(firmas.find((f) => f.rol === 'Patient')?.nombre ?? PACIENTE, firmas.find((f) => f.rol === 'Provider')?.nombre ?? 'Perez Martinez'),
    case_name: caso.nombre, consent_date: ENVIADO, insurance_name: '', has_insurance_estimates: filas.length > 0, notes: '',
    /* El tipo de plan es la Treatment Plan Category del caso; las listas de Plan discussion son las del ejemplo. */
    ...EJEMPLO_DISCUSION,
    plan_type: caso.categoria ?? EJEMPLO_DISCUSION.plan_type,
    visits: caso.visitas.map((v, i) => ({
      visit_name: v.nombre, visit_fee: v.total,
      procedures: v.procedimientos.filter((p) => p.estado !== 'Removed').map((p) => ({
        phase: String(i + 1), code: p.codigo, description: p.nombre, anatomic_area: areaDePdf(p), fee: dinero(importe(p.fee)), ...porciones(filas.find((f) => f.id === p.id)), findings: [], diagnoses: [],
      })),
    })),
    case_total: dinero(t.cobrado), total_insurance_portion: dinero(t.seguro), deductible_applied: dinero(t.deducible),
    total_insurance_adjustments: dinero(t.ajuste), total_patient_portion: dinero(t.paciente),
    ...escrita('patient', de('Patient')), ...escrita('provider', de('Provider')),
    patient_signer_name: de('Patient')?.nombre ?? '', patient_signer_label: 'Patient',
    ...firmado('patient', de('Patient')?.fecha), ...firmado('provider', de('Provider')?.fecha),
  }))
}
`})))()}export{n,i as r,r as t};