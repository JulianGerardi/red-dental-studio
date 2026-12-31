import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { createContext, useContext, useEffect, useRef } from 'react'
import type { Respuesta } from '@/components/clinical/voz/modulos'

/* La voz de toda la app es una sola barra (AsistenteVoz). Cada pantalla le suma lo suyo con useManejadorVoz: lo último
   que se montó se prueba primero. Ver clinical-mode.md (2026-12-30, voz en Treatment). */

/** "Go to…", y como sale hablando: "I want to see the treatment". */
export const IR = /^(?:i (?:want|need) to (?:see|open|go to)|let me see|show me|take me to|go to|open|show) (?:me )?(?:the |my )?(.+)$/

export type ManejadorVoz = {
  /** null: no es una orden de esta pantalla. \`aprox\`: también por cómo suena. */
  orden: (f: string, aprox: boolean) => Respuesta | null
  /** Con esto prendido, lo que no es una orden se escribe tal cual (preguntas de texto). */
  dictar?: ((texto: string) => Respuesta) | null
  /** Las órdenes de esta pantalla ahora. */
  frases: () => string[]
  /** Lo que se puede contestar ahora, como se lee en la pantalla: se ofrece para tocar cuando la voz falla. */
  opciones?: string[]
  /** Se pueden decir por su número. */
  numeradas?: boolean
  /** Las marcadas, si admite varias: tocar una marcada la saca. */
  elegidas?: string[]
  /** La pregunta que está escuchando y qué se le puede decir: el panel la muestra como parte de la conversación. */
  pregunta?: string
  pista?: string
  /** Órdenes a mano en el panel. */
  sugerencias?: string[]
  /** Hay algo que deshacer: la barra muestra Undo al lado de lo entendido. */
  deshacer?: boolean
  /** Por dónde va, a la derecha de la barra ("7 of 40"). */
  avance?: string
  /** Lo que se lee en voz alta cuando cambia, con Read aloud prendido. */
  leer?: string
  /** Qué se muestra con "Help": lo que se dice y para qué. */
  ayuda?: [string, string][]
}

export type AsistenteVoz = {
  prendida: boolean
  /** Prendida y sin pausar: la pantalla marca dónde está la voz. */
  activa: boolean
  /** Con el botón que la prende: de ahí nace. */
  prender: (boton?: Element) => void
  apagar: () => void
  registrar: (id: string, capa: number, m: { current: ManejadorVoz }) => () => void
  /** Avisa que lo que dice un manejador (avance, leer, ayuda) cambió. */
  actualizar: () => void
  /** Otra pantalla usa el micrófono (el Voice mode del TV). */
  ceder: (si: boolean) => void
}

export const ContextoVoz = createContext<AsistenteVoz | null>(null)
export const useAsistenteVoz = () => useContext(ContextoVoz)

/** Suma las órdenes de una pantalla mientras está montada. \`capa\`: la más alta se prueba primero. */
export function useManejadorVoz(id: string, capa: number, m: ManejadorVoz) {
  const voz = useAsistenteVoz()
  const vivo = useRef(m)
  vivo.current = m
  const registrar = voz?.registrar, actualizar = voz?.actualizar
  useEffect(() => registrar?.(id, capa, vivo), [registrar, id, capa])
  useEffect(() => { actualizar?.() }, [actualizar, m.avance, m.leer, m.deshacer, m.pregunta, m.elegidas?.length])
}
`})))()}export{n,i as r,r as t};