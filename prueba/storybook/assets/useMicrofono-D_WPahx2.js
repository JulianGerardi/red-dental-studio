import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useRef, useState } from 'react'

/* El micrófono del modo voz: el reconocimiento del navegador (Web Speech API), en inglés y sin cortar. Ver
   design-reference/figma/modulos/clinical-mode.md (2026-12-13, micrófono real y micrófono que no arranca). */

export type EstadoMic = 'oyendo' | 'esperando' | 'bloqueado' | 'apagado' | 'sinMicrofono' | 'sinRed' | 'soloSafari' | 'sinSoporte'
/* Por qué no escucha, dicho en el dock (clinical-mode.md, 2026-12-13, micrófono que no arranca). */
export const SIN_MIC: Record<Exclude<EstadoMic, 'oyendo'>, string> = {
  esperando: 'Microphone is off · allow it when the browser asks',
  bloqueado: 'Microphone blocked · allow it in the browser',
  apagado: 'Dictation is off · turn it on in the device settings',
  sinMicrofono: 'No microphone found · connect one',
  sinRed: 'Can’t reach the speech service · retrying',
  soloSafari: 'Voice doesn’t work in this browser · open the page in Safari',
  sinSoporte: 'Voice isn’t available in this browser · open the page in Chrome or Safari',
}
type Oido = { isFinal: boolean; length: number; [i: number]: { transcript: string } }
type Reconocedor = {
  lang: string; continuous: boolean; interimResults: boolean; maxAlternatives: number; start(): void; abort(): void
  onstart: (() => void) | null
  onresult: ((ev: { resultIndex: number; results: ArrayLike<Oido> }) => void) | null
  onerror: ((ev: { error: string }) => void) | null
  onend: (() => void) | null
}
const w = (typeof window === 'undefined' ? {} : window) as { SpeechRecognition?: new () => Reconocedor; webkitSpeechRecognition?: new () => Reconocedor }
const Clase = w.SpeechRecognition ?? w.webkitSpeechRecognition
const ua = typeof navigator === 'undefined' ? '' : navigator.userAgent
/* Safari y lo que corre sobre su motor: sin \`continuous\` (ahí junta todo en una frase que no cierra). */
const WEBKIT = /AppleWebKit/.test(ua) && !/Chrome|Chromium|Edg\\/|Android/.test(ua)
/* En iPhone y iPad, fuera de Safari el reconocimiento figura pero nunca arranca. */
const IOS_SIN_SAFARI = WEBKIT && /iPhone|iPad|iPod/.test(ua) && (!/Safari\\//.test(ua) || /CriOS|FxiOS|EdgiOS|GSA\\//.test(ua))
const ERRORES: Record<string, EstadoMic> = { 'not-allowed': 'bloqueado', 'service-not-allowed': 'apagado', 'audio-capture': 'sinMicrofono' }
const ARRANQUE = 4000, SILENCIO = 1500
const palabras = (t: string) => t.toLowerCase().replace(/[^a-z0-9: ]/g, '').split(' ').filter(Boolean)

/** Escucha mientras \`activo\`: avisa lo que va oyendo y, entera, cada frase (\`alOir\` contesta si la entendió). \`prender\` lo reintenta desde un toque. */
export function useMicrofono(activo: boolean, alOir: (texto: string, entera: boolean, otras?: string[]) => boolean | void): { estado: EstadoMic; prender: () => void } {
  const [estado, setEstado] = useState<EstadoMic>(Clase ? 'oyendo' : 'sinSoporte')
  const oir = useRef(alOir)
  oir.current = alOir
  const reintentar = useRef(() => {})
  useEffect(() => {
    if (!activo || !Clase) return
    let vivo = true, pausa = 0, visto = '', desde = 0
    let espera: ReturnType<typeof setTimeout> | undefined, arranque: typeof espera, silencio: typeof espera
    const rec = new Clase()
    rec.lang = 'en-US'
    rec.continuous = !WEBKIT
    rec.interimResults = true
    /* Con acento el navegador duda: se prueban también sus otras versiones de lo oído. */
    rec.maxAlternatives = 4
    rec.onstart = () => { clearTimeout(arranque); setEstado('oyendo') }
    /* Con acento el navegador muestra lo que oye pero a veces no cierra la frase, y la tira cuando empieza la siguiente.
       Tras un silencio la frase se toma igual, sin cortar el micrófono. \`dado\`: las palabras ya ejecutadas de una frase
       que sigue abierta, para no repetirlas; \`ultimo\`: lo último tomado así (clinical-mode.md, 2026-12-14, escucha
       sin huecos). */
    let dado: string[] = [], ultimo = ''
    const falta = (t: string, cerrada = false) => {
      if (!dado.length) return t
      const limpio = palabras(t)
      /* Menos palabras que lo ya ejecutado, y distintas: es una frase nueva. */
      if (!cerrada && limpio.length <= dado.length && dado.slice(0, limpio.length).join(' ') !== limpio.join(' ')) { dado = []; return t }
      return t.split(' ').filter(Boolean).slice(dado.length).join(' ')
    }
    rec.onresult = (ev) => {
      pausa = 0
      clearTimeout(arranque); clearTimeout(silencio)
      setEstado('oyendo')
      let parcial = ''
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const r = ev.results[i]!
        if (!r.isFinal) { parcial += r[0]!.transcript; continue }
        const textos = Array.from({ length: r.length }, (_, j) => r[j]!.transcript.trim())
        /* Si de esta frase ya se ejecutó algo, sólo cuenta lo que sigue; si no, entera y con sus otras versiones. */
        const [texto, ...otras] = dado.length ? textos.map((t) => falta(t, true)).filter(Boolean) : textos
        dado = []; ultimo = ''
        if (texto) oir.current(texto, true, otras)
      }
      visto = parcial.trim()
      const f = visto && falta(visto)
      if (!f) return
      oir.current(f, false)
      silencio = setTimeout(() => {
        if (f === ultimo) return
        ultimo = f
        if (oir.current(f, true)) dado = palabras(visto)
      }, SILENCIO)
    }
    rec.onerror = (ev) => {
      if (ev.error === 'no-speech' || ev.error === 'aborted') return
      clearTimeout(arranque)
      /* Sin permiso, sin dictado o sin micrófono no se insiste; otro error (sin red, sin servicio) se reintenta más espaciado. */
      const fijo = IOS_SIN_SAFARI ? 'soloSafari' : ERRORES[ev.error]
      if (fijo) vivo = false; else pausa = 3000
      setEstado(fijo ?? 'sinRed')
    }
    const prender = () => {
      clearTimeout(arranque)
      /* Si no arranca (el navegador espera el permiso, o no puede), se avisa en vez de seguir en "Listening…". */
      arranque = setTimeout(() => setEstado(IOS_SIN_SAFARI ? 'soloSafari' : 'esperando'), ARRANQUE)
      desde = Date.now()
      try { rec.start() } catch { /* ya estaba prendido */ }
    }
    /* El navegador corta solo tras un silencio: se vuelve a prender en el acto, para no perder el arranque de la orden
       siguiente (clinical-mode.md, 2026-12-14, escucha sin huecos). Tras un error se espera. */
    rec.onend = () => {
      if (!vivo) return
      /* Cerró sin entregar la frase: lo que faltaba tomar se da por entero. */
      const f = visto && falta(visto), ya = ultimo
      visto = ''; dado = []; ultimo = ''; clearTimeout(silencio)
      if (f && f !== ya) oir.current(f, true)
      /* Si se cortó apenas prendió, se espera: prender en el acto sería un bucle. */
      const demora = pausa || (Date.now() - desde < 1000 ? 300 : 0)
      if (demora) espera = setTimeout(prender, demora); else prender()
    }
    reintentar.current = () => { vivo = true; pausa = 0; clearTimeout(espera); prender() }
    prender()
    return () => { vivo = false; clearTimeout(espera); clearTimeout(arranque); clearTimeout(silencio); rec.onend = null; rec.abort(); reintentar.current = () => {} }
  }, [activo])
  return { estado, prender: () => reintentar.current() }
}
`})))()}export{r as n,n as r,i as t};