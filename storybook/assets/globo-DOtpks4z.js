import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { cn } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

/* El único contador de la app, el de la campana: azul con el número en blanco. Cero no se muestra, tope 99+, y el texto
   dice qué se cuenta. md (20 px) junto a un título; sm (16 px) sobre un ícono o dentro de un botón (README, "Globos y
   hovers", 2026-11-28). */
export const GLOBO_TAMANOS = {
  md: 'h-5 min-w-5 px-1.5 text-[11px]',
  sm: 'h-4 min-w-4 px-1 text-[10px]',
} as const

export function Globo({ n, texto, valor, invertido, sinTooltip, size = 'md', className }: {
  n: number
  /** Qué se cuenta, en singular y plural ("appointment to check in"): lo dicen el tooltip y el lector de pantalla. */
  texto: [string, string]
  /** Lo que se ve en vez del número, para una proporción ("7/9"). Con valor, el cero también se muestra. */
  valor?: string
  /** Sobre un fondo azul (la card clínica abierta): fondo claro con el número azul. */
  invertido?: boolean
  /** Dentro de un botón no va tooltip: alcanza con el texto para el lector. */
  sinTooltip?: boolean
  size?: keyof typeof GLOBO_TAMANOS
  className?: string
}) {
  if (n <= 0 && valor === undefined) return null
  const detalle = \`\${valor ?? n} \${n === 1 ? texto[0] : texto[1]}\`
  const globo = (
    <span
      data-slot="globo"
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full leading-none font-semibold whitespace-nowrap tabular-nums',
        GLOBO_TAMANOS[size],
        invertido ? 'bg-info-bg text-dash-blue' : 'bg-dash-blue text-white',
        className,
      )}
    >
      <span aria-hidden>{valor ?? (n > 99 ? '99+' : n)}</span>
      <span className="sr-only">{detalle}</span>
    </span>
  )
  if (sinTooltip) return globo
  return (
    <TooltipProvider delayDuration={150}>
      <Tooltip>
        <TooltipTrigger asChild>{globo}</TooltipTrigger>
        <TooltipContent className="bg-tooltip text-[12px] font-normal text-white">{detalle}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
`})))()}export{n,i as r,r as t};