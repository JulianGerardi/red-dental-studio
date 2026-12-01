import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { Fragment, type ReactNode } from 'react'
import { MoreVertical, type LucideIcon } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { ICONO_SUELTO } from '@/lib/estilos'
import { cn } from '@/lib/utils'

/* El ⋮ de acciones, igual en toda la app: mismo botón, título "Actions", ítems de 13 px con ícono gris de 16 px y ancho
   mínimo de 200 px (README, "menú ⋮ estándar", 2026-11-30, y "en cuatro grupos", 2026-12-01). */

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

/* Los cuatro grupos del ⋮ por el verbo (README, "menú ⋮ en cuatro grupos", 2026-12-01): 0 acceso, 1 avanzar (los
   resultados al final, sin rojo), 2 cerrar sin borrar y 3 borrar, los dos en rojo y cada uno tras su línea. */
const ACCESO = /^(View|Edit)\\b/
const RESULTADO = /^Mark as (no-show|no treat|patient declined|clinic declined)/
const CIERRA = /^(Cancel|Discard|Discontinue|Reject|Expire|Suspend|Terminate|Deactivate|Disable)\\b/
const BORRA = /^(Delete|Remove)\\b/

export function grupoDe(label: string): 0 | 1 | 2 | 3 {
  return BORRA.test(label) ? 3 : CIERRA.test(label) ? 2 : ACCESO.test(label) ? 0 : 1
}
export const esRoja = (label: string) => grupoDe(label) >= 2

/** Las acciones en bloques separados por una línea: acceso y avanzar juntos (los resultados al final), cerrar, borrar. */
export function porGrupo<T>(lista: T[], label: (x: T) => string): T[][] {
  const peso = (x: T) => (RESULTADO.test(label(x)) ? 1.5 : grupoDe(label(x)))
  const ordenada = [...lista].sort((a, b) => peso(a) - peso(b))
  return [1, 2, 3].map((b) => ordenada.filter((x) => Math.max(grupoDe(label(x)), 1) === b)).filter((g) => g.length > 0)
}

export type ItemMenu = { label: string; icon: LucideIcon; onSelect?: () => void; disabled?: boolean }

/** Los ítems de un ⋮ simple, ya agrupados, con sus líneas y el rojo que les toca. */
export function RowActionsItems({ items }: { items: ItemMenu[] }) {
  return porGrupo(items, (x) => x.label).map((g, i) => (
    <Fragment key={i}>
      {i > 0 && <DropdownMenuSeparator />}
      {g.map((x) => (
        <DropdownMenuItem key={x.label} variant={esRoja(x.label) ? 'destructive' : 'default'} disabled={x.disabled} onSelect={x.onSelect}>
          <x.icon /> {x.label}
        </DropdownMenuItem>
      ))}
    </Fragment>
  ))
}
`})))()}export{r as n,n as r,i as t};