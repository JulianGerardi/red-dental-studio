import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { PatientRow, PatientStatus } from '@/components/patients/PatientsTable'

/* Store en memoria de la lista de pacientes. Alta y edición se reflejan en la
   tabla al instante. No persiste entre recargas: es un prototipo de diseño y
   guardar en localStorage haría que la demo arranque con datos sucios. */

/* Los datos del formulario de paciente: General, Guardian y Demography en New Patient (CON-1328); General, Demography,
   Contact y Address en Edit Patient (CON-1329). Ver design-reference/figma/modulos/patients.md, 2026-11-18. */
export type DatosPaciente = {
  first: string
  middle: string
  last: string
  birthday: string
  email: string
  interpreter: boolean
  /** Alta: pedir la cuenta del portal. Edición: la cuenta ya existe (se muestra "Linked"). */
  portal: boolean
  /* Guardian (CON-2858; patients.md, 2026-11-04): una persona del sistema elegida en el buscador (\`guardianName\`) o una
     nueva (\`guardianNuevo\` y sus datos \`g…\`). Contacto y dirección se piden si es nueva o si la elegida no los tiene. */
  guardianName: string
  guardianNuevo: boolean
  gFirst: string
  gLast: string
  gEmail: string
  gDob: string
  gCodigo: string
  gArea: string
  gNumero: string
  gExt: string
  gLinea1: string
  gLinea2: string
  gPais: string
  gEstado: string
  gCiudad: string
  gZip: string
  guardianGarante: boolean
  guardianRel: string
  /* Demographic Information, como en 2.0 (CON-1328). */
  gender: string
  race: string
  ethnicity: string
  marital: string
  profession: string
  nationality: string
  language: string
  religion: string
  /* Contact y Address del paciente: se cargan en Edit Patient (CON-1329). */
  codigo: string
  area: string
  numero: string
  ext: string
  linea1: string
  linea2: string
  pais: string
  estado: string
  ciudad: string
  zip: string
}

export const VACIO_PACIENTE: DatosPaciente = {
  first: '', middle: '', last: '', birthday: '', email: '', interpreter: false, portal: false,
  guardianName: '', guardianNuevo: false, gFirst: '', gLast: '', gEmail: '', gDob: '',
  gCodigo: '(+1) United States', gArea: '', gNumero: '', gExt: '', gLinea1: '', gLinea2: '', gPais: '', gEstado: '', gCiudad: '', gZip: '',
  guardianGarante: false, guardianRel: '',
  gender: '', race: '', ethnicity: '', marital: '', profession: '', nationality: '', language: 'English', religion: '',
  codigo: '(+1) United States', area: '', numero: '', ext: '', linea1: '', linea2: '', pais: '', estado: '', ciudad: '', zip: '',
}

/* Lo que se sabe de cada paciente más allá de la fila de la tabla, para que Edit Patient abra con los datos cargados.
   Los que no están acá arman lo que tienen de la fila (nombre, nacimiento, email). */
const DETALLE_SEMILLA: Record<string, Partial<DatosPaciente>> = {
  'abril-viola': {
    portal: true, gender: 'Female', nationality: 'United States', area: '555', numero: '1234567',
    linea1: '123 Maple Street', pais: 'United States', estado: 'Arizona', ciudad: 'Phoenix', zip: '85016',
  },
  'sofia-chen': {
    guardianName: 'Elena Chen', guardianRel: 'Parent', gender: 'Female', language: 'Spanish', area: '555', numero: '9876543',
    linea1: '88 Bay Road', pais: 'United States', estado: 'Florida', ciudad: 'Miami', zip: '33101',
  },
  'daniel-ortiz': { interpreter: true, language: 'Spanish', portal: true, gender: 'Male' },
}

/* El paciente del dashboard (/patients/john-smith) no está en la tabla. */
export const DATOS_JOHN_SMITH: DatosPaciente = {
  ...VACIO_PACIENTE, first: 'John', last: 'Smith', birthday: '01/28/1999', email: 'john.smith@hotmail.com', portal: true,
  gender: 'Male', language: 'Spanish', area: '555', numero: '0104477',
  linea1: '456 Oak Avenue', pais: 'United States', estado: 'California', ciudad: 'Los Angeles', zip: '90012',
}

export const SEMILLA: PatientRow[] = [
  { id: 'abril-viola', name: 'Abril Viola', initials: 'av', birthday: '04/02/2025', email: 'Abril@gmail.com', status: 'Active' },
  { id: 'marco-rivera', name: 'Marco Rivera', initials: 'mr', birthday: '01/15/2025', email: 'marco.r@gmail.com', status: 'Active' },
  { id: 'sofia-chen', name: 'Sofia Chen', initials: 'sc', birthday: '03/08/2025', email: 'sofia.chen@mail.com', status: 'Inactive' },
  { id: 'daniel-ortiz', name: 'Daniel Ortiz', initials: 'do', birthday: '02/20/2025', email: 'd.ortiz@outlook.com', status: 'Active' },
  { id: 'thomas-davis', name: 'Thomas Davis', initials: 'td', birthday: '05/30/2025', email: 'thomas.davis@email.com', status: 'Active' },
  { id: 'lena-park', name: 'Lena Park', initials: 'lp', birthday: '05/11/2025', email: 'lena.park@email.com', status: 'Inactive' },
  { id: 'mark-wilson', name: 'Mark Wilson', initials: 'mw', birthday: '06/02/2025', email: 'mark.wilson@email.com', status: 'Active' },
  { id: 'sophia-johnson', name: 'Sophia Johnson', initials: 'sj', birthday: '04/20/2025', email: 'sophia.johnson@email.com', status: 'Active' },
  { id: 'robert-brown', name: 'Robert Brown', initials: 'rb', birthday: '03/15/2025', email: 'robert.brown@email.com', status: 'Inactive' },
  { id: 'emily-clark', name: 'Emily Clark', initials: 'ec', birthday: '07/08/2025', email: 'emily.clark@email.com', status: 'Active' },
  { id: 'james-wilson', name: 'James Wilson', initials: 'jw', birthday: '06/03/2025', email: 'j.wilson@corp.com', status: 'Active' },
]

/* Se exporta: lo usa también AppointmentCardCompacta (dashboard/AppointmentCard.tsx) para armar el id del paciente a
   partir del nombre del turno, sin pasar por el store (patients.md, 2026-10-19). */
export const slug = (s: string) => s.toLowerCase().trim().replace(/\\s+/g, '-')
/* Las iniciales van en minúscula, como en el Figma. */
const iniciales = (first: string, last: string) =>
  ((first[0] ?? '') + (last[0] ?? '')).toLowerCase()

function aFila(d: DatosPaciente, id: string): PatientRow {
  const name = [d.first, d.middle, d.last].filter(Boolean).join(' ').trim()
  return {
    id,
    name: name || 'Sin nombre',
    initials: iniciales(d.first, d.last) || '??',
    birthday: d.birthday || '—',
    email: d.email || '—',
    status: 'Active' as PatientStatus,
  }
}

function datosDeFila(r: PatientRow): DatosPaciente {
  const [first = '', ...resto] = r.name.split(' ')
  return { ...VACIO_PACIENTE, first, last: resto.join(' '), birthday: r.birthday, email: r.email === '—' ? '' : r.email, ...DETALLE_SEMILLA[r.id] }
}

type Ctx = {
  patients: PatientRow[]
  addPatient: (d: DatosPaciente) => PatientRow
  updatePatient: (id: string, d: DatosPaciente) => void
  getPatient: (id: string) => PatientRow | undefined
  /** Active / Inactive desde el ⋮ de Recent patients (patients.md, 2026-12-02). */
  setStatus: (id: string, status: PatientStatus) => void
  /** Todo lo cargado de un paciente, para precargar Edit Patient. */
  datosDe: (id: string) => DatosPaciente | undefined
}

const PatientsCtx = createContext<Ctx | null>(null)

export function PatientsProvider({ children }: { children: React.ReactNode }) {
  const [patients, setPatients] = useState<PatientRow[]>(SEMILLA)
  const [guardados, setGuardados] = useState<Record<string, DatosPaciente>>({})

  const addPatient = useCallback((d: DatosPaciente) => {
    const base = slug([d.first, d.last].filter(Boolean).join(' ')) || 'paciente'
    let id = base
    let n = 2
    setPatients((prev) => {
      while (prev.some((p) => p.id === id)) id = \`\${base}-\${n++}\`
      return [aFila(d, id), ...prev]
    })
    setGuardados((prev) => ({ ...prev, [id]: d }))
    return aFila(d, id)
  }, [])

  const updatePatient = useCallback((id: string, d: DatosPaciente) => {
    setPatients((prev) => prev.map((p) => (p.id === id ? { ...aFila(d, id) , status: p.status } : p)))
    setGuardados((prev) => ({ ...prev, [id]: d }))
  }, [])

  const setStatus = useCallback((id: string, status: PatientStatus) => {
    setPatients((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)))
  }, [])

  const getPatient = useCallback(
    (id: string) => patients.find((p) => p.id === id),
    [patients],
  )

  const datosDe = useCallback((id: string) => {
    const fila = patients.find((p) => p.id === id)
    return guardados[id] ?? (fila ? datosDeFila(fila) : undefined)
  }, [patients, guardados])

  const value = useMemo(
    () => ({ patients, addPatient, updatePatient, setStatus, getPatient, datosDe }),
    [patients, addPatient, updatePatient, setStatus, getPatient, datosDe],
  )
  return <PatientsCtx.Provider value={value}>{children}</PatientsCtx.Provider>
}

export function usePatients() {
  const ctx = useContext(PatientsCtx)
  if (!ctx) throw new Error('usePatients debe usarse dentro de <PatientsProvider>')
  return ctx
}
`})))()}export{r as n,n as r,i as t};