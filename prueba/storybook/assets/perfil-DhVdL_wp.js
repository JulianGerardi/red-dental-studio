import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useSyncExternalStore } from 'react'
import { VACIO_PACIENTE, type DatosPaciente } from '@/data/patientsStore'
import { EMPLEADOS } from '@/data/employees'

/* El usuario de la sesión (Sarah Stone): lo edita My profile y lo muestra el header. En memoria, como el resto de los
   datos; la foto queda en la misma clave que su ficha de empleado. Ver figma/modulos/profile.md. */
const YO = EMPLEADOS.find((e) => e.id === 'sarah-stone')!
export const ID_SESION = YO.id
export const CLAVE_FOTO_SESION = \`employee-photo:\${YO.id}\`

export type Perfil = { datos: DatosPaciente; cargo: string; foto: string | null }

const leerFoto = () => { try { return localStorage.getItem(CLAVE_FOTO_SESION) } catch { return null } }

let perfil: Perfil = {
  cargo: YO.cargo,
  foto: leerFoto(),
  datos: {
    ...VACIO_PACIENTE, first: 'Sarah', last: 'Stone', email: YO.email, birthday: YO.cumpleanos, gender: 'Female',
    area: '213', numero: '5550147', linea1: '742 Sunset Boulevard', pais: 'United States', estado: 'California',
    ciudad: 'Los Angeles', zip: '90028',
  },
}
const oyentes = new Set<() => void>()
const avisar = () => oyentes.forEach((f) => f())

export function guardarPerfil(cambios: Partial<Perfil>) {
  perfil = { ...perfil, ...cambios }
  if (cambios.foto) try { localStorage.setItem(CLAVE_FOTO_SESION, cambios.foto) } catch { /* sólo en esta sesión */ }
  avisar()
}

export function usePerfil() {
  return useSyncExternalStore((f) => { oyentes.add(f); return () => oyentes.delete(f) }, () => perfil)
}

export const nombreDe = (d: DatosPaciente) => [d.first, d.last].filter((s) => s.trim()).join(' ')
export const inicialesDe = (d: DatosPaciente) => \`\${d.first.trim()[0] ?? ''}\${d.last.trim()[0] ?? ''}\`.toUpperCase()
`})))()}export{r as n,n as r,i as t};