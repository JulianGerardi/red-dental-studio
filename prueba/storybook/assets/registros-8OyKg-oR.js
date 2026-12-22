import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useState } from 'react'
import type { PendingTask } from '@/components/dashboard/PendingTaskCard'
import { hash, largo, mailProvider, ordenLab, paciente } from '@/components/dashboard/documentoTarea'
import { completar, type Datos } from '@/pdfs/marco'
import { COMUNES, PDFS, htmlDe } from '@/pdfs/plantillas'
/* Ciclo a propósito (tareas usa hojaDeRegistro): se llaman sólo dentro de funciones. */
import { avisarTareas, suscribirTareas, tareaViva } from '@/components/dashboard/tareas'
import { PROCEDIMIENTOS, PROCEDIMIENTOS_ORDEN, PROVEEDORES_DERIVACION, VINCULOS_PROCEDIMIENTO, type DatosDerivacion, type ProveedorDerivacion } from '@/data/clinical-mode'
import { LABORATORIOS, type Denticion, type Laboratorio } from '@/data/laboratorios'
import { medicacion, nombreMedicacion, unidadDeDosis, type DatosReceta } from '@/data/recetas'
import { CASOS, NO_ASIGNADOS } from '@/data/treatment-plan'
import type { Adjunto, ProcedimientoFicha } from './FichaClinica'
import type { SuperficieLab } from './dental/RuedaSuperficies'

/* Los registros de Clinical Mode que comparten flujo: Lab order, Prescription y Referral. Cada uno es una tarea
   (\`PendingTask\`: estado, provider, fechas, documento) más su contenido, y vive fuera de React como las tareas: lo que se
   crea, edita o cambia de estado en la ficha se ve en la tabla, en Pending Task y en el PDF. El estado lo manda
   \`dashboard/tareas\` (la máquina de estados y las preguntas). Ver design-reference/figma/modulos/clinical-mode.md
   (2026-11-27). */

export type TipoRegistro = 'Lab orders' | 'Prescriptions' | 'Referrals'
export const TIPOS_REGISTRO: TipoRegistro[] = ['Lab orders', 'Prescriptions', 'Referrals']

export type DatosLab = {
  laboratorio: string
  asap: boolean
  procedimientos: string[]
  /** La arcada que se ve; los dientes de las dos denticiones conviven (dentición mixta). */
  denticion: Denticion | null
  dientes: string[]
  superficies: Record<string, SuperficieLab[]>
  trabajo: string
  indicaciones: string
  adjuntos: Adjunto[]
}

export type Registro = PendingTask & {
  id: string
  kind: TipoRegistro
  /** Last update. */
  updated: string
  lab?: DatosLab
  receta?: DatosReceta
  derivacion?: DatosDerivacion
}

/* ── Los procedimientos que cada registro puede vincular ── */

const conCaso = (id: string) => CASOS.find((c) => c.id === VINCULOS_PROCEDIMIENTO[id]?.caso?.id)
const ficha = (p: (typeof PROCEDIMIENTOS)[number]): ProcedimientoFicha => ({ ...p, pieza: p.pieza ? String(p.pieza) : undefined })

/** Lab order (CON-3904): sueltos en Planned, o Pending / In progress de un caso aceptado. */
export const PROCEDIMIENTOS_LAB: ProcedimientoFicha[] = PROCEDIMIENTOS.flatMap((p) => {
  const caso = conCaso(p.id)
  if (!caso) return p.estado === 'Planned' ? [ficha(p)] : []
  return caso.aceptado && ['Waiting for consent', 'Accepted', 'In progress'].includes(caso.estado) && ['Pending', 'In progress'].includes(p.estado)
    ? [{ ...ficha(p), caso: caso.nombre }]
    : []
})

/** Referral (CON-2322): sólo procedimientos Planned del paciente, los sueltos del Treatment plan y los de un caso. */
export const PROCEDIMIENTOS_REFERRAL: ProcedimientoFicha[] = [
  ...NO_ASIGNADOS.slice(0, 5).map((p) => ({ id: p.id, codigo: p.codigo, nombre: p.nombre, estado: 'Planned' as const, fecha: p.fecha, pieza: p.pieza, superficie: p.superficie, ubicacion: p.ubicacion })),
  ...PROCEDIMIENTOS.filter((p) => p.estado === 'Planned').map((p) => ({ ...ficha(p), caso: conCaso(p.id)?.nombre })),
]

/* ── Contenido de ejemplo ── */

const LAB_VACIO: DatosLab = { laboratorio: '', asap: false, procedimientos: [], denticion: null, dientes: [], superficies: {}, trabajo: '', indicaciones: '', adjuntos: [] }

const RECETAS: DatosReceta[] = [
  { indicaciones: 'Take with food. Stop and call the office if a rash appears.', medicaciones: [
    medicacion({ nombre: 'Amoxicillin', fuerza: '500', unidadFuerza: 'mg', forma: 'Oral capsule', cantidad: '21', refills: '0', dosis: '1', unidadDosis: 'Capsules', via: 'Oral', frecuencia: 'Three times daily', duracion: '7' }),
    medicacion({ nombre: 'Ibuprofen', fuerza: '400', unidadFuerza: 'mg', forma: 'Oral tablet', cantidad: '20', refills: '0', dosis: '1', unidadDosis: 'Tablets', via: 'Oral', frecuencia: 'Every 4 to 6 hours', duracion: '5' }),
  ] },
  { indicaciones: '', medicaciones: [
    medicacion({ nombre: 'Chlorhexidine gluconate', fuerza: '0.12', unidadFuerza: '%', forma: 'Mouthwash', cantidad: '1', refills: '1', dosis: '1', unidadDosis: 'Tablespoons', via: 'Oral', frecuencia: 'Twice daily', duracion: '2', unidadDuracion: 'Weeks' }),
  ] },
  { indicaciones: 'Do not drive after taking this medication.', medicaciones: [
    medicacion({ nombre: 'Clonazepam', fuerza: '1', unidadFuerza: 'mg', forma: 'Oral tablet', cantidad: '2', refills: '0', controlada: true, generico: false, dosis: '1', unidadDosis: 'Tablets', via: 'Oral', frecuencia: 'At bedtime', duracion: '2' }),
  ] },
  { indicaciones: '', medicaciones: [
    medicacion({ nombre: 'Ibuprofen', fuerza: '600', unidadFuerza: 'mg', forma: 'Oral tablet', cantidad: '12', refills: '0', dosis: '1', unidadDosis: 'Tablets', via: 'Oral', frecuencia: 'Three times daily', duracion: '4' }),
  ] },
]

const NOTAS = [
  'Please evaluate tooth 19 for root canal treatment. The patient reports lingering pain to cold.',
  'Impacted lower third molars, close to the inferior alveolar nerve. Please evaluate for surgical extraction.',
  'Generalized pocketing of 5 to 6 mm after scaling and root planing. Please evaluate for periodontal surgery.',
]

/* Uno, varios o ninguno: la fila de Pending task muestra dos y "+N" (dashboard.md, 2026-12-22). */
const PROCEDIMIENTOS_LAB_EJEMPLO = [PROCEDIMIENTOS_ORDEN, ['pr13', 'pr15', 'pr14'], [], ['pr14', 'pr15']]

/* El contenido de una tarea de Pending Task que todavía no se abrió, fijo por id: el mismo que arma su PDF. */
function contenidoDe(t: PendingTask): Pick<Registro, 'lab' | 'receta' | 'derivacion'> {
  const n = hash(t.id ?? t.person)
  if (t.kind === 'Lab orders') {
    const o = ordenLab(t)
    return { lab: {
      ...LAB_VACIO, laboratorio: o.lab.nombre, asap: n % 3 === 0, procedimientos: PROCEDIMIENTOS_LAB_EJEMPLO[(n >>> 4) % PROCEDIMIENTOS_LAB_EJEMPLO.length]!, denticion: o.denticion, trabajo: o.trabajo,
      dientes: o.piezas.map(([d]) => d), superficies: Object.fromEntries(o.piezas.filter(([, s]) => s.length).map(([d, s]) => [d, s as SuperficieLab[]])),
    } }
  }
  if (t.kind === 'Prescriptions') return { receta: RECETAS[n % RECETAS.length]! }
  const i = n % PROVEEDORES_DERIVACION.length
  return { derivacion: { proveedor: PROVEEDORES_DERIVACION[i]!.nombre, nota: NOTAS[i % NOTAS.length]!, procedimientos: n % 4 === 0 ? ['pr12', 'u1', 'u2', 'u3'] : ['pr12'], asap: false, obligatoria: false, adjuntos: i === 0 ? [{ nombre: 'periapical-19.jpg', bytes: 8806 }] : [] } }
}

const PACIENTE = { person: 'John Smith', initials: 'JS', patientId: 'john-smith' }
const [MARTINEZ, ANDERSON, CHEN] = ['Dr. Elena Martinez', 'Dr. Daniel Anderson', 'Dr. Emily Chen']

type Fila = [estado: string, provider: string, creado: string, actualizado: string, vence: string]
const semilla = (kind: TipoRegistro, clave: string, filas: Fila[]): Registro[] =>
  filas.map(([state, provider, register, updated, expiration], i) => {
    const base: PendingTask = { id: \`\${clave}-\${i + 1}\`, kind, state, ...PACIENTE, provider, register, expiration }
    return { ...base, id: base.id!, kind, updated, pdf: kind === 'Lab orders' ? !['Pending', 'Cancelled'].includes(state) : state === (kind === 'Prescriptions' ? 'Active' : 'Requested'), ...contenidoDe(base) }
  })

const SEMILLA: Registro[] = [
  ...semilla('Lab orders', 'lab', [
    ['Pending', MARTINEZ, '11/20/2026', '11/20/2026', '12/18/2026'],
    ['Requested', MARTINEZ, '11/12/2026', '11/13/2026', '12/04/2026'],
    ['Requested', ANDERSON, '11/05/2026', '11/06/2026', '11/30/2026'],
    ['Delayed', MARTINEZ, '10/14/2026', '11/02/2026', '11/10/2026'],
    ['Pending', CHEN, '10/28/2026', '10/28/2026', '12/10/2026'],
    ['Delivered', MARTINEZ, '09/22/2026', '10/09/2026', '10/12/2026'],
    ['Rejected', ANDERSON, '09/03/2026', '09/08/2026', '09/30/2026'],
    ['Cancelled', MARTINEZ, '08/18/2026', '08/19/2026', '09/15/2026'],
    ['Delivered', CHEN, '07/06/2026', '07/24/2026', '07/27/2026'],
    /* Las más viejas, ya cerradas: con ellas la tabla pasa de una página, como la del paciente en red.dev (15). */
    ['Delivered', ANDERSON, '06/15/2026', '06/29/2026', '07/01/2026'],
    ['Cancelled', CHEN, '06/02/2026', '06/03/2026', '06/30/2026'],
    ['Delivered', MARTINEZ, '05/18/2026', '06/01/2026', '06/05/2026'],
    ['Rejected', MARTINEZ, '04/27/2026', '05/04/2026', '05/25/2026'],
    ['Delivered', ANDERSON, '04/06/2026', '04/20/2026', '04/24/2026'],
    ['Delivered', CHEN, '03/09/2026', '03/23/2026', '03/27/2026'],
  ]),
  ...semilla('Prescriptions', 'rx', [
    ['Pending', MARTINEZ, '11/24/2026', '11/24/2026', '12/24/2026'],
    ['Active', MARTINEZ, '11/10/2026', '11/10/2026', '01/10/2027'],
    ['Active', ANDERSON, '10/30/2026', '10/30/2026', '12/30/2026'],
    ['Pending', CHEN, '10/21/2026', '10/21/2026', '12/21/2026'],
    ['Expired', MARTINEZ, '08/31/2026', '08/31/2026', '09/30/2026'],
    ['Cancelled', MARTINEZ, '06/30/2026', '07/02/2026', '07/30/2026'],
    ['Expired', ANDERSON, '06/05/2026', '06/05/2026', '07/05/2026'],
    /* Las más viejas, ya cerradas: como en red.dev (20), la tabla pasa de una página. */
    ['Expired', CHEN, '05/22/2026', '05/22/2026', '06/22/2026'],
    ['Expired', MARTINEZ, '05/08/2026', '05/08/2026', '06/08/2026'],
    ['Cancelled', ANDERSON, '04/29/2026', '04/30/2026', '05/29/2026'],
    ['Expired', MARTINEZ, '04/13/2026', '04/13/2026', '05/13/2026'],
    ['Expired', CHEN, '03/30/2026', '03/30/2026', '04/30/2026'],
    ['Expired', ANDERSON, '03/16/2026', '03/16/2026', '04/16/2026'],
    ['Cancelled', MARTINEZ, '03/02/2026', '03/03/2026', '04/02/2026'],
    ['Expired', MARTINEZ, '02/16/2026', '02/16/2026', '03/16/2026'],
    ['Expired', CHEN, '02/02/2026', '02/02/2026', '03/02/2026'],
    ['Expired', ANDERSON, '01/19/2026', '01/19/2026', '02/19/2026'],
    ['Cancelled', CHEN, '01/05/2026', '01/06/2026', '02/05/2026'],
    ['Expired', MARTINEZ, '12/15/2025', '12/15/2025', '01/15/2026'],
    ['Expired', ANDERSON, '12/01/2025', '12/01/2025', '01/01/2026'],
  ]),
  ...semilla('Referrals', 'ref', [
    ['Pending', MARTINEZ, '11/22/2026', '11/22/2026', '12/22/2026'],
    ['Requested', MARTINEZ, '11/09/2026', '11/10/2026', '12/09/2026'],
    ['Pending', ANDERSON, '10/27/2026', '10/27/2026', '11/27/2026'],
    ['Requested', CHEN, '10/15/2026', '10/16/2026', '11/15/2026'],
    ['Completed', MARTINEZ, '09/08/2026', '10/01/2026', '10/08/2026'],
    ['Rejected', MARTINEZ, '08/11/2026', '08/20/2026', '09/11/2026'],
    ['Cancelled', ANDERSON, '07/02/2026', '07/03/2026', '08/02/2026'],
    /* Las más viejas, ya cerradas: como en red.dev (14), la tabla pasa de una página. */
    ['Completed', CHEN, '06/16/2026', '07/01/2026', '07/16/2026'],
    ['Completed', MARTINEZ, '05/26/2026', '06/12/2026', '06/26/2026'],
    ['Rejected', ANDERSON, '05/04/2026', '05/11/2026', '06/04/2026'],
    ['Completed', MARTINEZ, '04/13/2026', '04/30/2026', '05/13/2026'],
    ['Cancelled', CHEN, '03/23/2026', '03/24/2026', '04/23/2026'],
    ['Completed', ANDERSON, '03/02/2026', '03/20/2026', '04/02/2026'],
    ['Completed', MARTINEZ, '02/09/2026', '02/27/2026', '03/09/2026'],
  ]),
]

/* Vence en una semana o ya venció y sigue abierto: la fecha va en rojo, como red.dev. */
const FINALES = ['Delivered', 'Rejected', 'Cancelled', 'Completed', 'Expired']
export const urge = (r: Pick<Registro, 'expiration' | 'state'>) => {
  const f = new Date(r.expiration)
  return !FINALES.includes(r.state) && !Number.isNaN(f.getTime()) && f.getTime() - Date.now() < 7 * 86400000
}

/* ── Almacén ── */

let registros: Registro[] = SEMILLA

export const hoy = () => new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' })

/** Los registros de un tipo con su estado al día; los borrados no están. */
export const registrosDe = (kind: TipoRegistro): Registro[] =>
  registros.filter((r) => r.kind === kind).map((r) => tareaViva(r)).filter((r) => !r.borrada)

export const registroDe = (id: string | undefined) => TIPOS_REGISTRO.flatMap(registrosDe).find((r) => r.id === id)

/** Los creados con New para un paciente: entran a su Pending Task (Patient Dashboard) mientras sigan pendientes. */
export const creadosDe = (patientId: string): Registro[] => registros.filter((r) => r.id.startsWith('nuevo-') && r.patientId === patientId)

/** Los procedimientos vinculados a una orden o una derivación, para la columna Procedures de la tabla. */
export const procedimientosDeRegistro = (r: Registro): ProcedimientoFicha[] =>
  r.lab ? procedimientosDe(r.lab.procedimientos, PROCEDIMIENTOS_LAB) : r.derivacion ? procedimientosDe(r.derivacion.procedimientos, PROCEDIMIENTOS_REFERRAL) : []

/** Lo que la fila de Pending task muestra de un registro: su contenido, abierto o no todavía (dashboard.md, 2026-12-22). */
export function resumenDe(t: PendingTask): { con?: string; especialidad?: string; asap?: boolean; controlada?: boolean; chips: string[] } {
  const r = registros.find((x) => x.id === t.id) ?? contenidoDe(t)
  const chips = (ids: string[], catalogo: ProcedimientoFicha[]) => procedimientosDe(ids, catalogo).map((p) => \`\${p.codigo} - \${p.nombre}\`)
  if (r.lab) return { con: r.lab.laboratorio, asap: r.lab.asap, chips: chips(r.lab.procedimientos, PROCEDIMIENTOS_LAB) }
  if (r.receta) {
    const [primera, ...resto] = r.receta.medicaciones
    return { con: primera && nombreMedicacion(primera), controlada: r.receta.medicaciones.some((m) => m.controlada), chips: resto.map(nombreMedicacion) }
  }
  if (!r.derivacion) return { chips: [] }
  const { proveedor, procedimientos } = r.derivacion
  return { con: proveedor, especialidad: proveedoresDerivacion().find((p) => p.nombre === proveedor)?.especialidad, chips: chips(procedimientos, PROCEDIMIENTOS_REFERRAL) }
}

/** Crea o reemplaza un registro (New y Save de la ficha). */
export function guardarRegistro(r: Registro) {
  registros = registros.some((x) => x.id === r.id) ? registros.map((x) => (x.id === r.id ? r : x)) : [r, ...registros]
  avisarTareas()
}

/** La tarea de Pending Task que se abrió con Edit entra a su tabla, con su contenido, si todavía no estaba. */
export function asegurarRegistro(t: PendingTask | undefined) {
  if (!t?.id || !TIPOS_REGISTRO.includes(t.kind as TipoRegistro) || registros.some((r) => r.id === t.id)) return
  registros = [{ ...t, id: t.id, kind: t.kind as TipoRegistro, updated: t.register, ...contenidoDe(t) }, ...registros]
}

let serie = 1
/* Una derivación no pide vencimiento en su ficha (red.dev tampoco); la lista lo muestra: 30 días desde que se crea. */
const enUnMes = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 30).toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' }) }
/** Un registro nuevo, en Pending, a nombre del provider del encuentro (CON-2215: se registra el proveedor y la fecha). */
export const nuevoRegistro = (kind: TipoRegistro, paciente?: Partial<Pick<PendingTask, 'person' | 'initials' | 'patientId'>>): Registro => ({
  ...PACIENTE, person: paciente?.person ?? PACIENTE.person, initials: paciente?.initials ?? PACIENTE.initials, patientId: paciente?.patientId ?? PACIENTE.patientId,
  id: \`nuevo-\${kind.toLowerCase().replace(/\\s+/g, '-')}-\${serie++}\`, kind, state: 'Pending', provider: MARTINEZ,
  register: hoy(), updated: hoy(), expiration: kind === 'Referrals' ? enUnMes() : '', pdf: false,
})

export function useRegistros(kind: TipoRegistro) {
  const [, redibujar] = useState(0)
  useEffect(() => suscribirTareas(() => redibujar((n) => n + 1)), [])
  return registrosDe(kind)
}

/* Los laboratorios y los providers de derivación: los de ejemplo más los creados con New laboratory / New provider, que
   quedan para los registros que siguen, para la tabla y para el PDF. */
let laboratoriosCreados: Laboratorio[] = []
export const laboratorios = () => [...LABORATORIOS, ...laboratoriosCreados]
export const agregarLaboratorio = (l: Laboratorio) => { laboratoriosCreados = [...laboratoriosCreados, l] }
let proveedoresCreados: ProveedorDerivacion[] = []
export const proveedoresDerivacion = () => [...PROVEEDORES_DERIVACION, ...proveedoresCreados]
export const agregarProveedor = (p: ProveedorDerivacion) => { proveedoresCreados = [...proveedoresCreados, p] }

/* ── El documento con el contenido del registro: las plantillas de PDF de \`src/pdfs\` (las mismas que recibe el backend),
   completadas con lo cargado en la ficha. Ver design-reference/figma/modulos/pdfs.md. ── */

const procedimientosDe = (ids: string[], catalogo: ProcedimientoFicha[]) => catalogo.filter((p) => ids.includes(p.id))
const zona = (p: ProcedimientoFicha) => (p.pieza && p.pieza !== '-' ? [p.pieza, p.superficie && p.superficie !== '-' ? p.superficie : ''].filter(Boolean).join(' · ') : p.ubicacion && p.ubicacion !== '-' ? p.ubicacion : '-')
const fechaLarga = (s: string) => { const f = new Date(s); return s && !Number.isNaN(f.getTime()) ? largo(f) : s || '-' }
const siNo = (v: boolean) => (v ? 'Yes' : 'No')
/* Los IDs del documento, como los imprime red.dev: el de la Lab order es un UUID y el de la Prescription, ocho
   caracteres. Acá salen del id del registro, siempre los mismos. */
const hex = (semilla: string, n: number) => {
  let x = hash(semilla) || 1
  return Array.from({ length: n }, () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) & 15).toString(16) }).join('')
}
/* Con la versión (7) y la variante de los UUID de red.dev. */
const uuidDe = (id: string) => { const h = hex(id, 32); return \`\${h.slice(0, 8)}-\${h.slice(8, 12)}-7\${h.slice(13, 16)}-9\${h.slice(17, 20)}-\${h.slice(20)}\` }
const peso = (b?: number) => (b === undefined ? '-' : b < 1024 * 1024 ? \`\${Math.max(1, Math.round(b / 1024))} KB\` : \`\${(b / 1024 / 1024).toFixed(1)} MB\`)
/* Documents Uploaded y sus anexos: tiene hoja de anexo la imagen que se subió en esta sesión (hay archivo para mostrar);
   los adjuntos de ejemplo y los PDF sólo se listan (el backend agrega los PDF detrás). */
const esImagen = (nombre: string) => /\\.(jpe?g|png)$/i.test(nombre)
const adjuntosDe = (lista: Adjunto[]) => {
  let letra = 0
  return {
    has_documents: lista.length > 0,
    attachments: lista.map((a) => {
      const conHoja = !!a.url && esImagen(a.nombre)
      return { annex_label: conHoja ? String.fromCharCode(65 + letra++) : '', name: a.nombre, file_type: /\\.pdf$/i.test(a.nombre) ? 'PDF' : 'Image', file_size: peso(a.bytes), has_file: conHoja, is_image: conHoja, file_url: a.url ?? '' }
    }),
  }
}
const PLANTILLA: Record<TipoRegistro, string> = { 'Lab orders': 'lab-order', Prescriptions: 'prescription', Referrals: 'referral' }

/** El HTML del documento de un registro (o de la tarea que todavía no se abrió); sin plantilla (Clinical note), nada. */
export function hojaDeRegistro(t: PendingTask): string | undefined {
  const pdf = PDFS.find((x) => x.id === PLANTILLA[t.kind as TipoRegistro])
  if (!pdf) return undefined
  /* La tarea llega con sus cambios (tareaViva): si ya se pidió, \`updated\` es la fecha de ese cambio. */
  const r: Registro = registroDe(t.id) ?? { ...t, id: t.id ?? '', kind: t.kind as TipoRegistro, updated: (t as { updated?: string }).updated ?? t.register, ...contenidoDe(t) }
  const p = paciente(r.person)
  const provider = (r.provider ?? '').replace(/^Dr\\.\\s*/, '')
  const edad = Math.floor((Date.now() - p.nacimiento.getTime()) / 31557600000)
  /* La firma del provider queda puesta cuando el documento ya salió (la orden pedida, la receta activa…). */
  const firmado = r.state === 'Pending' ? {} : { provider_signed_date: fechaLarga(r.updated), provider_signature_image: '' }
  const comunes: Datos = {
    ...COMUNES, patient_name: r.person, patient_birth_date: \`\${largo(p.nacimiento)} (\${edad} yrs)\`, patient_phone: p.telefono, patient_email: p.email,
    patient_address: p.direccion, provider_name: provider, provider_email: mailProvider(provider),
  }
  let propios: Datos = {}
  if (r.lab) {
    const lab = laboratorios().find((l) => l.nombre === r.lab!.laboratorio)
    const permanentes = r.lab.dientes.filter((d) => /^\\d+$/.test(d))
    propios = {
      lab_order_id: uuidDe(r.id), expiration_date: fechaLarga(r.expiration), lab_name: r.lab.laboratorio, lab_phone: lab?.telefono ?? '-', lab_email: lab?.email ?? '-', lab_address: lab?.direccion ?? '-',
      /* Un renglón por dato: ASAP, el trabajo y los procedimientos vinculados (clinical-mode.md, 2026-11-27); las
         indicaciones van en su sección, como red.dev (pdfs.md, 2026-11-28). */
      work_request: [
        r.lab.asap ? 'ASAP.' : '', r.lab.trabajo,
        ...procedimientosDe(r.lab.procedimientos, PROCEDIMIENTOS_LAB).map((x, i) => \`\${i ? '' : 'Procedures:\\n'}\${x.codigo} · \${x.nombre}\${zona(x) !== '-' ? \` (\${zona(x)})\` : ''}\`),
      ].filter(Boolean).join('\\n'),
      special_instructions: r.lab.indicaciones.trim(),
      /* La dentición que tiene dientes marcados; con dientes de las dos, Mixed dibuja las dos arcadas. */
      dentition: permanentes.length && permanentes.length < r.lab.dientes.length ? 'Mixed' : permanentes.length || !r.lab.dientes.length ? 'Permanent' : 'Primary',
      has_teeth: r.lab.dientes.length > 0,
      teeth: r.lab.dientes.map((d) => ({ tooth: d, surfaces: (r.lab!.superficies[d] ?? []).join(', ') })),
      ...adjuntosDe(r.lab.adjuntos),
    }
  } else if (r.receta) {
    propios = {
      prescription_id: hex(r.id, 8).toUpperCase(), issued_date: fechaLarga(r.register), expiration_date: fechaLarga(r.expiration), additional_indications: r.receta.indicaciones,
      medications: r.receta.medicaciones.map((m) => ({
        drug_name: m.nombre, strength: nombreMedicacion({ ...m, nombre: '' }), dosage_form: m.forma,
        dose: [m.dosis, unidadDeDosis(m.dosis, m.unidadDosis)].filter(Boolean).join(' '), route: m.via.toLowerCase(), frequency: m.frecuencia.toLowerCase(),
        duration: \`\${m.duracion} \${(Number(m.duracion) === 1 ? m.unidadDuracion.replace(/s$/, '') : m.unidadDuracion).toLowerCase()}\`, quantity: m.cantidad, refills: m.refills || '0',
        generic_substitution: m.generico ? 'Allowed' : 'Not allowed', controlled_substance: siNo(m.controlada),
      })),
      ...firmado,
    }
  } else if (r.derivacion) {
    const d = r.derivacion
    const destino = proveedoresDerivacion().find((x) => x.nombre === d.proveedor)
    propios = {
      created_date: fechaLarga(r.register), asap: siNo(d.asap), mandatory: siNo(d.obligatoria),
      contact_name: d.proveedor, contact_type: 'Dentist', contact_specialty: destino?.especialidad || '-',
      contact_phone: destino?.telefono || '-', contact_email: destino?.email || '-', contact_address: destino?.direccion || '-',
      procedures: procedimientosDe(d.procedimientos, PROCEDIMIENTOS_REFERRAL).map((x) => ({ code: x.codigo, description: x.nombre, anatomic_area: zona(x), findings: [], diagnoses: [] })),
      referral_note: d.nota,
      ...adjuntosDe(d.adjuntos),
      ...firmado,
    }
  }
  return completar(htmlDe(pdf), { ...comunes, ...propios })
}

export { LAB_VACIO }
`})))()}export{r as n,n as r,i as t};