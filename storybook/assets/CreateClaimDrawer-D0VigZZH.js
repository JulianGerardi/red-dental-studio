import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CircleAlert } from 'lucide-react'
import { Drawer, DrawerStep } from '@/components/ui/drawer'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Alert } from '@/components/ui/alert'
import { SearchInput } from '@/components/ui/search-input'
import { InfoTip } from '@/components/ui/info-tip'
import { Pill } from '@/components/ui/pill'
import { aviso } from '@/components/ui/toaster'
import { Dato } from '@/components/claims/piezas'
import { TABLA_MINI_ENCABEZADO, TABLA_MINI_FILA, TARJETA_INTERNA } from '@/lib/estilos'
import { cn } from '@/lib/utils'
import { useSede } from '@/lib/permisos'
import { crearBorradores, useClaims } from '@/data/claimsStore'
import {
  BILLINGS, LUGAR_INICIAL, MAX_LINEAS, PROCEDIMIENTOS, PROVIDERS, SEGUROS, agrupar, elegibilidad, fechaUS, plata, rotuloLugar, textoReemplazo,
  type Resuelto,
} from '@/data/claims'

/* Create claim (CON-4225 y CON-4226): elegir procedimientos y revisar cómo quedan agrupados antes de crear los
   borradores. Next step se apaga sin selección, como pide la historia (claims.md, 2026-12-11). */

const PASOS = ['Procedures', 'Claims'] as const

/** El valor resuelto de un grupo: el nombre, con ⓘ si salió de un candidato de respaldo, o lo que falta resolver. */
function Resolucion({ que, r, nombre }: { que: 'Billing profile' | 'Treating provider'; r: Resuelto; nombre: string }) {
  if (!r.id) {
    return (
      <span className="flex items-center gap-2">
        <Pill size="sm" tone="warning">Action required</Pill>
        <InfoTip title={\`\${que}: action required\`}>{r.causa ?? ''}</InfoTip>
      </span>
    )
  }
  return (
    <span className="flex items-center gap-2">
      <span className="min-w-0 truncate">{nombre}</span>
      {!r.primero && <InfoTip title={que}>{textoReemplazo(r, nombre)}</InfoTip>}
    </span>
  )
}

/* La fila que no se puede elegir se sigue leyendo: gris de texto secundario, no opacidad (accesibilidad.md, 14). */
const APAGADO = 'text-ink-muted'

export function CreateClaimDrawer({ paciente = 'John Smith', onClose }: { paciente?: string; onClose: () => void }) {
  const { id = 'john-smith' } = useParams()
  const navigate = useNavigate()
  const { sede } = useSede()
  const claims = useClaims()
  const [paso, setPasoCrudo] = useState(0)
  const arriba = useRef<HTMLParagraphElement>(null)
  /* Cada paso arranca desde arriba: la lista del primero puede quedar scrolleada. */
  const setPaso = (n: number) => { setPasoCrudo(n); arriba.current?.closest('.overflow-y-auto')?.scrollTo({ top: 0 }) }
  const [elegidos, setElegidos] = useState<string[]>([])
  const [buscar, setBuscar] = useState('')

  const filas = useMemo(
    () => PROCEDIMIENTOS.filter((p) => p.paciente === paciente)
      .map((p) => ({ p, e: elegibilidad(p, claims) }))
      .filter((f) => f.e.ver)
      .sort((a, b) => a.p.fecha.localeCompare(b.p.fecha) || a.p.id.localeCompare(b.p.id)),
    [claims, paciente],
  )
  /* Lista larga: busca por código, descripción, provider o seguro y scrollea adentro con el encabezado fijo (claims.md). */
  const visibles = useMemo(() => {
    const q = buscar.trim().toLowerCase()
    return q ? filas.filter(({ p }) => [p.codigo, p.desc, PROVIDERS[p.provider]!.name, SEGUROS[p.seguro]!.carrier].some((t) => t.toLowerCase().includes(q))) : filas
  }, [filas, buscar])
  const grupos = useMemo(() => agrupar(elegidos), [elegidos])
  const alternar = (pid: string) => setElegidos((v) => (v.includes(pid) ? v.filter((x) => x !== pid) : [...v, pid]))

  const crear = () => {
    const n = crearBorradores(elegidos, sede)
    onClose()
    navigate(\`/patients/\${id}/claims\`)
    aviso.ok(n > 1 ? 'The draft claims have been successfully created.' : 'The draft claim has been successfully created.')
  }

  return (
    <Drawer
      open onClose={onClose} title="Create claim" size="xl" steps={PASOS} step={paso}
      footer={paso === 0 ? (
        <>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button disabled={!elegidos.length} onClick={() => setPaso(1)}>Next step <ArrowRight /></Button>
        </>
      ) : (
        <>
          <Button variant="secondary" onClick={() => setPaso(0)}><ArrowLeft /> Return</Button>
          <Button onClick={crear}>{grupos.length > 1 ? 'Create drafts' : 'Create draft'}</Button>
        </>
      )}
    >
      <DrawerStep index={0} step={paso} className="gap-4">
        <p ref={arriba} className="text-[13px] text-ink-soft">Select the procedures to include. They can be from different dates.</p>
        {filas.length === 0 ? (
          <Alert title="There are no procedures available to include in a claim." />
        ) : (<>
          <SearchInput size="sm" value={buscar} onChange={setBuscar} clearable placeholder="Search procedures" aria-label="Search procedures" />
          <div className="relative max-h-[min(460px,calc(100dvh-380px))] min-h-52 overflow-auto rounded-lg border border-line-row">
            <div className="min-w-[660px]">
              <div className={cn(TABLA_MINI_ENCABEZADO, 'sticky top-0 z-10')}>
                <span className="w-4 shrink-0" />
                <span className="w-[76px] shrink-0">Date</span>
                <span className="min-w-0 flex-1">Procedure</span>
                <span className="w-[52px] shrink-0">Tooth</span>
                <span className="w-[120px] shrink-0">Provider</span>
                <span className="w-[112px] shrink-0">Insurance</span>
                <span className="w-[76px] shrink-0 text-right">Fee</span>
              </div>
              {visibles.length === 0 && <p className="px-3 py-6 text-center text-[13px] text-ink-muted">No procedures match your search.</p>}
              {visibles.map(({ p, e }) => (
                <div key={p.id} className={cn(TABLA_MINI_FILA, 'items-start py-2')}>
                  <Checkbox className="mt-0.5" label={\`Select \${p.codigo}\`} on={elegidos.includes(p.id)} disabled={!e.ok} onChange={() => alternar(p.id)} />
                  <span className={cn('w-[76px] shrink-0 tabular-nums', !e.ok && APAGADO)}>{fechaUS(p.fecha)}</span>
                  <span className="min-w-0 flex-1">
                    <span className={cn('block', !e.ok && APAGADO)}><b className={cn('font-semibold', e.ok && 'text-ink')}>{p.codigo}</b> {p.desc}</span>
                    {!e.ok && <span className="mt-1 flex items-start gap-1 text-[12px] font-medium text-dash-bad-fg"><CircleAlert className="mt-px size-3.5 shrink-0" aria-hidden />{e.motivo}</span>}
                  </span>
                  <span className={cn('w-[52px] shrink-0', !e.ok && APAGADO)}>{p.diente ? \`#\${p.diente}\${p.sup ? \` \${p.sup}\` : ''}\` : '—'}</span>
                  <span className={cn('w-[120px] shrink-0 truncate', !e.ok && APAGADO)} title={PROVIDERS[p.provider]!.name}>{PROVIDERS[p.provider]!.name}</span>
                  <span className={cn('w-[112px] shrink-0 truncate', !e.ok && APAGADO)}>{SEGUROS[p.seguro]!.carrier}</span>
                  <span className={cn('w-[76px] shrink-0 text-right tabular-nums', !e.ok && APAGADO)}>{plata(p.fee)}</span>
                </div>
              ))}
            </div>
          </div>
        </>)}
        <div className="flex items-center justify-between gap-3">
          <span className="text-[12px] text-ink-muted" aria-live="polite">{elegidos.length} selected</span>
          <span className="flex items-center gap-2 text-[12px] text-ink-muted">
            How claims are built
            <InfoTip title="How claims are built">Procedures with an insurance estimate, covered on the service date and not yet in a claim for the same insurance can be selected.</InfoTip>
          </span>
        </div>
      </DrawerStep>

      <DrawerStep index={1} step={paso} className="gap-4">
        <div>
          <h3 className="text-[15px] font-bold text-ink">{grupos.length} claim{grupos.length === 1 ? '' : 's'} will be created</h3>
          <p className="mt-1 text-[13px] text-ink-soft">
            {grupos.length > 1
              ? 'Procedures are grouped by insurance, billing profile and treating provider. Each claim is created as a draft and can be reviewed before generating.'
              : 'The claim is created as a draft and can be reviewed before generating.'}
          </p>
        </div>
        {grupos.map((g, i) => {
          const fechas = g.lista.map((p) => p.fecha)
          const desde = fechas[0]!, hasta = fechas[fechas.length - 1]!
          return (
            <section key={i} className={cn(TARJETA_INTERNA, 'p-4')} aria-label={\`Claim \${i + 1}\`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-[13px] font-bold text-ink">Claim {i + 1}</h4>
                <Pill size="sm" tone="info">{SEGUROS[g.seguro]!.carrier} · Primary</Pill>
              </div>
              <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                <Dato rotulo="Procedures">{g.lista.map((p) => p.codigo).join(', ')} <span className="text-ink-muted">({g.lista.length} of {MAX_LINEAS})</span></Dato>
                <Dato rotulo="Service dates">{fechaUS(desde)}{desde !== hasta && \` – \${fechaUS(hasta)}\`}</Dato>
                <Dato rotulo="Billing profile"><Resolucion que="Billing profile" r={g.billing} nombre={g.billing.id ? BILLINGS[g.billing.id]!.name : ''} /></Dato>
                <Dato rotulo="Treating provider"><Resolucion que="Treating provider" r={g.provider} nombre={g.provider.id ? PROVIDERS[g.provider.id]!.name : ''} /></Dato>
                <Dato rotulo="Place of Service">{rotuloLugar(LUGAR_INICIAL)}</Dato>
                <Dato rotulo="Total"><b className="font-semibold">{plata(g.lista.reduce((s, p) => s + p.fee * p.cant, 0))}</b></Dato>
              </dl>
            </section>
          )
        })}
      </DrawerStep>
    </Drawer>
  )
}
`})))()}export{n,i as r,r as t};