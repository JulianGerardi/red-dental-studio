import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { CalendarDays } from 'lucide-react'
import { cn } from '@/lib/utils'

/* Fecha: la fecha de un registro al lado de su estado (findings, condiciones de un caso). Es un dato, no un link: por eso
   ya no va en azul. Tres propuestas en revisión (clinical-mode.md, 2026-11-30, "Fecha junto a la pill"). */
export type FechaVariante = 'dato' | 'etiqueta' | 'separada'

const PROPUESTA: FechaVariante = 'dato'

/** "05/14/2026" → "2026-05-14", para <time>. */
const iso = (f: string) => {
  const m = f.match(/^(\\d{2})\\/(\\d{2})\\/(\\d{4})$/)
  return m ? \`\${m[3]}-\${m[1]}-\${m[2]}\` : undefined
}

export function Fecha({ fecha, rotulo = 'Created on', variante = PROPUESTA, className }: {
  /** MM/DD/YYYY, como el resto de la app. */
  fecha: string
  /** Qué fecha es, para el tooltip y el lector de pantalla. */
  rotulo?: string
  variante?: FechaVariante
  className?: string
}) {
  const comun = { dateTime: iso(fecha), title: \`\${rotulo} \${fecha}\` }
  if (variante === 'separada') {
    return (
      <time {...comun} className={cn('inline-flex items-center gap-2 text-[12px] text-ink-muted tabular-nums', className)}>
        <span aria-hidden className="text-ink-faint">·</span>
        <span className="sr-only">{rotulo} </span>{fecha}
      </time>
    )
  }
  return (
    <time
      {...comun}
      className={cn(
        'inline-flex shrink-0 items-center gap-1 tabular-nums',
        variante === 'etiqueta'
          ? 'h-5 rounded-full bg-surface-muted px-2 text-[11px] font-semibold text-ink-soft'
          : 'text-[12px] font-medium text-ink-muted',
        className,
      )}
    >
      <CalendarDays aria-hidden className={variante === 'etiqueta' ? 'size-3' : 'size-3.5'} />
      <span className="sr-only">{rotulo} </span>{fecha}
    </time>
  )
}
`})))()}export{n,i as r,r as t};