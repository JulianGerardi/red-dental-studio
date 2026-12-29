import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Pill } from '@/components/ui/pill'
import { RowActionsMenu } from '@/components/ui/row-actions-menu'
import type { Rol } from '@/data/roles'

/* Un rol en la lista de Settings → Roles: la card de la portada de Settings (ícono, título y bajada) con el estado, System
   role, cuántos permisos tiene y Updated, y su ⋮. Toda la card abre el rol; el ⋮ va por encima. Ver roles.md, 2026-11-26. */
export function RoleCard({ rol, to, acciones }: { rol: Rol; to: string; acciones: ReactNode }) {
  return (
    <Card className="hover:ring-primary/40 relative flex h-full flex-col p-6 max-sm:grid max-sm:grid-cols-[auto_minmax(0,1fr)] max-sm:content-start max-sm:gap-x-3 max-sm:p-4 transition-shadow hover:ring-1 has-[h2_a:focus-visible]:outline-2 has-[h2_a:focus-visible]:outline-offset-2 has-[h2_a:focus-visible]:outline-dash-blue">
      {/* En celular, ícono al costado como la portada de Settings (README, Responsive, 2026-12-01). */}
      <div className="flex items-start justify-between gap-3 max-sm:contents">
        <span className="bg-accent text-primary flex size-11 items-center justify-center rounded-lg max-sm:row-span-2 max-sm:size-10">
          <ShieldCheck className="size-5" />
        </span>
        <div className="relative z-10 -mr-2 -mt-1 max-sm:absolute max-sm:top-3 max-sm:right-3 max-sm:m-0">
          <RowActionsMenu label={rol.nombre}>{acciones}</RowActionsMenu>
        </div>
      </div>
      <h2 className="mt-4 line-clamp-2 text-[15px] font-bold text-ink max-sm:mt-0 max-sm:pr-8">
        {/* El área del título se estira a toda la card: links o botones adentro de un link no valen. */}
        <Link to={to} className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-0">{rol.nombre}</Link>
      </h2>
      <p className="mt-1 line-clamp-2 text-[13px] text-ink-muted">{rol.descripcion}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-4 max-sm:col-span-2 max-sm:pt-3">
        <span className="flex flex-wrap gap-1.5">
          <Pill tone={rol.activo ? 'success' : 'neutral'} size="sm">{rol.activo ? 'Active' : 'Inactive'}</Pill>
          {rol.sistema && <Pill tone="neutral" size="sm">System role</Pill>}
        </span>
        <span className="ml-auto text-[12px] text-ink-muted tabular-nums">
          {rol.permisos.length} {rol.permisos.length === 1 ? 'permission' : 'permissions'} · Updated {rol.actualizado}
        </span>
      </div>
    </Card>
  )
}
`})))()}export{n,i as r,r as t};