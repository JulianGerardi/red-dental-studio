import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { Dispatch, SetStateAction } from 'react'
import type { AreaRx } from '../dental/AreaRadiografia'
import type { Finding } from '../dental/data'
import { cual, descriptor, limpiar, numero, type ExamenVoz } from './comandos'

/* Cada examen que se suma al modo voz es un módulo: su estado, qué hace cada orden y qué sugerir; su pantalla está al
   lado (Escena*). Ver design-reference/figma/modulos/clinical-mode.md (2026-12-13). */

export type TonoVoz = 'idle' | 'listen' | 'ok' | 'warn'
export type Respuesta = { tono: TonoVoz; respuesta: string }
export const hecho = (respuesta: string): Respuesta => ({ tono: 'ok', respuesta })
export const aviso = (respuesta: string): Respuesta => ({ tono: 'warn', respuesta })
export const pide = (respuesta: string): Respuesta => ({ tono: 'listen', respuesta })

export type ContextoVoz = {
  examen: ExamenVoz
  conEncuentro: boolean
  findings: Finding[]
  setFindings: Dispatch<SetStateAction<Finding[]>>
  /** Deja lista la vuelta de "Undo": qué dice al deshacer y cómo. Si \`vuelta\` devuelve un estado, el módulo vuelve a él. */
  anotar: (texto: string, vuelta: () => unknown) => void
  /** Lo anterior ya no se puede deshacer (se guardó o cambió el examen). */
  olvidar: () => void
}
export type ModuloVoz<S> = {
  inicial: () => S
  /** null: no es una orden de este examen. */
  orden: (s: S, f: string, c: ContextoVoz) => (Respuesta & { s?: S }) | null
  tips: (s: S, c: ContextoVoz) => string[]
  /** Lo propio del examen arriba a la derecha (cambios sin guardar, lo elegido). */
  info?: (s: S, c: ContextoVoz) => string
}

export type NuevaCondicion = {
  tipo: 'condicion'
  punto?: { x: number; y: number }
  area?: AreaRx
  regiones?: string[]
  condicion?: string
  opciones?: string[]
  descriptors: Record<string, string>
}

/** New Condition dicha: la condición (por nombre o por el número de la opción), los descriptores y Save. \`aprox\`: también por sonido. */
export function dictarCondicion(fl: NuevaCondicion, dicho: string, nombres: string[], noAplica: (nombre: string) => string | null = () => null, aprox = false):
  { fl: NuevaCondicion; respuesta: string } | { aviso: string } | 'save' {
  let f = dicho
  if (!fl.condicion) {
    if (aprox) {
      /* El nombre entero o, palabra por palabra, las que suenan como las de alguna condición ("carries" es "caries"). */
      const entera = cual(f, nombres), palabras = [...new Set(nombres.flatMap((n) => limpiar(n).split(' ')))]
      f = entera ? limpiar(entera) : f.split(' ').map((p) => cual(p, palabras) ?? p).join(' ')
    }
    const elegir = (condicion: string) => {
      const motivo = noAplica(condicion)
      return motivo ? { aviso: \`Does not apply: \${motivo}\` } : { fl: { ...fl, condicion, opciones: undefined }, respuesta: 'Condition set · add descriptors or save' }
    }
    const n = numero(f)
    if (fl.opciones && n && fl.opciones[n - 1]) return elegir(fl.opciones[n - 1]!)
    /* Por palabras enteras: "no" no es "No Findings" ni "finding" es "findings". */
    const dan = f.length < 4 ? nombres.filter((x) => limpiar(x) === f) : nombres.filter((x) => \` \${limpiar(x)} \`.includes(\` \${f} \`))
    const exacta = dan.find((x) => limpiar(x) === f) ?? (dan.length === 1 ? dan[0] : undefined)
    if (exacta) return elegir(exacta)
    if (dan.length) return { fl: { ...fl, opciones: dan.slice(0, 4) }, respuesta: \`\${Math.min(dan.length, 4)} conditions match · say a number\` }
    return { aviso: \`No condition matches “\${f}”.\` }
  }
  if (f === 'save') return 'save'
  const d = descriptor(f, aprox)
  if (!d) return { aviso: 'Say a descriptor, like “Red”, or “Save”.' }
  return { fl: { ...fl, descriptors: { ...fl.descriptors, [d.id]: d.opcion } }, respuesta: \`\${d.rotulo}: \${d.opcion} · add more or save\` }
}

export const mayuscula = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)
`})))()}export{r as n,n as r,i as t};