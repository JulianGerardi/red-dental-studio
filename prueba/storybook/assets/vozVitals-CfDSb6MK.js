import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { cn } from '@/lib/utils'
import {
  ALTURA_CM, ALTURA_IN, BMI_ESCALA, BMI_ZONAS, DIASTOLICA, PESO, SIMPLES, SISTOLICA, bmiDe, categoriaPresion, kgDe, lbDe, zonaDe,
  type VitalSimple,
} from '@/data/vitales'
import { Lectura, Medidor, TarjetaVital } from '../VitalsPanel'
import { guardarRegistro, quitarRegistro } from '../VitalMeasuresFlotante'
import { cifra } from './comandos'
import { aviso, hecho, mayuscula, type ModuloVoz } from './modulos'
import { ALTO_DOCK, ARRIBA } from './piezas'

/* Vitals por voz: cada medición se dicta con su nombre y se valida con los rangos del examen (data/vitales). Ver
   design-reference/figma/modulos/clinical-mode.md (2026-12-13). */

type Clave = 'systolic' | 'diastolic' | VitalSimple['id']
export type EstadoVitals = {
  v: Record<Clave, number | null>
  peso: { valor: number; unidad: 'lb' | 'kg' } | null
  /** En pulgadas, y como se dijo. */
  altura: { pulgadas: number; texto: string } | null
  nota: string
  /** La card de lo último que se dictó. */
  ultimo: string | null
}
const VACIO: EstadoVitals = { v: { systolic: null, diastolic: null, temperature: null, respiration: null, 'heart-rate': null, spo2: null }, peso: null, altura: null, nota: '', ultimo: null }

const DICHOS: [RegExp, VitalSimple['id']][] = [
  [/^(?:heart rate|pulse) (.+)$/, 'heart-rate'], [/^(?:respiration|respiratory rate|respiration rate|breathing) (.+)$/, 'respiration'],
  [/^(?:temperature|temp) (.+)$/, 'temperature'], [/^(?:spo2|sp o2|oxygen saturation|oxygen|saturation) (.+)$/, 'spo2'],
]
const sinUnidad = (t: string) => t.replace(/ ?(bpm|beats per minute|breaths per minute|percent|%|degrees?( fahrenheit)?|fahrenheit|mmhg)$/, '')
const fuera = (n: number, c: { min: number; max: number }) => n < c.min || n > c.max
const bmiDeEstado = (s: EstadoVitals) => bmiDe(s.peso ? kgDe(s.peso.valor, s.peso.unidad) : null, s.altura ? s.altura.pulgadas * 0.0254 : null)
const hayAlgo = (s: EstadoVitals) => !!s.peso || !!s.altura || Object.values(s.v).some((x) => x !== null)

export const VITALS: ModuloVoz<EstadoVitals> = {
  inicial: () => VACIO,
  info: (s) => (s.nota ? \`Note · \${s.nota}\` : ''),
  tips(s) {
    const faltan = [
      s.v.systolic === null && 'Blood pressure 120 over 80', s.v['heart-rate'] === null && 'Heart rate 72', s.v.temperature === null && 'Temperature 98.6',
      s.v.respiration === null && 'Respiration 16', s.v.spo2 === null && 'SpO2 98', !s.peso && 'Weight 180 pounds', !s.altura && 'Height 5 feet 9',
    ].filter((x): x is string => !!x)
    return [...(hayAlgo(s) ? ['Save'] : []), ...faltan.slice(0, 2), ...(hayAlgo(s) ? [] : ['Note …'])]
  },
  orden(s, f, c) {
    const poner = (cambio: Partial<EstadoVitals>, respuesta: string) => {
      c.anotar('Vitals are as before', () => s)
      return { ...hecho(respuesta), s: { ...s, ...cambio } }
    }
    const presion = f.match(/^(?:blood pressure|bp|pressure) (.+?) (?:over|and|by) (.+)$/) ?? f.match(/^(?:blood pressure|bp|pressure) (\\d+) (\\d+)$/)
    if (presion) {
      const sis = cifra(presion[1]!), dia = cifra(sinUnidad(presion[2]!))
      if (sis === null || dia === null) return aviso('Say it like “Blood pressure 120 over 80”.')
      if (fuera(sis, SISTOLICA)) return aviso(SISTOLICA.error)
      if (fuera(dia, DIASTOLICA)) return aviso(DIASTOLICA.error)
      return poner({ v: { ...s.v, systolic: sis, diastolic: dia }, ultimo: 'Blood pressure' }, \`Blood pressure \${sis}/\${dia} mmHg · \${categoriaPresion(sis, dia).categoria}\`)
    }
    for (const [re, id] of DICHOS) {
      const m = f.match(re)
      if (!m) continue
      const { titulo, unidad, campo } = SIMPLES.find((x) => x.id === id)!
      const n = cifra(sinUnidad(m[1]!))
      if (n === null) return aviso('Only numeric values are allowed.')
      if (fuera(n, campo)) return aviso(campo.error)
      return poner({ v: { ...s.v, [id]: n }, ultimo: titulo }, \`\${titulo} \${n} \${unidad}\${campo.zonas ? \` · \${zonaDe(n, campo.zonas).categoria}\` : ''}\`)
    }
    const conBmi = (x: EstadoVitals) => { const b = bmiDeEstado(x); return b === null ? '' : \` · BMI \${b.toFixed(1)} \${zonaDe(b, BMI_ZONAS).categoria}\` }
    const peso = f.match(/^weight (.+?)(?: (pounds?|lbs?|kilos?|kg|kilograms?))?$/)
    if (peso) {
      const unidad = /^k/.test(peso[2] ?? '') ? 'kg' : 'lb'
      const n = cifra(peso[1]!)
      if (n === null) return aviso('Only numeric values are allowed.')
      if (fuera(n, PESO[unidad])) return aviso(PESO[unidad].error)
      const cambio = { peso: { valor: n, unidad }, ultimo: 'Anthropometry' } as const
      return poner(cambio, \`Weight \${n} \${unidad}\${conBmi({ ...s, ...cambio })}\`)
    }
    const altura = f.match(/^height (.+)$/)
    if (altura) {
      const pies = altura[1]!.match(/^(.+?) (?:feet|foot|ft)(?: (.+?))?(?: inches| inch| in)?$/)
      const cm = altura[1]!.match(/^(.+?) (?:centimeters?|cm)$/)
      const pulg = altura[1]!.match(/^(.+?) (?:inches|inch|in)$/)
      let pulgadas: number | null = null, texto = ''
      if (pies) {
        const a = cifra(pies[1]!), b = pies[2] ? cifra(pies[2]) : 0
        if (b !== null && b > 11) return aviso('Inches must be between 0 and 11.')
        if (a !== null && b !== null) { pulgadas = a * 12 + b; texto = \`\${a}' \${b}"\` }
      } else if (cm) {
        const n = cifra(cm[1]!)
        if (n !== null && fuera(n, ALTURA_CM)) return aviso(ALTURA_CM.error)
        if (n !== null) { pulgadas = n / 2.54; texto = \`\${n} cm\` }
      } else if (pulg) {
        const n = cifra(pulg[1]!)
        if (n !== null) { pulgadas = n; texto = \`\${n} in\` }
      }
      if (pulgadas === null) return aviso('Say it like “Height 5 feet 9” or “Height 175 centimeters”.')
      if (fuera(pulgadas, ALTURA_IN)) return aviso('Height must be between 8 and 100 inches.')
      const cambio = { altura: { pulgadas, texto }, ultimo: 'Anthropometry' }
      return poner(cambio, \`Height \${texto}\${conBmi({ ...s, ...cambio })}\`)
    }
    const nota = f.match(/^note (.+)$/)
    if (nota) return poner({ nota: mayuscula(nota[1]!) }, 'Note added')
    if (f === 'clear note') return poner({ nota: '' }, 'Note cleared')
    if (f === 'clear' || f === 'clear all') return poner(VACIO, 'Measurements cleared')
    if (f !== 'save') return null
    /* Se guarda con al menos una medición (CON-1575), como el Save del examen. */
    if (!hayAlgo(s)) return aviso('Enter at least one measurement to save.')
    const kg = s.peso ? kgDe(s.peso.valor, s.peso.unidad) : null
    const id = guardarRegistro({
      sistolica: s.v.systolic ?? undefined, diastolica: s.v.diastolic ?? undefined, respiracion: s.v.respiration ?? undefined,
      temperatura: s.v.temperature ?? undefined, pulso: s.v['heart-rate'] ?? undefined, spo2: s.v.spo2 ?? undefined,
      pesoLb: kg === null ? undefined : Number(lbDe(kg).toFixed(1)), alturaIn: s.altura ? Number(s.altura.pulgadas.toFixed(1)) : undefined,
      bmi: bmiDeEstado(s) ?? undefined, nota: s.nota.trim() || undefined,
    })
    c.anotar('The saved measures were removed', () => { quitarRegistro(id); return s })
    return { ...hecho('Vital measures saved.'), s: VACIO }
  },
}

/* Las mismas cards del examen (medidor con sus zonas y la categoría), ampliadas y sin campos: se dictan. */
const AMPLIA = 1.5
export function EscenaVitals({ H, s }: { H: number; s: EstadoVitals }) {
  const bmi = bmiDeEstado(s)
  const zonaBmi = bmi === null ? null : zonaDe(bmi, BMI_ZONAS)
  const presion = s.v.systolic !== null && s.v.diastolic !== null ? categoriaPresion(s.v.systolic, s.v.diastolic) : null
  const dato = (rotulo: string, valor: string | null) => (
    <span className="flex items-baseline justify-between gap-3 text-[13px]"><span className="text-ink-medium">{rotulo}</span><span className="font-semibold tabular-nums">{valor ?? '--'}</span></span>
  )
  const cards = [
    <TarjetaVital
      key="Blood pressure" titulo="Blood pressure" subtitulo="Systolic / diastolic measurement" categoria={presion?.categoria} tono={presion?.tono}
      medidor={
        <div className="mt-4">
          <Medidor arcos={[
            { etiqueta: 'Systolic', min: SISTOLICA.min, max: SISTOLICA.max, paso: 1, valor: s.v.systolic, zonas: SISTOLICA.zonas },
            { etiqueta: 'Diastolic', min: DIASTOLICA.min, max: DIASTOLICA.max, paso: 1, valor: s.v.diastolic, zonas: DIASTOLICA.zonas },
          ]}>
            <Lectura texto={s.v.systolic === null ? null : \`\${s.v.systolic}/\${s.v.diastolic}\`} unidad="mmHg" chica />
          </Medidor>
        </div>
      }
    />,
    ...SIMPLES.map(({ id, titulo, unidad, campo }) => {
      const valor = s.v[id]
      const zona = valor === null || !campo.zonas ? null : zonaDe(valor, campo.zonas)
      return (
        <TarjetaVital
          key={titulo} titulo={titulo} subtitulo="Measurement" categoria={zona?.categoria} tono={zona?.tono}
          medidor={<div className="mt-4"><Medidor arcos={[{ etiqueta: titulo, min: campo.min, max: campo.max, paso: campo.paso, valor, zonas: campo.zonas }]}><Lectura texto={valor === null ? null : String(valor)} unidad={unidad} /></Medidor></div>}
        />
      )
    }),
    <TarjetaVital
      key="Anthropometry" titulo="Anthropometry" subtitulo="BMI measurement" categoria={zonaBmi?.categoria} tono={zonaBmi?.tono}
      medidor={<div className="mt-4"><Medidor arcos={[{ etiqueta: 'BMI', min: BMI_ESCALA.min, max: BMI_ESCALA.max, paso: 0.1, valor: bmi === null ? null : Math.min(bmi, BMI_ESCALA.max), zonas: BMI_ZONAS }]}><Lectura texto={bmi === null ? null : bmi.toFixed(2)} /></Medidor></div>}
    >
      <div className="mt-1 flex flex-col gap-0.5">
        {dato('Weight', s.peso ? \`\${s.peso.valor} \${s.peso.unidad}\` : null)}
        {dato('Height', s.altura?.texto ?? null)}
      </div>
    </TarjetaVital>,
  ]
  return (
    <div className="absolute inset-x-24 grid grid-cols-3 content-center gap-6" style={{ top: ARRIBA, height: H - ARRIBA - ALTO_DOCK - 16 }}>
      {cards.map((card) => (
        <div key={card.key} aria-current={card.key === s.ultimo || undefined} style={{ zoom: AMPLIA }} className={cn('grid rounded-lg', card.key === s.ultimo && 'ring-2 ring-dash-blue')}>{card}</div>
      ))}
    </div>
  )
}
`})))()}export{r as n,n as r,i as t};