import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { CircleAlert, CircleCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { AREA_TOQUE, TARJETA_INTERNA, TARJETA_SELECCIONADA } from '@/lib/estilos'
import { Pill } from '@/components/ui/pill'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { NOMBRE_ALCANCE, ScopeIcon } from './ScopeIcons'
import type { ProcedureOption, ProcedureScope } from './data'

/* Las filas para elegir un procedimiento o una condición, con los estados del design system 2.0 (Figma 535:2822 y
   535:2307): Default, Selected (borde azul), Inactive (gris azulado), Error (rojo) y Disabled (apagada). Los íconos
   van en un cuadrado del color del estado. Ver design-reference/figma/modulos/clinical-mode.md. */
export type EstadoFila = 'default' | 'selected' | 'inactive' | 'error' | 'disabled'
export const ESTADOS_FILA: EstadoFila[] = ['default', 'selected', 'inactive', 'error', 'disabled']

/* La caja de una fila para elegir (procedimiento o condición): la card interna de la app, sin borde; elegida con
   TARJETA_SELECCIONADA y el error en rojo suave, sin stroke (clinical-mode.md, 2026-11-30, "Filas de Existing / Planned"). */
export const CAJA_FILA: Record<EstadoFila, string> = {
  default: 'bg-surface hover:bg-surface-muted',
  selected: TARJETA_SELECCIONADA,
  inactive: 'bg-input-inactive-bg',
  error: 'bg-dash-bad-bg',
  disabled: 'bg-surface-muted',
}
const CAJA = CAJA_FILA
const CODIGO: Record<EstadoFila, string> = {
  default: 'text-dash-blue', selected: 'text-dash-blue', inactive: 'text-ink-muted', error: 'text-required', disabled: 'text-ink-faint',
}
const TEXTO: Record<EstadoFila, string> = {
  default: 'text-ink', selected: 'text-ink', inactive: 'text-ink-muted', error: 'text-ink', disabled: 'text-ink-faint',
}
export const FONDO_ICONO: Record<EstadoFila, string> = {
  default: 'bg-dash-blue', selected: 'bg-dash-blue', inactive: 'bg-input-inactive', error: 'bg-required', disabled: 'bg-ink-faint',
}

/* Un ícono con su tooltip: dice qué es. */
export function ConAyuda({ texto, children }: { texto: string; children: React.ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="top" sideOffset={4} className="bg-tooltip text-white">{texto}</TooltipContent>
    </Tooltip>
  )
}

/* El cuadrado de un ícono de procedimiento, en el color del estado. */
export function CajaIcono({ estado, className, children }: { estado: EstadoFila; className?: string; children: React.ReactNode }) {
  return <span className={cn('flex size-[23px] shrink-0 items-center justify-center rounded-[5px]', FONDO_ICONO[estado], className)}>{children}</span>
}

export function ProcedureRow({
  procedure, estado = 'default', scopes, scope, onSelect, onScope, validacion,
}: {
  procedure: ProcedureOption
  estado?: EstadoFila
  /** Dónde se puede cargar: un botón por alcance (diente, superficie, cuadrante, arcada). */
  scopes: ProcedureScope[]
  /** El alcance elegido, marcado con un anillo. */
  scope?: ProcedureScope | null
  onSelect?: () => void
  onScope?: (s: ProcedureScope) => void
  /** Contra las piezas elegidas en el chart (red.dev): "Applies" o el motivo del "Does not apply". */
  validacion?: { aplica: true } | { aplica: false; motivo: string }
}) {
  const apagada = estado === 'disabled'
  return (
    <div className={cn(TARJETA_INTERNA, 'flex w-full items-start gap-2 p-3 transition-colors', CAJA[estado])}>
      <button type="button" disabled={apagada} onClick={onSelect} aria-pressed={estado === 'selected'} aria-label={\`\${procedure.code} - \${procedure.label}, \${procedure.area}\${validacion && !validacion.aplica ? \`. Does not apply: \${validacion.motivo}\` : ''}\`} className="flex min-w-0 flex-1 flex-col items-start gap-1.5 rounded-sm text-left text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue disabled:cursor-not-allowed">
        {/* Como la card de finding: arriba el código y su área, debajo la descripción. */}
        <span className="flex flex-wrap items-center gap-2">
          <span className={cn('font-bold', CODIGO[estado])}>{procedure.code}</span>
          <Pill tone={apagada || estado === 'inactive' ? 'neutral' : 'info'} size="sm">{procedure.area}</Pill>
        </span>
        <span className={cn('font-medium', TEXTO[estado])}>{procedure.label}</span>
        {validacion && (validacion.aplica
          ? <span className="flex items-center gap-1.5 text-[11px] text-dash-ok-fg"><CircleCheck className="size-3.5 shrink-0" />Applies</span>
          : <span className="flex items-start gap-1.5 text-[11px] text-field-error"><CircleAlert className="mt-px size-3.5 shrink-0" />Does not apply: {validacion.motivo}</span>)}
      </button>
      <TooltipProvider delayDuration={200}>
        <span className="flex shrink-0 items-center gap-2">
          {scopes.map((s) => (
            <ConAyuda key={s} texto={NOMBRE_ALCANCE[s]}>
              <button
                type="button" disabled={apagada} aria-label={\`\${procedure.code} on \${s.toLowerCase()}\`}
                aria-pressed={scope === s} onClick={() => onScope?.(s)}
                className={cn(AREA_TOQUE, 'group rounded-[5px] disabled:cursor-not-allowed', scope === s && 'ring-dash-blue ring-2 ring-offset-1')}
              >
                <CajaIcono estado={estado} className={cn('transition-colors', (estado === 'default' || estado === 'selected') && 'group-enabled:group-hover:bg-dash-blue-hover')}><ScopeIcon scope={s} /></CajaIcono>
              </button>
            </ConAyuda>
          ))}
        </span>
      </TooltipProvider>
    </div>
  )
}

/* Una condición o diagnóstico (Figma 535:2307): el nombre y el diente. */
export function ConditionRow({
  label, estado = 'default', onClick,
}: {
  label: string
  estado?: EstadoFila
  onClick?: () => void
}) {
  return (
    <button
      type="button" onClick={onClick} disabled={estado === 'disabled'} aria-pressed={estado === 'selected'}
      className={cn(TARJETA_INTERNA, 'flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-blue disabled:cursor-not-allowed', CAJA[estado])}
    >
      <span className={cn('min-w-0 text-[11px] leading-[25px] font-semibold', estado === 'inactive' ? 'text-ink-muted' : estado === 'disabled' ? 'text-ink-faint' : 'text-ink')}>{label}</span>
      <TooltipProvider delayDuration={200}>
        <ConAyuda texto="Tooth">
          <span><CajaIcono estado={estado} className="size-[26px] rounded-md"><ScopeIcon scope="Tooth" className="size-[15px]" /></CajaIcono></span>
        </ConAyuda>
      </TooltipProvider>
    </button>
  )
}
`})))()}export{n,i as r,r as t};