import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useSyncExternalStore } from 'react'

/* Cada clínica de Location trae su agenda, con los mismos campos y distinta cantidad, para ver cuánto soporta cada
   pantalla; la app arranca en Abril. Los e2e y el Storybook van siempre con la normal (\`carga=normal\` en sessionStorage).
   Ver design-reference/figma/README.md, "Carga por clínica". */
export type Carga = 'maxima' | 'alta' | 'media' | 'picos' | 'normal'
export const CARGA_DE_SEDE: Record<string, Carga> = {
  Abril: 'maxima', 'Alaska Medical': 'normal', 'Bayside Dental': 'media', 'Northgate Clinic': 'alta', 'Riverside Care': 'picos',
}
const forzada = typeof sessionStorage !== 'undefined' && sessionStorage.getItem('carga') === 'normal'
let sede = 'Abril'
const avisos = new Set<() => void>()
export const elegirSede = (nombre: string) => {
  if (nombre === sede) return
  sede = nombre
  avisos.forEach((f) => f())
}
/** La clínica elegida en Location: también decide los permisos (lib/permisos). */
export const useSede = () => useSyncExternalStore((f) => { avisos.add(f); return () => { avisos.delete(f) } }, () => sede)
export const useCarga = (): Carga => {
  const s = useSede()
  return forzada ? 'normal' : CARGA_DE_SEDE[s] ?? 'normal'
}

/* Lo que cambia por paciente (Patient Dashboard y Documents) según la carga. */
export const PACIENTE_DE_CARGA: Record<Exclude<Carga, 'normal'>, { turnos: number; tareas: number; pendientes: number; documentos: number }> = {
  maxima: { turnos: 56, tareas: 15, pendientes: 48, documentos: 300 },
  alta: { turnos: 30, tareas: 8, pendientes: 24, documentos: 120 },
  media: { turnos: 14, tareas: 5, pendientes: 12, documentos: 36 },
  picos: { turnos: 20, tareas: 10, pendientes: 6, documentos: 60 },
}

const NOMBRES = ['Mara', 'Elias', 'Ines', 'Noah', 'Sofia', 'Daniel', 'Lena', 'Thomas', 'Abril', 'John', 'Nadia', 'Tomas', 'Bruno',
  'Alma', 'Ciro', 'Lucia', 'Ruben', 'Emily', 'Robert', 'Sophia', 'Mark', 'Marco', 'Julia', 'Pablo', 'Valentina', 'Diego',
  'Camila', 'Hugo', 'Olivia', 'Lucas', 'Emma', 'Mateo', 'Chloe', 'Samuel', 'Zoe', 'Leo', 'Martina', 'Iker', 'Elena', 'Julian']
const APELLIDOS = ['Otero', 'Aguirre', 'Bermudez', 'Smith', 'Chen', 'Ortiz', 'Park', 'Davis', 'Viola', 'Serrano', 'Vidal',
  'Calvo', 'Duarte', 'Esquivel', 'Clark', 'Brown', 'Johnson', 'Wilson', 'Rivera', 'Romero', 'Ferrer', 'Ruiz', 'Navarro',
  'Ortega', 'Medina', 'Grant', 'Moreno', 'Fischer', 'Rossi', 'Martin', 'Turner', 'Bianchi', 'Paz', 'Soto', 'Marquez', 'Vega']

/* El nombre número \`i\`, sin repetir hasta 1.440 combinaciones. */
export const nombreNumero = (i: number) =>
  \`\${NOMBRES[i % NOMBRES.length]} \${APELLIDOS[(i + Math.floor(i / NOMBRES.length)) % APELLIDOS.length]}\`
`})))()}export{n,i as r,r as t};