import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useRef, type RefObject } from 'react'

/* Radix sólo devuelve el foco al cerrar si hay Trigger: se guarda quién lo tenía al abrir (accesibilidad.md, 23). */
export function useFocoDeVuelta() {
  const previo = useRef<HTMLElement | null>(null)
  return {
    guardar: () => { previo.current = document.activeElement instanceof HTMLElement ? document.activeElement : null },
    devolver: (e: Event) => {
      const el = previo.current
      if (el && el.isConnected && el !== document.body) { e.preventDefault(); el.focus() }
    },
  }
}

/* Panel armado a mano (role=dialog): al abrir, el foco entra al panel; al cerrar vuelve a quien lo abrió, salvo que ya
   esté en otro control (accesibilidad.md, 7). */
export function useFocoEnPanel(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const previo = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const el = ref.current
    if (el) { if (!el.hasAttribute('tabindex')) el.tabIndex = -1; el.focus({ preventScroll: true }) }
    return () => {
      const a = document.activeElement
      if (previo?.isConnected && (!a || a === document.body || el?.contains(a))) previo.focus({ preventScroll: true })
    }
  }, [ref])
}
`})))()}export{n,i as r,r as t};