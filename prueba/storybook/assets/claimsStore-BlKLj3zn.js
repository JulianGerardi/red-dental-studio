import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useSyncExternalStore } from 'react'
import { CLAIMS_INICIALES, HOY, agrupar, borradorDe, fotoDe, type Claim } from '@/data/claims'

/* El estado de los claims mientras dura la sesión (sin backend). Ver design-reference/figma/modulos/claims.md. */
let estado = { claims: CLAIMS_INICIALES, sigId: 40, sigNumero: 10 }
const oyentes = new Set<() => void>()
const cambiar = (e: Partial<typeof estado>) => { estado = { ...estado, ...e }; oyentes.forEach((f) => f()) }

export const useClaims = () => useSyncExternalStore((f) => { oyentes.add(f); return () => { oyentes.delete(f) } }, () => estado.claims)

/** Crea un borrador por grupo en la Location activa (HU-03) y devuelve cuántos fueron. */
export function crearBorradores(ids: string[], sede: string) {
  const nuevos = agrupar(ids).map((g, i) => borradorDe(g, estado.sigId + i, sede))
  cambiar({ claims: [...estado.claims, ...nuevos], sigId: estado.sigId + nuevos.length })
  return nuevos.length
}
export const guardarClaim = (c: Claim) => cambiar({ claims: estado.claims.map((x) => (x.id === c.id ? c : x)) })
/** Guarda lo pendiente, numera el claim y congela la foto de la que sale el PDF (HU-08). */
export function generarClaim(c: Claim) {
  const listo: Claim = { ...c, estado: 'GENERATED', numero: estado.sigNumero, generado: HOY, foto: fotoDe(c) }
  cambiar({ claims: estado.claims.map((x) => (x.id === c.id ? listo : x)), sigNumero: estado.sigNumero + 1 })
  return listo
}
/** Borra el borrador: sus procedimientos vuelven a poder elegirse (HU-11). */
export const borrarClaim = (id: number) => cambiar({ claims: estado.claims.filter((x) => x.id !== id) })
`})))()}export{n,i as r,r as t};