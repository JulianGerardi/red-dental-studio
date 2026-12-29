import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ReceiptText, Trash2 } from 'lucide-react'
import { PageTitle } from '@/components/ui/page-title'
import { DataTable, TextCell, type DataTableColumn } from '@/components/ui/data-table'
import { Alert } from '@/components/ui/alert'
import { SearchInput } from '@/components/ui/search-input'
import { FilterMenu } from '@/components/ui/filter-menu'
import { DateNav } from '@/components/ui/date-nav'
import { inRange, type DateRange } from '@/components/ui/date-filter'
import { RowActionsItems } from '@/components/ui/row-actions-menu'
import { BorrarBorrador, PestanasBilling, PillClaim, RUTA_MANAGER, usePermisosClaims } from '@/components/claims/piezas'
import { CONTENEDOR_PAGINA, TABLA_LINK } from '@/lib/estilos'
import { useSede } from '@/lib/permisos'
import { slug } from '@/data/patientsStore'
import { useClaims } from '@/data/claimsStore'
import { SEGUROS, fechaUS, numeroClaim, plata, totalDe, type Claim } from '@/data/claims'

/* Claims Manager (CON-4261): los claims de la Location activa, de todos los pacientes, con búsqueda, filtros y orden.
   Se entra por Billing. Ver design-reference/figma/modulos/claims.md (2026-12-11, segunda entrega). */

const ESTADOS = [{ value: 'DRAFT', label: 'Draft' }, { value: 'GENERATED', label: 'Generated' }]
const carrier = (c: Claim) => SEGUROS[c.seguro]!.carrier

export default function BillingClaims() {
  const navigate = useNavigate()
  const { sede } = useSede()
  const { leer, puedeGestionar } = usePermisosClaims()
  const claims = useClaims()
  const [q, setQ] = useState('')
  const [estados, setEstados] = useState<string[]>([])
  const [seguros, setSeguros] = useState<string[]>([])
  const [rango, setRango] = useState<DateRange | null>(null)
  const [borrando, setBorrando] = useState<Claim | null>(null)

  const deLaSede = useMemo(() => claims.filter((c) => c.sede === sede), [claims, sede])
  const diasConClaims = useMemo(() => deLaSede.map((c) => new Date(\`\${c.creado}T00:00\`)), [deLaSede])
  const aseguradoras = useMemo(() => [...new Set(deLaSede.map(carrier))].sort(), [deLaSede])
  const texto = q.trim().toLowerCase()
  const filas = deLaSede.filter((c) =>
    (!texto || c.paciente.toLowerCase().includes(texto) || numeroClaim(c.numero).toLowerCase().includes(texto))
    && (!estados.length || estados.includes(c.estado))
    && (!seguros.length || seguros.includes(carrier(c)))
    && (!rango || inRange(new Date(\`\${c.creado}T00:00\`), rango)))
  const filtrando = !!texto || estados.length > 0 || seguros.length > 0 || !!rango
  const abrir = (c: Claim) => navigate(\`/patients/\${slug(c.paciente)}/claims/\${c.id}\`, { state: { desde: RUTA_MANAGER } })

  const columnas: DataTableColumn<Claim>[] = [
    {
      key: 'numero', header: 'Number', width: 110, sortValue: (c) => c.numero ?? 0,
      cell: (c) => <button type="button" className={TABLA_LINK} onClick={(e) => { e.stopPropagation(); abrir(c) }}>{numeroClaim(c.numero) || 'Draft'}</button>,
    },
    {
      key: 'paciente', header: 'Patient', sortValue: (c) => c.paciente,
      cell: (c) => <Link to={\`/patients/\${slug(c.paciente)}\`} className={TABLA_LINK} onClick={(e) => e.stopPropagation()}>{c.paciente}</Link>,
    },
    { key: 'estado', header: 'Status', width: 100, sortValue: (c) => c.estado, cell: (c) => <PillClaim estado={c.estado} /> },
    { key: 'seguro', header: 'Insurance', width: 150, sortValue: carrier, cell: (c) => <TextCell>{carrier(c)}</TextCell> },
    { key: 'orden', header: 'Coverage order', width: 120, hideOnTablet: true, sortValue: () => 'Primary', cell: () => 'Primary' },
    { key: 'total', header: 'Total fee', width: 100, align: 'right', sortValue: totalDe, cell: (c) => <span className="tabular-nums">{plata(totalDe(c))}</span> },
    { key: 'creado', header: 'Created date', width: 100, sortValue: (c) => c.creado, cell: (c) => fechaUS(c.creado) },
    { key: 'generado', header: 'Generated date', width: 100, hideOnTablet: true, sortValue: (c) => c.generado ?? '', cell: (c) => fechaUS(c.generado) || '—' },
  ]
  /* Delete draft va en el ⋮ de Actions, como en las demás tablas (claims.md, 2026-12-11). */
  const acciones = (c: Claim) => <RowActionsItems items={c.estado === 'DRAFT' ? [{ label: 'Delete draft', icon: Trash2, onSelect: () => setBorrando(c) }] : []} />

  return (
    <div className={CONTENEDOR_PAGINA}>
      <PageTitle>Billing</PageTitle>
      <PestanasBilling actual={RUTA_MANAGER} />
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
            rowLabel={(c) => \`\${numeroClaim(c.numero) || 'Draft'} of \${c.paciente}\`}
            onRowClick={abrir}
            defaultSort={{ key: 'creado', dir: 'desc' }}
            rowActions={puedeGestionar ? acciones : undefined}
            pageSize={10}
            /* Buscador, Filter y fecha, a la izquierda, como toda barra con filtros (claims.md, 2026-12-28). */
            toolbarStart={(
              <>
                <SearchInput clearable value={q} onChange={setQ} placeholder="Search by patient or claim number" aria-label="Search claims" className="max-sm:min-w-[200px] max-sm:flex-1 sm:w-[300px] sm:flex-none" />
                <FilterMenu
                  label="Filter claims"
                  groups={[
                    { title: 'Status', options: ESTADOS, value: estados, onChange: setEstados },
                    { title: 'Insurance', options: aseguradoras, value: seguros, onChange: setSeguros },
                  ]}
                />
                {/* La fecha de la app (Dashboard, Notifications): un día o un rango, con All dates y su ✕. */}
                <DateNav
                  rango value={rango?.from ?? null} hasta={rango?.to} onChange={(from, to) => setRango({ from, to: to ?? from })} onClear={() => setRango(null)}
                  vacio="All dates" marked={diasConClaims} label="Filter claims by created date"
                />
              </>
            )}
            empty={{ icon: ReceiptText, title: filtrando ? 'No claims match your filters.' : 'No claims found.' }}
          />
        )}
      </div>

      {borrando && <BorrarBorrador id={borrando.id} onCancel={() => setBorrando(null)} onListo={() => setBorrando(null)} />}
    </div>
  )
}
`})))()}export{n,i as r,r as t};