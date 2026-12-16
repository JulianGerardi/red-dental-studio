import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useRef } from 'react'
import { GripVertical, Trash2 } from 'lucide-react'
import { Card, Toggle } from '@/components/settings/primitives'
import { DateTextField, OptionCheckbox, SelectField, TextArea, TextField } from '@/components/patients/form'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Pill, type PillTone } from '@/components/ui/pill'
import { aviso } from '@/components/ui/toaster'
import { Dato } from '@/components/claims/piezas'
import { ICONO_TACHO, TABLA_ENCABEZADO, TABLA_FILA, TABLA_LINK, TABLA_MARCO } from '@/lib/estilos'
import { ArcadaAnatomica } from '@/components/clinical/dental/ArcadaAnatomica'
import { cn } from '@/lib/utils'
import { PLACES } from '@/data/insuranceDefaults'
import {
  BILLINGS, DX, FALTANTES, LETRAS, MAX_ADJUNTOS, MAX_DX, MAX_MB, PIEZAS_FALTANTES, PROVIDERS, ROTULO_EXTRA, SEGUROS, dxVinculados, especialidadDe,
  fechaUS, infoAdjunto, lugarInvalido, pacienteDe, pesoAdjuntos, plata, problemaBilling, problemaProvider, procDe, punteros, rotuloLugar, totalDe,
  type Claim, type Extra, type Origen,
} from '@/data/claims'

/* Las cards de la pantalla de un claim (CON-4227 a CON-4230, CON-4257, CON-4265, CON-4266). Ver claims.md (2026-12-11). */

export type Seccion = { c: Claim; ed: boolean; set: (p: Partial<Claim>) => void }
const GRILLA = 'grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3'
const Tacho = ({ nombre, onClick }: { nombre: string; onClick: () => void }) => (
  <button type="button" aria-label={nombre} onClick={onClick} className={ICONO_TACHO}><Trash2 className="size-4" /></button>
)

export function Resumen({ c }: { c: Claim }) {
  const s = SEGUROS[c.seguro]!, pac = pacienteDe(c.paciente)
  const fechas = c.lineas.map((id) => procDe(id).fecha).sort()
  const desde = fechas[0], hasta = fechas[fechas.length - 1]
  return (
    <Card title="Claim summary">
      <dl className={GRILLA}>
        <Dato rotulo="Claim type">Primary dental claim · Statement of actual services</Dato>
        <Dato rotulo="Patient">{c.paciente}</Dato>
        <Dato rotulo="Date of birth">{pac.dob || '—'}</Dato>
        <Dato rotulo="Insurance">{s.carrier}</Dato>
        <Dato rotulo="Member ID · Group">{s.member} · {s.group}</Dato>
        <Dato rotulo="Subscriber">{c.paciente} (Self)</Dato>
        <Dato rotulo="Coverage">{fechaUS(s.desde)} – {s.hasta ? fechaUS(s.hasta) : 'open'}</Dato>
        <Dato rotulo="Service dates">{desde ? \`\${fechaUS(desde)}\${desde !== hasta ? \` – \${fechaUS(hasta)}\` : ''}\` : '—'}</Dato>
        <Dato rotulo="Procedures · Total fee">{c.lineas.length} · <b className="font-semibold">{plata(totalDe(c))}</b></Dato>
      </dl>
    </Card>
  )
}

export function BillingCard({ c, ed, onCambiar }: { c: Claim; ed: boolean; onCambiar: () => void }) {
  const b = c.billing ? BILLINGS[c.billing]! : null, problema = problemaBilling(c)
  return (
    <Card title="Billing dentist or dental entity" action={ed && <Button variant="secondary" size="sm" onClick={onCambiar}>Change billing provider</Button>}>
      <dl className={GRILLA}>
        <Dato rotulo="Name">{b?.name ?? '—'}</Dato>
        <Dato rotulo="NPI">{b?.npi ?? '—'}</Dato>
        <Dato rotulo={b?.taxType ?? 'TIN / SSN'}>{b?.tax ?? '—'}</Dato>
        <Dato rotulo="Address">{b?.dir ?? '—'}</Dato>
        <Dato rotulo="Phone">{b?.tel ?? '—'}</Dato>
      </dl>
      {problema && <Alert tone="danger" title="Billing profile: action required" className="mt-4">{problema}</Alert>}
    </Card>
  )
}

export function ProviderCard({ c, ed, set, onCambiar }: Seccion & { onCambiar: () => void }) {
  const q = c.provider ? PROVIDERS[c.provider]! : null, esp = especialidadDe(c), problema = problemaProvider(c)
  const activos = PLACES.filter((p) => p.active)
  return (
    <Card title="Treating dentist and location" action={ed && <Button variant="secondary" size="sm" onClick={onCambiar}>Change treatment provider</Button>}>
      <dl className={GRILLA}>
        <Dato rotulo="Provider">{q?.name ?? '—'}</Dato>
        <Dato rotulo="NPI">{q?.npi ?? '—'}</Dato>
        <Dato rotulo="License">{q?.lic ?? '—'}</Dato>
        <Dato rotulo="Specialty">{q ? (esp?.name ?? <Pill size="sm" tone="danger">No active specialty</Pill>) : '—'}</Dato>
        <Dato rotulo="Location">{c.sede}</Dato>
        <SelectField
          label="Place of Service" required disabled={!ed} buscable
          options={activos.map((p) => \`\${p.name} — \${p.code}\`)}
          value={lugarInvalido(c) ? '' : rotuloLugar(c.lugar)}
          onChange={(v) => set({ lugar: activos.find((p) => \`\${p.name} — \${p.code}\` === v)?.id ?? '' })}
          error={lugarInvalido(c) ? 'Select an active Place of Service.' : undefined}
        />
      </dl>
      {problema && <Alert tone="danger" title="Treating provider: action required" className="mt-4">{problema}</Alert>}
      {q && q.employee !== 'active' && <Alert tone="warning" title={\`\${q.name} is \${q.employee}.\`} className="mt-4" />}
    </Card>
  )
}

const COLS_PROC = 'grid grid-cols-[92px_92px_52px_64px_84px_72px_minmax(160px,1fr)_88px_28px] gap-3'
export function Procedimientos({ c, ed, set }: Seccion) {
  const quitar = (id: string) => {
    if (c.lineas.length <= 1) return aviso.error('A claim must have at least one procedure.')
    const lineas = c.lineas.filter((x) => x !== id)
    const quedan = dxVinculados({ ...c, lineas })
    const fuera = c.dx.filter((d) => !quedan.includes(d))
    set({ lineas, dx: c.dx.filter((d) => quedan.includes(d)) })
    if (fuera[0]) aviso.info(\`Diagnosis \${fuera[0]} was removed. It is no longer linked to any procedure.\`)
  }
  return (
    <Card title="Procedures">
      <div className="relative overflow-x-auto">
        <div role="table" aria-label="Procedures" className={cn(TABLA_MARCO, 'min-w-[860px]')}>
          <div role="row" className={cn(COLS_PROC, TABLA_ENCABEZADO)}>
            {['Procedure Date', 'Area of Oral Cavity', 'Tooth', 'Surface', 'Procedure Code', 'Diag. Pointer', 'Description'].map((t) => <span key={t} role="columnheader">{t}</span>)}
            <span role="columnheader" className="text-right">Fee</span>
            <span role="columnheader"><span className="sr-only">Actions</span></span>
          </div>
          {c.lineas.map(procDe).map((p) => (
            <div key={p.id} role="row" className={cn(COLS_PROC, TABLA_FILA)}>
              <span role="cell" className="tabular-nums">{fechaUS(p.fecha)}</span>
              <span role="cell">{p.area || '—'}</span>
              <span role="cell">{p.diente || '—'}</span>
              <span role="cell">{p.sup || '—'}</span>
              <span role="cell" className="font-semibold text-ink">{p.codigo}</span>
              <span role="cell">{punteros(c, p).join(', ') || '—'}</span>
              <span role="cell">{p.desc}</span>
              <span role="cell" className="text-right tabular-nums">{plata(p.fee * p.cant)}</span>
              <span role="cell" className="flex justify-end">{ed && <Tacho nombre={\`Remove procedure \${p.codigo}\`} onClick={() => quitar(p.id)} />}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}

export function Diagnosticos({ c, ed, set }: Seccion) {
  const arrastrado = useRef<number | null>(null)
  const libres = dxVinculados(c).filter((d) => !c.dx.includes(d))
  const mover = (de: number, a: number) => {
    if (de === a || a < 0 || a >= c.dx.length) return
    const dx = [...c.dx]
    dx.splice(a, 0, dx.splice(de, 1)[0]!)
    set({ dx })
  }
  const agregar = (rotulo: string) => {
    const d = libres.find((x) => rotulo.startsWith(\`\${x} — \`))
    if (!d) return
    if (c.dx.length >= MAX_DX) return aviso.error('A claim can have up to 4 diagnoses.')
    set({ dx: [...c.dx, d] })
  }
  return (
    <Card title="Diagnoses">
      <p className="mb-3 text-[12px] text-ink-muted">The first one is the primary diagnosis.{ed && c.dx.length > 1 && ' Drag to change the order.'}</p>
      {c.dx.length === 0 ? <p className="text-[13px] text-ink-muted">No diagnoses added.</p> : (
        <ul className={TABLA_MARCO} aria-label="Diagnoses">
          {c.dx.map((d, i) => (
            <li
              key={d} className={cn('flex min-h-11 items-center gap-3 px-3 py-1.5 text-[13px] text-ink-soft', i > 0 && 'border-t border-line-row')}
              onDragOver={ed ? (e) => e.preventDefault() : undefined}
              onDrop={ed ? () => { if (arrastrado.current !== null) mover(arrastrado.current, i); arrastrado.current = null } : undefined}
            >
              {ed && (
                <button
                  type="button" draggable onDragStart={() => { arrastrado.current = i }}
                  onKeyDown={(e) => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); mover(i, i + (e.key === 'ArrowUp' ? -1 : 1)) } }}
                  aria-label={\`Reorder diagnosis \${d}. Drag, or use the up and down arrows.\`}
                  className="flex w-5 shrink-0 cursor-grab justify-center rounded text-ink-faint hover:text-ink-muted focus-visible:outline-2 focus-visible:outline-dash-blue active:cursor-grabbing"
                >
                  <GripVertical className="size-4" />
                </button>
              )}
              <Pill size="sm" tone="info">{LETRAS[i]}</Pill>
              <span className="min-w-0 flex-1"><b className="font-semibold text-ink">{d}</b> {DX[d]}</span>
              {ed && <Tacho nombre={\`Remove diagnosis \${d}\`} onClick={() => set({ dx: c.dx.filter((x) => x !== d) })} />}
            </li>
          ))}
        </ul>
      )}
      {ed && libres.length > 0 && (
        <SelectField
          key={c.dx.join()} label="Add a diagnosis" placeholder="Select a diagnosis" className="mt-4 sm:max-w-[420px]"
          options={libres.map((d) => \`\${d} — \${DX[d]}\`)} value="" onChange={agregar}
        />
      )}
    </Card>
  )
}

const TONO_DIENTE = (estado: string): PillTone => {
  const k = estado.toUpperCase()
  return k === 'ACTIVE' || k === 'IN PROGRESS' ? 'danger' : k === 'TREATED' || k === 'COMPLETED' ? 'success' : 'neutral'
}
export const PillEstadoDiente = ({ estado }: { estado: string }) => <Pill size="sm" tone={TONO_DIENTE(estado)}>{estado}</Pill>

const Leyenda = ({ clase, children }: { clase: string; children: string }) => (
  <span className="flex items-center gap-1.5"><i aria-hidden className={cn('size-3 rounded-[4px] border', clase)} />{children}</span>
)

export function DientesFaltantes({ c, ed, set, onHistoria }: Seccion & { onHistoria: (n: number) => void }) {
  const { on, piezas } = c.faltantes
  const alternar = (n: number) => set({ faltantes: { on, piezas: piezas.includes(n) ? piezas.filter((x) => x !== n) : [...piezas, n].sort((a, b) => a - b) } })
  return (
    <Card
      title="Missing teeth"
      action={<Toggle inline label="Include missing teeth" on={on} disabled={!ed} onChange={(v) => set({ faltantes: { on: v, piezas: v ? PIEZAS_FALTANTES : [] } })} />}
    >
      {!on ? <p className="text-[13px] text-ink-muted">Permanent teeth recorded as missing for this patient are not reported on this claim.</p> : (
        <div className="flex flex-col gap-5 lg:flex-row">
          <div className="flex shrink-0 flex-col items-center gap-3">
            {/* Las arcadas de Teeth & surface (Clinical Mode): contorno azul, registrado como faltante; relleno, va en el claim. */}
            <ArcadaAnatomica
              denticion="Permanent" actual={null} disabled={!ed} className="h-[300px]"
              habilitados={PIEZAS_FALTANTES.map(String)} marcados={piezas.map(String)} onToggle={(d) => alternar(+d)}
            />
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11px] text-ink-muted">
              <Leyenda clase="border-dash-blue bg-white">Recorded missing</Leyenda>
              <Leyenda clase="border-dash-blue bg-dash-blue">Reported on claim</Leyenda>
              <Leyenda clase="border-line bg-white">No record</Leyenda>
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <div role="table" aria-label="Missing teeth" className={TABLA_MARCO}>
              <div role="row" className={cn('grid grid-cols-[16px_64px_1fr_96px] gap-3', TABLA_ENCABEZADO)}>
                <span /><span role="columnheader">Tooth</span><span role="columnheader">Latest status</span><span role="columnheader"><span className="sr-only">History</span></span>
              </div>
              <div className="max-h-[296px] overflow-y-auto">
                {PIEZAS_FALTANTES.map((n) => (
                  <div key={n} role="row" className={cn('grid grid-cols-[16px_64px_1fr_96px] gap-3', TABLA_FILA)}>
                    <Checkbox label={\`Tooth \${n}\`} on={piezas.includes(n)} disabled={!ed} onChange={() => alternar(n)} />
                    <span role="cell" className="font-semibold text-ink">#{n}</span>
                    <span role="cell"><PillEstadoDiente estado={FALTANTES[n]!.estado} /></span>
                    <span role="cell" className="text-right"><button type="button" className={cn(TABLA_LINK, 'text-[12px]')} onClick={() => onHistoria(n)}>View history</button></span>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-2 text-[12px] text-ink-muted">{piezas.length} of {PIEZAS_FALTANTES.length} reported on this claim</p>
          </div>
        </div>
      )}
    </Card>
  )
}

const ORIGENES: [Origen, string][] = [['NONE', 'None'], ['OCCUPATIONAL_ILLNESS_INJURY', 'Occupational illness/injury'], ['AUTO_ACCIDENT', 'Auto accident'], ['OTHER_ACCIDENT', 'Other accident']]
export function InfoAdicional({ c, ed, set, errores }: Seccion & { errores: Partial<Record<keyof Extra, string>> }) {
  const x = c.extra
  const poner = <K extends keyof Extra>(k: K) => (v: Extra[K]) => set({ extra: { ...x, [k]: v } })
  const fecha = (k: 'orthoDate' | 'prosthDate' | 'accDate' | 'lastSrp') => <DateTextField label={ROTULO_EXTRA[k]!} value={x[k]} onChange={poner(k)} error={errores[k]} disabled={!ed} />
  return (
    <Card title="Additional information">
      <div className="flex flex-col gap-4">
        {/* Las dos casillas en una fila y los campos en otra, de corrido: menos scroll (Julián, 2026-12-11). */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <OptionCheckbox label="Treatment is for orthodontics" checked={x.ortho} onChange={poner('ortho')} disabled={!ed} />
          <OptionCheckbox label="Replacement of prosthesis" checked={x.prosth} onChange={poner('prosth')} disabled={!ed} />
        </div>
        <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          {x.ortho && fecha('orthoDate')}
          {x.ortho && <TextField label={ROTULO_EXTRA.orthoMonths!} value={x.orthoMonths} onChange={poner('orthoMonths')} error={errores.orthoMonths} disabled={!ed} />}
          {x.prosth && fecha('prosthDate')}
          <SelectField
            label="Treatment resulting from" disabled={!ed} options={ORIGENES.map((o) => o[1])}
            value={ORIGENES.find((o) => o[0] === x.from)![1]} onChange={(v) => poner('from')(ORIGENES.find((o) => o[1] === v)?.[0] ?? 'NONE')}
          />
          {x.from !== 'NONE' && fecha('accDate')}
          {x.from === 'AUTO_ACCIDENT' && <TextField label={ROTULO_EXTRA.accState!} placeholder="CA" value={x.accState} onChange={(v) => poner('accState')(v.slice(0, 2).toUpperCase())} error={errores.accState} disabled={!ed} />}
          {fecha('lastSrp')}
        </div>
        <TextArea label="Remarks" rows={3} value={c.remarks} onChange={(v) => set({ remarks: v.slice(0, 400) })} disabled={!ed} hint={\`\${c.remarks.length} / 400\`} />
      </div>
    </Card>
  )
}

export function Adjuntos({ c, ed, set, onRadiografia, onPerio }: Seccion & { onRadiografia: () => void; onPerio: () => void }) {
  const conPerio = c.adjuntos.some((a) => a.tipo === 'perio')
  return (
    <Card
      title="Attachments"
      action={ed && (
        <span className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={onRadiografia}>Add radiographic exam</Button>
          <Button variant="secondary" size="sm" motivo={conPerio ? 'A claim can have only one periodontal exam.' : undefined} onClick={onPerio}>Add periodontal exam</Button>
        </span>
      )}
    >
      {c.adjuntos.length === 0 ? <p className="text-[13px] text-ink-muted">No attachments.</p> : (
        <>
          <div className="relative overflow-x-auto">
            <div role="table" aria-label="Attachments" className={cn(TABLA_MARCO, 'min-w-[640px]')}>
              <div role="row" className={cn('grid grid-cols-[minmax(180px,1fr)_140px_100px_150px_72px_28px] gap-3', TABLA_ENCABEZADO)}>
                {['Name', 'Type', 'Exam date', 'Provider'].map((t) => <span key={t} role="columnheader">{t}</span>)}
                <span role="columnheader" className="text-right">Size</span><span role="columnheader"><span className="sr-only">Actions</span></span>
              </div>
              {c.adjuntos.map((a) => {
                const i = infoAdjunto(a)
                return (
                  <div key={a.id} role="row" className={cn('grid grid-cols-[minmax(180px,1fr)_140px_100px_150px_72px_28px] gap-3', TABLA_FILA)}>
                    <span role="cell" className="text-ink">{i.nombre}</span>
                    <span role="cell">{a.tipo === 'image' ? 'Radiographic image' : 'Periodontal exam'}</span>
                    <span role="cell" className="tabular-nums">{fechaUS(i.fecha)}</span>
                    <span role="cell">{i.provider || '—'}</span>
                    <span role="cell" className="text-right tabular-nums">{i.mb.toFixed(1)} MB</span>
                    <span role="cell" className="flex justify-end">{ed && <Tacho nombre={\`Remove attachment \${i.nombre}\`} onClick={() => set({ adjuntos: c.adjuntos.filter((y) => y.id !== a.id) })} />}</span>
                  </div>
                )
              })}
            </div>
          </div>
          <p className="mt-2 text-[12px] text-ink-muted">{c.adjuntos.length} of {MAX_ADJUNTOS} attachments · {pesoAdjuntos(c.adjuntos).toFixed(1)} MB of {MAX_MB} MB</p>
        </>
      )}
    </Card>
  )
}
`})))()}export{r as n,n as r,i as t};