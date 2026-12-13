import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Alert } from '@/components/ui/alert'
import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Pill } from '@/components/ui/pill'
import { Tabs } from '@/components/ui/tabs'
import { aviso } from '@/components/ui/toaster'
import { TARJETA_PANEL } from '@/lib/estilos'
import { ExamLayout } from './ExamLayout'
import { BotonVoz } from './voz/BotonVoz'
import { VitalMeasuresFlotante, guardarRegistro } from './VitalMeasuresFlotante'
import {
  ALTURA_CM, ALTURA_IN, BMI_ESCALA, BMI_ZONAS, DIASTOLICA, PESO, SIMPLES, SISTOLICA, TONO, bmiDe, categoriaPresion, kgDe,
  lbDe, zonaDe, type CampoVital, type Tono, type Zona,
} from '@/data/vitales'

/* Vitals como red.dev, con el medidor rediseñado: la pista muestra las zonas clínicas de Jira y el arco, la perilla y la
   pill van del mismo color. Ver design-reference/figma/modulos/clinical-mode.md (2026-11-29, Vitals). */

const R_AFUERA = 82
const R_ADENTRO = 62
const PISTA = 12
const PAD = 22
const ANCHO = (R_AFUERA + PAD) * 2
const CX = ANCHO / 2
const CY = R_AFUERA + PAD
const ALTO = CY + 10
const AZUL = 'var(--color-dash-blue)'

const punto = (r: number, p: number) => {
  const a = Math.PI - Math.PI * p
  return [CX + r * Math.cos(a), CY - r * Math.sin(a)] as const
}
const arco = (r: number, p0: number, p1: number) => {
  const [x0, y0] = punto(r, p0)
  const [x1, y1] = punto(r, p1)
  return \`M \${x0} \${y0} A \${r} \${r} 0 0 1 \${x1} \${y1}\`
}
const fraccion = (v: number, min: number, max: number) => Math.min(1, Math.max(0, (v - min) / (max - min)))
const redondear = (v: number, paso: number) => Number((Math.round(v / paso) * paso).toFixed(paso < 1 ? 1 : 0))

export type ArcoMedidor = {
  etiqueta: string
  min: number
  max: number
  paso: number
  valor: number | null
  zonas?: Zona[]
  /** Sin esto el arco es de sólo lectura (BMI). */
  onValor?: (v: number) => void
}

const tonoDe = (a: ArcoMedidor): Tono | null => (a.valor === null || !a.zonas ? null : zonaDe(a.valor, a.zonas).tono)

/** El medidor: uno o dos arcos (Blood pressure: sistólica afuera, diastólica adentro), cada uno con sus zonas. */
export function Medidor({ arcos, children }: { arcos: ArcoMedidor[]; children: ReactNode }) {
  const ref = useRef<SVGSVGElement>(null)
  const activo = useRef(0)
  const radios = arcos.length > 1 ? [R_AFUERA, R_ADENTRO] : [R_AFUERA]

  const enSvg = (e: React.PointerEvent) => {
    const caja = ref.current!.getBoundingClientRect()
    return [((e.clientX - caja.left) / caja.width) * ANCHO, ((e.clientY - caja.top) / caja.height) * ALTO] as const
  }
  const mover = (e: React.PointerEvent) => {
    const a = arcos[activo.current]
    if (!a?.onValor) return
    const [x, y] = enSvg(e)
    const ang = Math.min(Math.PI, Math.max(0, Math.atan2(CY - y, x - CX)))
    a.onValor(redondear(a.min + (1 - ang / Math.PI) * (a.max - a.min), a.paso))
  }
  const teclado = (a: ArcoMedidor) => (e: React.KeyboardEvent) => {
    if (!a.onValor) return
    const base = a.valor ?? a.min
    const mapa: Record<string, number> = {
      ArrowRight: a.paso, ArrowUp: a.paso, ArrowLeft: -a.paso, ArrowDown: -a.paso, PageUp: a.paso * 10, PageDown: -a.paso * 10,
    }
    let v: number | undefined
    if (e.key === 'Home') v = a.min
    else if (e.key === 'End') v = a.max
    else if (mapa[e.key] !== undefined) v = base + mapa[e.key]!
    if (v === undefined) return
    e.preventDefault()
    a.onValor(redondear(Math.min(a.max, Math.max(a.min, v)), a.paso))
  }

  return (
    <div className="relative mx-auto w-full max-w-[236px]">
      <svg
        ref={ref} viewBox={\`0 0 \${ANCHO} \${ALTO}\`} className="w-full touch-none"
        onPointerDown={(e) => {
          const [x, y] = enSvg(e)
          const d = Math.hypot(x - CX, y - CY)
          activo.current = radios.reduce((mejor, r, i) => (Math.abs(d - r) < Math.abs(d - radios[mejor]!) ? i : mejor), 0)
          if (!arcos[activo.current]?.onValor) return
          ;(e.currentTarget as Element).setPointerCapture(e.pointerId)
          mover(e)
        }}
        onPointerMove={(e) => e.buttons === 1 && mover(e)}
      >
        {arcos.map((a, i) => {
          const r = radios[i]!
          const tono = tonoDe(a)
          const color = tono ? TONO[tono].color : AZUL
          const p = a.valor === null ? 0 : fraccion(a.valor, a.min, a.max)
          const [kx, ky] = punto(r, p)
          let desde = a.min
          return (
            <g
              key={a.etiqueta} role="slider" tabIndex={a.onValor ? 0 : -1} aria-label={a.etiqueta} aria-readonly={!a.onValor}
              aria-valuemin={a.min} aria-valuemax={a.max} aria-valuenow={a.valor ?? undefined} aria-valuetext={a.valor === null ? 'No value' : undefined}
              onKeyDown={teclado(a)} className={cn('outline-none', a.onValor && 'cursor-pointer focus-visible:[&_.perilla]:stroke-dash-blue')}
            >
              {a.zonas
                ? a.zonas.map((z) => {
                    const d = arco(r, fraccion(desde, a.min, a.max), fraccion(Math.min(z.hasta, a.max), a.min, a.max))
                    desde = z.hasta
                    return <path key={z.hasta} d={d} fill="none" stroke={TONO[z.tono].color} strokeOpacity={0.2} strokeWidth={PISTA} />
                  })
                : <path d={arco(r, 0, 1)} fill="none" className="stroke-dash-count-bg" strokeWidth={PISTA} strokeLinecap="round" />}
              {a.valor !== null && p > 0 && (
                <path d={arco(r, 0, p)} fill="none" style={{ stroke: color }} strokeWidth={6} strokeLinecap="round" />
              )}
              <circle className="perilla" cx={kx} cy={ky} r={8.5} fill="#fff" strokeWidth={2} stroke="transparent" />
              <circle cx={kx} cy={ky} r={5.5} style={{ fill: color }} />
            </g>
          )
        })}
      </svg>
      <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">{children}</div>
    </div>
  )
}

/** El número del medidor: "--" sin valor, como red.dev. */
export function Lectura({ texto, unidad, chica }: { texto: string | null; unidad?: string; chica?: boolean }) {
  return (
    <span className={cn('leading-none font-bold tracking-tight text-ink tabular-nums', chica ? 'text-[20px]' : 'text-[26px]')}>
      {texto ?? '--'}
      {unidad && <span className="ml-0.5 text-[12px] font-bold">{unidad}</span>}
    </span>
  )
}

/** Un campo con -/+ y las validaciones de Jira: sólo números y dentro del rango; si no, el mensaje y no se aplica. */
const PASO = 'relative pointer-coarse:after:absolute pointer-coarse:after:-inset-1 mx-1 flex size-7 shrink-0 items-center justify-center rounded-md text-ink-medium hover:bg-surface-muted hover:text-ink disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-4'

export function CampoVitalInput({ campo, valor, onChange, label, sinBotones, unidad, nombre: nombreProp }: {
  campo: CampoVital
  valor: number | null
  onChange: (v: number | null) => void
  label?: string
  sinBotones?: boolean
  unidad?: string
  /** Nombre para el lector cuando el campo no lleva rótulo visible. */
  nombre?: string
}) {
  const [texto, setTexto] = useState(valor === null ? '' : String(valor))
  const [error, setError] = useState<string | null>(null)
  useEffect(() => { if (valor === null || Number(texto) !== valor) setTexto(valor === null ? '' : String(valor)) }, [valor]) // eslint-disable-line react-hooks/exhaustive-deps

  const escribir = (t: string) => {
    setTexto(t)
    if (t.trim() === '') { setError(null); onChange(null); return }
    const n = Number(t)
    if (Number.isNaN(n)) { setError('Only numeric values are allowed.'); return }
    if (n < campo.min || n > campo.max) { setError(campo.error); return }
    setError(null)
    onChange(n)
  }
  /* Vacío, como red.dev: + arranca en el mínimo más un paso y - en el mínimo. */
  const sumar = (signo: 1 | -1) => {
    setError(null)
    if (valor === null) { onChange(signo > 0 ? redondear(campo.min + campo.paso, campo.paso) : campo.min); return }
    onChange(redondear(Math.min(campo.max, Math.max(campo.min, valor + signo * campo.paso)), campo.paso))
  }
  const nombre = nombreProp ?? (label || campo.label || campo.id)

  return (
    <div className="min-w-0 flex-1">
      {label !== '' && (label ?? campo.label) && <span className="mb-1 block text-center text-[12px] text-ink-medium">{label ?? campo.label}</span>}
      {/* Stepper: un solo campo con − y + adentro, como el resto de los formularios (clinical-mode.md, Vitals). */}
      <div className={cn('flex h-9 items-center rounded-md border bg-surface shadow-xs', error ? 'border-field-error' : 'border-line focus-within:border-dash-blue')}>
        {!sinBotones && (
          <button type="button" onClick={() => sumar(-1)} disabled={valor !== null && valor <= campo.min} aria-label={\`Decrease \${nombre}\`} className={PASO}><Minus /></button>
        )}
        <input
          value={texto} onChange={(e) => escribir(e.target.value)} inputMode="decimal" aria-label={nombre} aria-invalid={!!error}
          placeholder={sinBotones ? '0' : undefined}
          className="h-full w-full min-w-0 bg-transparent text-center text-[13px] font-semibold text-ink tabular-nums placeholder:font-normal placeholder:text-ink-muted focus:outline-none"
        />
        {unidad && <span className="shrink-0 pr-3 text-[12px] text-ink-muted">{unidad}</span>}
        {!sinBotones && (
          <button type="button" onClick={() => sumar(1)} disabled={valor !== null && valor >= campo.max} aria-label={\`Increase \${nombre}\`} className={PASO}><Plus /></button>
        )}
      </div>
      {error && <p role="alert" className="mt-1 text-center text-[11px] text-field-error">{error}</p>}
    </div>
  )
}

/** La card de cada vital: título, pill de la categoría, medidor, campos y el rango. Sólo los textos de red.dev. */
export function TarjetaVital({ titulo, subtitulo, categoria, tono, medidor, children, pie }: {
  titulo: string; subtitulo: string; categoria?: string; tono?: Tono; medidor: ReactNode; children?: ReactNode
  /** El rango, como red.dev; sin rango (BMI) no hay pie. */
  pie?: string
}) {
  return (
    <section aria-label={titulo} className={cn('flex flex-col p-4', TARJETA_PANEL)}>
      <div className="flex min-h-6 items-start justify-between gap-2">
        <span className="min-w-0">
          <span className="block text-[17px] font-bold text-ink">{titulo}</span>
          <span className="block text-[12px] text-ink-medium">{subtitulo}</span>
        </span>
        {categoria && tono && <Pill className={cn('shrink-0', TONO[tono].pill)}>{categoria}</Pill>}
      </div>
      {medidor}
      {/* Campos y rango al pie: en una fila de cards quedan a la misma altura. */}
      <div className="mt-auto">{children}</div>
      {pie && (
        <p className="mt-3 flex items-baseline justify-between gap-3 border-t border-line pt-2.5 text-[12px]">
          <span className="text-ink-muted">Range</span>
          <span className="font-medium text-ink-medium tabular-nums">{pie}</span>
        </p>
      )}
    </section>
  )
}

type Valores = Record<'temperature' | 'respiration' | 'heart-rate' | 'spo2' | 'systolic' | 'diastolic' | 'weight' | 'ft' | 'in' | 'cm', number | null>
const VACIO: Valores = { temperature: null, respiration: null, 'heart-rate': null, spo2: null, systolic: null, diastolic: null, weight: null, ft: null, in: null, cm: null }

export function VitalsPanel() {
  const [v, setV] = useState<Valores>(VACIO)
  const [nota, setNota] = useState('')
  const [vista, setVista] = useState<'Weight' | 'Height' | 'BMI'>('Weight')
  const [unidadPeso, setUnidadPeso] = useState<'lb' | 'kg'>('lb')
  const [modoAltura, setModoAltura] = useState<'ft / in' | 'cm'>('ft / in')
  const [historial, setHistorial] = useState(false)
  const poner = (k: keyof Valores) => (n: number | null) => setV((x) => ({ ...x, [k]: n }))

  /* Anthropometry: la altura en pulgadas y el BMI con la fórmula métrica (CON-3188). */
  const pulgadas = modoAltura === 'cm'
    ? (v.cm === null ? null : v.cm / 2.54)
    : (v.ft === null && v.in === null ? null : (v.ft ?? 0) * 12 + (v.in ?? 0))
  const alturaInvalida = pulgadas !== null && (pulgadas < ALTURA_IN.min || pulgadas > ALTURA_IN.max) || (v.in ?? 0) > 11
  const kg = v.weight === null ? null : kgDe(v.weight, unidadPeso)
  const bmi = alturaInvalida ? null : bmiDe(kg, pulgadas === null ? null : pulgadas * 0.0254)
  const zonaBmi = bmi === null ? null : zonaDe(bmi, BMI_ZONAS)
  const errorBmi = kg !== null && pulgadas !== null && bmi === null

  const cambiarPeso = (u: 'lb' | 'kg') => {
    if (u === unidadPeso) return
    setV((x) => ({ ...x, weight: x.weight === null ? null : Number((u === 'kg' ? kgDe(x.weight, 'lb') : lbDe(x.weight)).toFixed(1)) }))
    setUnidadPeso(u)
  }
  const cambiarAltura = (m: 'ft / in' | 'cm') => {
    if (m === modoAltura) return
    if (m === 'cm') setV((x) => ({ ...x, cm: pulgadas === null ? null : Math.round(pulgadas * 2.54), ft: null, in: null }))
    else setV((x) => ({ ...x, ft: pulgadas === null ? null : Math.floor(Math.round(pulgadas) / 12), in: pulgadas === null ? null : Math.round(pulgadas) % 12, cm: null }))
    setModoAltura(m)
  }

  const hayAlgo = Object.values(v).some((x) => x !== null)
  const [intentado, setIntentado] = useState(false)
  const guardar = () => {
    guardarRegistro({
      sistolica: v.systolic ?? undefined, diastolica: v.diastolic ?? undefined, respiracion: v.respiration ?? undefined,
      temperatura: v.temperature ?? undefined, pulso: v['heart-rate'] ?? undefined, spo2: v.spo2 ?? undefined,
      pesoLb: kg === null ? undefined : Number(lbDe(kg).toFixed(1)), alturaIn: pulgadas === null || alturaInvalida ? undefined : Number(pulgadas.toFixed(1)),
      bmi: bmi ?? undefined, nota: nota.trim() || undefined,
    })
    setV(VACIO)
    setNota('')
    aviso.ok('Vital measures saved.', { label: 'View', onClick: () => setHistorial(true) })
  }

  const peso = PESO[unidadPeso]
  const presion = v.systolic !== null && v.diastolic !== null ? categoriaPresion(v.systolic, v.diastolic) : null
  const textoAltura = pulgadas === null ? null : modoAltura === 'cm' ? String(v.cm) : \`\${v.ft ?? 0}' \${v.in ?? 0}"\`

  const anthropometry = (
    <TarjetaVital
      titulo="Anthropometry" subtitulo={\`\${vista} measurement\`} categoria={vista === 'BMI' ? zonaBmi?.categoria : undefined} tono={zonaBmi?.tono}
      medidor={
        <>
          {/* Los switches arriba a la izquierda, juntos; BMI no tiene unidad (clinical-mode.md, Vitals). */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Tabs size="sm" aria-label="Measurement" tabs={['Weight', 'Height', 'BMI'] as const} value={vista} onChange={setVista} className="w-fit" />
            {vista === 'Weight' && <Tabs size="sm" aria-label="Weight unit" tabs={['lb', 'kg'] as const} value={unidadPeso} onChange={cambiarPeso} className="w-fit" />}
            {vista === 'Height' && <Tabs size="sm" aria-label="Height unit" tabs={['ft / in', 'cm'] as const} value={modoAltura} onChange={cambiarAltura} className="w-fit" />}
          </div>
          <div className="mt-2">
            {vista === 'Weight' && (
              <Medidor arcos={[{ etiqueta: \`Weight in \${unidadPeso}\`, min: peso.min, max: peso.max, paso: peso.paso, valor: v.weight, onValor: poner('weight') }]}>
                <Lectura texto={v.weight === null ? null : String(v.weight)} unidad={unidadPeso} />
              </Medidor>
            )}
            {vista === 'Height' && (
              <Medidor arcos={[{
                etiqueta: 'Height', paso: 1, valor: modoAltura === 'cm' ? v.cm : pulgadas,
                min: modoAltura === 'cm' ? ALTURA_CM.min : ALTURA_IN.min, max: modoAltura === 'cm' ? ALTURA_CM.max : ALTURA_IN.max,
                onValor: (n) => (modoAltura === 'cm' ? poner('cm')(n) : setV((x) => ({ ...x, ft: Math.floor(n / 12), in: n % 12 }))),
              }]}>
                <Lectura texto={textoAltura} unidad={modoAltura === 'cm' ? 'cm' : undefined} />
              </Medidor>
            )}
            {vista === 'BMI' && (
              <Medidor arcos={[{ etiqueta: 'BMI', min: BMI_ESCALA.min, max: BMI_ESCALA.max, paso: 0.1, valor: bmi === null ? null : Math.min(bmi, BMI_ESCALA.max), zonas: BMI_ZONAS }]}>
                <Lectura texto={bmi === null ? null : bmi.toFixed(2)} />
              </Medidor>
            )}
          </div>
        </>
      }
      pie={
        vista === 'Weight' ? \`\${peso.min} – \${peso.max} \${unidadPeso}\`
          : vista === 'Height' ? (modoAltura === 'cm' ? \`\${ALTURA_CM.min} – \${ALTURA_CM.max} cm\` : \`\${ALTURA_IN.min} – \${ALTURA_IN.max} in\`)
            : undefined
      }
    >
      {vista === 'Weight' && (
        <div className="mt-3 flex"><CampoVitalInput key={unidadPeso} campo={peso} valor={v.weight} onChange={poner('weight')} label="" nombre={\`Weight in \${unidadPeso}\`} /></div>
      )}
      {vista === 'Height' && (
        <>
          <div className="mt-3 flex items-start gap-3">
            {modoAltura === 'cm'
              ? <CampoVitalInput campo={ALTURA_CM} valor={v.cm} onChange={poner('cm')} label="" sinBotones unidad="cm" nombre="Height in cm" />
              : <>
                  <CampoVitalInput campo={{ id: 'feet', min: 0, max: 8, paso: 1, inicio: 5, error: 'Feet must be a valid non-negative number.' }} valor={v.ft} onChange={poner('ft')} label="" sinBotones unidad="ft" nombre="Height feet" />
                  <CampoVitalInput campo={{ id: 'inches', min: 0, max: 11, paso: 1, inicio: 0, error: 'Inches must be between 0 and 11.' }} valor={v.in} onChange={poner('in')} label="" sinBotones unidad="in" nombre="Height inches" />
                </>}
          </div>
          {alturaInvalida && <p role="alert" className="mt-1 text-center text-[11px] text-field-error">Height must be between 8 and 100 inches.</p>}
        </>
      )}
      {vista === 'BMI' && errorBmi && (
        <p role="alert" className="mt-3 text-center text-[11px] text-field-error">BMI calculation error. Check weight and height values.</p>
      )}
    </TarjetaVital>
  )

  return (
    <ExamLayout
      findings={false}
      acciones={<VitalMeasuresFlotante abierta={historial} onAbierta={setHistorial} />}
      extra={<BotonVoz examen="Vitals" />}
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {anthropometry}
        <TarjetaVital
          titulo="Blood pressure" subtitulo="Systolic / diastolic measurement" categoria={presion?.categoria} tono={presion?.tono}
          medidor={
            <div className="mt-4">
              <Medidor arcos={[
                { etiqueta: 'Systolic', min: SISTOLICA.min, max: SISTOLICA.max, paso: 1, valor: v.systolic, zonas: SISTOLICA.zonas, onValor: poner('systolic') },
                { etiqueta: 'Diastolic', min: DIASTOLICA.min, max: DIASTOLICA.max, paso: 1, valor: v.diastolic, zonas: DIASTOLICA.zonas, onValor: poner('diastolic') },
              ]}>
                <Lectura texto={v.systolic === null && v.diastolic === null ? null : \`\${v.systolic ?? '--'}/\${v.diastolic ?? '--'}\`} unidad="mmHg" chica />
              </Medidor>
            </div>
          }
          pie={\`Systolic \${SISTOLICA.min} – \${SISTOLICA.max} · Diastolic \${DIASTOLICA.min} – \${DIASTOLICA.max} mmHg\`}
        >
          <div className="mt-3 flex items-start gap-2">
            <CampoVitalInput campo={SISTOLICA} valor={v.systolic} onChange={poner('systolic')} />
            <CampoVitalInput campo={DIASTOLICA} valor={v.diastolic} onChange={poner('diastolic')} />
          </div>
        </TarjetaVital>
        {SIMPLES.map(({ id, titulo, unidad, campo }) => {
          const valor = v[id]
          const zona = valor === null || !campo.zonas ? null : zonaDe(valor, campo.zonas)
          return (
            <TarjetaVital
              key={id} titulo={titulo} subtitulo="Measurement" categoria={zona?.categoria} tono={zona?.tono}
              medidor={
                <div className="mt-4">
                  <Medidor arcos={[{ etiqueta: titulo, min: campo.min, max: campo.max, paso: campo.paso, valor, zonas: campo.zonas, onValor: poner(id) }]}>
                    <Lectura texto={valor === null ? null : String(valor)} unidad={unidad} />
                  </Medidor>
                </div>
              }
              pie={\`\${campo.min} – \${campo.max} \${unidad}\`}
            >
              <div className="mt-3 flex"><CampoVitalInput campo={campo} valor={valor} onChange={poner(id)} label="" nombre={titulo} /></div>
            </TarjetaVital>
          )
        })}

        <section aria-label="Note" className={cn('flex flex-col p-4', TARJETA_PANEL)}>
          <span className="block text-[17px] font-bold text-ink">Note</span>
          <span className="block text-[12px] text-ink-medium">Observations for this vitals session</span>
          <textarea
            value={nota} onChange={(e) => setNota(e.target.value)} placeholder="Add notes" rows={4} aria-label="Note"
            className="focus:border-dash-blue mt-3 w-full flex-1 resize-none rounded-md border border-line p-2.5 text-[13px] placeholder:text-ink-muted focus:outline-none"
          />
        </section>
      </div>

      {/* Se guarda con al menos una medición (CON-1575); Save no se deshabilita (figma/README.md, "Botón Save e íconos", 2026-12-03). */}
      <div className="mt-4 flex flex-col items-end gap-3">
        {intentado && !hayAlgo && <Alert tone="danger" title="Uncompleted fields" className="w-full">Enter at least one measurement to save.</Alert>}
        <Button size="md" onClick={() => { setIntentado(!hayAlgo); if (hayAlgo) guardar() }}>Save</Button>
      </div>

    </ExamLayout>
  )
}
`})))()}export{n,i as r,r as t};