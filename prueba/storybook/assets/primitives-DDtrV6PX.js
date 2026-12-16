import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { cn } from '@/lib/utils'
import { Switch as SwitchUI } from '@/components/ui/switch'

/* Compartidos entre la ficha de empleado y la de locación: la misma card con
   título opcional, y el mismo switch Yes/No. */
export function Card({ title, action, children, className }: {
  title?: string
  /** Un control a la derecha del título (la dentición de Teeth & surface). */
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <section className={cn('rounded-lg bg-surface shadow-panel p-4 sm:p-5', className)} aria-label={title}>
      {title && (
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-sm font-bold text-ink">{title}</h2>
          {action && <span className="ml-auto">{action}</span>}
        </div>
      )}
      <div className={title ? 'mt-4' : ''}>{children}</div>
    </section>
  )
}

/* Dos formas, nada más (README, "Switches", 2026-12-01): en un formulario, rótulo arriba y Yes / No al lado; en una fila u
   opción suelta, rótulo a la izquierda y el switch después (\`inline\`) o sólo \`ariaLabel\` con el switch al borde. */
export function Toggle({
  label, on, onChange, ariaLabel, disabled, inline,
}: {
  label?: string
  on: boolean
  onChange: (v: boolean) => void
  /** Nombre para el lector de pantalla cuando el rótulo no va arriba del switch. */
  ariaLabel?: string
  /** Sólo lectura: se ve el valor, no se cambia. */
  disabled?: boolean
  /** Opción suelta: el rótulo a la izquierda en la misma línea y sin Yes / No. */
  inline?: boolean
}) {
  if (inline && label) {
    return (
      <label className={cn('flex w-fit items-center gap-2 text-[13px] text-ink', disabled && 'cursor-not-allowed')}>
        <span className={cn(disabled && 'opacity-60')}>{label}</span>
        <SwitchUI checked={on} onCheckedChange={onChange} aria-label={ariaLabel} disabled={disabled} />
      </label>
    )
  }
  return (
    <div className="flex flex-col gap-2">
      {label && <span className="text-xs font-medium text-ink">{label}</span>}
      <label className={cn('flex w-fit items-center gap-2 text-[13px] text-ink', disabled && 'cursor-not-allowed')}>
        <SwitchUI checked={on} onCheckedChange={onChange} aria-label={ariaLabel ?? label} disabled={disabled} />
        {label && <span className={cn(disabled && 'opacity-60')}>{on ? 'Yes' : 'No'}</span>}
      </label>
    </div>
  )
}
`})))()}export{r as n,n as r,i as t};