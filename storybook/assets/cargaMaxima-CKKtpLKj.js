import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useSyncExternalStore } from 'react'

/* Carga máxima: la app arranca con muchos más datos de los mismos campos, para ver cuánto soporta; cambiar de clínica
   en Location vuelve a los datos normales hasta recargar. Los e2e arrancan normales (\`carga=normal\` en sessionStorage,
   e2e.config.ts). Ver design-reference/figma/README.md, "Carga máxima". */
let maxima = typeof sessionStorage === 'undefined' || sessionStorage.getItem('carga') !== 'normal'
const avisos = new Set<() => void>()
export const salirDeCargaMaxima = () => {
  if (!maxima) return
  maxima = false
  avisos.forEach((f) => f())
}
export const useCargaMaxima = () =>
  useSyncExternalStore((f) => { avisos.add(f); return () => { avisos.delete(f) } }, () => maxima)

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