import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { CalendarDays } from 'lucide-react'
import { cn } from '@/lib/utils'

/* Fecha: la fecha de un registro al lado de su pill (findings, condiciones de un caso), en gris con el calendario. Es un
   dato, no un link: no va en azul. Julián eligió esta entre tres (clinical-mode.md, 2026-11-30). */

/** "05/14/2026" → "2026-05-14", para <time>. */
const iso = (f: string) => {
  const m = f.match(/^(\\d{2})\\/(\\d{2})\\/(\\d{4})$/)
  return m ? \`\${m[3]}-\${m[1]}-\${m[2]}\` : undefined
}

export function Fecha({ fecha, rotulo = 'Created on', className }: {
  /** MM/DD/YYYY, como el resto de la app. */
  fecha: string
  /** Qué fecha es, para el tooltip y el lector de pantalla. */
  rotulo?: string
  className?: string
}) {
  return (
    <time
      dateTime={iso(fecha)} title={\`\${rotulo} \${fecha}\`}
      className={cn('inline-flex shrink-0 items-center gap-1 text-[12px] font-medium text-ink-muted tabular-nums', className)}
    >
      <CalendarDays aria-hidden className="size-3.5" />
      <span className="sr-only">{rotulo} </span>{fecha}
    </time>
  )
}
`})))()}export{n,i as r,r as t};