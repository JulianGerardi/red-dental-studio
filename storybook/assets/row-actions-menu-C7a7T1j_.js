import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { ReactNode } from 'react'
import { MoreVertical } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { ICONO_SUELTO } from '@/lib/estilos'
import { cn } from '@/lib/utils'

/* El ⋮ de acciones, igual en toda la app: mismo botón, título "Actions", ítems de 13 px con ícono gris de 16 px y ancho
   mínimo de 200 px (README, "menú ⋮ estándar", 2026-11-30). */

const ITEMS =
  '[&_[data-slot=dropdown-menu-item]]:gap-2 [&_[data-slot=dropdown-menu-item]]:text-[13px] ' +
  '[&_[data-slot=dropdown-menu-item]_svg]:size-4 [&_[data-slot=dropdown-menu-item]:not([data-variant=destructive],[aria-disabled=true])_svg]:text-ink-muted'

export function RowActionsMenu({
  label, className, abierto, onOpenChange, children,
}: {
  label: string
  className?: string
  /** Sólo para las stories: deja el menú abierto y sin bloquear la página. */
  abierto?: boolean
  /** Avisa al abrir y cerrar: el Ledger apaga el tooltip de la fila mientras tanto. */
  onOpenChange?: (open: boolean) => void
  children: ReactNode
}) {
  return (
    <DropdownMenu onOpenChange={onOpenChange} {...(abierto ? { open: true, modal: false } : {})}>
      {/* Abierto, el ⋮ queda marcado: se sabe de qué fila es el menú (relationships.md, 2026-11-12). */}
      <DropdownMenuTrigger aria-label={\`Actions for \${label}\`} className={cn(ICONO_SUELTO, 'data-[state=open]:bg-surface-muted', className)}>
        <MoreVertical className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className={cn('w-max max-w-[280px] min-w-[200px]', ITEMS)}>
        <DropdownMenuLabel className="text-[12px] font-semibold text-ink">Actions</DropdownMenuLabel>
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** Subtítulo de un grupo cuando el menú tiene más de uno (Case / Treatment, Phase, Estimation details). */
export function RowActionsGroup({ children }: { children: ReactNode }) {
  return <DropdownMenuLabel className="text-[12px] font-semibold text-ink">{children}</DropdownMenuLabel>
}

/** Cuando el ⋮ no tiene nada para ofrecer en ese estado: lo dice en vez de abrir un menú vacío. */
export function RowActionsEmpty({ children }: { children: ReactNode }) {
  return <p className="px-1.5 pb-1.5 text-[12px] text-ink-muted italic">{children}</p>
}

/** Las acciones en dos bloques: primero las normales y al final, después de una línea, las rojas (README, menú ⋮). */
export function porPeligro<T>(lista: T[], rojo: (x: T) => boolean): T[][] {
  return [lista.filter((x) => !rojo(x)), lista.filter(rojo)].filter((g) => g.length > 0)
}
`})))()}export{r as n,n as r,i as t};