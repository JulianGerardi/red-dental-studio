import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { cn } from '@/lib/utils'
import { SELECCIONADO } from '@/lib/estilos'

export type DashboardView = 'Recepcionista' | 'Provider'

/* Figma 3636:60667 — medido por píxel sobre el frame:
   contenedor 200×35, pill activo 79×29 con 3px de inset.
   Los segmentos NO son mitad y mitad: cada uno se ajusta a su texto
   ("Recepcionista" 115px, "Provider" 79px). */
export function ViewToggle({
  value,
  onChange,
}: {
  value: DashboardView
  onChange: (v: DashboardView) => void
}) {
  const options: DashboardView[] = ['Recepcionista', 'Provider']
  return (
    <div className="inline-flex h-[35px] items-center gap-0 rounded-lg bg-surface-slate p-[3px]">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(o)}
          aria-pressed={value === o}
          className={cn(
            'h-[29px] rounded-md border px-3 text-xs font-medium whitespace-nowrap transition-colors',
            value === o
              ? SELECCIONADO
              : 'border-transparent text-input-inactive hover:text-dash-muted',
          )}
        >
          {o}
        </button>
      ))}
    </div>
  )
}
`})))()}export{n,i as r,r as t};