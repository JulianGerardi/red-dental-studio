import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { CASOS, type EstadoCaso } from '@/data/treatment-plan'
/* Clinical Mode — la barra, las pestañas y el overview salen de **4235:135661**,
   que es la versión buena; 4235:136450 era un tablero anterior.

   El contenido va tal cual, incluidos los errores del frame: la pestaña dice
   "Ovewiev", la pill verde de la variante abierta dice "Chief Compliace", y
   Medical history repite "Conditions" en dos tiles con conteos distintos (0 y
   5). Ver modulos/clinical-mode.md. */

export type Constante = { icono: 'edad' | 'sexo' | 'peso' | 'altura'; valor: string }

/* En 4235:135661 las constantes van como texto pelado y en este orden. */
export const CONSTANTES: Constante[] = [
  { icono: 'edad', valor: '34 yrs' },
  { icono: 'sexo', valor: 'Male' },
  { icono: 'altura', valor: '1.68 m' },
  { icono: 'peso', valor: '85 kg' },
]

/* Los cuatro contadores redondos de la barra. El 0 va en gris: un contador en
   cero no es una novedad y no debería llamar como los otros. */
/* Los cuatro contadores no son adorno: cada uno abre un desplegable con lo que
   cuenta. Es donde vive ahora la historia clínica del paciente —el tablero
   viejo la tenía como card en la columna izquierda—. */
export type Contador = {
  id: string
  icono: 'link' | 'signos' | 'personas' | 'info'
  titulo: string
  items: string[]
  vacio: string
}

export const CONTADORES: Contador[] = [
  {
    id: 'refs', icono: 'link', titulo: 'Referrals', items: [],
    vacio: 'No referrals for this patient.',
  },
  {
    id: 'medications', icono: 'signos', titulo: 'Medications', vacio: '',
    items: ['Ibuprofeno 1 G', 'Clonazepam 1 G', 'Amoxicillin 500 mg', 'Paracetamol 1 G', 'Omeprazole 20 mg'],
  },
  {
    id: 'conditions', icono: 'personas', titulo: 'Conditions', vacio: '',
    items: ['Hypertension', 'Type 2 diabetes', 'Asthma', 'Bruxism', 'Gastritis'],
  },
  {
    id: 'allergies', icono: 'info', titulo: 'Allergy', vacio: '',
    items: ['Penicillin', 'Latex', 'Ibuprofen', 'Peanuts', 'Pollen'],
  },
]

/* Las pestañas son los exámenes, con los nombres y el orden de red.dev (clinical-mode.md, 2026-11-13); el botón "Exams"
   despliega los registros, en el orden de la app real (2026-10-05).
   Overview dejó de ser pestaña: vive en la barra de arriba. */
export const EXAMENES = [
  'Vitals', 'ROS', 'Physical', 'Extraoral', 'Intraoral', 'Dental assessment', 'Periodontal', 'Radiographic',
] as const
export const REGISTROS = [
  'Treatment plan', 'Treatment', 'Patient summary', 'Lab order', 'Prescription', 'Referral',
] as const
export type Pestana = (typeof EXAMENES)[number] | (typeof REGISTROS)[number]

/* Las cards de Treatment Plan del Overview salen de los casos del paciente (los descartados no se muestran), como en
   red.dev: profesional, nombre y estado del caso, grupo, total, fecha de creación y avance. */
export type Plan = {
  id: string
  doctor: string
  rol: string
  nombre: string
  grupo: string
  estado: EstadoCaso
  total: string
  creado: string
  procedimientos: number
  completados: number
}

const DOCTORES = ['Daniel Anderson', 'Perez Martinez', 'Michael Johnson']
/* Los cerrados (descartado, cancelado, vencido) no se muestran. */
export const PLANES: Plan[] = CASOS.filter((c) => !['Discarded', 'Cancelled', 'Expired'].includes(c.estado)).map((c, i) => {
  const procs = c.visitas.flatMap((v) => v.procedimientos).filter((p) => p.estado !== 'Removed')
  return {
    id: c.id, doctor: DOCTORES[i % DOCTORES.length], rol: 'Dentist', nombre: c.nombre, grupo: c.grupo, estado: c.estado,
    total: \`$\${c.total}\`, creado: c.creado, procedimientos: procs.length, completados: procs.filter((p) => p.estado === 'Completed').length,
  }
})

/* La tabla del Overview, como en red.dev: dos pestañas (Problem List y Procedures), cada una con sus estados, su filtro y
   las acciones del menú de cada fila. Ver design-reference/figma/modulos/clinical-mode.md. */
export const ESTADOS_PROBLEMA = [
  'Active', 'Clinic declined', 'Discarded', 'Externally treated', 'In treatment', 'Monitoring', 'No treatment needed', 'Patient declined', 'Referred', 'Treated',
] as const
export type EstadoProblema = (typeof ESTADOS_PROBLEMA)[number]

export type Problema = {
  id: string
  fecha: string
  ubicacion: string
  pieza?: number
  superficie: string
  condicion: string
  examen: string
  proveedor: string
  nota?: string
  estado: EstadoProblema
}

export const PROBLEMAS: Problema[] = [
  { id: 'p1', fecha: '08/20/2026', ubicacion: 'Soft palate', superficie: '-', condicion: 'Abscess (morphologic abnormality)', examen: 'Intraoral', proveedor: 'Perez Martinez', estado: 'Active' },
  { id: 'p2', fecha: '08/20/2026', ubicacion: 'Right temple area', superficie: '-', condicion: 'Abscess (morphologic abnormality)', examen: 'Extraoral', proveedor: 'Perez Martinez', estado: 'Active' },
  { id: 'p3', fecha: '08/20/2026', ubicacion: '-', superficie: '-', condicion: 'Generally unwell', examen: 'Physical', proveedor: 'Perez Martinez', nota: 'Reports fatigue for the last week; no fever.', estado: 'Active' },
  { id: 'p4', fecha: '08/20/2026', ubicacion: '-', superficie: '-', condicion: 'Abnormal weight gain', examen: 'ROS', proveedor: 'Perez Martinez', nota: 'Gained 6 kg in three months; refer to physician.', estado: 'Active' },
  { id: 'p5', fecha: '08/14/2026', ubicacion: '-', pieza: 3, superficie: 'O', condicion: 'Chronic enamel dental caries', examen: 'Dental assessment', proveedor: 'Perez Martinez', nota: 'Deep lesion, monitor after restoration.', estado: 'In treatment' },
  { id: 'p6', fecha: '08/14/2026', ubicacion: '-', pieza: 14, superficie: 'O, D', condicion: 'Chronic enamel dental caries', examen: 'Dental assessment', proveedor: 'Perez Martinez', nota: 'Occlusal decay detected on routine exam.', estado: 'Active' },
  { id: 'p7', fecha: '08/02/2026', ubicacion: '-', pieza: 22, superficie: 'L', condicion: 'Dental calculus', examen: 'Periodontal', proveedor: 'Michael Johnson', nota: 'Subgingival calculus, scaling scheduled.', estado: 'Active' },
  { id: 'p8', fecha: '07/28/2026', ubicacion: '-', pieza: 8, superficie: 'B', condicion: 'Abrasion of teeth', examen: 'Extraoral', proveedor: 'Michael Johnson', nota: 'Cervical abrasion from brushing technique.', estado: 'Monitoring' },
  { id: 'p9', fecha: '07/19/2026', ubicacion: '-', pieza: 19, superficie: 'D, L', condicion: 'Recurrent caries', examen: 'Intraoral', proveedor: 'Perez Martinez', estado: 'Treated' },
  { id: 'p10', fecha: '07/05/2026', ubicacion: '-', pieza: 30, superficie: 'M, L', condicion: 'Fractured restoration', examen: 'Dental assessment', proveedor: 'Perez Martinez', estado: 'Externally treated' },
  { id: 'p11', fecha: '06/21/2026', ubicacion: 'Lower lip', superficie: '-', condicion: 'Mucocele', examen: 'Intraoral', proveedor: 'Michael Johnson', estado: 'Referred' },
  { id: 'p12', fecha: '06/10/2026', ubicacion: '-', pieza: 1, superficie: '-', condicion: 'Impacted third molar', examen: 'Radiography', proveedor: 'Perez Martinez', nota: 'Patient prefers to wait until symptoms appear.', estado: 'Patient declined' },
  { id: 'p13', fecha: '06/02/2026', ubicacion: '-', pieza: 9, superficie: 'I', condicion: 'Enamel hypoplasia', examen: 'Dental assessment', proveedor: 'Michael Johnson', estado: 'No treatment needed' },
  { id: 'p14', fecha: '05/15/2026', ubicacion: '-', pieza: 12, superficie: '-', condicion: 'Gingival recession', examen: 'Periodontal', proveedor: 'Perez Martinez', estado: 'Discarded' },
  /* Los activos del paciente de red.dev, para que la tabla pagine como allá (clinical-mode.md, 2026-11-28). */
  { id: 'p15', fecha: '05/14/2026', ubicacion: '-', pieza: 10, superficie: 'D', condicion: 'Dental calculus', examen: 'Periodontal', proveedor: 'Michael Johnson', estado: 'Active' },
  { id: 'p16', fecha: '05/14/2026', ubicacion: '-', pieza: 11, superficie: 'D', condicion: 'Dental calculus', examen: 'Periodontal', proveedor: 'Michael Johnson', estado: 'Active' },
  { id: 'p17', fecha: '05/14/2026', ubicacion: 'Upper left', superficie: '-', condicion: 'Localized moderate chronic periodontitis', examen: 'Periodontal', proveedor: 'Michael Johnson', estado: 'Active' },
  { id: 'p18', fecha: '03/30/2026', ubicacion: '-', pieza: 15, superficie: '-', condicion: 'Screw endosteal dental implant, two-piece', examen: 'Dental assessment', proveedor: 'Perez Martinez', estado: 'Active' },
  { id: 'p19', fecha: '03/30/2026', ubicacion: '-', pieza: 13, superficie: '-', condicion: 'Screw endosteal dental implant, two-piece', examen: 'Dental assessment', proveedor: 'Perez Martinez', estado: 'Active' },
  { id: 'p20', fecha: '12/05/2025', ubicacion: '-', pieza: 4, superficie: '-', condicion: 'Acute apical abscess', examen: 'Dental assessment', proveedor: 'Perez Martinez', estado: 'Active' },
  { id: 'p21', fecha: '12/01/2025', ubicacion: '-', pieza: 30, superficie: 'D, O', condicion: 'Root caries', examen: 'Dental assessment', proveedor: 'Michael Johnson', estado: 'Active' },
  { id: 'p22', fecha: '12/01/2025', ubicacion: '-', pieza: 6, superficie: 'I, M', condicion: 'Root caries', examen: 'Dental assessment', proveedor: 'Michael Johnson', estado: 'Active' },
]

/* Pending: el caso del procedimiento se aceptó y espera para hacerse (CON-4052); no se elige a mano. */
export const ESTADOS_PROCEDIMIENTO = ['Completed', 'Discarded', 'Discontinued', 'In progress', 'Pending', 'Planned', 'Referred'] as const
export type EstadoProcedimiento = (typeof ESTADOS_PROCEDIMIENTO)[number]

export type ProcedimientoPaciente = {
  id: string
  fecha: string
  ubicacion: string
  pieza?: number
  superficie: string
  codigo: string
  nombre: string
  proveedor: string
  nota?: string
  estado: EstadoProcedimiento
}

export const PROCEDIMIENTOS: ProcedimientoPaciente[] = [
  { id: 'pr1', fecha: '09/14/2026', ubicacion: '', pieza: 7, superficie: '-', codigo: 'D0220', nombre: 'Intraoral – periapical first radiographic image', proveedor: 'Perez Martinez', estado: 'In progress' },
  { id: 'pr2', fecha: '08/25/2026', ubicacion: '', pieza: 30, superficie: 'B, M', codigo: 'D2140', nombre: 'Amalgam – one surface, primary or permanent', proveedor: 'Michael Johnson', nota: 'Patient asked to postpone; replaced by a composite plan.', estado: 'Discarded' },
  { id: 'pr3', fecha: '08/25/2026', ubicacion: '', pieza: 31, superficie: 'B, D, M', codigo: 'D2140', nombre: 'Amalgam – one surface, primary or permanent', proveedor: 'Michael Johnson', estado: 'In progress' },
  { id: 'pr4', fecha: '06/14/2026', ubicacion: '', pieza: 16, superficie: '-', codigo: 'D7140', nombre: 'Extraction – erupted tooth or exposed root (elevation and/or forceps removal)', proveedor: 'Perez Martinez', estado: 'In progress' },
  { id: 'pr5', fecha: '05/15/2026', ubicacion: 'Soft palate', superficie: '-', codigo: 'D7286', nombre: 'Incisional biopsy of oral tissue – soft', proveedor: 'Perez Martinez', estado: 'Discarded' },
  { id: 'pr6', fecha: '05/02/2026', ubicacion: '', pieza: 3, superficie: 'O', codigo: 'D2391', nombre: 'Resin-based composite – one surface, posterior', proveedor: 'Perez Martinez', estado: 'Pending' },
  { id: 'pr7', fecha: '05/02/2026', ubicacion: '', pieza: 14, superficie: 'O, D', codigo: 'D2392', nombre: 'Resin-based composite – two surfaces, posterior', proveedor: 'Perez Martinez', estado: 'Pending' },
  { id: 'pr13', fecha: '04/28/2026', ubicacion: '', pieza: 19, superficie: '-', codigo: 'D2950', nombre: 'Core buildup, including any pins when required', proveedor: 'Perez Martinez', estado: 'Pending' },
  { id: 'pr15', fecha: '04/28/2026', ubicacion: '', pieza: 19, superficie: '-', codigo: 'D2750', nombre: 'Crown – porcelain fused to high noble metal', proveedor: 'Perez Martinez', estado: 'Pending' },
  { id: 'pr16', fecha: '04/28/2026', ubicacion: '', pieza: 19, superficie: '-', codigo: 'D0230', nombre: 'Intraoral – periapical each additional radiographic image', proveedor: 'Perez Martinez', estado: 'Pending' },
  { id: 'pr14', fecha: '04/28/2026', ubicacion: '', pieza: 19, superficie: '-', codigo: 'D2954', nombre: 'Prefabricated post and core in addition to crown', proveedor: 'Perez Martinez', estado: 'Pending' },
  { id: 'pr12', fecha: '04/28/2026', ubicacion: '', pieza: 19, superficie: '-', codigo: 'D2740', nombre: 'Crown – porcelain/ceramic', proveedor: 'Perez Martinez', estado: 'Planned' },
  { id: 'pr8', fecha: '04/18/2026', ubicacion: '', superficie: '-', codigo: 'D1110', nombre: 'Prophylaxis – adult', proveedor: 'Michael Johnson', nota: 'Light calculus on lower anteriors.', estado: 'Completed' },
  { id: 'pr9', fecha: '04/18/2026', ubicacion: '', superficie: '-', codigo: 'D0120', nombre: 'Periodic oral evaluation – established patient', proveedor: 'Michael Johnson', estado: 'Completed' },
  { id: 'pr10', fecha: '03/03/2026', ubicacion: '', pieza: 19, superficie: '-', codigo: 'D3330', nombre: 'Endodontic therapy, molar tooth', proveedor: 'Perez Martinez', estado: 'Referred' },
  { id: 'pr11', fecha: '02/12/2026', ubicacion: 'Upper arch', superficie: '-', codigo: 'D4341', nombre: 'Periodontal scaling and root planing – four or more teeth per quadrant', proveedor: 'Michael Johnson', estado: 'Discontinued' },
]

/* Lo que cuelga de cada registro, para el detalle desplegable de la tabla (2026-10-08): el caso de Treatment Plan y el
   procedimiento del caso que le corresponde (de ahí salen la visita, el turno y el consentimiento), los hallazgos que
   resuelve, las órdenes de laboratorio y las derivaciones. Los problemas toman lo de sus procedimientos; sólo las
   derivaciones pueden ser del problema mismo. Ver clinical-mode.md. */
export type EstadoDerivacion = 'Requested' | 'Accepted' | 'Scheduled' | 'Completed' | 'Declined'
export type OrdenVinculada = { id: string; laboratorio: string; trabajo: string; pedida: string; estado: EstadoOrden }
export type Derivacion = { id: string; a: string; especialidad: string; pedida: string; estado: EstadoDerivacion }
export type VinculoProcedimiento = {
  caso?: { id: string; procedimiento: string }
  problemas?: string[]
  ordenes?: OrdenVinculada[]
  derivaciones?: Derivacion[]
}

export const VINCULOS_PROCEDIMIENTO: Record<string, VinculoProcedimiento> = {
  pr2: { problemas: ['p10'] },
  pr4: {
    caso: { id: 'c7', procedimiento: 'c7v1p1' },
    ordenes: [{ id: 'lo-b1', laboratorio: 'Dental laboratory', trabajo: 'Bridge framework', pedida: '04/20/2026', estado: 'Requested' }],
  },
  pr5: {
    problemas: ['p1'],
    ordenes: [{ id: 'lo-p1', laboratorio: 'Oral pathology lab', trabajo: 'Biopsy analysis', pedida: '05/15/2026', estado: 'Cancelled' }],
    derivaciones: [{ id: 'rf-2', a: 'Dr. Omar Haddad', especialidad: 'Oral Surgery', pedida: '05/15/2026', estado: 'Declined' }],
  },
  pr6: { caso: { id: 'c3', procedimiento: 'c3v1p1' }, problemas: ['p5'] },
  pr7: { caso: { id: 'c3', procedimiento: 'c3v1p2' }, problemas: ['p6'] },
  pr10: {
    caso: { id: 'c5', procedimiento: 'c5v2p1' },
    problemas: ['p9'],
    derivaciones: [{ id: 'rf-1', a: 'Dr. Laura Chen', especialidad: 'Endodontics', pedida: '03/03/2026', estado: 'Accepted' }],
  },
  /* Su caso (Crown Option) sigue en Presented: Start avisa que el caso todavía no se aceptó (clinical-mode.md, 2026-10-17). */
  pr12: { caso: { id: 'c4', procedimiento: 'c4v1p1' } },
  /* Endodontic Treatment está aceptado: Start y Complete pasan por el consentimiento (uno a medio firmar, otro sin mandar). */
  pr13: { caso: { id: 'c5', procedimiento: 'c5v2p2' } },
  pr14: { caso: { id: 'c5', procedimiento: 'c5v2p3' } },
  pr15: { caso: { id: 'c5', procedimiento: 'c5v2p4' } },
  pr16: { caso: { id: 'c5', procedimiento: 'c5v2p5' } },
  /* Se discontinuó y vuelve a planearse en el plan periodontal, que todavía está en Planning: sin turno ni consentimiento. */
  pr11: { caso: { id: 'c1', procedimiento: 'c1v2p1' } },
}

export const DERIVACIONES_PROBLEMA: Record<string, Derivacion[]> = {
  p11: [{ id: 'rf-3', a: 'Dr. Omar Haddad', especialidad: 'Oral Surgery', pedida: '06/21/2026', estado: 'Scheduled' }],
}

/* La última condición cargada, para el aviso del Overview. La del frame es la caries de la pieza 3 (p5); al cargar otra
   con Add Condition pasa a ser esa (ExamLayout). \`examen\` es el de la Problem List: Show details lleva a esa pestaña. */
export type UltimaCondicion = { condicion: string; actualizado: string; pieza: number | null; examen?: string }

export const ULTIMA_CONDICION: UltimaCondicion = {
  condicion: 'Caries',
  actualizado: '06/20/2025',
  pieza: 3,
  examen: 'Dental assessment',
}

/* ── Lab Order (Figma 4070:148911, listado) ────────────────────────── */

export type EstadoOrden =
  | 'Pending' | 'Cancelled' | 'Rejected' | 'Delayed' | 'Requested' | 'Delivered'

export type OrdenLab = {
  id: string
  proveedor: string
  paciente: string
  estado: EstadoOrden
  actualizado: string
  creado: string
  vence: string
  /** El frame pinta de rojo las que vencen pronto. */
  urgente?: boolean
}

export const ORDENES: OrdenLab[] = [
  { id: 'lo1', proveedor: 'Dr. Julián Gerardi', paciente: 'James Cartes',  estado: 'Pending',   actualizado: '05/10/2026', creado: '05/11/2026', vence: '05/18/2028' },
  { id: 'lo2', proveedor: 'Dr. Sarah Stone',    paciente: 'Maria Lopez',   estado: 'Cancelled',  actualizado: '05/08/2026', creado: '05/08/2026', vence: '05/12/2026' },
  { id: 'lo3', proveedor: 'Dr. Julián Gerardi', paciente: 'Carlos Ruiz',   estado: 'Rejected',  actualizado: '04/20/2026', creado: '04/21/2026', vence: '10/21/2026' },
  { id: 'lo4', proveedor: 'Dr. Julio Perez',    paciente: 'Ana Torres',    estado: 'Rejected',  actualizado: '05/14/2026', creado: '05/15/2026', vence: '11/15/2026' },
  { id: 'lo5', proveedor: 'Dr. Sarah Stone',    paciente: 'Sofia Sanchez', estado: 'Delayed',   actualizado: '03/15/2026', creado: '03/16/2026', vence: '09/16/2026' },
  { id: 'lo6', proveedor: 'Dr. Julián Gerardi', paciente: 'Laura Martinez',estado: 'Delayed',   actualizado: '02/01/2026', creado: '02/01/2026', vence: '02/01/2027' },
  { id: 'lo7', proveedor: 'Dr. Sarah Stone',    paciente: 'Diego Garcia',  estado: 'Requested', actualizado: '05/01/2026', creado: '05/01/2026', vence: '05/14/2026', urgente: true },
  { id: 'lo8', proveedor: 'Dr. Julio Perez',    paciente: 'Mateo Perez',   estado: 'Requested', actualizado: '05/05/2026', creado: '05/06/2026', vence: '08/06/2026' },
  { id: 'lo9', proveedor: 'Dr. Julián Gerardi', paciente: 'Mateo Perez',   estado: 'Delivered', actualizado: '04/12/2026', creado: '04/12/2026', vence: '04/19/2026', urgente: true },
]

/* Los procedimientos que ya tiene la orden de Pending Task (el video de Julián del 2026-11-25 muestra uno). */
export const PROCEDIMIENTOS_ORDEN = ['pr15']

/* ── Vitals (Figma 4106:205304 "Vitals — Section (Entry Form)") ────── */

export type EstadoVital = 'Normal' | 'Elevated' | 'Dangerously low'

export const VITAL_COLOR: Record<EstadoVital, { arco: string; pill: string }> = {
  Normal:            { arco: 'var(--color-dash-ok-fg)', pill: 'border-dash-ok-fg bg-dash-ok-bg text-dash-ok-fg' },
  Elevated:          { arco: 'var(--color-warn-fg)', pill: 'border-warn-fg bg-warn-bg text-warn-fg' },
  'Dangerously low': { arco: 'var(--color-dash-bad-fg)', pill: 'border-dash-bad-fg bg-dash-bad-bg text-dash-bad-fg' },
}

export type Vital = {
  id: string
  titulo: string
  subtitulo: string
  /** Un valor, salvo Blood Pressure que lleva sistólica y diastólica. */
  campos: { label?: string; valor: number; min: number; max: number; paso: number }[]
  unidad: string
  rango: string
  /** Anthropometry alterna Weight / Hight y lb / kg. */
  alternador?: { grupo: string[]; unidades: string[] }
}

export const VITALES: Vital[] = [
  {
    id: 'anthropometry', titulo: 'Anthropometry', subtitulo: 'Weight measurement',
    campos: [{ valor: 512.2, min: 0, max: 900, paso: 0.1 }],
    unidad: 'lb', rango: 'Range: 0 - 900 lbs',
    alternador: { grupo: ['Weight', 'Hight'], unidades: ['lb', 'kg'] },
  },
  {
    id: 'blood-pressure', titulo: 'Blood pressure', subtitulo: 'Systolic / diastolic measurement',
    campos: [
      { label: 'Systolic', valor: 120, min: 50, max: 250, paso: 1 },
      { label: 'Diastolic', valor: 80, min: 30, max: 150, paso: 1 },
    ],
    unidad: 'mHg', rango: 'Range: Systolic 50-250 | Diastolic 30-150 mmHg',
  },
  {
    id: 'temperature', titulo: 'Temperature', subtitulo: 'Measurement',
    campos: [{ valor: 96.5, min: 93, max: 108, paso: 0.1 }],
    unidad: '°F', rango: 'Range: 93 - 108 °F',
  },
  {
    id: 'respiration', titulo: 'Respiration', subtitulo: 'Measurement',
    campos: [{ valor: 25, min: 6, max: 60, paso: 1 }],
    unidad: 'bpm', rango: 'Range: 6 - 60 bpm',
  },
  {
    id: 'heart-rate', titulo: 'Heart rate', subtitulo: 'Measurement',
    campos: [{ valor: 25, min: 40, max: 220, paso: 1 }],
    unidad: 'bpm', rango: 'Range: 40 - 220 bpm',
  },
  {
    id: 'spo2', titulo: 'SpO2', subtitulo: 'Measurement',
    campos: [{ valor: 65, min: 80, max: 100, paso: 1 }],
    unidad: '%', rango: 'Range: 80 - 100 %',
  },
]

/* El aviso azul que el frame muestra sobre Blood Pressure. Se replica el texto
   tal cual aunque hable de horarios y días en una tarjeta de presión: es del
   frame, copiado de otra pantalla. */
export const AVISO_PRESION = {
  titulo: 'Blood pressure',
  texto: "This will update the hours for all selected days with the time ranges you've set above.",
}

/* ── Radiography (Figma 4106:197453 "Radiography - Initial") ───────── */

export type Radiografia = { id: string; fecha: string; profesional: string; tipo: string }

/* Un hallazgo sobre una placa. El frame de Radiography escribe "Discarted";
   el componente del design system (432:15211) lo escribe bien. Se usa el del
   design system: es el que define el componente. */
export type EstadoHallazgo = 'Active' | 'Discarded'
export type Hallazgo = {
  id: string
  estado: EstadoHallazgo
  fecha: string
  zona: string
  condicion: string
  descriptores: string
}

/* Seis, que es lo que dice el pie del componente: "All result (6)". */
export const HALLAZGOS: Hallazgo[] = [
  { id: 'f1', estado: 'Discarded', fecha: '27, August 2025', zona: 'Soft palate', condicion: 'Oral Candidiasis', descriptores: 'Red' },
  { id: 'f2', estado: 'Active',    fecha: '27, August 2025', zona: 'Soft palate', condicion: 'Oral Candidiasis', descriptores: 'Red' },
  { id: 'f3', estado: 'Discarded', fecha: '27, August 2025', zona: 'Soft palate', condicion: 'Oral Candidiasis', descriptores: 'Red' },
  { id: 'f4', estado: 'Active',    fecha: '27, August 2025', zona: 'Soft palate', condicion: 'Oral Candidiasis', descriptores: 'Red' },
  { id: 'f5', estado: 'Discarded', fecha: '27, August 2025', zona: 'Soft palate', condicion: 'Oral Candidiasis', descriptores: 'Red' },
  { id: 'f6', estado: 'Active',    fecha: '27, August 2025', zona: 'Soft palate', condicion: 'Oral Candidiasis', descriptores: 'Red' },
]

export const ZONAS = ['Uper left', 'Upper right', 'Lower left', 'Lower right']

/* Catálogo del paso 1 de New Condition. Los códigos y las descripciones son
   los del frame, repeticiones incluidas. */
export type Procedimiento = { codigo: string; nombre: string; deshabilitado?: boolean }
export const PROCEDIMIENTOS_CONDICION: Procedimiento[] = [
  { codigo: 'D0120', nombre: 'Periodic Oral Evaluation' },
  { codigo: 'D0270', nombre: 'Bitewing - Single Radiographic Image' },
  { codigo: 'D0150', nombre: 'Comprehensive Oral Evaluation - New or Established Patient', deshabilitado: true },
  { codigo: 'D0270', nombre: 'Bitewing - Single Radiographic Image' },
  { codigo: 'D0270', nombre: 'Bitewing - Single Radiographic Image' },
]

/* El frame repite veinte veces la misma placa, la misma fecha y el mismo
   profesional. Acá varían el tipo y la fecha: una grilla de veinte estudios
   idénticos no se puede leer ni ordenar. Ver anomalías. */
const TIPOS = ['Panoramic', 'Bitewing', 'Periapical', 'Cephalometric', 'Occlusal']
const FECHAS = ['27, August 2025', '14, July 2025', '02, June 2025', '19, May 2025']

export const RADIOGRAFIAS: Radiografia[] = Array.from({ length: 20 }, (_, i) => ({
  id: \`rx\${i + 1}\`,
  fecha: FECHAS[Math.floor(i / 5)] ?? FECHAS[0],
  profesional: "Dr. Thompson's",
  tipo: TIPOS[i % TIPOS.length],
}))

/* Referral (CON-2321): los contactos que se pueden elegir como Referral Provider, con su especialidad (CON-3128), y lo
   que trae cargado la derivación que abre Complete this task desde Pending Task (clinical-mode.md, 2026-11-25). */
/* Con el contacto que pide New provider: lo imprime el documento de la Referral (pdfs.md, 2026-11-28). */
export type ProveedorDerivacion = { nombre: string; especialidad: string; email?: string; telefono?: string; direccion?: string }
export const PROVEEDORES_DERIVACION: ProveedorDerivacion[] = [
  { nombre: 'Dr. Laura Chen', especialidad: 'Endodontics', email: 'lchen@rootcare.com', telefono: '+1 646 5550110', direccion: '120 W 57th St, 8, New York, 10019, NY, US' },
  { nombre: 'Dr. Omar Haddad', especialidad: 'Oral Surgery', email: 'ohaddad@oralsurgerynyc.com', telefono: '+1 212 5550187', direccion: '30 E 60th St, 1402, New York, 10022, NY, US' },
  { nombre: 'Dr. Priya Shah', especialidad: 'Periodontics', email: 'pshah@gumcare.com', telefono: '+1 718 5550133', direccion: '55 Court St, 3, Brooklyn, 11201, NY, US' },
]
export type AdjuntoDerivacion = { nombre: string; bytes: number; url?: string }
export type DatosDerivacion = { proveedor: string; nota: string; procedimientos: string[]; asap: boolean; obligatoria: boolean; adjuntos: AdjuntoDerivacion[] }
export const DERIVACION_TAREA: DatosDerivacion = {
  proveedor: 'Dr. Laura Chen',
  nota: 'Please evaluate tooth 19 for root canal treatment. The patient reports lingering pain to cold.',
  procedimientos: ['pr12'],
  asap: false,
  obligatoria: false,
  adjuntos: [{ nombre: 'periapical-19.jpg', bytes: 8806 }],
}
`})))()}export{n,i as r,r as t};