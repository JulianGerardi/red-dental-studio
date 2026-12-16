import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { createContext, useContext } from 'react'
import { Mic } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EXAMENES_VOZ, type ExamenVoz } from './comandos'

/* La entrada al modo voz desde un examen; la abre ClinicalMode. Fuera de Clinical Mode (un story) no hay botón. */
export const AbrirVoz = createContext<((examen: ExamenVoz) => void) | null>(null)

export function BotonVoz({ examen }: { examen: ExamenVoz }) {
  const abrir = useContext(AbrirVoz)
  if (!abrir || !EXAMENES_VOZ.includes(examen)) return null
  /* En un celular no hay TV que manejar: la entrada aparece desde tablet. */
  return <Button variant="secondary" size="md" className="max-sm:hidden" onClick={() => abrir(examen)}><Mic /> Voice mode</Button>
}
`})))()}export{n,i as r,r as t};