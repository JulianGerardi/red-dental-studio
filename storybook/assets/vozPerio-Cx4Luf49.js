import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import { Pill } from '@/components/ui/pill'
import { OdontogramEmbed } from '../OdontogramEmbed'
import { ahora, leerResumen } from '../PeriodontalExam'
import { fdiDe } from '../dental/estadoOdontograma'
import { descartarBorrador, elegirExamen, empezarBorrador, examenElegido, guardarBorrador, listaExamenes } from '../dental/examenesPerio'
import { piezasAusentes, type AreaElegida } from '../dental/seleccionChart'
import { numero } from './comandos'
import { aviso, hecho, pide, type ModuloVoz, type NuevaCondicion } from './modulos'
import { ALTO_DOCK, ARRIBA, ChartAjustado, NOMBRADO, PANEL } from './piezas'
import { abrirCondicion, condicionDental } from './vozDental'

/* Periodontal por voz: se nombra la pieza y se dictan las tres profundidades de cada cara, en el orden en que el chart las
   dibuja; sola pasa de vestibular a palatino/lingual y a la pieza que sigue. Ver clinical-mode.md (2026-12-13). */

type Cara = 'buccal' | 'lingual'
type Lugar = { diente: number; cara: Cara }
export type EstadoPerio = {
  arcada: 0 | 1
  diente: number | null
  cara: Cara
  /** La cara recién dictada: a ella van "Bleeding" y "Mobility". */
  ultimo: Lugar | null
  borrador: boolean
  flujo: NuevaCondicion | null
  ausentes: number[]
}

const SITIOS: Record<Cara, string[]> = { buccal: ['MB', 'B', 'DB'], lingual: ['ML', 'L', 'DL'] }
const MOVILIDAD = ['none', 'm1', 'm2', 'm3']
const idCampo = (tipo: string, diente: number, sitio?: string) => \`perio-fg-\${tipo}-\${fdiDe(diente)}\${sitio ? \`-\${sitio}\` : ''}\`
const campo = <T extends HTMLElement = HTMLInputElement>(tipo: string, diente: number, sitio?: string) => document.querySelector<T>(\`[data-voz-chart] #\${idCampo(tipo, diente, sitio)}\`)
const nombreCara = ({ diente, cara }: Lugar) => (cara === 'buccal' ? 'Buccal' : diente <= 16 ? 'Palatal' : 'Lingual')
const arcadaDe = (diente: number) => (diente <= 16 ? 0 : 1)

/* La librería toma lo que se escribe en sus campos (como PerioPdArrastre) y los redibuja: se buscan de nuevo cada vez. */
function fijar(el: HTMLInputElement | HTMLSelectElement | null, valor: string) {
  if (!el || el.value === valor) return
  Object.getOwnPropertyDescriptor(el instanceof HTMLSelectElement ? HTMLSelectElement.prototype : HTMLInputElement.prototype, 'value')!.set!.call(el, valor)
  el.dispatchEvent(new Event('input', { bubbles: true }))
  el.dispatchEvent(new Event('change', { bubbles: true }))
}

type Medidas = { pd: Record<Cara, string[]>; bop: Record<Cara, boolean[]>; movilidad: string }
const CARAS: Cara[] = ['buccal', 'lingual']
export function leerDiente(d: number): Medidas {
  const de = <T,>(leer: (s: string) => T) => Object.fromEntries(CARAS.map((c) => [c, SITIOS[c].map(leer)])) as Record<Cara, T[]>
  return { pd: de((s) => campo('pd', d, s)?.value ?? ''), bop: de((s) => !!campo('bop', d, s)?.checked), movilidad: campo<HTMLSelectElement>('mobility', d)?.value ?? 'none' }
}
function escribirDiente(d: number, m: Medidas) {
  CARAS.forEach((c) => SITIOS[c].forEach((s, i) => fijar(campo('pd', d, s), m.pd[c][i]!)))
  /* El sangrado se marca después: sin profundidad el sitio está deshabilitado. */
  CARAS.forEach((c) => SITIOS[c].forEach((s, i) => { const el = campo('bop', d, s); if (el && !el.disabled && el.checked !== m.bop[c][i]) el.click() }))
  fijar(campo<HTMLSelectElement>('mobility', d), m.movilidad)
}

/** "3 2 3", "three two three" o "323" (como lo escribe un reconocedor): los números dichos, o null si algo no lo es. */
function numeros(t: string): number[] | null {
  const partes = /^[1-9]{3}$/.test(t) ? t.split('') : t.replace(/ and /g, ' ').split(' ')
  const ns = partes.map((x) => numero(x))
  return ns.every((n): n is number => n !== null) ? ns : null
}

const fecha = () => listaExamenes().find((x) => x.id === examenElegido())?.fecha ?? ''
const SIN_PIEZA = 'Say a tooth first, like “Tooth 3”.'

export const PERIO: ModuloVoz<EstadoPerio> = {
  inicial: () => ({ arcada: 0, diente: null, cara: 'buccal', ultimo: null, borrador: false, flujo: null, ausentes: [] }),
  info: (s) => (s.borrador ? 'New exam · say “Save” or “Cancel”' : \`Exam · \${fecha()}\`),
  tips(s) {
    if (s.flujo) return !s.flujo.condicion ? (s.flujo.opciones ? [...s.flujo.opciones.map((_, i) => String(i + 1)), 'Cancel'] : ['Bleeding gums', 'Cancel']) : ['Red', 'Save', 'Cancel']
    if (!s.diente) return ['Tooth 3', ...(s.borrador ? ['Save'] : ['New exam']), s.arcada ? 'Maxillary' : 'Mandibular']
    return ['3 2 3', ...(s.ultimo ? ['Bleeding', 'Mobility 1'] : ['Next tooth']), s.borrador ? 'Save' : 'Add condition']
  },
  orden(s, f, c) {
    const area: AreaElegida = { chips: s.diente ? [String(s.diente)] : [], piezas: s.diente ? [s.diente] : [], grupo: null }
    if (s.flujo) { const { fl, ...r } = condicionDental(s.flujo, f, c, area, s.ausentes); return { ...r, s: { ...s, flujo: fl } } }
    const ir = (diente: number, cara: Cara = 'buccal') =>
      ({ ...pide(\`Tooth \${diente} · say the \${nombreCara({ diente, cara }).toLowerCase()} depths, like “3 2 3”\`), s: { ...s, diente, cara, arcada: arcadaDe(diente) as 0 | 1, ultimo: null } })

    /* New exam, Save y Cancel: el borrador del examen (red.dev). */
    if (f === 'new exam') {
      if (s.borrador) return aviso('A new exam is already open · say “Save” or “Cancel”.')
      empezarBorrador()
      c.olvidar()
      return { ...hecho('New exam · say a tooth'), s: { ...s, borrador: true, ultimo: null } }
    }
    if (/^save( measures| exam)?$/.test(f)) {
      if (!s.borrador) return aviso('There is no new exam to save · say “New exam”.')
      c.olvidar()
      return { ...hecho(\`Periodontal exam saved on \${guardarBorrador(ahora()).fecha}.\`), s: { ...s, borrador: false, ultimo: null } }
    }
    if (f === 'cancel' || f === 'discard exam') {
      if (!s.borrador) return null
      descartarBorrador()
      c.olvidar()
      return { ...hecho('New exam discarded'), s: { ...s, borrador: false, ultimo: null } }
    }
    const otro = f.match(/^(previous|next|latest) exam$/)
    if (otro) {
      if (s.borrador) return aviso('Save or cancel the new exam first.')
      const lista = listaExamenes(), i = lista.findIndex((x) => x.id === examenElegido())
      const a = otro[1] === 'latest' ? lista[0] : lista[i + (otro[1] === 'previous' ? 1 : -1)]
      if (!a) return aviso(\`There is no \${otro[1]} exam.\`)
      elegirExamen(a.id)
      c.olvidar()
      return { ...hecho(\`Exam · \${a.fecha}\`), s: { ...s, ultimo: null } }
    }

    if (/^(maxillary|upper|upper arch)$/.test(f)) return { ...hecho('Maxillary'), s: { ...s, arcada: 0, diente: null, ultimo: null } }
    if (/^(mandibular|lower|lower arch)$/.test(f)) return { ...hecho('Mandibular'), s: { ...s, arcada: 1, diente: null, ultimo: null } }
    const pieza = f.match(/^(?:go to )?tooth (.+)$/)
    if (pieza) { const n = numero(pieza[1]!); return n && n <= 32 ? ir(n) : aviso('Teeth go from 1 to 32.') }
    if (f === 'next tooth' || f === 'previous tooth') {
      const paso = f === 'next tooth' ? 1 : -1
      return ir(Math.min(32, Math.max(1, s.diente ? s.diente + paso : s.arcada ? 17 : 1)))
    }
    const soloCara = f.match(/^(buccal|facial|lingual|palatal)$/)
    if (soloCara) return s.diente ? ir(s.diente, /^(buccal|facial)$/.test(f) ? 'buccal' : 'lingual') : aviso(SIN_PIEZA)

    if (f === 'add condition') {
      /* Con el borrador abierto el examen no deja cargar condiciones. */
      if (s.borrador) return aviso('Save or cancel the new exam first.')
      if (!s.diente) return aviso(SIN_PIEZA)
      const { fl, ...r } = abrirCondicion(c, area)
      return { ...r, s: { ...s, flujo: fl, ausentes: piezasAusentes() } }
    }

    const medir = (lugar: Lugar, cambio: (m: Medidas) => Medidas, texto: string, sigue: Partial<EstadoPerio> = {}) => {
      const antes = leerDiente(lugar.diente)
      escribirDiente(lugar.diente, cambio(structuredClone(antes)))
      c.anotar(\`Tooth \${lugar.diente} is as before\`, () => { escribirDiente(lugar.diente, antes); return s })
      return { ...hecho(texto), s: { ...s, ultimo: lugar, ...sigue } }
    }
    const donde = s.ultimo ?? (s.diente ? { diente: s.diente, cara: s.cara } : null)

    const sangra = f.match(/^(no )?(?:bleeding|bop)(?: on)?(?: (.+))?$/)
    if (sangra) {
      if (!donde) return aviso(SIN_PIEZA)
      const cuales = !sangra[2] || sangra[2] === 'all' ? [1, 2, 3] : numeros(sangra[2])
      if (!cuales || cuales.some((n) => n < 1 || n > 3)) return aviso('Say the sites from 1 to 3, like “Bleeding 1 and 3”.')
      if (!sangra[1] && cuales.some((n) => !leerDiente(donde.diente).pd[donde.cara][n - 1])) return aviso('Enter the probing depth first.')
      const lado = \`Tooth \${donde.diente} · \${nombreCara(donde)}\`
      return medir(donde, (m) => { cuales.forEach((n) => { m.bop[donde.cara][n - 1] = !sangra[1] }); return m },
        sangra[1] ? \`\${lado} · no bleeding\` : \`\${lado} · bleeding on \${cuales.length === 3 ? 'all sites' : \`site \${cuales.join(' and ')}\`}\`)
    }
    const mueve = f.match(/^mobility (?:grade )?(.+)$/)
    if (mueve) {
      if (!donde) return aviso(SIN_PIEZA)
      const n = mueve[1] === 'none' ? 0 : numero(mueve[1]!)
      if (n === null || n > 3) return aviso('Mobility goes from 0 to 3.')
      return medir(donde, (m) => ({ ...m, movilidad: MOVILIDAD[n]! }), \`Tooth \${donde.diente} · Mobility \${n ? \`Grade \${n}\` : 'None'}\`)
    }

    const dicho = f.match(/^(?:(buccal|facial|lingual|palatal) )?(?:depths? |pd |probing )?(.+)$/)!
    const ns = numeros(dicho[2]!)
    if (!ns) return dicho[1] ? aviso('Say three depths, like “3 2 3”.') : null
    if (!s.diente) return aviso(SIN_PIEZA)
    if (ns.length !== 3) return aviso('Say three depths, like “3 2 3”.')
    if (ns.some((n) => n < 1 || n > 15)) return aviso('Probing depth must be between 1 and 15 mm.')
    const lugar: Lugar = { diente: s.diente, cara: dicho[1] ? (/^(buccal|facial)$/.test(dicho[1]) ? 'buccal' : 'lingual') : s.cara }
    /* Sigue sola: de vestibular a palatino/lingual, y de ahí a la pieza que sigue. */
    const sigue = lugar.cara === 'buccal' ? { cara: 'lingual' as const } : lugar.diente < 32 ? { diente: lugar.diente + 1, cara: 'buccal' as const, arcada: arcadaDe(lugar.diente + 1) as 0 | 1 } : {}
    return medir(lugar, (m) => { m.pd[lugar.cara] = ns.map(String); return m }, \`Tooth \${lugar.diente} · \${nombreCara(lugar)} \${ns.join(' ')}\`, sigue)
  },
}

const LADO = 430
/* El chart del examen entero, y al lado la pieza que se está dictando, grande. La librería no admite dos montadas: la
   pantalla de atrás no se dibuja mientras tanto (ClinicalMode). */
export function EscenaPerio({ W, H, s }: { W: number; H: number; s: EstadoPerio }) {
  const alto = H - ARRIBA - ALTO_DOCK - 16
  /* Salir con el borrador abierto lo descarta, como en el examen. */
  const enBorrador = useRef(s.borrador)
  useEffect(() => { enBorrador.current = s.borrador }, [s.borrador])
  useEffect(() => () => { if (enBorrador.current) descartarBorrador({ saliendo: true }) }, [])
  const d = s.diente
  const m = d ? leerDiente(d) : null
  const lugar = d ? (s.ultimo?.diente === d ? s.ultimo : { diente: d, cara: s.cara }) : null
  const marcados = d ? SITIOS[s.cara].map((x) => \`#\${idCampo('pd', d, x)}\`).join(', ') : ''
  return (
    <div data-voz-chart className="absolute inset-x-12 flex items-start gap-6" style={{ top: ARRIBA, height: alto }}>
      {marcados && <style>{\`[data-voz-chart] :is(\${marcados}) { box-shadow: 0 0 0 2px var(--color-dash-blue); }\`}</style>}
      <div className="flex min-w-0 flex-1 justify-center">
        <ChartAjustado ancho={1400} maxW={W - 96 - LADO - 24} maxH={alto} tope={1.3}>
          <OdontogramEmbed vista="perio" arcadaPerio={s.arcada} controlesAbiertos={false} onCerrarControles={() => {}} />
        </ChartAjustado>
      </div>
      <div className="flex shrink-0 flex-col gap-5" style={{ width: LADO }}>
      <aside aria-label="Current tooth" className={cn(PANEL, 'flex flex-col gap-5 p-6')}>
        <header className="flex items-baseline justify-between gap-3">
          <h2 className="text-[40px] leading-none font-bold">{d ? \`Tooth \${d}\` : 'Tooth –'}</h2>
          <span className="text-[20px] text-ink-medium">{s.arcada ? 'Mandibular' : 'Maxillary'}</span>
        </header>
        {!m || !d
          ? <p className="text-[20px] leading-snug text-ink-medium">Say “Tooth 3”, then three depths for each side, in the order the chart shows them.</p>
          : <>
            {CARAS.map((cara) => (
              <section key={cara} aria-label={nombreCara({ diente: d, cara })} aria-current={lugar?.cara === cara || undefined} className={cn('flex flex-col gap-2 rounded-[14px] p-3', s.cara === cara && NOMBRADO)}>
                <h3 className="text-[18px] font-semibold text-ink-medium">{nombreCara({ diente: d, cara })} · PD mm</h3>
                <div className="grid grid-cols-3 gap-3">
                  {SITIOS[cara].map((sitio, i) => (
                    <div key={sitio} className="flex flex-col items-center gap-1.5">
                      <span className="flex h-[72px] w-full items-center justify-center rounded-[12px] bg-surface-subtle text-[40px] font-bold tabular-nums">{m.pd[cara][i] || '–'}</span>
                      <span className="flex h-6 items-center gap-1.5 text-[15px] text-ink-medium">{sitio}{m.bop[cara][i] && <Pill tone="danger" className="px-2 py-0 text-[13px]">BOP</Pill>}</span>
                    </div>
                  ))}
                </div>
              </section>
            ))}
            <p className="flex items-baseline justify-between px-3 text-[20px]"><span className="text-ink-medium">Mobility</span><span className="font-semibold">{m.movilidad === 'none' ? 'None' : \`Grade \${MOVILIDAD.indexOf(m.movilidad)}\`}</span></p>
          </>}
      </aside>
      {/* El Summary del examen (los números que calcula la librería), a la vista. */}
      <section aria-label="Summary" className={cn(PANEL, 'flex flex-col gap-3 p-6')}>
        <h2 className="text-[18px] font-semibold text-ink-medium">Summary</h2>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-2">
          {leerResumen().map(([rotulo, valor]) => (
            <div key={rotulo} className="flex items-baseline justify-between gap-3 text-[18px]"><dt className="text-ink-medium">{rotulo}</dt><dd className="font-semibold tabular-nums">{valor}</dd></div>
          ))}
        </dl>
      </section>
      </div>
    </div>
  )
}
`})))()}export{r as n,n as r,i as t};