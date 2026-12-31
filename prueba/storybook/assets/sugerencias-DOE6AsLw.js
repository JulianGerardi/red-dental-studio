import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { limpiar, parecidas } from '@/components/clinical/voz/comandos'
import { IR } from './contexto'

/* Qué ofrecer mientras se habla o se escribe en el celular. Ver clinical-mode.md (2026-12-31, voz en el celular). */

/** Lo que se lee y las otras palabras con las que se lo puede nombrar. */
export type Frase = { dice: string; claves?: string }

/* Las que solas no dicen nada. */
const VACIAS = new Set(['go', 'to', 'open', 'show', 'me', 'the', 'my', 'i', 'want', 'need', 'a', 'and', 'for', 'of', 'in', 'on', 'is', 'can', 'you', 'please', 'see', 'take'])

const destino = (t: string) => t.match(IR)?.[1] ?? t

/** Lo que se quiso decir: primero por cómo suena ("treetment"), después por una palabra que coincida. */
export function quisoDecir(oido: string, frases: Frase[]): string[] {
  const t = destino(limpiar(oido)), por = new Map(frases.map((f) => [destino(limpiar(f.dice)), f.dice]))
  const suenan = parecidas(t, [...por.keys()], 3).map((k) => por.get(k)!)
  return suenan.length ? suenan : sugerir(oido, frases, true, 3)
}

/** Las frases que contienen lo dicho hasta ahora; con \`alguna\`, alcanza con que coincida una palabra. */
export function sugerir(texto: string, frases: Frase[], alguna = false, max = 6): string[] {
  const t = limpiar(texto)
  if (!t) return []
  const palabras = destino(t).split(' ').filter((p) => p && !VACIAS.has(p))
  const vistas = new Set<string>()
  const lleva = IR.test(t)
  return frases.filter(({ dice, claves }) => {
    const frase = limpiar(dice)
    if (lleva && !IR.test(frase)) return false
    const en = \`\${frase} \${claves ?? ''}\`.split(' ')
    const esta = (p: string) => en.some((x) => x.startsWith(p))
    const va = palabras.length ? (alguna ? palabras.some((p) => p.length > 2 && esta(p)) : palabras.every(esta)) : !alguna && frase.startsWith(t)
    if (!va || vistas.has(frase)) return false
    vistas.add(frase)
    return true
  }).slice(0, max).map((f) => f.dice)
}
`})))()}export{r as n,n as r,i as t};