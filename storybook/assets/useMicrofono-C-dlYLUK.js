import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useRef, useState } from 'react'

/* El micrófono del modo voz: el reconocimiento del navegador (Web Speech API), en inglés y sin cortar. Ver
   design-reference/figma/modulos/clinical-mode.md (2026-12-13, micrófono real y micrófono que no arranca). */

export type EstadoMic = 'oyendo' | 'esperando' | 'bloqueado' | 'apagado' | 'sinMicrofono' | 'sinRed' | 'soloSafari' | 'sinSoporte'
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

/** Escucha mientras \`activo\`: avisa lo que va oyendo y, entera, cada frase. \`prender\` lo reintenta desde un toque. */
export function useMicrofono(activo: boolean, alOir: (texto: string, entera: boolean, otras?: string[]) => void): { estado: EstadoMic; prender: () => void } {
  const [estado, setEstado] = useState<EstadoMic>(Clase ? 'oyendo' : 'sinSoporte')
  const oir = useRef(alOir)
  oir.current = alOir
  const reintentar = useRef(() => {})
  useEffect(() => {
    if (!activo || !Clase) return
    let vivo = true, pausa = 300, visto = ''
    let espera: ReturnType<typeof setTimeout> | undefined, arranque: typeof espera, silencio: typeof espera
    const rec = new Clase()
    rec.lang = 'en-US'
    rec.continuous = !WEBKIT
    rec.interimResults = true
    /* Con acento el navegador duda: se prueban también sus otras versiones de lo oído. */
    rec.maxAlternatives = 4
    rec.onstart = () => { clearTimeout(arranque); setEstado('oyendo') }
    rec.onresult = (ev) => {
      pausa = 300
      clearTimeout(arranque); clearTimeout(silencio)
      setEstado('oyendo')
      let parcial = ''
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const r = ev.results[i]!
        if (r.isFinal) oir.current(r[0]!.transcript.trim(), true, Array.from({ length: r.length - 1 }, (_, j) => r[j + 1]!.transcript.trim()))
        else parcial += r[0]!.transcript
      }
      visto = parcial.trim()
      if (!visto) return
      oir.current(visto, false)
      /* Si el navegador no cierra la frase, tras un silencio se da por entera y se vuelve a empezar. */
      silencio = setTimeout(() => { const frase = visto; visto = ''; oir.current(frase, true); rec.abort() }, SILENCIO)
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
      try { rec.start() } catch { /* ya estaba prendido */ }
    }
    /* El navegador corta solo tras un silencio: se vuelve a prender. */
    rec.onend = () => { if (vivo) espera = setTimeout(prender, pausa) }
    reintentar.current = () => { vivo = true; pausa = 300; clearTimeout(espera); prender() }
    prender()
    return () => { vivo = false; clearTimeout(espera); clearTimeout(arranque); clearTimeout(silencio); rec.onend = null; rec.abort(); reintentar.current = () => {} }
  }, [activo])
  return { estado, prender: () => reintentar.current() }
}
`})))()}export{r as n,n as r,i as t};