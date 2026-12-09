import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useSyncExternalStore } from 'react'
import { useMedia } from '@/lib/media'

/* En tablet (768 a 1279) las pestañas de Patients y Confibot del borde derecho tapaban contenido: sus disparadores pasan
   al Topbar y los paneles se despliegan desde ahí (README, Responsive · tablet, 2026-12-09). */
export const useModoTablet = () => useMedia('(min-width: 768px) and (max-width: 1279px)')

/* Alto del Topbar (h-16) más el aire de 8: donde arrancan los paneles en tablet. */
export const TOPE_PANELES_TABLET = 72

let pacientesAbierto = false
const oyentes = new Set<() => void>()

export function setPacientesAbierto(v: boolean | ((prev: boolean) => boolean)) {
  pacientesAbierto = typeof v === 'function' ? v(pacientesAbierto) : v
  oyentes.forEach((o) => o())
}

export function usePacientesAbierto() {
  return useSyncExternalStore(
    (o) => { oyentes.add(o); return () => { oyentes.delete(o) } },
    () => pacientesAbierto,
  )
}
`})))()}export{n,i as r,r as t};