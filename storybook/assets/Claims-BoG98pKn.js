import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Plus, ReceiptText, Trash2 } from 'lucide-react'
import { SettingsPageHeader } from '@/components/settings/SettingsPageHeader'
import { PatientSidePanel } from '@/components/patients/PatientSidePanel'
import { PatientBreadcrumb } from '@/components/patients/PatientBreadcrumb'
import { DataTable, TextCell, type DataTableColumn } from '@/components/ui/data-table'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { RowActionsItems } from '@/components/ui/row-actions-menu'
import { CreateClaimDrawer } from '@/components/claims/CreateClaimDrawer'
import { BorrarBorrador, PillClaim, usePermisosClaims } from '@/components/claims/piezas'
import { CONTENEDOR_PAGINA, TABLA_LINK } from '@/lib/estilos'
import { useClaims } from '@/data/claimsStore'
import { SEGUROS, fechaUS, numeroClaim, plata, totalDe, type Claim } from '@/data/claims'

/* Claims del paciente (CON-4244 y CON-4254): los de todas las Locations, con el tacho en cada borrador.
   Ver design-reference/figma/modulos/claims.md (2026-12-11). */

const PACIENTE = 'John Smith'

export default function PatientClaims() {
  const { id = 'john-smith' } = useParams()
  const navigate = useNavigate()
  const { leer, puedeGestionar } = usePermisosClaims()
  const claims = useClaims()
  const [creando, setCreando] = useState(false)
  const [borrando, setBorrando] = useState<Claim | null>(null)

  /* Los más nuevos arriba. */
  const filas = useMemo(() => claims.filter((c) => c.paciente === PACIENTE).sort((a, b) => b.creado.localeCompare(a.creado) || b.id - a.id), [claims])
  const abrir = (c: Claim) => navigate(\`/patients/\${id}/claims/\${c.id}\`)

  const columnas: DataTableColumn<Claim>[] = [
    {
      key: 'numero', header: 'Number', width: 104,
      cell: (c) => <button type="button" className={TABLA_LINK} onClick={(e) => { e.stopPropagation(); abrir(c) }}>{numeroClaim(c.numero) || 'Draft'}</button>,
    },
    { key: 'estado', header: 'Status', width: 96, cell: (c) => <PillClaim estado={c.estado} /> },
    { key: 'seguro', header: 'Insurance', cell: (c) => <TextCell>{SEGUROS[c.seguro]!.carrier}</TextCell> },
    { key: 'orden', header: 'Coverage order', width: 110, hideOnTablet: true, cell: () => 'Primary' },
    { key: 'total', header: 'Total fee', width: 96, align: 'right', cell: (c) => <span className="tabular-nums">{plata(totalDe(c))}</span> },
    { key: 'creado', header: 'Created date', width: 96, cell: (c) => fechaUS(c.creado) },
    { key: 'generado', header: 'Generated date', width: 96, hideOnTablet: true, cell: (c) => fechaUS(c.generado) || '—' },
    { key: 'sede', header: 'Location', width: 120, hideOnTablet: true, cell: (c) => <TextCell>{c.sede}</TextCell> },
  ]
  /* Delete draft va en el ⋮ de Actions, como en las demás tablas (claims.md, 2026-12-11). */
  const acciones = (c: Claim) => <RowActionsItems items={c.estado === 'DRAFT' ? [{ label: 'Delete draft', icon: Trash2, onSelect: () => setBorrando(c) }] : []} />

  return (
    <div className={CONTENEDOR_PAGINA}>
      <PatientBreadcrumb name={PACIENTE} section="Claims" />
      <div className="flex flex-col gap-5 lg:flex-row">
        <PatientSidePanel name={PACIENTE} initials="JS" section="Claims" basePath={\`/patients/\${id}\`} />

        <div className="flex min-w-0 flex-1 flex-col">
          <SettingsPageHeader
            titulo="Claims"
            accion={puedeGestionar && <Button size="md" onClick={() => setCreando(true)}><Plus /> Create claim</Button>}
          />
          <div className="mt-4">
            {leer.cargando ? (
              <DataTable columns={columnas} rows={[]} rowKey={(c) => String(c.id)} loading />
            ) : !leer.permitido ? (
              <Alert tone="warning" title="Read permission denied">{leer.motivo ?? 'You do not have permission to view claims.'}</Alert>
            ) : (
              <DataTable
                columns={columnas}
                rows={filas}
                rowKey={(c) => String(c.id)}
                rowLabel={(c) => numeroClaim(c.numero) || \`Draft created on \${fechaUS(c.creado)}\`}
                onRowClick={abrir}
                rowActions={puedeGestionar ? acciones : undefined}
                pageSize={10}
                empty={{ icon: ReceiptText, title: 'No claims found.' }}
              />
            )}
          </div>
        </div>
      </div>

      {creando && <CreateClaimDrawer paciente={PACIENTE} onClose={() => setCreando(false)} />}
      {borrando && <BorrarBorrador id={borrando.id} onCancel={() => setBorrando(null)} onListo={() => setBorrando(null)} />}
    </div>
  )
}
`})))()}export{n,i as r,r as t};