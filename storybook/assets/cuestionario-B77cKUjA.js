import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { cifra, cual, limpiar, numero } from '@/components/clinical/voz/comandos'
import { superficiesDe, type SuperficieLab } from '@/components/clinical/dental/RuedaSuperficies'
import { formatMDY } from '@/lib/fecha'
import { esPiezas, textoRespuesta, type Piezas, type Pregunta, type Valor } from '@/data/workflows'

/* De lo dicho a la respuesta de una pregunta de Treatment, según su tipo. Sin estado ni React: es lo que reutiliza Vosk
   (CON-4317). Ver design-reference/figma/modulos/clinical-mode.md (2026-12-30, voz en Treatment). */

/** \`sigue\`: la respuesta está completa y se pasa a la próxima. Con varias opciones, piezas o texto se espera "Next". */
export type Leida = { valor: Valor; sigue: boolean; dicho?: string } | { aviso: string }

const SI = ['yes', 'yeah', 'yep', 'correct', 'positive'], NO = ['no', 'nope', 'negative']

/* Los números escritos y dichos son lo mismo: "1–2 weeks" y "one to two weeks". */
const canon = (t: string) => limpiar(t.replace(/[–—]/g, ' to ')).split(' ').map((p) => { const n = /^\\d+$/.test(p) || p === 'to' || p === 'for' ? null : numero(p); return n === null ? p : String(n) }).join(' ')

/** Las opciones de una pregunta, en el orden en que se numeran en la pantalla. */
export const opcionesDe = (p: Pregunta): string[] =>
  p.tipo === 'range' && p.rango ? Array.from({ length: p.rango.max - p.rango.min + 1 }, (_, i) => String(p.rango!.min + i)) : p.opciones ?? []
/** Sólo se numeran las opciones con nombre: en una escala el número ya es la respuesta, y Yes / No se dice. */
export const seNumera = (p: Pregunta) => p.tipo === 'single' || p.tipo === 'multiple'

/** Una opción por su nombre, por una parte que no se repita ("trauma") o por su número. \`aprox\`: también por cómo suena. */
function opcion(t: string, opciones: string[], aprox: boolean): string | undefined {
  const c = canon(t.replace(/^(?:option|number) /, ''))
  const formas = opciones.flatMap((o) => [o, ...o.split('/')].map((x) => ({ o, x: canon(x) })))
  const igual = formas.find((f) => f.x === c)?.o
  if (igual) return igual
  /* \`canon\` separa los compuestos ("thirty seven" es "30 7"): el número se lee de lo dicho. */
  const n = numero(c) ?? numero(limpiar(t.replace(/^(?:option|number) /, '')))
  if (n) return opciones[n - 1]
  const parte = c.length >= 4 ? opciones.filter((o) => \` \${canon(o)} \`.includes(\` \${c} \`)) : []
  if (parte.length === 1) return parte[0]
  /* "Crown" con seis coronas: no se elige una, se ofrecen (\`coinciden\`). */
  if (!aprox || parte.length) return undefined
  const suena = cual(c, formas.map((f) => f.x))
  return formas.find((f) => f.x === suena)?.o
}

/** Las opciones que tienen lo dicho en su nombre, si son varias. */
export function coinciden(t: string, opciones: string[]): string[] {
  const c = canon(t)
  const l = c.length >= 4 ? opciones.filter((o) => \` \${canon(o)} \`.includes(\` \${c} \`)) : []
  return l.length > 1 ? l : []
}

/** Partes de una enumeración: "cold and chewing", "cold, chewing". */
const partes = (t: string) => t.split(/,| and | plus /).map((p) => p.trim()).filter(Boolean)

/** Las opciones de una enumeración. Las que llevan "and" en el nombre ("Post and core") cuentan como una. */
function enumeradas(t: string, opciones: string[], aprox: boolean) {
  const p = partes(t), lista: (string | undefined)[] = []
  for (let i = 0; i < p.length;) {
    let j = p.length
    while (j > i + 1 && !opcion(p.slice(i, j).join(' and '), opciones, false)) j--
    lista.push(opcion(p.slice(i, j).join(' and '), opciones, aprox))
    i = j
  }
  return lista
}

const MESES = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december']
const ORDINALES: Record<string, string> = { first: 'one', second: 'two', third: 'three', fifth: 'five', eighth: 'eight', ninth: 'nine', twelfth: 'twelve', twentieth: 'twenty', thirtieth: 'thirty' }
/** "March fifth 2026", "March 5", "03/05/2026", "today", "yesterday", "two weeks ago". */
export function fechaDicha(t: string, hoy = new Date()): Date | null {
  const dia = (n: number) => new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - n)
  if (t === 'today') return dia(0)
  if (t === 'yesterday') return dia(1)
  const hace = t.match(/^(.+) (day|week|month|year)s? ago$/)
  if (hace) {
    const n = hace[1] === 'a' || hace[1] === 'one' ? 1 : numero(hace[1]!)
    if (!n) return null
    if (hace[2] === 'day' || hace[2] === 'week') return dia(n * (hace[2] === 'week' ? 7 : 1))
    const meses = hace[2] === 'year' ? n * 12 : n
    /* El último día que exista: un mes antes del 31 de marzo es el 28 de febrero. */
    const ultimo = new Date(hoy.getFullYear(), hoy.getMonth() - meses + 1, 0).getDate()
    return new Date(hoy.getFullYear(), hoy.getMonth() - meses, Math.min(hoy.getDate(), ultimo))
  }
  const armar = (a: number, m: number, d: number) => { const f = new Date(a, m, d); return f.getMonth() === m && f.getDate() === d ? f : null }
  const cifras = t.match(/^(\\d{1,2})[ /](\\d{1,2})[ /](\\d{4})$/)
  if (cifras) return armar(Number(cifras[3]), Number(cifras[1]) - 1, Number(cifras[2]))
  const [mes = '', ...resto] = t.split(' ')
  const m = MESES.indexOf(mes)
  if (m < 0 || !resto.length) return null
  let anio: number | undefined
  if (/^(19|20)\\d\\d$/.test(resto.at(-1)!)) anio = Number(resto.pop())
  else {
    const siglo = resto.findIndex((p, i) => i > 0 && p === 'twenty' && i < resto.length - 1 && !(i === resto.length - 2 && ORDINALES[resto[i + 1]!]))
    const cola = siglo > 0 ? numero(resto.slice(siglo + 1).join(' ')) : null
    if (cola !== null && cola >= 10) { anio = 2000 + cola; resto.splice(siglo) }
  }
  const d = numero(resto.map((p) => ORDINALES[p] ?? p.replace(/^(\\d+)(st|nd|rd|th)$/, '$1').replace(/^([a-z]+?)th$/, '$1')).join(' '))
  if (!d) return null
  const f = armar(anio ?? hoy.getFullYear(), m, d)
  /* Sin año, la última que ya pasó. */
  return f && anio === undefined && f > hoy ? armar(hoy.getFullYear() - 1, m, d) : f
}

const SUPERFICIE: Record<string, SuperficieLab> = { mesial: 'M', distal: 'D', occlusal: 'O', incisal: 'I', buccal: 'B', facial: 'B', lingual: 'L', palatal: 'P' }

/** Los dientes nombrados: "tooth 19", "three, five and nineteen", "teeth 3 5 19". null si algo no es un diente. */
function dientes(t: string): string[] | null {
  const palabras = t.replace(/^(?:tooth|teeth)(?: number)? /, '').replace(/[,]| and /g, ' ').split(' ').filter(Boolean)
  const lista: string[] = []
  for (let i = 0; i < palabras.length; i++) {
    const p = palabras[i]!
    if (/^[a-t]$/.test(p) && /^(?:tooth|teeth)/.test(t)) { lista.push(p.toUpperCase()); continue }
    const doble = i + 1 < palabras.length && !/^\\d/.test(p) ? numero(\`\${p} \${palabras[i + 1]}\`) : null
    const n = doble ?? numero(p)
    if (doble) i++
    if (!n || n > 32) return null
    lista.push(String(n))
  }
  return lista.length ? lista : null
}

function leerPiezas(t: string, p: Pregunta, v: Valor | undefined, aprox: boolean): Leida | null {
  const piezas: Piezas = esPiezas(v) ? v : { denticion: 'Permanent', dientes: [], superficies: {} }
  const nombres = partes(t).flatMap((x) => x.split(' ')).map((x) => (aprox ? cual(x, Object.keys(SUPERFICIE)) ?? x : x))
  if (nombres.every((x) => SUPERFICIE[x])) {
    const ultimo = piezas.dientes.at(-1)
    if (!ultimo) return { aviso: 'Say the tooth first, like “Tooth 19”.' }
    const pedidas = nombres.map((x) => SUPERFICIE[x]!)
    const ajena = pedidas.findIndex((x) => !superficiesDe(ultimo).includes(x))
    if (ajena >= 0) return { aviso: \`Tooth \${ultimo} has no \${nombres[ajena]} surface.\` }
    const valor = { ...piezas, superficies: { ...piezas.superficies, [ultimo]: [...new Set([...(piezas.superficies[ultimo] ?? []), ...pedidas])] } }
    return { valor, sigue: false }
  }
  const quitar = t.match(/^(?:remove|not) (.+)$/)
  const lista = dientes(quitar ? quitar[1]! : t)
  if (!lista) return null
  if (quitar) {
    return { valor: { ...piezas, dientes: piezas.dientes.filter((d) => !lista.includes(d)), superficies: Object.fromEntries(Object.entries(piezas.superficies).filter(([d]) => !lista.includes(d))) }, sigue: false }
  }
  const denticion = /^[A-T]$/.test(lista.at(-1)!) ? 'Primary' : 'Permanent'
  if (p.tipo === 'tooth') {
    if (lista.length > 1) return { aviso: 'This question takes one tooth.' }
    return { valor: { denticion, dientes: lista, superficies: {} }, sigue: false }
  }
  return { valor: { ...piezas, denticion, dientes: [...new Set([...piezas.dientes, ...lista])] }, sigue: false }
}

/** Lo dicho como respuesta de esta pregunta, o null si no lo es (charla con el paciente, u otra orden). */
export function leerRespuesta(p: Pregunta, t: string, v: Valor | undefined, aprox = false): Leida | null {
  switch (p.tipo) {
    case 'yesno': return SI.includes(t) ? { valor: 'Yes', sigue: true } : NO.includes(t) ? { valor: 'No', sigue: true } : null
    case 'check': return SI.includes(t) || t === 'check' ? { valor: 'Yes', sigue: true } : NO.includes(t) || t === 'uncheck' ? { valor: '', sigue: true, dicho: 'Unchecked' } : null
    case 'single': { const o = opcion(t, p.opciones ?? [], aprox); return o ? { valor: o, sigue: true } : null }
    case 'multiple': {
      const antes = Array.isArray(v) ? v : []
      const quitar = t.match(/^(?:remove|not) (.+)$/)
      const dichas = enumeradas(quitar ? quitar[1]! : t, p.opciones ?? [], aprox)
      if (!dichas.length || !dichas.every(Boolean)) return null
      const lista = dichas as string[]
      const valor = quitar ? antes.filter((x) => !lista.includes(x)) : [...new Set([...antes, ...lista])]
      /* Con muchas marcadas la lista entera no entra: se ve en la pregunta. */
      return { valor, sigue: false, dicho: valor.length > 3 ? \`\${valor.length} selected\` : undefined }
    }
    case 'range': {
      const n = numero(t.replace(/ out of (ten|10)$/, ''))
      if (n === null || !p.rango) return null
      return n < p.rango.min || n > p.rango.max ? { aviso: \`Say a number from \${p.rango.min} to \${p.rango.max}.\` } : { valor: String(n), sigue: true }
    }
    case 'number': { const n = cifra(t); return n === null ? null : { valor: String(n), sigue: true } }
    case 'date': {
      const f = fechaDicha(t)
      return !f ? null : f > new Date() ? { aviso: 'Say a date that has already passed.' } : { valor: formatMDY(f), sigue: true }
    }
    case 'tooth': case 'teeth': return leerPiezas(t, p, v, aprox)
    case 'text': return null
  }
}

/** Qué se puede decir en esta pregunta: va al lado de su tipo, sólo en la activa. */
export function pistaDe(p: Pregunta): string {
  switch (p.tipo) {
    case 'yesno': case 'check': return 'Say “Yes” or “No”'
    case 'single': return 'Say the option or its number'
    case 'multiple': return 'Say one or more, then “Next”'
    case 'range': return \`Say \${p.rango?.min ?? 0} to \${p.rango?.max ?? 10}\`
    case 'number': return 'Say the number'
    case 'date': return 'Say the date, like “March 5”'
    case 'tooth': return 'Say “Tooth 19”, its surfaces, then “Next”'
    case 'teeth': return 'Say the teeth, like “3, 5 and 19”, then “Next”'
    case 'text': return 'Just talk, then say “Next”'
  }
}

/** Lo que se espera oír como respuesta: contra esto se compara por sonido, y es la lista de frases que pide Vosk. */
export function frasesDe(p: Pregunta): string[] {
  switch (p.tipo) {
    case 'yesno': case 'check': return ['yes', 'no']
    case 'single': case 'multiple': return (p.opciones ?? []).map(canon)
    case 'tooth': case 'teeth': return Object.keys(SUPERFICIE)
    default: return []
  }
}

/** Cómo se repite la respuesta en la barra. */
export const respuestaCorta = (v: Valor | undefined) => textoRespuesta(v) || 'Cleared'
`})))()}export{n,i as r,r as t};