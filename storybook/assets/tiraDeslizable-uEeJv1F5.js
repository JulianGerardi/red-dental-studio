import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useLayoutEffect, useRef, type RefObject } from 'react'
import { sinMovimiento } from '@/lib/accesibilidad'

/* Tira con scroll de costado (pestañas que no entran): marca de qué lado hay más para el degradé de \`.tira-desliza\`
   (index.css) y centra la activa al cambiar. Ver design-reference/figma/README.md, Responsive · tablet (2026-12-09). */
export function useTiraDeslizable(ref: RefObject<HTMLElement | null>, activa: string, clave: unknown) {
  const primera = useRef(true)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const marcar = () => {
      el.toggleAttribute('data-desborde-izq', el.scrollLeft > 1)
      el.toggleAttribute('data-desborde-der', el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
    }
    marcar()
    el.addEventListener('scroll', marcar, { passive: true })
    const observador = new ResizeObserver(marcar)
    observador.observe(el)
    for (const hijo of el.children) observador.observe(hijo)
    return () => {
      el.removeEventListener('scroll', marcar)
      observador.disconnect()
    }
    /* Con \`clave\`: la tira puede aparecer después de montar (la lista plegada de ListaEditor). */
  }, [ref, clave])

  useLayoutEffect(() => {
    const el = ref.current
    const elegida = el?.querySelector<HTMLElement>(activa)
    const inicio = primera.current
    primera.current = false
    if (!el || !elegida || el.scrollWidth <= el.clientWidth) return
    const izq = elegida.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft
    const quieto = inicio || sinMovimiento()
    el.scrollTo({ left: Math.max(0, izq + elegida.offsetWidth / 2 - el.clientWidth / 2), behavior: quieto ? 'auto' : 'smooth' })
  }, [ref, activa, clave])
}
`})))()}export{r as n,n as r,i as t};