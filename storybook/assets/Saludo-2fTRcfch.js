import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CAJA_ICONO } from '@/lib/estilos'
import { usePerfil } from '@/data/perfil'

/* El saludo del Topbar: calendario en CAJA_ICONO, saludo arriba y fecha abajo, fijos (dashboard.md, "Saludo en dos renglones"). */

/* Con el cargo y el nombre de My profile (profile.md). */
export const saludoDe = (cargo: string, nombre: string) => \`Hi! \${cargo} \${nombre}\`

/* "Monday, November 30, 2026". */
export const fechaDelDia = (d: Date) =>
  d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })

export function Saludo({ fecha = new Date(), className }: {
  /** El día que se muestra; por defecto, hoy. */
  fecha?: Date
  className?: string
}) {
  const yo = usePerfil()
  return (
    <div className={cn('flex items-center gap-2.5 whitespace-nowrap', className)}>
      <span aria-hidden className={cn(CAJA_ICONO, 'size-8')}><Calendar className="size-4" /></span>
      <p className="flex flex-col leading-tight">
        <span className="text-sm font-medium text-ink">{saludoDe(yo.cargo, yo.datos.first.trim())}</span>
        <span className="text-[13px] text-ink-muted">{fechaDelDia(fecha)}</span>
      </p>
    </div>
  )
}
`})))()}export{n,i as r,r as t};