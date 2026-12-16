import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { FileSearch, Trash2 } from 'lucide-react'
import { PageTitle } from '@/components/ui/page-title'
import { Breadcrumb } from '@/components/ui/breadcrumb'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { EmptyState } from '@/components/ui/empty-state'
import { aviso } from '@/components/ui/toaster'
import { ClaimPdf } from '@/components/claims/ClaimPdf'
import { CambiarBilling, CambiarProvider, HistoriaDiente, SumarPerio, SumarRadiografia } from '@/components/claims/drawers'
import { BorrarBorrador, PillClaim, RUTA_BILLING, RUTA_MANAGER, usePermisosClaims } from '@/components/claims/piezas'
import { Adjuntos, BillingCard, Diagnosticos, DientesFaltantes, InfoAdicional, Procedimientos, ProviderCard, Resumen } from '@/components/claims/secciones'
import { BOTON_BORRAR, CONTENEDOR_PAGINA } from '@/lib/estilos'
import { useAvisoSalida } from '@/lib/useAvisoSalida'
import { cn } from '@/lib/utils'
import { generarClaim, guardarClaim, useClaims } from '@/data/claimsStore'
import {
  PROVIDERS, ROTULO_EXTRA, conflictos, erroresDeGeneracion, fechaUS, lugarInvalido, numeroClaim, validarExtra, type Adjunto, type Claim, type Extra,
} from '@/data/claims'

/* Un claim del paciente (CON-4227 a CON-4231, CON-4242, CON-4254): el borrador se edita, se guarda y se genera; el
   generado queda de sólo lectura con su PDF. Formato de Edit Patient: cards apiladas. Ver claims.md (2026-12-11). */

type Abierto = 'billing' | 'provider' | 'rx' | 'perio' | 'borrar' | 'confirmar' | 'pdf' | { pieza: number } | null

function Pantalla({ inicial }: { inicial: Claim }) {
  const { id = 'john-smith' } = useParams()
  const navigate = useNavigate()
  const { leer, puedeGestionar } = usePermisosClaims()
  const [c, setC] = useState(inicial)
  const [guardado, setGuardado] = useState(inicial)
  const [errores, setErrores] = useState<Partial<Record<keyof Extra, string>>>({})
  const [noGenera, setNoGenera] = useState<string[] | null>(null)
  const [abierto, setAbierto] = useState<Abierto>(null)
  const [generando, setGenerando] = useState(false)

  const generado = c.estado === 'GENERATED'
  const ed = !generado && puedeGestionar
  const sucio = ed && JSON.stringify(c) !== JSON.stringify(guardado)
  const salida = useAvisoSalida(sucio)
  /* Abierto desde el Claims Manager, vuelve ahí (CON-4261). */
  const delManager = useLocation().state?.desde === RUTA_MANAGER
  const lista = delManager ? RUTA_MANAGER : \`/patients/\${id}/claims\`
  const set = (p: Partial<Claim>) => setC((v) => ({ ...v, ...p }))
  const cerrar = () => setAbierto(null)
  const titulo = generado ? \`Claim \${numeroClaim(c.numero)}\` : 'Draft claim'
  const pendientes = conflictos(c)

  /* Los campos de Additional information con error, por su rótulo. */
  const revisar = () => {
    const e = validarExtra(c.extra)
    setErrores(e)
    return (Object.keys(e) as (keyof Extra)[]).map((k) => ROTULO_EXTRA[k]!)
  }
  const faltan = (mal: string[]) => aviso.error({ titulo: 'Uncompleted fields', texto: \`Please complete or fix: \${mal.join(', ')}.\` })
  const guardar = () => {
    const mal = revisar()
    if (lugarInvalido(c)) mal.push('Place of Service')
    if (mal.length) return faltan(mal)
    guardarClaim(c)
    setGuardado(c)
    aviso.ok('The draft has been successfully updated.')
  }
  const generar = () => {
    cerrar()
    setGenerando(true)
    setTimeout(() => {
      const listo = generarClaim(c)
      setC(listo); setGuardado(listo); setGenerando(false)
      window.scrollTo({ top: 0 })
      aviso.ok('The claim has been successfully generated.')
    }, 700)
  }
  const intentarGenerar = () => {
    const mal = revisar()
    if (mal.length) return faltan(mal)
    const frenos = erroresDeGeneracion(c)
    setNoGenera(frenos.length ? frenos : null)
    if (frenos.length) return window.scrollTo({ top: 0, behavior: 'smooth' })
    if (PROVIDERS[c.provider!]!.employee !== 'active') setAbierto('confirmar')
    else generar()
  }
  const sumar = (a: Adjunto[]) => { set({ adjuntos: [...c.adjuntos, ...a] }); cerrar() }

  if (!leer.cargando && !leer.permitido) {
    return (
      <div className={CONTENEDOR_PAGINA}>
        <Alert tone="warning" title="Read permission denied">{leer.motivo ?? 'You do not have permission to view claims.'}</Alert>
      </div>
    )
  }

  const seccion = { c, ed, set }
  return (
    <div className={CONTENEDOR_PAGINA}>
      <div className="mb-4">
        <Breadcrumb items={[...(delManager ? [{ label: 'Billing', to: RUTA_BILLING }] : [{ label: 'Patients', to: '/patients' }, { label: c.paciente, to: \`/patients/\${id}\` }]), { label: 'Claims', to: lista }, { label: titulo }]} />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <PageTitle>{titulo}</PageTitle>
        <PillClaim estado={c.estado} />
      </div>

      <div className="mt-4 flex flex-col gap-4">
        {generado
          ? <Alert tone="success" title={\`Claim \${numeroClaim(c.numero)} was generated on \${fechaUS(c.generado)} and can no longer be edited.\`} />
          : !leer.cargando && !puedeGestionar && <Alert tone="neutral" title="You have read-only access to claims." />}
        {noGenera && (
          <Alert tone="danger" title="The claim could not be generated">
            {noGenera.map((m) => <span key={m} className="block">{m}</span>)}
          </Alert>
        )}
        <Resumen c={c} />
        <BillingCard c={c} ed={ed} onCambiar={() => setAbierto('billing')} />
        <ProviderCard {...seccion} onCambiar={() => setAbierto('provider')} />
        <Procedimientos {...seccion} />
        <Diagnosticos {...seccion} />
        <DientesFaltantes {...seccion} onHistoria={(pieza) => setAbierto({ pieza })} />
        <InfoAdicional {...seccion} errores={errores} />
        <Adjuntos {...seccion} onRadiografia={() => setAbierto('rx')} onPerio={() => setAbierto('perio')} />
      </div>

      {/* El pie de las otras pantallas (Edit Patient, Roles): una fila al final, a la derecha. */}
      <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
        {ed ? (
          <>
            <Button variant="ghost" size="md" className={cn(BOTON_BORRAR, 'mr-auto')} onClick={() => setAbierto('borrar')}><Trash2 /> Delete draft</Button>
            {sucio && <span className="text-[12px] text-ink-muted" role="status">Unsaved changes</span>}
            <Button variant="secondary" size="md" className="px-6 shadow-xs" onClick={() => salida.ir(lista)}>Cancel</Button>
            <Button variant="secondary" size="md" className="px-6 shadow-xs" onClick={guardar}>Save draft</Button>
            <Button size="md" className="px-6" loading={generando} motivo={pendientes.length ? 'Resolve the messages in the cards first.' : undefined} onClick={intentarGenerar}>
              {generando ? 'Generating…' : 'Generate claim'}
            </Button>
          </>
        ) : (
          <>
            <Button variant="secondary" size="md" className="px-6 shadow-xs" onClick={() => navigate(lista)}>Back to claims</Button>
            {generado && <Button size="md" className="px-6" onClick={() => setAbierto('pdf')}>View PDF</Button>}
          </>
        )}
      </div>

      {abierto === 'billing' && <CambiarBilling c={c} onClose={cerrar} onListo={(billing) => { set({ billing, avisoBilling: null }); cerrar() }} />}
      {abierto === 'provider' && <CambiarProvider c={c} onClose={cerrar} onListo={(provider, especialidad) => { set({ provider, especialidad, avisoProvider: null }); cerrar() }} />}
      {abierto === 'rx' && <SumarRadiografia c={c} onClose={cerrar} onListo={sumar} />}
      {abierto === 'perio' && <SumarPerio c={c} onClose={cerrar} onListo={sumar} />}
      {abierto && typeof abierto === 'object' && <HistoriaDiente pieza={abierto.pieza} onClose={cerrar} />}
      {abierto === 'borrar' && <BorrarBorrador id={c.id} onCancel={cerrar} onListo={() => navigate(lista)} />}
      {abierto === 'confirmar' && (
        <ConfirmDialog title="Generate claim" icon="warning" confirmLabel="Generate claim" onCancel={cerrar} onConfirm={generar}>
          {PROVIDERS[c.provider!]!.name} is {PROVIDERS[c.provider!]!.employee}. Generate the claim under this provider?
        </ConfirmDialog>
      )}
      {abierto === 'pdf' && <ClaimPdf c={c} onBack={cerrar} />}
      {salida.dialogo}
    </div>
  )
}

function Entrada() {
  const { id = 'john-smith', claimId } = useParams()
  const navigate = useNavigate()
  const claims = useClaims()
  /* Sólo al entrar: después la pantalla trabaja sobre su copia (y al borrarlo ya se está yendo). */
  const [inicial] = useState(() => claims.find((x) => String(x.id) === claimId))
  if (!inicial) {
    return (
      <div className={CONTENEDOR_PAGINA}>
        <EmptyState icon={FileSearch} title="This draft no longer exists." className="py-16" accion={{ label: 'Back to claims', onClick: () => navigate(\`/patients/\${id}/claims\`) }} />
      </div>
    )
  }
  return <Pantalla inicial={inicial} />
}

export default function ClaimDraft() {
  const { claimId } = useParams()
  return <Entrada key={claimId} />
}
`})))()}export{n,i as r,r as t};