import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`/* Los PDFs que genera la plataforma. Salen de CON-4115 (los documentos de la ficha del paciente: consentimientos,
   treatment plans, lab orders, recetas, referrals y exámenes), de la Clinical note de Pending tasks y de CON-2923 (los
   consentimientos de aceptación y de rechazo del caso). \`origen\`: 'app' es la hoja que ya muestra la app (mismo
   contenido), 'propuesta' la armamos con los campos de Jira y espera el ok. Detalle en
   design-reference/figma/modulos/pdfs.md. */
import clinicalNote from './html/clinical-note.ts'
import labOrder from './html/lab-order.ts'
import prescription from './html/prescription.ts'
import procedureConsent from './html/procedure-consent.ts'
import referral from './html/referral.ts'
import treatmentAcceptance from './html/treatment-acceptance.ts'
import treatmentProposal from './html/treatment-proposal.ts'
import treatmentRefusal from './html/treatment-refusal.ts'
import { armarHoja, type Datos, type Firma, type Hoja } from './marco.ts'

export type Categoria = 'Clinical records' | 'Orders' | 'Treatment & consent'
export type Origen = 'app' | 'propuesta'

export interface Pdf {
  id: string
  categoria: Categoria
  nombre: string
  /** Cuándo se genera y desde dónde se abre. */
  cuando: string
  /** Quién lo firma; sin firmas, quién lo recibe. */
  firma: string
  origen: Origen
  /** Qué partes se completaron porque no vienen de la app ni de Jira. */
  completado?: string[]
  /** Qué cambió en la plantilla, lo último primero: [fecha ISO, qué]. Lo lee el backend en pdfs.json. Ver pdfs.md. */
  cambios: [string, string][]
  /** Historia de este documento (épica CON-4327) y las historias de la app que lo generan. */
  historia: string
  jira: string[]
  /** Las plantillas de Abril (2026-12-21) vienen como HTML y se usan tal cual; \`hoja\` queda para las que no pasó. */
  html?: string
  hoja?: Hoja
  /** Los datos de ejemplo, específicos de este documento (los comunes van en COMUNES). */
  ejemplo: Datos
  /** Más casos de ejemplo: qué cambia en cada uno respecto de \`ejemplo\`, que en la vista previa se llama \`base\`. */
  otrosEjemplos?: { base: string; casos: { nombre: string; datos: Datos }[] }
}

/** \`urgency_text\`, con las frases que definen CON-4331 y CON-4333. */
export const urgenciaLab = (asap: boolean) => (asap ? 'This lab order is urgent (ASAP).' : '')
export const urgenciaReferral = (asap: boolean, obligatoria: boolean) =>
  asap || obligatoria ? \`This referral is \${[asap && 'urgent (ASAP)', obligatoria && 'mandatory to continue treatment'].filter(Boolean).join(' and ')}.\` : ''
/** La letra de la firma escrita hasta que esté la lista de fuentes a elegir (CON-4335, a validar con desarrollo). */
export const FUENTE_FIRMA = 'Georgia'

/* Lo que todos los documentos llevan: membrete de la clínica y datos del paciente. La clínica es la de la app
   (data/clinica.ts) y el paciente, John Smith de la ficha. */
export const COMUNES: Datos = {
  account_logo: '',
  account_initials: 'RD',
  location_npi: '1234567890',
  location_name: 'Red Dental Studio',
  location_address: '120 W 57th St, Suite 8, New York, NY 10019',
  location_phone: '(212) 555-0187',
  patient_name: 'John Smith',
  patient_birth_date: 'January 28, 1999',
  patient_number: '12345432',
  patient_gender: 'Male',
  patient_id: '12345432',
  patient_phone: '(555) 234-5678',
  patient_email: 'john.smith@email.com',
  patient_address: '742 Evergreen Terrace, Apt 222, New York, NY 10001',
  provider_name: 'Elena Martinez',
  provider_full_name: 'Elena Martinez, DDS',
  provider_license: 'DDS-123456',
  provider_npi: '1098765432',
  provider_dea: 'AM1234563',
  provider_email: 'emartinez@confidentally.com',
}

const PROVIDER: Firma = { rol: 'Provider', prefijo: 'provider' }
const FIRMADO_PROVIDER = { provider_signed_date: 'November 25, 2026 · 10:42 AM', provider_signature_image: '' }
/* Quién firma por el paciente (CON-4335): el nombre, el rol y el nombre escrito con la fuente elegida. */
const FIRMA_PACIENTE = { patient_signer_name: 'John Smith', patient_signer_label: 'Patient', patient_signature_text: 'John Smith', patient_signature_font: FUENTE_FIRMA }
const FIRMA_TUTOR = { patient_signer_name: 'Maria Smith', patient_signer_label: 'Legal guardian', patient_signature_text: 'Maria Smith', patient_signature_font: FUENTE_FIRMA }
const FIRMADO_PACIENTE = { patient_signed_date: 'November 25, 2026 · 10:38 AM', patient_signature_image: '' }

/* El caso del ejemplo (Restorative plan), con un procedimiento de cada tipo de área (CON-4334, CON-4335) y los importes que
   calcula Estimate details (data/estimaciones): cubre 100 % en D0-D1, 80 % en D2-D4 y 50 % en el resto; $50 de deducible. */
const proc = (phase: string, code: string, description: string, anatomic_area: string, [fee, insurance_portion, patient_portion]: string[], finding?: string, diagnosis?: [string, string]) => ({
  phase, code, description, anatomic_area, fee, insurance_portion, patient_portion,
  findings: finding ? [{ description: finding }] : [], diagnoses: diagnosis ? [{ code: diagnosis[0], description: diagnosis[1] }] : [],
})
type VisitaPdf = { visit_name: string; visit_fee: string; procedures: ReturnType<typeof proc>[] }
const VISITAS: VisitaPdf[] = [
  { visit_name: 'Visit 1', visit_fee: '$550.00', procedures: [
    proc('1', 'D0210', 'Intraoral, comprehensive series of radiographic images', 'Full mouth', ['$130.00', '$117.00', '$0.00']),
    proc('1', 'D4341', 'Periodontal scaling and root planing, four or more teeth per quadrant', 'Upper right quadrant', ['$240.00', '$123.20', '$80.80'], 'Periodontal pockets', ['K05.312', 'Chronic periodontitis, localized, moderate']),
    proc('1', 'D4342', 'Periodontal scaling and root planing, one to three teeth per quadrant', '18, 19', ['$180.00', '$122.40', '$30.60'], 'Periodontal pockets', ['K05.312', 'Chronic periodontitis, localized, moderate']),
  ] },
  { visit_name: 'Visit 2', visit_fee: '$1,280.00', procedures: [
    proc('1', 'D3330', 'Endodontic therapy, molar tooth', '19', ['$1,100.00', '$748.00', '$187.00'], 'Periapical radiolucency', ['K04.5', 'Chronic apical periodontitis']),
    proc('1', 'D2391', 'Resin-based composite, one surface, posterior', '30 · Occlusal', ['$180.00', '$122.40', '$30.60'], 'Deep caries', ['K02.52', 'Dental caries penetrating into dentin']),
  ] },
  { visit_name: 'Visit 3', visit_fee: '$1,750.00', procedures: [
    proc('2', 'D2740', 'Crown, porcelain/ceramic', '19', ['$1,250.00', '$850.00', '$212.50'], 'Deep caries', ['K02.52', 'Dental caries penetrating into dentin']),
    proc('2', 'D9944', 'Occlusal guard, hard appliance, full arch', 'Maxillary arch', ['$500.00', '$212.50', '$212.50'], 'Occlusal wear', ['K03.0', 'Excessive attrition of teeth']),
  ] },
]
const NOTAS_CASO = 'Patient prefers morning appointments. Start with tooth 19 before the crown.'
/* El caso rechazado, también con un procedimiento de cada tipo de área (CON-4336). */
const VISITAS_RECHAZO: VisitaPdf[] = [VISITAS[0]!,
  { visit_name: 'Visit 2', visit_fee: '$430.00', procedures: [
    proc('1', 'D7140', 'Extraction, erupted tooth', '19', ['$250.00', '$106.25', '$106.25'], 'Periapical radiolucency', ['K04.5', 'Chronic apical periodontitis']),
    VISITAS[1]!.procedures[1]!,
  ] },
  { visit_name: 'Visit 3', visit_fee: '$2,600.00', procedures: [
    proc('2', 'D6010', 'Implant body, endosteal', '19', ['$2,100.00', '$892.50', '$892.50']),
    VISITAS[2]!.procedures[1]!,
  ] },
]
/* El caso con estimaciones del seguro y el mismo sin seguro (CON-4334, CON-4335, CON-4336). */
const CON_SEGURO: Datos = {
  insurance_name: 'Delta Dental PPO', has_insurance_estimates: true, visits: VISITAS,
  case_total: '$3,580.00', total_insurance_portion: '$2,295.50', deductible_applied: '$50.00', total_insurance_adjustments: '$530.50', total_patient_portion: '$754.00',
}
const RECHAZO_CON_SEGURO: Datos = {
  insurance_name: 'Delta Dental PPO', has_insurance_estimates: true, visits: VISITAS_RECHAZO,
  case_total: '$3,580.00', total_insurance_portion: '$1,696.25', deductible_applied: '$50.00', total_insurance_adjustments: '$530.50', total_patient_portion: '$1,353.25',
}
const sinSeguro = (visitas: VisitaPdf[]): Datos => ({
  insurance_name: '', has_insurance_estimates: false, total_insurance_portion: '', deductible_applied: '', total_insurance_adjustments: '', total_patient_portion: '',
  visits: visitas.map((v) => ({ ...v, procedures: v.procedures.map((p) => Object.fromEntries(Object.entries(p).filter(([k]) => !/_portion$/.test(k))) as Datos) })),
})

/* Ejemplo: el tipo Definitive / Rehabilitation de red.dev. */
const textos = (xs: string[]) => xs.map((text) => ({ text }))
export const EJEMPLO_DISCUSION = {
  plan_type: 'Definitive / Rehabilitation',
  benefits: textos(['Assessment of condition and risks.', 'Aim to improve treatment predictability and long-term stability.', 'Align care with patient goals, timeline, and budget.', 'Management of disease burden.', 'Dental risk reduction.']),
  risks: textos(['Diagnostic uncertainty; findings may change sequencing or recommendations.', 'Treatment plan may need modification based on response to therapy or new information.', 'Staged treatment requires multiple visits and time commitment.', 'No guarantee of outcomes; may require retreatment or different approach.', 'Plan-level consent covers overall treatment approach; specific procedures and their risks/benefits will be reviewed separately if recommended.']),
  alternatives: textos(['Palliative care / temporization only.', 'Different sequencing or phased approach.', 'Referral to specialist.', 'No treatment.', 'Different restorative options/materials (direct vs indirect; fixed vs removable).']),
  indications: textos(['After stabilization/disease control, definitive restorative care may be recommended to restore function and/or esthetics.', 'Need to coordinate sequencing across conditions to optimize stability and reduce the chance of rework or retreatment.']),
  consequences: textos(['Irreversible progression of disease.', 'Loss of currently available treatment options.', 'Worsening treatment conditions.']),
}
function consentimientoCaso(tipo: 'acceptance' | 'refusal'): Pdf {
  const acepta = tipo === 'acceptance'
  return {
    id: acepta ? 'treatment-acceptance' : 'treatment-refusal',
    categoria: 'Treatment & consent',
    nombre: acepta ? 'Treatment acceptance consent' : 'Informed refusal',
    cuando: acepta
      ? 'Generated and sent when every case of the treatment plan has a decision; one for the accepted case. Opens from the consent card of the case.'
      : 'Generated and sent with the acceptance consent; one for each discarded case. Opens from the consent card of the case.',
    firma: 'The patient (or legal guardian) and the provider.',
    origen: 'app',
    completado: ['Section order and titles in the style of our PDFs'],
    cambios: [
      ...(acepta ? [] : [['2026-12-30', 'As in CON-4336: the sample case has one procedure of each kind of area (Tooth/area)'] as [string, string]]),
      ['2026-12-30', acepta
        ? 'As in CON-4335: “Patient affirmations” is now “Patient acknowledgment”; the sample case has one procedure of each kind of area (Tooth/area)'
        : 'As in CON-4336: title “Dental Treatment Plan Refusal”; same structure, variables and signatures as the acceptance (Refusal date is consent_date); third box “I have read this document and had my questions answered.”; the HIPAA sentence is gone. Removed: plan_date, plan_type_description, patient_signer_relationship and has_benefits, has_risks, has_alternatives, has_indications, has_consequences'],
      ...(acepta ? [['2026-12-30', 'As in CON-4335: Plan details with Consent date (consent_date, replaces plan_date), Case name and Insurance; Insurance and Patient by procedure when has_insurance_estimates is true, and the visit subtotal; Estimate and Notes sections; Plan conditions grouped under one title. Signatures: patient_signer_name with patient_signer_label (replaces patient_signer_relationship), and the typed name with its font (patient_signature_text, patient_signature_font, provider_signature_text, provider_signature_font); provider_name → provider_full_name. Removed: plan_type_description and has_benefits, has_risks, has_alternatives, has_indications, has_consequences. The list of signature fonts is pending'] as [string, string]] : []),
      ['2026-12-29', 'Header variables renamed as backend defined in CON-4327: practice_name, practice_phone, practice_npi → location_name, location_phone, location_npi; practice_logo, practice_initials → account_logo, account_initials'],
      ['2026-12-21', acepta
        ? 'Template as Abril left it: standard header, “Patient affirmations” (the boxes are checked when the patient signs), “I personally discussed” attestation, guardian name and relationship on the signature, signatures with the time'
        : 'Own title and introduction; the estimate shows only procedures and the total; Plan modification, Changes in goals or preferences, Partial treatment / withdrawal, Patient responsibilities and Provider discretion and safety removed; Declination text corrected; attestation adapted; the HIPAA sentence loose at the end'],
      ['2026-11-29', 'Rebuilt like the red.dev "Dental Treatment Plan & Informed Consent": plan type, summary by visit (CDT procedure, Tooth/area, Finding, Diagnosis, Phase, Fee), estimate, plan discussion by plan type, the plan conditions, affirmations, ' + (acepta ? 'authorization and consent' : 'declination / informed refusal') + ' and provider attestation. The app opens it from the consent card'],
      ['2026-11-28', 'Header like red.dev: the clinic on the left; on the right, who issues it in bold and one “Label: value” line per field (replaces the three-column summary)'],
      ['2026-11-27', 'Findings and diagnoses under each procedure' + (acepta ? '; amounts like the treatment plan' : '')],
      ['2026-11-27', 'Section titles in blue, without numbers or boxes'],
      ['2026-11-25', 'First version'],
    ],
    historia: acepta ? 'CON-4335' : 'CON-4336',
    jira: acepta ? ['CON-2923', 'CON-2715', 'CON-3571', 'CON-2204', 'CON-4115'] : ['CON-2923', 'CON-2716', 'CON-2204', 'CON-4115'],
    html: acepta ? treatmentAcceptance : treatmentRefusal,
    ejemplo: {
      ...EJEMPLO_DISCUSION, consent_date: 'November 25, 2026 · 10:30 AM',
      case_name: acepta ? 'Restorative plan' : 'Extraction and implant',
      notes: acepta ? NOTAS_CASO : 'Patient prefers to keep tooth 19 and chose the restorative plan.',
      ...(acepta ? CON_SEGURO : RECHAZO_CON_SEGURO),
      ...FIRMA_PACIENTE, provider_signature_text: String(COMUNES.provider_name), provider_signature_font: FUENTE_FIRMA,
      ...FIRMADO_PACIENTE, ...FIRMADO_PROVIDER,
    },
    otrosEjemplos: { base: 'With insurance', casos: [{ nombre: 'No insurance', datos: sinSeguro(acepta ? VISITAS : VISITAS_RECHAZO) }, { nombre: 'Legal guardian', datos: FIRMA_TUTOR }] },
  }
}

export const PDFS: Pdf[] = [
  {
    id: 'clinical-note',
    categoria: 'Clinical records',
    nombre: 'Clinical note',
    cuando: 'Generate Clinical Note in Clinical Mode (as many times as needed until it is signed), or on its own when the encounter closes after 48 hours. View PDF in Patient Summary (the eye of each encounter), Pending tasks and patient documents; Download in Patient Summary.',
    firma: 'Only the provider: name and date. Addenda are signed by their author.',
    origen: 'app',
    completado: [
      'Sections, texts and order from the clinical notes of red.dev (Patient Summary, 2026-11-28): Medical History; Exams with Review of Systems, Vital Signs, Physical, Extraoral and Intraoral; Prescription; Lab Order; Additional Notes and the provider',
      'Dental Assessment, Radiographic and Periodontal exams, Treatment Plan, Operative Report, Workflows, Referral and the encounter questionnaires: from Jira (CON-2975, CON-3081, CON-3605, CON-3668); not in the red.dev notes we saw',
      'Addenda (CON-2730), after the signature',
    ],
    cambios: [
      ['2026-12-30', 'Document titles in title case, section titles in sentence case: “Dental Clinical Note” in the heading, footer and page title'],
      ['2026-12-30', 'Section titles and labels in sentence case, as in CON-4331 (Medical history, Vital signs, Treatment plan, Consent summary…). Variables do not change'],
      ['2026-12-29', 'Header variables renamed as backend defined in CON-4327: practice_name, practice_phone, practice_npi → location_name, location_phone, location_npi; practice_logo, practice_initials → account_logo, account_initials'],
      ['2026-12-21', 'Standard header (logo, clinic, location address, phone and NPI on the left; Patient, Date of birth, Patient ID and Gender on the right), the title as the document heading, and a “… details” section in two columns. Dates as text, signatures with the time, empty lists and sections hidden, “—” in empty table cells. Provider credentials: license. Provider signature only.'],
      ['2026-12-19', 'US Letter. Tables for Dental Assessment (Finding, Area, Notes) and Radiographic (Finding, Area, Details, Notes); Tooth Mobility and Furcation Involvement in the periodontal exam (new: has_mobility, mobility, has_furcation, furcation); out-of-range vitals marked per row (new: out_of_range in vitals; removed: out_of_range_values); Referral shows Status and reads “Referral to …” (new: status). The example now has every section on'],
      ['2026-11-28', 'Content of the red.dev clinical notes: Exams with Review of Systems (table), Vital Signs (table), Physical, Extraoral and Intraoral Examination; Prescription, Lab Order and Referral in singular with the red.dev texts. New variables: has_ros, ros, vitals, has_physical, physical, has_extraoral, extraoral_findings, has_intraoral, intraoral_findings, documents_sent, case, expected_return, tooth. Removed: exams, height_in, weight_lb'],
      ['2026-11-28', 'Header like red.dev: the clinic on the left; on the right, who issues it in bold and one “Label: value” line per field (replaces the three-column summary)'],
      ['2026-11-27', 'Complete note from the reconstruction spec: Vital Signs, Medical History, Exams, Consent Summary, Operative Report, Workflows, orders and addenda after the signature; strict omission (a section without activity does not print)'],
      ['2026-11-27', 'Section titles in blue, without numbers or boxes'],
      ['2026-11-25', 'First version'],
    ],
    historia: 'CON-4328',
    jira: ['CON-2975', 'CON-3081', 'CON-3605', 'CON-3668', 'CON-2727', 'CON-2728', 'CON-2730', 'CON-2731', 'CON-2816', 'CON-2617', 'CON-1619', 'CON-2055', 'CON-2191', 'CON-2615', 'CON-2614', 'CON-2616', 'CON-2620', 'CON-2621', 'CON-2937', 'CON-2641', 'CON-2643', 'CON-4115'],
    html: clinicalNote,
    /* El ejemplo es la nota más completa de red.dev que pasó Julián (2026-11-28), con el paciente de la ficha. */
    ejemplo: {
      visit_date: 'August 20, 2026', visit_time: '02:34 PM to 03:20 PM',
      auto_generated: false,
      past_medical_conditions: [{ name: 'Diabetes mellitus type 1', status: 'Chronic', start_date: 'June 2, 2026', notes: 'Controlled with insulin.' }],
      current_medications: [
        { name: 'Clonazepam', dose: '2', unit: 'mg', frequency: 'as needed', status: 'Suspended', start_date: 'June 2, 2026', notes: '' },
        { name: 'Ibuprofen', dose: '400', unit: 'mg', frequency: 'as needed', status: 'Suspended', start_date: 'July 2, 2026', notes: '' },
      ],
      known_allergies: [
        { allergen: 'sulfa drugs', start_date: 'May 11, 2026', notes: '', reactions: [{ category: 'Anaphylactic', symptom: 'Difficulty Breathing' }], severity: 'Moderate' },
        { allergen: 'lidocaine', start_date: 'June 2, 2026', notes: '', reactions: [{ category: 'Anaphylactic', symptom: 'Difficulty Breathing' }, { category: 'Anaphylactic', symptom: 'Dizziness or Fainting' }], severity: 'Moderate' },
      ],
      past_surgeries: [{ name: 'Hip replacement', date: 'December 1, 2025' }],
      encounter_questionnaires: [{ name: 'Chief Complaint', narrative: 'The patient reports severe pain on the lower left side for three days, worse with cold and when biting.' }],
      has_history_questionnaires: true, has_encounter_questionnaires: true, has_medical_history: true, has_past_medical_conditions: true, has_current_medications: true, has_known_allergies: true, no_known_allergies: false, has_past_surgeries: true,
      history_questionnaires: [
        { name: 'Dental and Oral Health History', completed_at: 'August 20, 2026 at 2:30 PM', narrative: 'The individual reports having a regular dentist. They are not currently receiving dental treatment from another dentist or dental office.' },
        { name: 'Family History', completed_at: 'August 20, 2026 at 2:31 PM', narrative: 'The mother is alive. The mother has diabetes. The father is not alive. The father had hypertension.' },
        { name: 'Social History', completed_at: 'August 20, 2026 at 2:31 PM', narrative: 'The individual reports no use of tobacco or nicotine products. They report consuming alcohol 2 to 4 times per month, and on a typical drinking day they have 1 or 2 drinks. No information about drug use was provided.' },
      ],
      has_exams: true,
      has_ros: true,
      ros: [{ system: 'General', negative: '-', positive: 'Abnormal weight gain (since the last visit)' }],
      has_vitals: true,
      vitals: [
        { measurement: 'Height', value: '68 in' }, { measurement: 'Weight', value: '187 lbs' }, { measurement: 'BMI', value: '28.4' },
        { measurement: 'Blood pressure', value: '148/92 mmHg', out_of_range: true }, { measurement: 'Heart rate', value: '78 bpm' },
        { measurement: 'Respiratory rate', value: '16 rpm' }, { measurement: 'Temperature', value: '99.1 °F' }, { measurement: 'Oxygen saturation', value: '98%' },
      ],
      vitals_notes: 'The patient reports pain of 7/10 on #19; blood pressure rechecked after five minutes of rest.',
      has_physical: true,
      physical: [
        { area: 'General Appearance', positive: true, term: 'generally unwell', note: 'tired, poor sleep' },
        { area: 'Neck', positive: false, term: 'tenderness of neck', note: '' },
      ],
      has_extraoral: true,
      extraoral_findings: [
        { finding: 'Atrophy (morphologic abnormality)', location: 'Left Eye', details: 'quantity: solitary; symmetry: unilateral; size: small (e.g., 0.5 cm); shape: round; borders: well demarcated' },
        { finding: 'Abscess (morphologic abnormality)', location: 'Right Temple Area', details: 'symmetry: bilateral' },
      ],
      has_intraoral: true,
      intraoral_findings: [{ finding: 'Abscess (morphologic abnormality)', location: 'Soft Palate', details: 'size: large (e.g., >2 cm)' }],
      /* Escenario completo (Abril, 2026-12-19): todas las secciones prendidas, con datos coherentes entre sí (#19: caries, radiolucidez, movilidad, plan, laboratorio). */
      dental_assessment: true, dental_assessment_date: 'August 20, 2026', dental_assessment_no_findings: false, dental_assessment_reviewed: false, dental_assessment_review_note: '',
      dental_assessment_findings: [{ finding: 'Deep caries', location: '#19 (O, D)', details: '', note: 'Extent: deep' }, { finding: 'Erosion of teeth', location: '#11 (M, I, D)', details: '', note: '' }],
      radiographic_exams: [{ exam_date: 'August 20, 2026', no_findings: false, has_findings: true, reviewed: false, review_note: '', findings: [
        { finding: 'Periapical radiolucency', location: '#19', details: 'Distal root', note: 'Consistent with chronic apical periodontitis' },
        { finding: 'Apical granuloma', location: '#14', details: '', note: '' },
      ] }],
      periodontal_exams: [{ exam_date: 'August 20, 2026', reviewed: false, new_charting: true,
        has_mobility: true, mobility: [{ tooth: '2', grade: 'Grade I' }, { tooth: '19', grade: 'Grade II' }],
        has_furcation: true, furcation: [{ tooth: '1', surface: 'mesiobuccal', grade: 'Grade II' }, { tooth: '3', surface: 'buccal', grade: 'Grade III' }, { tooth: '14', surface: 'mesiobuccal', grade: 'Grade I' }],
        has_probing_depths: true, probing_depths: [{ tooth: '3', surface: 'DB', value: '5' }, { tooth: '19', surface: 'D', value: '6' }],
        has_gingival_margin: true, has_recession: true, recession: [{ tooth: '5', surface: 'B', value: '2' }], has_overgrowth: false, overgrowth: [],
        has_bleeding: true, bleeding: [{ tooth: '3', surface: 'DB' }, { tooth: '19', surface: 'D' }],
        has_suppuration: true, suppuration: [{ tooth: '19', surface: 'D' }] }],
      has_treatment_plan: true, has_treatment_cases: true,
      treatment_cases: [{ name: 'Restorative plan', case_type: 'Definitive / Rehabilitation', recommended: true, total: '$2,430.00', decision: 'Accepted', visits: [
        { visit_name: 'Visit 1', visit_cost: '$1,180.00', procedures: [{ code: 'D3330', description: 'Endodontic therapy, molar tooth', anatomic_area: '#19' }] },
        { visit_name: 'Visit 2', visit_cost: '$1,250.00', procedures: [{ code: 'D2740', description: 'Crown – porcelain/ceramic', anatomic_area: '#19' }] },
      ] }],
      consent_presented: true, has_accepted_consents: true, accepted_consents: [{ consent_name: 'Informed Consent for Dental Treatment', plan_name: 'Restorative plan' }],
      has_procedures: true, procedures: [{ code: 'D0140', description: 'Limited oral evaluation – problem focused', location: '', status: 'completed' }, { code: 'D3330', description: 'Endodontic therapy, molar tooth', location: '#19', status: 'in progress' }],
      has_workflows: true, workflows: [{ workflow_name: 'Local anesthesia', narrative: 'Inferior alveolar nerve block with 1.8 ml of 4% articaine with epinephrine 1:100,000. Lidocaine was avoided because of the reported allergy.' }],
      has_prescriptions: true,
      prescriptions: [{ documents_sent: 'No', indications: '', medications: [{ drug: 'Amoxicillin', strength: '500 mg', dose: '1 capsule', frequency: 'every 8 hours', duration: '7 days', dosage_form: 'capsule' }] }],
      has_lab_orders: true,
      lab_orders: [{ laboratory: 'Olivos Laboratory', work_requested: 'Full-contour zirconia crown, shade A2.', case: 'Restorative plan', special_instructions: 'Send the try-in before final glazing.', documents_sent: 'No', expected_return: '2026-09-09', lab_treatments: [{ description: 'Crown – porcelain/ceramic', tooth: '19' }] }],
      has_referrals: true, referrals: [{ referral: 'Dr. Mark Bennett', specialties: 'Periodontics', notes: 'Please evaluate the furcation involvement on #1, #3 and #14.', documents_sent: 'No', status: 'requested', referral_procedures: [{ description: 'Periodontal evaluation', tooth: '' }] }],
      clinical_notes_html: '<p>Patient responsibilities were discussed including but not limited to daily care, use/misuse, regular maintenance appointments, and routine examination of underlying oral tissues.</p><p>The patient was discharged to return home in satisfactory condition.</p>',
      ...FIRMADO_PROVIDER,
      provider_signed_date: 'August 20, 2026 · 11:05 AM',
      has_addenda: true,
      addenda: [{ author: 'Elena Martinez', created_at: 'August 21, 2026 at 8:40 AM', text: 'Patient called: the abscess drained and pain went down. Keep the follow-up visit.', signed_date: 'August 21, 2026' }],
    },
  },
  {
    id: 'periodontal-exam',
    categoria: 'Clinical records',
    nombre: 'Periodontal exam',
    cuando: 'Download from the patient documents once the periodontal exam is saved.',
    firma: 'The provider who did the exam.',
    origen: 'propuesta',
    completado: ['The whole layout: no PDF of this exam exists yet', 'Columns from the Periodontal chart (Miller class, PD, CAL, BOP)'],
    cambios: [
      ['2026-12-29', 'Header variables renamed as backend defined in CON-4327: practice_name, practice_phone, practice_npi → location_name, location_phone, location_npi; practice_logo, practice_initials → account_logo, account_initials. The “Location” field is gone: the header already shows it'],
      ['2026-11-28', 'Header like red.dev: the clinic on the left; on the right, who issues it in bold and one “Label: value” line per field (replaces the three-column summary)'],
      ['2026-11-27', 'Section titles in blue, without numbers or boxes'],
      ['2026-11-25', 'First version'],
    ],
    historia: 'CON-4329',
    jira: ['CON-1122', 'CON-1418', 'CON-1428', 'CON-4115'],
    hoja: {
      tipo: 'Periodontal exam',
      titulo: '{{patient_name}}',
      encabezado: { nombre: '{{provider_name}}', datos: [['Exam date', '{{exam_date}}']] },
      secciones: [
        { titulo: 'Periodontal chart', bloques: [
          { tipo: 'tabla', lista: 'teeth', vacio: 'No teeth charted.', columnas: [
            { titulo: 'Tooth', valor: '{{tooth}}', ancho: '9%' }, { titulo: 'Mobility', valor: '{{mobility}}' },
            { titulo: 'Buccal PD', valor: '{{buccal_pd}}' }, { titulo: 'Buccal CAL', valor: '{{buccal_cal}}' }, { titulo: 'Buccal BOP', valor: '{{buccal_bop}}' },
            { titulo: 'Lingual PD', valor: '{{lingual_pd}}' }, { titulo: 'Lingual CAL', valor: '{{lingual_cal}}' }, { titulo: 'Lingual BOP', valor: '{{lingual_bop}}' },
          ] },
          { tipo: 'nota', texto: 'PD: probing depth and CAL: clinical attachment level, in mm (distal, mid, mesial). BOP: sites that bled on probing. Missing teeth are not charted.' },
        ] },
        { titulo: 'Findings', bloques: [{ tipo: 'tabla', lista: 'findings', vacio: 'No findings recorded.', columnas: [
          { titulo: 'Tooth', valor: '{{tooth}}', ancho: '9%' }, { titulo: 'Finding', valor: '{{finding}}', ancho: '36%' }, { titulo: 'Notes', valor: '{{notes}}' },
        ] }] },
        { titulo: 'Notes', bloques: [{ tipo: 'texto', texto: '{{exam_notes}}{{^exam_notes}}No notes.{{/exam_notes}}' }] },
      ],
      firmas: [PROVIDER],
      pie: 'Periodontal exam',
    },
    ejemplo: {
      exam_date: 'November 25, 2026',
      teeth: [
        { tooth: '2', mobility: 'Class I', buccal_pd: '4 3 5', buccal_cal: '5 3 6', buccal_bop: 'D, M', lingual_pd: '3 3 4', lingual_cal: '3 3 4', lingual_bop: '—' },
        { tooth: '3', mobility: '—', buccal_pd: '3 2 3', buccal_cal: '3 2 3', buccal_bop: '—', lingual_pd: '3 2 3', lingual_cal: '3 2 3', lingual_bop: '—' },
        { tooth: '14', mobility: '—', buccal_pd: '5 4 6', buccal_cal: '6 4 7', buccal_bop: 'D, Mid, M', lingual_pd: '4 3 4', lingual_cal: '4 3 4', lingual_bop: 'M' },
        { tooth: '19', mobility: 'Class II', buccal_pd: '6 5 6', buccal_cal: '7 6 7', buccal_bop: 'D, M', lingual_pd: '5 4 5', lingual_cal: '6 4 6', lingual_bop: 'D' },
        { tooth: '30', mobility: '—', buccal_pd: '3 2 3', buccal_cal: '3 2 3', buccal_bop: '—', lingual_pd: '2 2 3', lingual_cal: '2 2 3', lingual_bop: '—' },
      ],
      findings: [
        { tooth: '14', finding: 'Localized chronic periodontitis', notes: 'Bleeding on probing on three buccal sites.' },
        { tooth: '19', finding: 'Furcation involvement, grade II', notes: 'Re-evaluate after scaling and root planing.' },
      ],
      exam_notes: 'Recommend scaling and root planing in the upper left and lower left quadrants. Re-evaluation in 6 weeks.',
      ...FIRMADO_PROVIDER,
    },
  },
  {
    id: 'radiographic-exam',
    categoria: 'Clinical records',
    nombre: 'Radiographic exam',
    cuando: 'Download from the patient documents once the radiographic exam is saved.',
    firma: 'The provider who read the images.',
    origen: 'propuesta',
    completado: ['The whole layout: no PDF of this exam exists yet'],
    cambios: [
      ['2026-12-29', 'Header variables renamed as backend defined in CON-4327: practice_name, practice_phone, practice_npi → location_name, location_phone, location_npi; practice_logo, practice_initials → account_logo, account_initials'],
      ['2026-11-28', 'Header like red.dev: the clinic on the left; on the right, who issues it in bold and one “Label: value” line per field (replaces the three-column summary)'],
      ['2026-11-27', 'Section titles in blue, without numbers or boxes'],
      ['2026-11-25', 'First version'],
    ],
    historia: 'CON-4330',
    jira: ['CON-1649', 'CON-1657', 'CON-1658', 'CON-4115'],
    hoja: {
      tipo: 'Radiographic exam',
      titulo: '{{patient_name}}',
      encabezado: { nombre: '{{provider_name}}', datos: [['Exam date', '{{exam_date}}'], ['Images', '{{image_count}}']] },
      secciones: [
        { titulo: 'Images', bloques: [{ tipo: 'imagenes', lista: 'images', imagen: '{{image_url}}', titulo: '{{name}}', detalle: '{{taken_date}} · Teeth {{teeth}}', vacio: 'No images in this exam.' }] },
        { titulo: 'Findings', bloques: [{ tipo: 'tabla', lista: 'findings', vacio: 'No findings recorded.', columnas: [
          { titulo: 'Tooth', valor: '{{tooth}}', ancho: '9%' }, { titulo: 'Finding', valor: '{{finding}}', ancho: '36%' }, { titulo: 'Notes', valor: '{{notes}}' },
        ] }] },
        { titulo: 'Notes', bloques: [{ tipo: 'texto', texto: '{{exam_notes}}{{^exam_notes}}No notes.{{/exam_notes}}' }] },
      ],
      firmas: [PROVIDER],
      pie: 'Radiographic exam',
    },
    ejemplo: {
      exam_date: 'November 25, 2026',
      image_count: '2',
      images: [
        { image_url: '{{assets_url}}/sample-panoramic.jpg', name: 'Panoramic', taken_date: 'November 25, 2026', teeth: 'All' },
        { image_url: '{{assets_url}}/sample-periapical.jpg', name: 'Periapical', taken_date: 'November 25, 2026', teeth: '18, 19, 20' },
      ],
      findings: [{ tooth: '19', finding: 'Periapical radiolucency', notes: 'Consistent with chronic apical periodontitis. Refer for endodontic evaluation.' }],
      exam_notes: '',
      ...FIRMADO_PROVIDER,
    },
  },
  {
    id: 'lab-order',
    categoria: 'Orders',
    nombre: 'Lab order',
    cuando: 'When the lab order changes to Requested; the document icon in the lab orders table, in the lab order and in Pending tasks.',
    firma: 'Not signed. It goes to the receiving laboratory.',
    origen: 'app',
    completado: ['Same data and order as the red.dev document; attachments also go as annexes, one page each'],
    cambios: [
      ['2026-12-30', 'The colors of the teeth drawing are written inside the SVG, so that WeasyPrint prints them too (it came out black)'],
      ['2026-12-30', 'As in CON-4331: the title is “Lab Order” (heading, footer, page title and annexes). New sample: urgent, without special instructions'],
      ['2026-12-30', 'As in CON-4331: created_at → issued_date (the label is still Date); the urgency sentence (urgency_text) goes in Order details, below the provider; section titles in sentence case'],
      ['2026-12-29', 'Variables renamed as backend asked (CON-4331): practice_name, practice_phone, practice_npi → location_name, location_phone, location_npi; practice_logo, practice_initials → account_logo, account_initials; created_date → created_at; work_request → work_requested (body, @page footer and on-screen footer). “Expiration date” label is now “Requested return date” (the variable is still expiration_date). urgency_text carries the whole sentence: “This lab order is urgent (ASAP).”'],
      ['2026-12-21', 'Standard header (logo, clinic, location address, phone and NPI on the left; Patient, Date of birth, Patient ID and Gender on the right), the title as the document heading, and a “… details” section in two columns. Dates as text, signatures with the time, empty lists and sections hidden, “—” in empty table cells. Provider credentials: NPI and license. No signatures.'],
      ['2026-11-28', 'Everything in the red.dev document, in its order: Lab Order ID, Patient Phone, Email and Expiration Date in the header; Patient Information, Receiving Laboratory, Provider Information, Dental Work Request, Teeth & Surface Specifications (the red.dev arches: Permanent, Primary or Mixed), Special Instructions and Documents Uploaded. New: has_teeth, special_instructions, has_documents, dentition = Mixed'],
      ['2026-11-27', 'Attachments as annexes, one page each (annex_label, name, file_type, is_image, file_url)'],
      ['2026-11-27', 'Section titles in blue, without numbers or boxes'],
      ['2026-11-25', 'First version'],
    ],
    historia: 'CON-4331',
    jira: ['CON-2215', 'CON-2220', 'CON-2584', 'CON-2643', 'CON-4115'],
    html: labOrder,
    ejemplo: {
      lab_order_id: '019d699e-935f-7ee6-9945-46a1628442d0', issued_date: 'November 25, 2026', urgency_text: urgenciaLab(true),
            expiration_date: 'December 9, 2026',
      lab_name: 'Olivos Laboratory', lab_phone: '(212) 555-0142', lab_email: 'orders@olivoslab.com', lab_address: '410 Park Ave, Suite 3, New York, NY 10022',
      work_requested: 'Zirconia bridge, three units, shade B1.',
      dentition: 'Permanent',
      has_teeth: true,
      teeth: [{ tooth: '19', surfaces: '' }, { tooth: '20', surfaces: 'O' }, { tooth: '21', surfaces: 'M, D' }],
      special_instructions: 'Send the try-in before final glazing.',
      has_documents: true,
      attachments: [
        { annex_label: 'A', name: 'Shade_photo_19.jpg', file_type: 'Image', file_size: '185 KB', has_file: true, is_image: true, file_url: '{{assets_url}}/sample-periapical.jpg' },
      ],
    },
    otrosEjemplos: { base: 'With instructions', casos: [{ nombre: 'No instructions', datos: { special_instructions: '' } }] },
  },
  {
    id: 'prescription',
    categoria: 'Orders',
    nombre: 'Prescription',
    cuando: 'PDF icon of an Active prescription (Pending tasks, Clinical Mode, patient documents).',
    firma: 'Not signed. It shows “Prescribed by” and the provider.',
    origen: 'app',
    completado: ['Directions sentence and the generic / controlled lines, from the red.dev PDF; the fields are the same as New prescription (CON-2230)'],
    cambios: [
      ['2026-12-29', 'Header variables renamed as backend defined in CON-4327: practice_name, practice_phone, practice_npi → location_name, location_phone, location_npi; practice_logo, practice_initials → account_logo, account_initials. As in CON-4332: additional_indications → indications, refills → refill, generic_substitution → allow_generic; new brand_name, in parentheses after the drug name when there is one'],
      ['2026-12-21', 'Standard header (logo, clinic, location address, phone and NPI on the left; Patient, Date of birth, Patient ID and Gender on the right), the title as the document heading, and a “… details” section in two columns. Dates as text, signatures with the time, empty lists and sections hidden, “—” in empty table cells. Medications as a table; provider NPI and license, plus DEA only with a controlled substance. No signatures.'],
      ['2026-11-28', 'Prescription ID back (eight characters, as red.dev), Valid From and Patient Information; header like red.dev. The app opens this template from the prescription (Clinical Mode, Pending tasks): it is now the same as the app'],
      ['2026-11-27', 'Medications without boxes, like the rest of the sections'],
      ['2026-11-27', 'Section titles in blue, without numbers or boxes'],
      ['2026-11-25', 'First version'],
    ],
    historia: 'CON-4332',
    jira: ['CON-2230', 'CON-2287', 'CON-3034', 'CON-2212', 'CON-2354', 'CON-4115'],
    html: prescription,
    ejemplo: {
      has_controlled: false, prescription_id: '019E8941', issued_date: 'November 25, 2026', expiration_date: 'May 25, 2027',
      medications: [
        { drug_name: 'Amoxicillin', brand_name: 'Amoxil', strength: '500 mg', dosage_form: 'Capsule', dose: '1 capsule', route: 'oral', frequency: 'every 8 hours', duration: '7 days', quantity: '21', refill: '0', allow_generic: 'Allowed', controlled_substance: 'No' },
        { drug_name: 'Ibuprofen', brand_name: '', strength: '400 mg', dosage_form: 'Tablet', dose: '1 tablet', route: 'oral', frequency: 'every 6 hours', duration: '3 days', quantity: '12', refill: '0', allow_generic: 'Allowed', controlled_substance: 'No' },
      ],
      indications: 'Take after meals. Stop ibuprofen if stomach pain appears.',
    },
  },
  {
    id: 'referral',
    categoria: 'Orders',
    nombre: 'Referral',
    cuando: 'While the referral is Requested; the document icon in the referrals table, in the referral and in Pending tasks.',
    firma: 'Not signed. It goes to the referred contact.',
    origen: 'app',
    completado: ['Layout: there is no Referral PDF in red.dev to compare; built like the Lab order and Prescription ones', 'Fields from New Referral (CON-2322) and the provider type and specialty (CON-3128)', 'Findings and diagnoses of each procedure (CON-2616)', 'Attachments as annexes, one page each'],
    cambios: [
      ['2026-12-30', 'Approved by Abril: it is no longer a proposal'],
      ['2026-12-30', 'As in CON-4333: Tooth/area follows one rule in every document (tooth with its surfaces, teeth separated by commas, or the name of the area); the sample has one procedure of each kind'],
      ['2026-12-30', 'Section titles in sentence case, as in CON-4331: Referred provider, Documents uploaded'],
      ['2026-12-30', 'As in CON-4333: created_date → issued_date; the urgency sentence (urgency_text) goes in Referral details; Referred Provider without Provider type (contact_type) and each line only when it has a value; Procedures to refer only when there are procedures; the signature styles are gone. Two sample cases: sample_data and other_samples'],
      ['2026-12-29', 'Header variables renamed as backend defined in CON-4327: practice_name, practice_phone, practice_npi → location_name, location_phone, location_npi; practice_logo, practice_initials → account_logo, account_initials'],
      ['2026-12-21', 'Standard header (logo, clinic, location address, phone and NPI on the left; Patient, Date of birth, Patient ID and Gender on the right), the title as the document heading, and a “… details” section in two columns. Dates as text, signatures with the time, empty lists and sections hidden, “—” in empty table cells. New sections Referred Provider, Procedures to refer and Referral note; provider NPI and license. No signatures.'],
      ['2026-11-28', 'Sections in the order of the red.dev documents: Patient Information, Referred Provider (with phone, email and address), Provider Information, Procedures to refer, Referral note (only with text) and Documents Uploaded. The app opens this template from the referral'],
      ['2026-11-27', 'Findings and diagnoses of each procedure (CON-2616); attachments as annexes, one page each'],
      ['2026-11-27', 'Section titles in blue, without numbers or boxes'],
      ['2026-11-25', 'First version'],
    ],
    historia: 'CON-4333',
    jira: ['CON-2322', 'CON-3033', 'CON-3128', 'CON-2616', 'CON-2321', 'CON-2323', 'CON-4115'],
    html: referral,
    ejemplo: {
      urgency_text: urgenciaReferral(true, true), issued_date: 'November 25, 2026',
      contact_name: 'Dr. Mark Bennett', contact_specialty: 'Periodontics',
      contact_phone: '+1 646 5550110', contact_email: 'mbennett@gumcare.com', contact_address: '120 W 57th St, 8, New York, 10019, NY, US',
      procedures: [
        { code: 'D4355', description: 'Full mouth debridement', anatomic_area: 'Full mouth', findings: [], diagnoses: [] },
        { code: 'D4341', description: 'Periodontal scaling and root planing, four or more teeth per quadrant', anatomic_area: 'Upper right quadrant', findings: [{ description: 'Periodontal pockets' }], diagnoses: [{ code: 'K05.312', description: 'Chronic periodontitis, localized, moderate' }] },
        { code: 'D4342', description: 'Periodontal scaling and root planing, one to three teeth per quadrant', anatomic_area: '18, 19', findings: [{ description: 'Periodontal pockets' }], diagnoses: [{ code: 'K05.312', description: 'Chronic periodontitis, localized, moderate' }] },
        { code: 'D4381', description: 'Localized delivery of antimicrobial agents, per tooth', anatomic_area: '19 · Distal', findings: [{ description: 'Bleeding on probing' }], diagnoses: [] },
        { code: 'D9944', description: 'Occlusal guard, hard appliance, full arch', anatomic_area: 'Maxillary arch', findings: [{ description: 'Occlusal wear' }], diagnoses: [{ code: 'K03.0', description: 'Excessive attrition of teeth' }] },
      ],
      referral_note: 'Please evaluate the periodontal pockets on the upper right quadrant and #18-19 before we place the crown on #19.',
      has_documents: true,
      attachments: [
        { annex_label: 'A', name: 'Periapical_19.jpg', file_type: 'Image', file_size: '185 KB', has_file: true, is_image: true, file_url: '{{assets_url}}/sample-periapical.jpg' },
        { annex_label: 'B', name: 'Radiographic report.pdf', file_type: 'PDF', file_size: '412 KB', has_file: true, is_image: false, file_url: '' },
      ],
    },
    otrosEjemplos: {
      base: 'Urgent',
      casos: [{ nombre: 'Not urgent, no specialty', datos: { urgency_text: '', contact_name: 'Hudson Dental Imaging', contact_specialty: '', contact_email: 'frontdesk@hudsondentalimaging.com' } }],
    },
  },
  {
    id: 'treatment-proposal',
    categoria: 'Treatment & consent',
    nombre: 'Treatment plan proposal',
    cuando: 'When the case is presented to the patient; download from the treatment plan and patient documents.',
    firma: 'Not signed. The patient accepts it with the treatment acceptance consent.',
    origen: 'app',
    completado: ['Template as Abril left it (2026-12-21), with the changes of CON-4334'],
    cambios: [
      ['2026-12-30', 'As in CON-4334: the column Area is now Tooth/area, with the same rule in every document; the sample case has one procedure of each kind'],
      ['2026-12-29', 'As in CON-4334: Plan details with Case name and Insurance (insurance_name, only when there is one); one table by visit with Code, Description (Finding and Diagnosis below), Area, Phase and Fee, plus Insurance and Patient (insurance_portion, patient_portion) when has_insurance_estimates is true, and the visit subtotal; Estimate as its own section: Total case estimate always, the rest and the insurance legend only with has_insurance_estimates; new Notes (notes). Removed: plan_type_description, has_benefits, has_risks, has_alternatives, has_indications and has_consequences (an empty list hides its title by itself), and Changes in goals or preferences, Partial treatment / withdrawal and Provider discretion and safety. Two sample cases: sample_data and other_samples'],
      ['2026-12-29', 'Header variables renamed as backend defined in CON-4327: practice_name, practice_phone, practice_npi → location_name, location_phone, location_npi; practice_logo, practice_initials → account_logo, account_initials'],
      ['2026-12-21', 'New document, replaces “Treatment plan”: summary by visit, estimate, Plan discussion and the plan terms (“The terms below apply if you accept this plan.”). No affirmations, authorization, attestation or signatures'],
    ],
    historia: 'CON-4334',
    jira: ['CON-1634', 'CON-2036', 'CON-1598', 'CON-2204', 'CON-3710', 'CON-4115'],
    html: treatmentProposal,
    ejemplo: {
      case_name: 'Restorative plan', plan_date: 'November 20, 2026',
      notes: NOTAS_CASO,
      ...EJEMPLO_DISCUSION,
      ...CON_SEGURO,
    },
    otrosEjemplos: { base: 'With insurance', casos: [{ nombre: 'No insurance', datos: sinSeguro(VISITAS) }] },
  },
  {
    id: 'procedure-consent',
    categoria: 'Treatment & consent',
    nombre: 'Procedure consent',
    cuando: 'When the consent is requested; View consent and Download PDF in the treatment plan.',
    firma: 'The patient (or legal guardian).',
    origen: 'app',
    cambios: [
      ['2026-12-30', 'As in CON-4337: sent_date → consent_date (Consent date), procedure_name as “D7140 - Extraction, erupted tooth” and the Tooth/area line (anatomic_area). Diagnosis and Clinical findings are lists (diagnoses, findings); nature_of_procedure and risks_and_complications are the HTML of the editor, not escaped. The four acknowledgments are boxes, checked when the patient signs, and the signature is the one of the acceptance (patient_signer_label, patient_signature_text, patient_signature_font). Removed: diagnosis, clinical_findings, has_risks, risks, extra_sections and patient_signer_relationship'],
      ['2026-12-30', 'Document titles in title case, section titles in sentence case: “Informed Consent” in the footer and page title'],
      ['2026-12-29', 'Header variables renamed as backend defined in CON-4327: practice_name, practice_phone, practice_npi → location_name, location_phone, location_npi; practice_logo, practice_initials → account_logo, account_initials'],
      ['2026-12-21', 'Standard header (logo, clinic, location address, phone and NPI on the left; Patient, Date of birth, Patient ID and Gender on the right), the title as the document heading, and a “… details” section in two columns. Dates as text, signatures with the time, empty lists and sections hidden, “—” in empty table cells. Only the patient (or legal guardian) signs; the guardian’s name and relationship are printed. Provider credentials: license.'],
      ['2026-11-29', 'Like red.dev: only the patient (or legal guardian) signs, and the four acknowledgments are a list, not checkboxes'],
      ['2026-11-28', 'Header like red.dev: the clinic on the left; on the right, who issues it in bold and one “Label: value” line per field (replaces the three-column summary)'],
      ['2026-11-27', 'Section titles in blue, without numbers or boxes'],
      ['2026-11-25', 'First version'],
    ],
    historia: 'CON-4337',
    jira: ['CON-195', 'CON-4119', 'CON-4115'],
    html: procedureConsent,
    ejemplo: {
      consent_title: 'Tooth-Colored Filling Consent', consent_date: 'September 23, 2026 · 10:30 AM', appointment: 'October 15, 2026 · 9:00 AM',
      procedure_name: 'D2391 - Resin-based composite, one surface, posterior', anatomic_area: '30 · Occlusal',
      diagnoses: [{ code: 'K02.52', description: 'Dental caries penetrating into dentin' }],
      findings: [{ description: 'Deep caries' }, { description: 'Sensitivity to cold' }],
      nature_of_procedure: '<p>The decayed part of the tooth is removed under <strong>local anesthesia</strong> and the space is filled with a <em>tooth-colored resin</em>, usually in one visit.</p><h2>During the visit</h2><ol><li>The tooth is numbed and isolated.</li><li>The decay is removed.</li><li>The resin is placed in layers, hardened with light and polished.</li></ol>',
      risks_and_complications: '<h1>Common</h1><ul><li>Sensitivity to cold or pressure for a few days.</li><li>Soreness of the gum around the tooth.</li></ul><h1>Less common</h1><ul><li>The filling may chip or come loose and need to be replaced.</li><li>If the decay is deep, the tooth may need a root canal later.</li></ul><p><u>Call the office</u> if the pain does not improve after a week.</p>',
      ...FIRMA_PACIENTE, patient_signed_date: 'September 24, 2026 · 9:15 AM', patient_signature_image: '',
    },
    /* Un caso por tipo de área, con y sin diagnósticos, hallazgos y formato (CON-4337). */
    otrosEjemplos: { base: 'Tooth and surface', casos: [
      { nombre: 'Several teeth', datos: {
        consent_title: 'Scaling and Root Planing Consent', procedure_name: 'D4342 - Periodontal scaling and root planing, one to three teeth per quadrant', anatomic_area: '18, 19',
        diagnoses: [{ code: 'K05.312', description: 'Chronic periodontitis, localized, moderate' }], findings: [{ description: 'Periodontal pockets' }],
        nature_of_procedure: '<p>Plaque and tartar are removed from below the gum line under local anesthesia, and the roots are smoothed.</p>',
        risks_and_complications: '<p>Soreness, bleeding and sensitivity to cold for a few days. The gums may recede as they heal.</p>',
      } },
      { nombre: 'Arch', datos: {
        consent_title: 'Occlusal Guard Consent', procedure_name: 'D9944 - Occlusal guard, hard appliance, full arch', anatomic_area: 'Maxillary arch', diagnoses: [], findings: [],
        nature_of_procedure: '<p>A custom guard is made from a scan of the teeth. It is worn at night to protect them from grinding.</p>',
        risks_and_complications: '<ul><li>Discomfort of the jaw during the first nights.</li><li>The guard may need adjustments or a replacement.</li></ul>',
      } },
      { nombre: 'Full mouth', datos: {
        consent_title: 'Full Mouth Debridement Consent', procedure_name: 'D4355 - Full mouth debridement', anatomic_area: 'Full mouth', diagnoses: [], findings: [{ description: 'Heavy calculus' }],
        nature_of_procedure: '<p>Heavy plaque and tartar are removed so that the teeth and gums can be examined.</p>', risks_and_complications: '',
      } },
      { nombre: 'Legal guardian', datos: FIRMA_TUTOR },
    ] },
  },
  consentimientoCaso('acceptance'),
  consentimientoCaso('refusal'),
]

export const CATEGORIAS = [...new Set(PDFS.map((p) => p.categoria))]

/** El HTML de la plantilla, con sus {{variables}} y {{#listas}}: lo que se le entrega al backend. */
export const htmlDe = (p: Pdf) => p.html ?? armarHoja(p.hoja!)
/** Datos de ejemplo completos (comunes + del documento). Las imágenes de ejemplo cuelgan de \`assets\`: la carpeta
    public/pdfs/ donde se publique. */
export function ejemploDe(p: Pdf, assets: string, caso = 0): Datos {
  const poner = (v: Datos[string]): Datos[string] =>
    typeof v === 'string' ? v.replace('{{assets_url}}', assets) : Array.isArray(v) ? v.map((d) => Object.fromEntries(Object.entries(d).map(([k, x]) => [k, poner(x)]))) : v
  return Object.fromEntries(Object.entries({ ...COMUNES, ...p.ejemplo, ...(caso > 0 && p.otrosEjemplos?.casos[caso - 1]?.datos) }).map(([k, v]) => [k, poner(v)]))
}
/** Si lleva firmas: la vista previa deja ver la hoja firmada o sin firmar. */
export const llevaFirmas = (p: Pdf) => (p.html ? /_signed_date/.test(p.html) : !!p.hoja?.firmas?.length)
/** Los datos de ejemplo sin firmar: las fechas e imágenes de firma vacías. */
export function sinFirmas(datos: Datos): Datos {
  return Object.fromEntries(Object.entries(datos).map(([k, v]) => [k, /_signed_date$|_signature_(image|hash|text|font)$/.test(k) || ('patient_signer_label' in datos && /^patient_signer_/.test(k)) ? '' : k === 'has_addenda' ? false : v]))
}
`})))()}export{r as n,n as r,i as t};