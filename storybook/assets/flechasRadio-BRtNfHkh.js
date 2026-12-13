import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { KeyboardEvent } from 'react'

/* Flechas para moverse entre las opciones de un radiogroup hecho con botones, como uno nativo (preferences.md). */
export function moverConFlechas(e: KeyboardEvent<HTMLElement>) {
  const radios = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]:not(:disabled)')]
  const i = radios.indexOf(document.activeElement as HTMLButtonElement)
  const paso = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
  if (i < 0 || !paso) return
  e.preventDefault()
  const sig = radios[(i + paso + radios.length) % radios.length]
  sig.focus()
  sig.click()
}
`})))()}export{n,i as r,r as t};