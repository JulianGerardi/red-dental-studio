import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import type { ReactNode } from 'react'
import { Pill } from '@/components/ui/pill'
import { ROTULO_DATO } from '@/lib/estilos'
import { cn } from '@/lib/utils'
import type { EstadoClaim } from '@/data/claims'
import { usePermiso } from '@/lib/permisos'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { aviso } from '@/components/ui/toaster'
import { borrarClaim } from '@/data/claimsStore'
import { TabLinks } from '@/components/ui/tabs'

/* Piezas compartidas de Claims (CON-4056). Ver design-reference/figma/modulos/claims.md. */

/** Un dato de sólo lectura: rótulo gris arriba y el valor en negro. */
export function Dato({ rotulo, children, className }: { rotulo: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn('min-w-0', className)}>
      <dt className={ROTULO_DATO}>{rotulo}</dt>
      <dd className="mt-0.5 text-[13px] break-words text-ink">{children}</dd>
    </div>
  )
}

export function PillClaim({ estado, size }: { estado: EstadoClaim; size?: 'sm' | 'md' }) {
  return <Pill size={size} tone={estado === 'GENERATED' ? 'success' : 'warning'}>{estado === 'GENERATED' ? 'Generated' : 'Draft'}</Pill>
}

/** Read Claim y Manage Claim de la Location activa (CON-4224). */
export function usePermisosClaims() {
  const leer = usePermiso('read.claim', 'You do not have permission to view claims.')
  const gestionar = usePermiso('manage.claim', 'You do not have permission to manage claims.')
  return { leer, gestionar, puedeGestionar: leer.permitido && gestionar.permitido }
}

/** La confirmación de Delete draft, la misma en los listados y en el pie del borrador (CON-4254). */
export function BorrarBorrador({ id, onCancel, onListo }: { id: number; onCancel: () => void; onListo: () => void }) {
  return (
    <ConfirmDialog
      tone="danger" icon="delete" title="Delete draft" confirmLabel="Delete draft" onCancel={onCancel}
      onConfirm={() => { borrarClaim(id); onListo(); aviso.ok('The draft claim has been successfully deleted.') }}
    >
      Delete this draft claim? The procedures will be available to include in a new claim.
    </ConfirmDialog>
  )
}

/* Claims Manager (CON-4261): se entra por Billing, con una pestaña al lado de la actividad. Sin Read Claim no aparece. */
export const RUTA_BILLING = '/billing'
export const RUTA_MANAGER = '/billing/claims'
export function PestanasBilling({ actual }: { actual: string }) {
  const { leer } = usePermisosClaims()
  if (leer.cargando || !leer.permitido) return null
  return <TabLinks className="mt-4" aria-label="Billing sections" actual={actual} items={[{ to: RUTA_BILLING, label: 'Overview' }, { to: RUTA_MANAGER, label: 'Claims' }]} />
}
`})))()}export{r as n,n as r,i as t};