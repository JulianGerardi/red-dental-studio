import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useMemo, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { Hash, Landmark, Pencil, Plus, Power, ShieldCheck, Trash2 } from 'lucide-react'
import { SettingsPageHeader } from '@/components/settings/SettingsPageHeader'
import { BillingHeader } from '@/components/finance/BillingHeader'
import { SettingsSearch } from '@/components/settings/SettingsSearch'
import { Card } from '@/components/settings/primitives'
import { OptionCheckbox, SelectField, TextField } from '@/components/patients/form'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Pill } from '@/components/ui/pill'
import { Chip } from '@/components/ui/chip'
import { Globo } from '@/components/ui/globo'
import { DatoPerfil } from '@/components/settings/BillingProfile'
import { LOCACIONES } from '@/pages/settings/Locations'
import { textoTelefono } from '@/data/billingProfiles'
import { Tabs } from '@/components/ui/tabs'
import { aviso } from '@/components/ui/toaster'
import { RowActionsItems } from '@/components/ui/row-actions-menu'
import { DataTable, type DataTableColumn } from '@/components/ui/data-table'
import { CarrierDrawer } from '@/components/finance/CarrierDrawer'
import { PlanDrawer } from '@/components/finance/PlanDrawer'
import { LocationNumberDrawer } from '@/components/finance/LocationNumberDrawer'
import { PhoneFields, UnitField } from '@/components/finance/fields'
import { useFinanzas } from '@/data/finanzasStore'
import { FORMATOS_RECLAMO, TONO_ESTADO, cantidad, esNorteamerica, type Aseguradora, type PlanSeguro } from '@/data/finanzas'
import { TABLA_LINK, PADDING_PAGINA } from '@/lib/estilos'
import { OBLIGATORIO } from '@/lib/validacion'

/* Settings → Billing → Carriers como en red.dev: la lista, el detalle, Edit Carrier con las pestañas Carrier e Insurance
   Plans / Employers, y los drawers New Carrier, New Insurance Plan y Location Number. Ver figma/modulos/settings-billing.md. */

export const LISTA_CARRIERS = '/settings/finance/carriers'
export const rutaDetalle = (id: string) => \`\${LISTA_CARRIERS}/\${id}\`
export const rutaCarrier = (id: string) => \`\${rutaDetalle(id)}/edit\`
export const rutaPlanes = (id: string) => \`\${rutaCarrier(id)}/insurance-plans\`
export const rutaPlan = (carrierId: string, planId: string, seccion?: string) =>
  \`\${rutaPlanes(carrierId)}/\${planId}/edit\${seccion ? \`?section=\${seccion}\` : ''}\`

/* Borrar con Undo. Los planes de un carrier borrado dejan de verse y vuelven con él. */
function useBorrar() {
  const { borrar } = useFinanzas()
  return {
    carrier: (c: Aseguradora, despues?: () => void) => {
      const deshacer = borrar('aseguradoras', c.id)
      despues?.()
      aviso.ok(\`\${c.nombre} was deleted.\`, { label: 'Undo', onClick: deshacer })
    },
    plan: (p: PlanSeguro) => {
      const deshacer = borrar('planes', p.id)
      aviso.ok(\`\${p.nombre} was deleted.\`, { label: 'Undo', onClick: deshacer })
    },
  }
}

export function SettingsCarriers({ nuevo = false }: { nuevo?: boolean }) {
  const navigate = useNavigate()
  const { aseguradoras, planes, guardar } = useFinanzas()
  const borrar = useBorrar()
  const [q, setQ] = useState('')
  const [creando, setCreando] = useState(nuevo)
  const cerrar = () => { setCreando(false); if (nuevo) navigate(LISTA_CARRIERS, { replace: true }) }

  const filas = useMemo(
    () => aseguradoras.filter((c) => \`\${c.nombre} \${c.payerId}\`.toLowerCase().includes(q.trim().toLowerCase())),
    [aseguradoras, q],
  )
  const planesDe = (c: Aseguradora) => planes.filter((p) => p.aseguradoraId === c.id).length

  const columnas: DataTableColumn<Aseguradora>[] = [
    { key: 'nombre', header: 'Name', locked: true, cell: (c) => <Link to={rutaDetalle(c.id)} className={TABLA_LINK}>{c.nombre}</Link> },
    { key: 'payer', header: 'Payer ID', width: 140, cell: (c) => <span className="tabular-nums">{c.payerId}</span> },
    { key: 'planes', header: 'Group plans #', width: 140, align: 'right', cell: (c) => <span className="tabular-nums">{planesDe(c)}</span> },
  ]

  return (
    <div className={PADDING_PAGINA}>
      <BillingHeader accion={<Button size="md" onClick={() => setCreando(true)}><Plus /> New carrier</Button>}>
        <SettingsSearch value={q} onChange={setQ} placeholder="Search carriers by name or payer ID" />
      </BillingHeader>

      <div className="mt-4">
        <DataTable
          columns={columnas}
          rows={filas}
          rowKey={(c) => c.id}
          rowLabel={(c) => c.nombre}
          onRowClick={(c) => navigate(rutaDetalle(c.id))}
          empty={q ? { icon: Landmark, title: \`No carriers match “\${q}”.\`, detail: 'Search by carrier name or payer ID.' } : { icon: Landmark, title: 'No carriers yet', detail: 'Add the insurance companies you send claims to.' }}
          rowActions={(c) => (
            <RowActionsItems items={[
              { label: 'Edit', icon: Pencil, onSelect: () => navigate(rutaCarrier(c.id)) },
              { label: 'Delete', icon: Trash2, onSelect: () => borrar.carrier(c) },
            ]} />
          )}
        />
      </div>

      {creando && (
        <CarrierDrawer
          onClose={cerrar}
          onGuardar={(c) => {
            guardar('aseguradoras', c)
            aviso.ok(\`\${c.nombre} was added. Add its insurance plans next.\`, { label: 'Add plan', onClick: () => navigate(\`\${rutaPlanes(c.id)}/new\`) })
          }}
        />
      )}
    </div>
  )
}

/* La pestaña Carrier: General Information y Contact Information. Nombre y Payer ID no se editan (red.dev). Save se
   habilita con un cambio; sin lo obligatorio, el aviso de arriba y cada campo en rojo. Cancel vuelve al detalle. */
export function CarrierForm({ carrier, onGuardar }: { carrier: Aseguradora; onGuardar: (c: Aseguradora) => void }) {
  const navigate = useNavigate()
  const [d, setD] = useState(carrier)
  const [intentado, setIntentado] = useState(false)
  const [numeros, setNumeros] = useState(false)
  const set = <K extends keyof Aseguradora>(k: K) => (v: Aseguradora[K]) => setD((p) => ({ ...p, [k]: v }))

  const faltan = {
    formato: !d.formato, dias: d.diasResolucion <= 0, email: !d.email.trim(),
    area: esNorteamerica(d.telefono.codigo) && !d.telefono.area, numero: !d.telefono.numero,
  }
  const falta = (k: keyof typeof faltan) => (intentado && faltan[k] ? OBLIGATORIO : undefined)
  const guardar = () => {
    if (Object.values(faltan).some(Boolean)) { setIntentado(true); return }
    setIntentado(false)
    onGuardar({ ...d, email: d.email.trim(), sitio: d.sitio.trim() })
  }
  const asignados = Object.keys(d.numerosLocacion).length

  return (
    <div className="flex flex-col gap-4">
      {intentado && (
        <Alert tone="danger" title="Uncompleted fields">All required fields marked with (*) must be completed before proceeding</Alert>
      )}
      <Card title="General information">
        <div className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Carrier name" required value={d.nombre} disabled />
            <TextField label="Payer ID" required value={d.payerId} disabled />
            <SelectField label="Printed claim format" required placeholder="Select a printed claim format" options={FORMATOS_RECLAMO} value={d.formato} onChange={set('formato')} error={falta('formato')} />
            <UnitField label="Expected period of insurance claim resolution" required unit="days" value={d.diasResolucion} onChange={set('diasResolucion')} error={falta('dias')} />
          </div>
          {/* Las dos casillas en la misma fila, bajo las dos columnas de arriba (Julián, 2026-10-13). */}
          <div className="grid gap-4 sm:grid-cols-2">
            <OptionCheckbox label="Do not include dental diagnostic codes" checked={d.sinDiagnosticos} onChange={set('sinDiagnosticos')} />
            <OptionCheckbox label="Do not bill insurance" checked={d.noFacturar} onChange={set('noFacturar')} />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="secondary" onClick={() => setNumeros(true)}><Hash /> Location number</Button>
            <span className="text-xs text-ink-muted">{asignados ? \`\${cantidad(asignados, 'location')} with a number\` : 'No location numbers yet'}</span>
          </div>
        </div>
      </Card>
      <Card title="Contact information">
        <div className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField teclado="email" label="Email" required placeholder="example@example.com" value={d.email} onChange={set('email')} error={falta('email')} />
            <TextField label="Website" placeholder="Introduce your website link" value={d.sitio} onChange={set('sitio')} />
          </div>
          <PhoneFields required value={d.telefono} onChange={set('telefono')} errores={{ area: falta('area'), numero: falta('numero') }} />
        </div>
      </Card>
      <div className="flex justify-between gap-3">
        <Button variant="secondary" onClick={() => navigate(rutaDetalle(carrier.id))}>Cancel</Button>
        <Button onClick={guardar}>Save</Button>
      </div>

      {numeros && (
        <LocationNumberDrawer
          numeros={d.numerosLocacion}
          onClose={() => setNumeros(false)}
          onGuardar={(n) => { onGuardar({ ...carrier, numerosLocacion: n }); setD((p) => ({ ...p, numerosLocacion: n })); aviso.ok('Location numbers were saved.') }}
        />
      )}
    </div>
  )
}

/* La pestaña Insurance Plans / Employers: los planes del carrier. Inactive o Active y Delete con Undo. */
export function CarrierPlans({ carrier }: { carrier: Aseguradora }) {
  const navigate = useNavigate()
  const { planes, guardar } = useFinanzas()
  const borrar = useBorrar()
  const [q, setQ] = useState('')
  const filas = planes.filter((p) => p.aseguradoraId === carrier.id && \`\${p.nombre} \${p.grupo}\`.toLowerCase().includes(q.trim().toLowerCase()))

  const columnas: DataTableColumn<PlanSeguro>[] = [
    { key: 'nombre', header: 'Name', locked: true, cell: (p) => <Link to={rutaPlan(carrier.id, p.id)} className={TABLA_LINK}>{p.nombre}</Link> },
    { key: 'grupo', header: 'Group #', width: 160, cell: (p) => <span className="tabular-nums">{p.grupo}</span> },
    { key: 'estado', header: 'Status', width: 110, cell: (p) => <Pill tone={TONO_ESTADO[p.estado]}>{p.estado}</Pill> },
  ]

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2"><SettingsSearch value={q} onChange={setQ} placeholder="Search plans" /></div>
      <DataTable
        columns={columnas}
        rows={filas}
        rowKey={(p) => p.id}
        rowLabel={(p) => p.nombre}
        onRowClick={(p) => navigate(rutaPlan(carrier.id, p.id))}
        empty={q ? { icon: ShieldCheck, title: \`No plans match “\${q}”.\` } : { icon: ShieldCheck, title: 'No insurance plans yet', detail: 'Add the plans and employer groups your patients have with this carrier.' }}
        rowActions={(p) => (
          <RowActionsItems items={[
            { label: 'Edit', icon: Pencil, onSelect: () => navigate(rutaPlan(carrier.id, p.id)) },
            {
              label: p.estado === 'Active' ? 'Deactivate' : 'Activate', icon: Power,
              onSelect: () => {
                const estado = p.estado === 'Active' ? 'Inactive' : 'Active'
                guardar('planes', { ...p, estado })
                aviso.ok(\`\${p.nombre} is now \${estado.toLowerCase()}.\`, { label: 'Undo', onClick: () => guardar('planes', p) })
              },
            },
            { label: 'Delete', icon: Trash2, onSelect: () => borrar.plan(p) },
          ]} />
        )}
      />
    </div>
  )
}

const TABS = ['Information', 'Insurance plans / employers'] as const
type Tab = (typeof TABS)[number]

/* New insurance plan: guardar abre la Coverage table del plan nuevo; cerrar sin guardar llama a onClose. */
function NuevoPlan({ carrierId, onClose }: { carrierId: string; onClose: () => void }) {
  const navigate = useNavigate()
  const { guardar } = useFinanzas()
  const guardado = useRef(false)
  return (
    <PlanDrawer
      aseguradoraId={carrierId}
      onClose={() => { if (!guardado.current) onClose() }}
      onGuardar={(p) => {
        guardado.current = true
        guardar('planes', p)
        aviso.ok(\`\${p.nombre} was added. Set up its coverage table next.\`)
        navigate(rutaPlan(carrierId, p.id, 'coverage-table'))
      }}
    />
  )
}

/* Detalle del carrier (red.dev /carriers/:id): sólo lectura, Edit y New insurance plan, y la tabla de planes.
   Ver settings-billing.md (2026-12-07). */
export function SettingsCarrierDetail() {
  const { carrierId = '' } = useParams()
  const navigate = useNavigate()
  const { aseguradoras, planes } = useFinanzas()
  const [plan, setPlan] = useState(false)
  const c = aseguradoras.find((x) => x.id === carrierId)
  if (!c) return <Navigate to={LISTA_CARRIERS} replace />

  const numeros = LOCACIONES.filter((l) => c.numerosLocacion[l.id])
  const siNo = (v: boolean) => (v ? 'Yes' : 'No')

  return (
    <div className={PADDING_PAGINA}>
      <SettingsPageHeader
        titulo={c.nombre}
        accion={(
          <div className="flex flex-wrap gap-2">
            <Button size="md" variant="secondary" onClick={() => navigate(rutaCarrier(c.id))}><Pencil /> Edit</Button>
            <Button size="md" onClick={() => setPlan(true)}><Plus /> New insurance plan</Button>
          </div>
        )}
      />
      {/* Una sola card con General y Contact lado a lado, como red (Julián, 2026-12-07). */}
      <Card className="mt-5">
        <div className="grid gap-x-8 gap-y-6 lg:grid-cols-2">
          <section aria-label="General information">
            <h2 className="text-sm font-bold text-ink">General information</h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <DatoPerfil titulo="Payer ID"><span className="tabular-nums">{c.payerId}</span></DatoPerfil>
              <DatoPerfil titulo="Printed claim format">{c.formato}</DatoPerfil>
              <DatoPerfil titulo="Expected period of insurance claim resolution">{cantidad(c.diasResolucion, 'day')}</DatoPerfil>
              <DatoPerfil titulo="Do not include dental diagnostic codes">{siNo(c.sinDiagnosticos)}</DatoPerfil>
              <DatoPerfil titulo="Do not bill insurance">{siNo(c.noFacturar)}</DatoPerfil>
              <DatoPerfil titulo="Location number">
                {numeros.length ? (
                  <span className="flex flex-wrap gap-1.5">
                    {numeros.map((l) => <Chip key={l.id}>{l.nombre} : {c.numerosLocacion[l.id]}</Chip>)}
                  </span>
                ) : <span className="text-ink-muted">No location numbers yet</span>}
              </DatoPerfil>
            </dl>
          </section>
          <section aria-label="Contact information">
            <h2 className="text-sm font-bold text-ink">Contact information</h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <DatoPerfil titulo="Email">{c.email}</DatoPerfil>
              <DatoPerfil titulo="Website">{c.sitio || <span className="text-ink-muted">—</span>}</DatoPerfil>
              <DatoPerfil titulo="Phone"><span className="tabular-nums">{textoTelefono(c.telefono)}</span></DatoPerfil>
            </dl>
          </section>
        </div>
      </Card>
      <section className="mt-6" aria-label="Insurance plans / employers">
        <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-ink">
          Insurance plans / employers
          <Globo n={planes.filter((p) => p.aseguradoraId === c.id).length} texto={['plan', 'plans']} />
        </h2>
        <CarrierPlans carrier={c} />
      </section>

      {plan && <NuevoPlan carrierId={c.id} onClose={() => setPlan(false)} />}
    </div>
  )
}

export function SettingsCarrierEdit({ tab, nuevoPlan = false }: { tab: 'carrier' | 'plans'; nuevoPlan?: boolean }) {
  const { carrierId = '' } = useParams()
  const navigate = useNavigate()
  const { aseguradoras, planes, guardar } = useFinanzas()
  const [plan, setPlan] = useState(nuevoPlan)
  const c = aseguradoras.find((x) => x.id === carrierId)
  if (!c) return <Navigate to={LISTA_CARRIERS} replace />

  const actual: Tab = tab === 'carrier' ? 'Information' : 'Insurance plans / employers'
  const cerrarPlan = () => { setPlan(false); if (nuevoPlan) navigate(rutaPlanes(c.id), { replace: true }) }

  return (
    <div className={PADDING_PAGINA}>
      <SettingsPageHeader
        titulo={c.nombre}
        accion={<Button size="md" onClick={() => setPlan(true)}><Plus /> New insurance plan</Button>}
      />
      <Tabs size="sm"
        className="mt-5" aria-label="Carrier sections" value={actual}
        tabs={['Information', { value: 'Insurance plans / employers', count: planes.filter((p) => p.aseguradoraId === c.id).length }]}
        onChange={(t) => navigate(t === 'Information' ? rutaCarrier(c.id) : rutaPlanes(c.id))}
      />
      <div className="mt-4">
        {tab === 'carrier'
          ? <CarrierForm key={c.id} carrier={c} onGuardar={(x) => { guardar('aseguradoras', x); aviso.ok(\`\${x.nombre} was updated.\`) }} />
          : <CarrierPlans carrier={c} />}
      </div>

      {plan && <NuevoPlan carrierId={c.id} onClose={cerrarPlan} />}
    </div>
  )
}
`})))()}export{n,i as r,r as t};