import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useRef, useState } from 'react'
import { Drawer } from '@/components/ui/drawer'
import { Button } from '@/components/ui/button'
import { Alert } from '@/components/ui/alert'
import { Checkbox } from '@/components/ui/checkbox'
import { Pill } from '@/components/ui/pill'
import { RadioMark } from '@/components/ui/radio-mark'
import { aviso } from '@/components/ui/toaster'
import { SelectField } from '@/components/patients/form'
import { PillEstadoDiente } from '@/components/claims/secciones'
import { OdontogramEmbed } from '@/components/clinical/OdontogramEmbed'
import { elegirExamen } from '@/components/clinical/dental/examenesPerio'
import { LIENZO_CHART, TABLA_ENCABEZADO, TABLA_FILA, TABLA_MARCO, TARJETA_INTERNA, TARJETA_SELECCIONADA } from '@/lib/estilos'
import { cn } from '@/lib/utils'
import { Placa } from '@/components/clinical/RadiographyViewer'
import {
  BILLINGS, FALTANTES, MAX_ADJUNTOS, MAX_MB, perios, PROVIDERS, PROVIDERS_ELEGIBLES, RADIOGRAFIAS, billingElegible, especialidadElegida, fechaUS,
  pesoAdjuntos, type Adjunto, type Claim,
} from '@/data/claims'

/* Los drawers de la pantalla de un claim: en el prototipo eran pop ups; acá, ui/drawer. Confirm y Add se apagan sin
   selección, como pide la historia (claims.md, 2026-12-11). */

function Pie({ onClose, rotulo, apagado, onListo }: { onClose: () => void; rotulo: string; apagado?: boolean; onListo: () => void }) {
  return (
    <>
      <Button variant="secondary" onClick={onClose}>Cancel</Button>
      <Button disabled={apagado} onClick={onListo}>{rotulo}</Button>
    </>
  )
}
/** El cuerpo de un drawer: la aclaración arriba y lo demás, en columna. */
function Cuerpo({ nota, children }: { nota?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      {nota && <p className="text-[12px] text-ink-muted">{nota}</p>}
      {children}
    </div>
  )
}
/** Una opción única en una lista: la tarjeta con su punto, como las de Add Relationship. */
function Opcion({ elegida, onElegir, titulo, detalle, children }: { elegida: boolean; onElegir: () => void; titulo: string; detalle: string; children?: React.ReactNode }) {
  return (
    <button
      type="button" role="radio" aria-checked={elegida} onClick={onElegir}
      className={cn('flex min-h-11 gap-3 rounded-lg px-3 py-2 text-left transition-colors', children ? 'items-start' : 'items-center', elegida ? TARJETA_SELECCIONADA : 'bg-surface shadow-inner-card hover:bg-surface-muted')}
    >
      <RadioMark on={elegida} className={children ? 'mt-0.5' : undefined} />
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] font-semibold text-ink">{titulo}</span>
        <span className="block text-[11px] text-ink-muted">{detalle}</span>
        {children}
      </span>
    </button>
  )
}

export function CambiarBilling({ c, onClose, onListo }: { c: Claim; onClose: () => void; onListo: (id: string) => void }) {
  const lista = Object.keys(BILLINGS).filter(billingElegible)
  const [val, setVal] = useState(c.billing && lista.includes(c.billing) ? c.billing : '')
  return (
    <Drawer open onClose={onClose} title="Change billing provider" footer={<Pie onClose={onClose} rotulo="Confirm" apagado={!val} onListo={() => onListo(val)} />}>
      <Cuerpo nota="Only active billing profiles are listed.">
      {lista.length === 0 ? <Alert tone="danger" title="There are no active billing profiles." /> : (
        <div role="radiogroup" aria-label="Billing profile" className="flex flex-col gap-2">
          {lista.map((id) => {
            const b = BILLINGS[id]!
            return <Opcion key={id} elegida={val === id} onElegir={() => setVal(id)} titulo={b.name} detalle={\`NPI \${b.npi} · \${b.taxType} \${b.tax}\`} />
          })}
        </div>
      )}
      </Cuerpo>
    </Drawer>
  )
}

export function CambiarProvider({ c, onClose, onListo }: { c: Claim; onClose: () => void; onListo: (provider: string, especialidad: string | null) => void }) {
  const [prov, setProv] = useState(c.provider && PROVIDERS_ELEGIBLES.includes(c.provider) ? c.provider : PROVIDERS_ELEGIBLES[0]!)
  const [esp, setEsp] = useState(c.especialidad ?? '')
  const specs = PROVIDERS[prov]!.specs.filter((s) => s.active)
  const rotulo = (s: (typeof specs)[number]) => \`\${s.name}\${s.primary ? ' · primary' : ''}\`
  /* La especialidad se recalcula con el provider: la elegida si sigue activa; si no, la principal. */
  const actual = specs.find((s) => s.code === esp) ?? specs.find((s) => s.primary) ?? specs[0]
  return (
    <Drawer
      open onClose={onClose} title="Change treatment provider"
      footer={<Pie onClose={onClose} rotulo="Confirm" apagado={!actual} onListo={() => onListo(prov, especialidadElegida(prov, actual!.code))} />}
    >
      <Cuerpo nota="Only providers enabled as Primary Provider with an active employee are listed.">
      <SelectField
        label="Provider" required options={PROVIDERS_ELEGIBLES.map((k) => PROVIDERS[k]!.name)} value={PROVIDERS[prov]!.name}
        onChange={(v) => { setProv(PROVIDERS_ELEGIBLES.find((k) => PROVIDERS[k]!.name === v) ?? prov); setEsp('') }}
      />
      <SelectField
        label="Specialty" required disabled={!specs.length} options={specs.map(rotulo)} value={actual ? rotulo(actual) : ''}
        onChange={(v) => setEsp(specs.find((s) => rotulo(s) === v)?.code ?? '')}
        error={specs.length ? undefined : 'This provider has no active specialty.'}
      />
      </Cuerpo>
    </Drawer>
  )
}

/** Suma adjuntos respetando los topes del claim (CON-4265, CON-4266); false si no entran. */
function entran(c: Claim, nuevos: Adjunto[]) {
  if (c.adjuntos.length + nuevos.length > MAX_ADJUNTOS) { aviso.error('A claim can have up to 10 attachments.'); return false }
  if (pesoAdjuntos([...c.adjuntos, ...nuevos]) >= MAX_MB) { aviso.error('The attachments exceed the 15 MB limit.'); return false }
  return true
}

export function SumarRadiografia({ c, onClose, onListo }: { c: Claim; onClose: () => void; onListo: (a: Adjunto[]) => void }) {
  const [sel, setSel] = useState<string[]>([])
  const ya = (id: string) => c.adjuntos.some((a) => a.id === id)
  const agregar = () => {
    const nuevos = sel.map((id): Adjunto => ({ id, tipo: 'image' }))
    if (entran(c, nuevos)) onListo(nuevos)
  }
  return (
    <Drawer open onClose={onClose} title="Add radiographic exam" size="lg" footer={<Pie onClose={onClose} rotulo="Add" apagado={!sel.length} onListo={agregar} />}>
      <Cuerpo nota="Exams are listed by date. Select a whole exam or individual images.">
      {RADIOGRAFIAS.map((x) => {
        const libres = x.imagenes.filter((i) => !ya(i.id)).map((i) => i.id)
        const todas = libres.length > 0 && libres.every((id) => sel.includes(id))
        return (
          <section key={x.id} className={cn(TARJETA_INTERNA, 'p-3')} aria-label={x.nombre}>
            <label className="flex items-center gap-2 text-[13px] text-ink">
              <Checkbox
                label={\`Select all images of \${x.nombre}\`} on={todas || !libres.length} disabled={!libres.length}
                onChange={(v) => setSel((s) => (v ? [...new Set([...s, ...libres])] : s.filter((id) => !libres.includes(id))))}
              />
              <b className="font-semibold">{fechaUS(x.fecha)}</b> · {x.nombre}
            </label>
            <div className="mt-2 flex flex-col gap-2.5 pl-6">
              {x.imagenes.map((i) => (
                <label key={i.id} className="flex items-center gap-2 text-[12px] text-ink-soft">
                  <Checkbox label={i.nombre} on={ya(i.id) || sel.includes(i.id)} disabled={ya(i.id)} onChange={(v) => setSel((s) => (v ? [...s, i.id] : s.filter((y) => y !== i.id)))} />
                  <span className="h-10 w-14 shrink-0 overflow-hidden rounded-md bg-ink shadow-inner-card"><Placa id={i.id} chica /></span>
                  <span className="min-w-0 flex-1">{i.nombre}</span>
                  {ya(i.id) && <Pill size="sm" tone="neutral">Added</Pill>}
                  <span className="tabular-nums text-ink-muted">{i.mb.toFixed(1)} MB</span>
                </label>
              ))}
            </div>
          </section>
        )
      })}
      </Cuerpo>
    </Drawer>
  )
}

/* Captura del examen: el chart periodontal real de Clinical Mode, en chico y sin interacción (claims.md). Hay una sola
   instancia de la librería, así que se muestra la del examen elegido. */
const ANCHO_CHART = 1180
function CapturaPerio({ id }: { id: string }) {
  const caja = useRef<HTMLDivElement>(null)
  const chart = useRef<HTMLDivElement>(null)
  const [escala, setEscala] = useState(0.4)
  const [alto, setAlto] = useState(700)
  useEffect(() => {
    const el = caja.current, ch = chart.current
    if (!el || !ch) return
    const medir = () => { setEscala(el.clientWidth / ANCHO_CHART); setAlto(ch.offsetHeight) }
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(el); ro.observe(ch)
    /* La librería arma el chart después de montarse: se vuelve a medir cuando cambia su contenido. */
    const mo = new MutationObserver(medir)
    mo.observe(ch, { childList: true, subtree: true })
    return () => { ro.disconnect(); mo.disconnect() }
  }, [])
  useEffect(() => { elegirExamen(id) }, [id])
  return (
    <div ref={caja} className={cn(TARJETA_INTERNA, 'relative w-full overflow-hidden')} style={{ height: alto * escala }} role="img" aria-label="Preview of the periodontal exam">
      <div ref={chart} inert className="pointer-events-none absolute left-0 top-0 origin-top-left select-none" style={{ width: ANCHO_CHART, transform: \`scale(\${escala})\` }}>
        <div className={cn('p-4', LIENZO_CHART)}>
          <OdontogramEmbed vista="perio" arcadaPerio={0} controlesAbiertos={false} onCerrarControles={() => {}} />
        </div>
      </div>
    </div>
  )
}

export function SumarPerio({ c, onClose, onListo }: { c: Claim; onClose: () => void; onListo: (a: Adjunto[]) => void }) {
  const lista = perios()
  const [val, setVal] = useState('')
  const agregar = () => {
    if (c.adjuntos.some((a) => a.tipo === 'perio')) return aviso.error('A claim can have only one periodontal exam.')
    const nuevos: Adjunto[] = [{ id: val, tipo: 'perio' }]
    if (entran(c, nuevos)) onListo(nuevos)
  }
  return (
    <Drawer open onClose={onClose} title="Add periodontal exam" size="xl" footer={<Pie onClose={onClose} rotulo="Add" apagado={!val} onListo={agregar} />}>
      <Cuerpo nota="Select the exam to attach. A claim can have only one.">
      <div role="radiogroup" aria-label="Periodontal exam" className="flex flex-col gap-2">
        {lista.map((p) => (
          <Opcion key={p.id} elegida={val === p.id} onElegir={() => setVal(p.id)} titulo={p.rotulo} detalle={\`Periodontal exam · \${p.mb.toFixed(1)} MB\`} />
        ))}
      </div>
      <CapturaPerio id={val || lista[0]!.id} />
      </Cuerpo>
    </Drawer>
  )
}

const COLS_HISTORIA = 'grid grid-cols-[84px_minmax(0,1fr)_minmax(0,1.3fr)_92px_200px_60px_minmax(0,1fr)] gap-3'
export function HistoriaDiente({ pieza, onClose }: { pieza: number; onClose: () => void }) {
  return (
    <Drawer open onClose={onClose} title={\`Details for Tooth #\${pieza}\`} size="2xl" footer={<Button variant="secondary" onClick={onClose}>Close</Button>}>
      {/* Entra entera en el drawer: las columnas de texto se reparten el ancho y cortan en renglones (en el celular, scroll). */}
      <div className="relative max-sm:overflow-x-auto">
      <div role="table" aria-label={\`History of tooth \${pieza}\`} className={cn(TABLA_MARCO, 'max-sm:min-w-[680px]')}>
        <div role="row" className={cn(COLS_HISTORIA, TABLA_ENCABEZADO)}>
          {['Date', 'Provider', 'Condition / Procedure', 'Code', 'Status', 'Surface', 'Notes'].map((t) => <span key={t} role="columnheader">{t}</span>)}
        </div>
        {FALTANTES[pieza]!.historia.map((r, i) => (
          <div key={i} role="row" className={cn(COLS_HISTORIA, TABLA_FILA)}>
            <span role="cell" className="tabular-nums">{r.fecha}</span>
            <span role="cell" className="break-words">{r.provider}</span>
            <span role="cell" className="break-words text-ink">{r.que}</span>
            <span role="cell" className="font-semibold break-all tabular-nums text-ink">{r.codigo}</span>
            <span role="cell"><PillEstadoDiente estado={r.estado} /></span>
            <span role="cell">{r.sup}</span>
            <span role="cell" className="break-words">{r.nota}</span>
          </div>
        ))}
      </div>
      </div>
    </Drawer>
  )
}
`})))()}export{n,i as r,r as t};