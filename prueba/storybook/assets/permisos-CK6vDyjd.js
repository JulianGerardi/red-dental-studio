import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useState } from 'react'
import { SIN_GRANT, type Grant } from '@/data/permisos'
import { elegirSede, useSede as useSedeElegida } from '@/data/cargaMaxima'

/* Permisos como los entrega el backend (CON-4218) y como se ven sin ellos (CON-4131): la política canX, los grants de la
   Location y sus estados de carga y error. Ver design-reference/figma/README.md, "Regla: permisos" (2026-12-09). */

/** El \`can*\` de un registro: \`{ value, message }\`. */
export type Autorizacion = { value: boolean; message?: string }

export const SIN_ACCESO = 'You do not have permission to perform this action.'
export const CARGANDO_PERMISOS = 'Loading permissions...'
export const ERROR_PERMISOS = 'Unable to verify permissions. Please try again.'

/** Por qué se apaga una acción: sin dato, se permite; denegada, el mensaje del backend; permitida, sólo el contexto. */
export function motivoDe(a: Autorizacion | undefined, contexto?: string): string | undefined {
  if (a && !a.value) return a.message || SIN_ACCESO
  return contexto
}

let carga = { sede: 'Abril', cargando: false, error: false }
let abiertos = new Set<string>()
const oyentes = new Set<() => void>()
const avisar = () => oyentes.forEach((f) => f())

/** Cambiar de Location vuelve a pedir los permisos: mientras tanto, todo lo que depende de ellos está cargando. */
export function setSede(sede: string) {
  elegirSede(sede)
  carga = { sede, cargando: true, error: false }
  abiertos = new Set()
  avisar()
  setTimeout(() => { if (carga.sede === sede) { carga = { ...carga, cargando: false }; avisar() } }, 400)
}

/** Falla el pedido de permisos (Storybook): fail closed, todo apagado con el mensaje de error. */
export function setErrorPermisos(error: boolean) {
  carga = { ...carga, cargando: false, error }
  avisar()
}

/** La Location elegida y el estado del pedido de sus permisos. */
export function useSede() {
  const sede = useSedeElegida()
  const [, redibujar] = useState(0)
  useEffect(() => {
    const f = () => redibujar((n) => n + 1)
    oyentes.add(f)
    return () => { oyentes.delete(f) }
  }, [])
  return { sede, cargando: carga.cargando, error: carga.error }
}

const tiene = (sede: string, grant: Grant) => !SIN_GRANT[sede]?.includes(grant)

/** El \`can*\` de un registro en la Location actual (en el backend también cuentan el estado y el dueño). */
export const canEn = (sede: string, grant: Grant, message: string): Autorizacion =>
  tiene(sede, grant) ? { value: true } : { value: false, message }

/** Un grant sin registro (crear, exportar, una página /new): \`usePermissions()\` de la guía. */
export type Acceso = { cargando: boolean; permitido: boolean; motivo?: string }

export function usePermiso(grant: Grant, mensaje = SIN_ACCESO): Acceso {
  const e = useSede()
  if (e.cargando) return { cargando: true, permitido: false, motivo: CARGANDO_PERMISOS }
  if (e.error) return { cargando: false, permitido: false, motivo: ERROR_PERMISOS }
  return tiene(e.sede, grant) ? { cargando: false, permitido: true } : { cargando: false, permitido: false, motivo: mensaje }
}

/** El aviso de una pantalla: nunca mientras carga, para no mostrar una negación que no es (resolveCreateBannerMessage). */
export const avisoDe = (...accesos: Acceso[]) => accesos.find((a) => !a.cargando && !a.permitido)?.motivo

/** Los permisos de una fila se piden al abrir su ⋮ (fetch-on-open): la primera vez tarda; después, de la caché. */
export function cargarPermisos(clave: string) {
  if (abiertos.has(clave)) return Promise.resolve()
  return new Promise<void>((ok) => setTimeout(() => { abiertos.add(clave); ok() }, 350))
}
`})))()}export{r as n,n as r,i as t};