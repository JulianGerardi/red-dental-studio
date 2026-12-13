import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useRef, useState } from 'react'

/* El micrófono del modo voz: el reconocimiento del navegador (Web Speech API), en inglés y sin cortar. Ver
   design-reference/figma/modulos/clinical-mode.md (2026-12-13, micrófono real). */

export type EstadoMic = 'oyendo' | 'bloqueado' | 'sinSoporte'
type Oido = { isFinal: boolean; 0: { transcript: string } }
type Reconocedor = {
  lang: string; continuous: boolean; interimResults: boolean; start(): void; abort(): void
  onresult: ((ev: { resultIndex: number; results: ArrayLike<Oido> }) => void) | null
  onerror: ((ev: { error: string }) => void) | null
  onend: (() => void) | null
}
const w = (typeof window === 'undefined' ? {} : window) as { SpeechRecognition?: new () => Reconocedor; webkitSpeechRecognition?: new () => Reconocedor }
const Clase = w.SpeechRecognition ?? w.webkitSpeechRecognition

/** Escucha mientras \`activo\`: avisa lo que va oyendo y, entera, cada frase. */
export function useMicrofono(activo: boolean, alOir: (texto: string, entera: boolean) => void): EstadoMic {
  const [estado, setEstado] = useState<EstadoMic>(Clase ? 'oyendo' : 'sinSoporte')
  const oir = useRef(alOir)
  oir.current = alOir
  useEffect(() => {
    if (!activo || !Clase) return
    let vivo = true, pausa = 300, espera: ReturnType<typeof setTimeout> | undefined
    const rec = new Clase()
    rec.lang = 'en-US'
    rec.continuous = true
    rec.interimResults = true
    rec.onresult = (ev) => {
      pausa = 300
      setEstado('oyendo')
      let parcial = ''
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const r = ev.results[i]!
        if (r.isFinal) oir.current(r[0].transcript.trim(), true)
        else parcial += r[0].transcript
      }
      if (parcial.trim()) oir.current(parcial.trim(), false)
    }
    rec.onerror = (ev) => {
      if (ev.error === 'no-speech' || ev.error === 'aborted') return
      /* Sin permiso no se insiste; otro error (sin red, sin servicio) se reintenta más espaciado. */
      if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') { vivo = false; setEstado('bloqueado') } else { pausa = 3000; setEstado('sinSoporte') }
    }
    const prender = () => { try { rec.start() } catch { /* ya estaba prendido */ } }
    /* El navegador corta solo tras un silencio: se vuelve a prender. */
    rec.onend = () => { if (vivo) espera = setTimeout(prender, pausa) }
    prender()
    return () => { vivo = false; clearTimeout(espera); rec.onend = null; rec.abort() }
  }, [activo])
  return estado
}
`})))()}export{r as n,n as r,i as t};