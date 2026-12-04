import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useSearchParams } from 'react-router-dom'

/* Carga máxima (\`?load=max\`): cada pantalla con muchos más datos de los mismos campos, para ver cuánto soporta.
   Ver design-reference/figma/README.md, "Carga máxima". */
export const useCargaMaxima = () => useSearchParams()[0].get('load') === 'max'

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