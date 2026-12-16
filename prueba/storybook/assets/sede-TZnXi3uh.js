import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, type ReactNode } from 'react'
import { setErrorPermisos, setSede, useSede } from '@/lib/permisos'

/* Monta a sus hijos como si el usuario estuviera en otra Location (sus permisos salen de data/permisos: Riverside Care
   no crea ni actualiza registros clínicos, Bayside Dental no toca finanzas) y vuelve a Abril al desmontarse. Con
   \`error\`, el pedido de permisos falla y todo se apaga con el mensaje de error. Los permisos son globales (lib/permisos):
   una story que lo use va en su propio iframe (\`docs.story.inline: false\`), para no cambiarle la Location a las demás. */
export function EnSede({ sede, error = false, children }: { sede: string; error?: boolean; children: ReactNode }) {
  const actual = useSede()
  useEffect(() => {
    setSede(sede)
    if (error) setErrorPermisos(true)
    return () => { setErrorPermisos(false); setSede('Abril') }
  }, [sede, error])
  return actual.sede === sede ? <>{children}</> : null
}
`})))()}export{r as n,n as r,i as t};