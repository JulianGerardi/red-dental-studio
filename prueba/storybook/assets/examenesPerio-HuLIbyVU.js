import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { getStatusChart, importStatus } from 'react-advanced-odontogram'
import { editarGuardado, fdiDe } from './estadoOdontograma'

/* Los exámenes periodontales del paciente (selector Exams y New exam de red.dev). El sondaje vive por pieza en el
   odontograma (\`teeth[n].perio\` y \`mobility\`): al cambiar de examen se guarda el del que se deja y se carga el elegido.
   Ver design-reference/figma/modulos/clinical-mode.md (2026-11-28, Periodontal). */

export type ExamenPerio = { id: string; fecha: string }
type Sondaje = Record<string, { perio?: unknown; mobility?: unknown }>
type Estado = { teeth?: Record<string, Record<string, unknown>> } & Record<string, unknown>

const sitios = (pd: number[], bop: string[] = []) => ({
  pd: Object.fromEntries(['MB', 'B', 'DB', 'ML', 'L', 'DL'].map((s, i) => [s, pd[i]])), gm: {}, bop, sup: [],
})

/* El de octubre trae sondaje en 2 a 5 y 30, para que se vea el cambio al elegirlo. */
let examenes: ExamenPerio[] = [{ id: 'pe-2', fecha: '01/16/2026 07:09 AM' }, { id: 'pe-1', fecha: '10/13/2025 12:51 PM' }]
let elegido = 'pe-2'
const guardados: Record<string, Sondaje> = {
  'pe-1': {
    [fdiDe(2)]: { perio: sitios([4, 3, 5, 4, 3, 4], ['MB', 'DB']), mobility: 'none' },
    [fdiDe(3)]: { perio: sitios([5, 4, 6, 5, 4, 5], ['MB', 'B', 'DB']), mobility: 'none' },
    [fdiDe(4)]: { perio: sitios([3, 2, 3, 3, 2, 3]), mobility: 'none' },
    [fdiDe(5)]: { perio: sitios([3, 3, 4, 3, 2, 3], ['DB']), mobility: 'none' },
    [fdiDe(30)]: { perio: sitios([6, 5, 6, 5, 4, 6], ['MB', 'B']), mobility: 'none' },
  },
}

export const listaExamenes = () => examenes
export const examenElegido = () => elegido

function leerSondaje(): Sondaje {
  const teeth = (getStatusChart() as Estado).teeth ?? {}
  return Object.fromEntries(Object.entries(teeth).map(([n, t]) => [n, { perio: t.perio, mobility: t.mobility }]))
}

function conSondaje(estado: Estado, s: Sondaje = {}): Estado {
  Object.entries(estado.teeth ?? {}).forEach(([n, t]) => {
    if (s[n]?.perio) t.perio = s[n].perio
    else delete t.perio
    t.mobility = s[n]?.mobility ?? 'none'
  })
  return estado
}

function escribirSondaje(s?: Sondaje) {
  importStatus(conSondaje(structuredClone(getStatusChart()) as Estado, s))
}

/** Guarda el sondaje del examen que se deja y carga el del elegido. */
export function elegirExamen(id: string) {
  if (id === elegido) return
  guardados[elegido] = leerSondaje()
  elegido = id
  escribirSondaje(guardados[id])
}

/** New exam: el chart queda en blanco para cargar; el examen recién existe con Save measures (red.dev). */
export function empezarBorrador() {
  guardados[elegido] = leerSondaje()
  escribirSondaje()
}

/** Save measures: el borrador pasa a ser el examen más reciente, con lo cargado. */
export function guardarBorrador(fecha: string): ExamenPerio {
  const nuevo = { id: \`pe-\${Date.now()}\`, fecha }
  examenes = [nuevo, ...examenes]
  elegido = nuevo.id
  return nuevo
}

/** Cancel del borrador: vuelve el examen que estaba elegido, con su sondaje. Al salir del examen la librería ya no está:
    se corrige la copia guardada. */
export function descartarBorrador({ saliendo = false } = {}) {
  if (saliendo) editarGuardado((e) => conSondaje(structuredClone(e) as Estado, guardados[elegido]))
  else escribirSondaje(guardados[elegido])
}
`})))()}export{n,i as r,r as t};