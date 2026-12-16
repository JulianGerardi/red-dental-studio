import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import * as React from 'react'
import { cn } from '@/lib/utils'

/* Badge: la etiqueta de estado del sistema original (shadcn), con colores
   fijos de Tailwind. Ver Components / Status indicators / Badge.

   Por qué así:
   - Ninguna pantalla la usa: para estados, la app usa Pill
     (Components / Status indicators / Pills), que toma sus colores de los tokens. Queda documentada
     para que se vea la diferencia y no se vuelva a usar por error. */

const variants = {
  active: 'bg-green-50 text-green-700 border-green-200',
  inactive: 'bg-red-50 text-red-600 border-red-200',
  neutral: 'bg-muted text-muted-foreground border-border',
  self: 'bg-muted text-foreground border-border',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
} as const

export function Badge({
  className,
  variant = 'neutral',
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: keyof typeof variants }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}
`})))()}export{n,i as r,r as t};