import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useRef, useState } from 'react'
import { ESTUDIOS_RX } from '@/data/clinical-mode'
import { HOY, PROFESIONAL_SESION, esDelExamen, useFindingsPaciente } from '../ExamLayout'
import { SIN_ENCUENTRO_ACCIONES, useConEncuentro } from '../AvisoEncuentro'
import { ACCION_CONDICION, accionesCondicion } from '../accionesCondicion'
import { CONDICIONES_RX } from '../dental/condiciones'
import { areaElegidaDe, motivoArea, tratamientoDe, type AreaRx } from '../dental/AreaRadiografia'
import { REGION_CONDITIONS, type Finding, type FindingStatus } from '../dental/data'
import { textoDescriptores } from '../dental/DescriptorFields'
import {
  COLUMNAS, EXAMENES_VOZ, FILAS, FRASE_ACCION, REGIONES_VOZ, areaRx, cambioEstado, celda, descriptor, frases, limpiar, numero, regionesDichas,
  type ExamenVoz,
} from './comandos'

/* El estado del modo voz y lo que hace cada orden sobre los findings del paciente, con las mismas reglas que los
   exámenes (encuentro en curso, estados válidos, área de la condición). Ver clinical-mode.md (2026-12-12). */

export type TonoVoz = 'idle' | 'listen' | 'ok' | 'warn'
export type NuevaCondicion = {
  tipo: 'condicion'
  punto?: { x: number; y: number }
  area?: AreaRx
  regiones?: string[]
  condicion?: string
  opciones?: string[]
  descriptors: Record<string, string>
}
export type FlujoVoz = { tipo: 'celda' } | { tipo: 'sub'; col: number; fila: number } | NuevaCondicion | null
export type EstadoVoz = {
  despierto: boolean
  examen: ExamenVoz
  placa: number
  sel: string | null
  /** Hacia dónde mira la placa: el punto, en % de la imagen, y cuánto amplía. */
  zoom: { x: number; y: number; z: number } | null
  flujo: FlujoVoz
  regiones: string[]
  verFindings: boolean
  tono: TonoVoz
  respuesta: string
  conDeshacer: boolean
}
export type PuntoVoz = { id: string; n: number; x: number; y: number; finding: Finding }
type Cambio = Partial<EstadoVoz>

const NO_ENTENDI: Cambio = { tono: 'warn', respuesta: 'Didn’t catch that. Nothing was changed.' }
const SIN_ENCUENTRO: Cambio = { tono: 'warn', respuesta: SIN_ENCUENTRO_ACCIONES }
const aviso = (respuesta: string): Cambio => ({ tono: 'warn', respuesta })
const ZOOM_MAX = 4
const ESTADOS: FindingStatus[] = ['Active', 'Monitoring', 'In treatment', 'Treated', 'Externally treated', 'No treatment needed', 'Patient declined', 'Clinic declined', 'Discarded', 'Referred']

export function useVoz(examenInicial: ExamenVoz, onSalir: (examen: ExamenVoz) => void) {
  const { findings, setFindings } = useFindingsPaciente()
  const conEncuentro = useConEncuentro()
  /* El estudio más reciente; los que se suben en la sesión viven en el panel de Radiographic (pendiente en el .md). */
  const estudio = ESTUDIOS_RX[0]!
  const [e, setE] = useState<EstadoVoz>({
    despierto: false, examen: examenInicial, placa: 0, sel: null, zoom: null, flujo: null, regiones: [], verFindings: false,
    tono: 'idle', respuesta: '', conDeshacer: false,
  })
  const deshacer = useRef<{ vuelta: () => void; texto: string } | null>(null)

  const rx = e.examen === 'Radiographic'
  const placa = estudio.placas[e.placa]?.id ?? ''
  const puntos: PuntoVoz[] = findings.filter((f) => f.radiografia?.placa === placa)
    .map((f, i) => ({ id: f.id, n: i + 1, x: f.radiografia!.x, y: f.radiografia!.y, finding: f }))
  const delExamen = findings.filter((f) => esDelExamen(f, e.examen))
  const regiones = rx ? [] : REGIONES_VOZ[e.examen as Exclude<ExamenVoz, 'Radiographic'>]

  const anotar = (vuelta: () => void, texto: string): Cambio => { deshacer.current = { vuelta, texto }; return { conDeshacer: true } }

  function guardar(s: EstadoVoz, n: NuevaCondicion): Cambio {
    const id = \`F-\${Date.now()}\`
    const base = {
      id, descriptor: textoDescriptores(n.descriptors), date: HOY, status: 'Active' as const, provider: PROFESIONAL_SESION, surfaces: [],
      notes: '', linked: [], diagnoses: [], examen: s.examen, kind: 'condition' as const, descriptors: n.descriptors,
    }
    const quitar = () => setFindings((f) => f.filter((x) => x.id !== id))
    if (n.punto && n.area) {
      /* Igual que el visor (RadiographyViewer.guardarCondicion, CON-2069). */
      const area = tratamientoDe(n.area)
      const lugar = area.tipo === 'Tooth' ? \`Tooth \${area.valor}\` : area.tipo === 'Range' ? \`Teeth \${area.valor}\` : area.valor
      const tooth = area.tipo === 'Tooth' ? Number(area.valor) : null
      setFindings((f) => [...f, { ...base, area: lugar, condition: n.condicion!, tooth, treatmentArea: area, radiografia: { estudio: estudio.id, placa, ...n.punto! } }])
      return { ...anotar(quitar, \`Finding \${puntos.length + 1} removed\`), flujo: null, zoom: null, sel: null, tono: 'ok', respuesta: \`Saved · Finding \${puntos.length + 1} · \${lugar} · \${n.condicion}\` }
    }
    /* Igual que RegionExam.guardar. */
    const area = (n.regiones ?? []).join(', ')
    const c = REGION_CONDITIONS.find((x) => x.label === n.condicion)!
    setFindings((f) => [{ ...base, area, condition: \`\${c.label} (\${c.group})\`, tooth: null, treatmentArea: { tipo: s.examen as 'Extraoral' | 'Intraoral', valor: area } }, ...f])
    return { ...anotar(quitar, \`\${c.label} removed\`), flujo: null, regiones: [], tono: 'ok', respuesta: \`Saved · \${area} · \${c.label}\` }
  }

  function enFlujo(s: EstadoVoz, f: string): Cambio {
    const fl = s.flujo!
    if (f === 'cancel') return { flujo: null, zoom: null, tono: 'ok', respuesta: fl.tipo === 'condicion' && fl.punto ? 'The mark was removed.' : 'Cancelled' }
    if (fl.tipo === 'celda') {
      const c = celda(f)
      if (!c) return aviso('Say a square, like F4.')
      return { flujo: { tipo: 'sub', ...c }, zoom: { x: (c.col + 0.5) * (100 / COLUMNAS.length), y: (c.fila + 0.5) * (100 / FILAS), z: 3 }, tono: 'listen', respuesta: \`Square \${COLUMNAS[c.col]}\${c.fila + 1} · say 1 to 9\` }
    }
    if (fl.tipo === 'sub') {
      if (f === 'back') return { flujo: { tipo: 'celda' }, zoom: null, tono: 'listen', respuesta: 'Where is it? Say a square' }
      const n = numero(f)
      if (!n || n > 9) return aviso('Say a number from 1 to 9.')
      const ancho = 100 / COLUMNAS.length, alto = 100 / FILAS
      const punto = { x: Number((fl.col * ancho + (((n - 1) % 3) + 0.5) * (ancho / 3)).toFixed(1)), y: Number((fl.fila * alto + (Math.floor((n - 1) / 3) + 0.5) * (alto / 3)).toFixed(1)) }
      return { flujo: { tipo: 'condicion', punto, descriptors: {} }, tono: 'listen', respuesta: 'Point placed · which area?' }
    }
    if (fl.punto && !fl.area) {
      const area = areaRx(f)
      return area ? { flujo: { ...fl, area }, tono: 'listen', respuesta: 'Area set · which condition?' } : aviso('Say the area, like “Tooth 19” or “Lower left”.')
    }
    if (!fl.condicion) {
      const elegir = (condicion: string): Cambio => ({ flujo: { ...fl, condicion, opciones: undefined }, tono: 'listen', respuesta: 'Condition set · add descriptors or save' })
      const n = numero(f)
      if (fl.opciones && n && fl.opciones[n - 1]) return elegir(fl.opciones[n - 1]!)
      /* Radiographic: sólo las condiciones que admiten el área elegida (motivoArea, CON-2069). */
      const todas = fl.area ? CONDICIONES_RX.filter((c) => c.areas.length) : []
      const nombres = fl.area ? todas.filter((c) => !motivoArea(c, fl.area!)).map((c) => c.nombre) : REGION_CONDITIONS.map((c) => c.label)
      const dan = nombres.filter((x) => limpiar(x).includes(f))
      const exacta = dan.find((x) => limpiar(x) === f) ?? (dan.length === 1 ? dan[0] : undefined)
      if (exacta) return elegir(exacta)
      if (dan.length) return { flujo: { ...fl, opciones: dan.slice(0, 4) }, tono: 'listen', respuesta: \`\${Math.min(dan.length, 4)} conditions match · say a number\` }
      const fuera = todas.find((c) => limpiar(c.nombre).includes(f))
      return aviso(fuera ? \`\${fuera.nombre}: \${motivoArea(fuera, fl.area!)}\` : \`No condition matches “\${f}”.\`)
    }
    if (f === 'save') return guardar(s, fl)
    const d = descriptor(f)
    if (!d) return aviso('Say a descriptor, like “Red”, or “Save”.')
    return { flujo: { ...fl, descriptors: { ...fl.descriptors, [d.id]: d.opcion } }, tono: 'listen', respuesta: \`\${d.rotulo}: \${d.opcion} · add more or save\` }
  }

  function enPlaca(s: EstadoVoz, f: string): Cambio {
    const ir = (p: PuntoVoz): Cambio => ({ sel: p.id, zoom: { x: p.x, y: p.y, z: 2.4 }, tono: 'ok', respuesta: \`Finding \${p.n} · \${p.finding.area}\` })
    const pedido = f.match(/^(?:go to |show |select )?finding (.+)$/)
    if (pedido) {
      const p = puntos[(numero(pedido[1]!) ?? 0) - 1]
      return p ? ir(p) : aviso(\`There is no finding \${pedido[1]} on this image.\`)
    }
    if (f === 'next finding' || f === 'previous finding') {
      if (!puntos.length) return aviso('No findings on this image.')
      const i = puntos.findIndex((p) => p.id === s.sel)
      return ir(puntos[(i + (f === 'next finding' ? 1 : i < 0 ? 0 : -1) + puntos.length) % puntos.length]!)
    }
    const imagen = f.match(/^image (.+)$/)
    if (f === 'next image' || f === 'previous image' || imagen) {
      const i = imagen ? (numero(imagen[1]!) ?? 0) - 1 : s.placa + (f === 'next image' ? 1 : -1)
      if (!estudio.placas[i]) return aviso(\`This exam has \${estudio.placas.length} \${estudio.placas.length === 1 ? 'image' : 'images'}.\`)
      return { placa: i, sel: null, zoom: null, tono: 'ok', respuesta: \`Image \${i + 1} of \${estudio.placas.length}\` }
    }
    if (f === 'zoom in' || f === 'zoom out') {
      const z = Number(((s.zoom?.z ?? 1) * (f === 'zoom in' ? 1.5 : 1 / 1.5)).toFixed(2))
      if (z <= 1.05) return { zoom: null, tono: 'ok', respuesta: 'Whole image' }
      return { zoom: { x: s.zoom?.x ?? 50, y: s.zoom?.y ?? 50, z: Math.min(ZOOM_MAX, z) }, tono: 'ok', respuesta: \`Zoom \${Math.round(Math.min(ZOOM_MAX, z) * 100)}%\` }
    }
    if (['fit', 'fit image', 'reset zoom'].includes(f)) return { zoom: null, sel: null, tono: 'ok', respuesta: 'Whole image' }
    if (f === 'add finding') return conEncuentro ? { flujo: { tipo: 'celda' }, sel: null, zoom: null, tono: 'listen', respuesta: 'Where is it? Say a square' } : SIN_ENCUENTRO
    const cambio = cambioEstado(f)
    const estado = cambio && !cambio.accion ? ESTADOS.find((x) => x.toLowerCase() === cambio.pedido) : undefined
    if (!cambio || (!cambio.accion && !estado)) return NO_ENTENDI
    const p = puntos.find((x) => x.id === s.sel)
    if (!p) return aviso('Say “Go to finding” and its number first.')
    if (!conEncuentro) return SIN_ENCUENTRO
    if (!cambio.accion) return aviso(\`Finding \${p.n} can’t be set to \${estado} by voice.\`)
    const antes = p.finding.status
    if (!accionesCondicion(antes).some((a) => a.accion === cambio.accion && !a.motivo)) return aviso(\`\${ACCION_CONDICION[cambio.accion].label} isn’t available for a finding in \${antes}.\`)
    const status = ACCION_CONDICION[cambio.accion].a as FindingStatus
    const poner = (a: FindingStatus) => setFindings((all) => all.map((x) => (x.id === p.id ? { ...x, status: a } : x)))
    poner(status)
    return { ...anotar(() => poner(antes), \`Finding \${p.n} is \${antes} again\`), tono: 'ok', respuesta: \`Finding \${p.n} is now \${status}\` }
  }

  function enChart(s: EstadoVoz, f: string): Cambio {
    const cuantas = (n: number) => \`\${n} \${n === 1 ? 'region' : 'regions'} selected\`
    if (f === 'clear' || f === 'clear selection') return { regiones: [], tono: 'ok', respuesta: 'Selection cleared' }
    if (f === 'show findings') return { verFindings: true, tono: 'ok', respuesta: \`\${delExamen.length} \${delExamen.length === 1 ? 'finding' : 'findings'} in \${s.examen}\` }
    if (f === 'hide findings') return { verFindings: false, tono: 'ok', respuesta: 'Findings hidden' }
    if (f === 'add condition' || f === 'add procedure') {
      const que = f.slice(4)
      /* El mismo aviso de los exámenes (ExamLayout, red.dev). */
      if (!s.regiones.length) return aviso(\`Select at least one area on the chart to add a \${que}.\`)
      if (!conEncuentro) return SIN_ENCUENTRO
      if (que === 'procedure') return aviso('Procedures can’t be added by voice yet.')
      return { flujo: { tipo: 'condicion', regiones: s.regiones, descriptors: {} }, tono: 'listen', respuesta: 'New condition · which one?' }
    }
    const orden = f.match(/^(select|deselect|remove) (.+)$/)
    const dichas = regionesDichas(orden ? orden[2]! : f, regiones)
    if (!dichas) return orden ? aviso(\`There is no region “\${orden[2]}” on this chart.\`) : NO_ENTENDI
    const nuevas = orden && orden[1] !== 'select' ? s.regiones.filter((r) => !dichas.includes(r)) : [...new Set([...s.regiones, ...dichas])]
    return { regiones: nuevas, tono: 'ok', respuesta: cuantas(nuevas.length) }
  }

  function orden(s: EstadoVoz, f: string): Cambio {
    if (f.startsWith('hey confi')) {
      const despertar: Cambio = { despierto: true, tono: 'listen', respuesta: 'Listening' }
      const resto = f.slice('hey confi'.length).trim()
      return resto ? { ...despertar, ...orden({ ...s, ...despertar }, resto) } : despertar
    }
    if (!s.despierto) return {}
    if (f === 'exit voice mode' || f === 'exit') { onSalir(s.examen); return {} }
    if (f === 'stop listening') return { despierto: false, tono: 'idle', respuesta: '' }
    if (f === 'help' || f === 'what can i say') return { tono: 'listen', respuesta: 'You can say' }
    if (f === 'undo') {
      if (!deshacer.current) return aviso('Nothing to undo.')
      const { vuelta, texto } = deshacer.current
      vuelta()
      deshacer.current = null
      return { conDeshacer: false, tono: 'ok', respuesta: \`Undone · \${texto}\` }
    }
    if (s.flujo) return enFlujo(s, f)
    const examen = EXAMENES_VOZ.find((x) => x.toLowerCase() === f.replace(/^(go to|open|show) /, ''))
    if (examen) return { examen, sel: null, zoom: null, regiones: [], verFindings: false, tono: 'listen', respuesta: \`\${examen} exam\` }
    return s.examen === 'Radiographic' ? enPlaca(s, f) : enChart(s, f)
  }

  /** Lo que se dijo, entero: cada orden parte del estado que dejó la anterior. */
  function decir(texto: string) {
    let s = e
    for (const f of frases(texto)) s = { ...s, ...orden(s, f) }
    setE(s)
  }

  /* "Decí lo que ves": lo que se puede decir ahora, según dónde está. */
  function sugerencias(): string[] {
    if (!e.despierto) return []
    const fl = e.flujo
    if (fl?.tipo === 'celda') return ['F4', 'Cancel']
    if (fl?.tipo === 'sub') return ['5', 'Back', 'Cancel']
    if (fl) {
      if (fl.punto && !fl.area) return ['Tooth 19', 'Lower left', 'Cancel']
      if (!fl.condicion) return fl.opciones ? [...fl.opciones.map((_, i) => String(i + 1)), 'Cancel'] : [fl.punto ? 'Periapical lesion' : 'Blister', 'Cancel']
      return ['Red', 'Save', 'Cancel']
    }
    const undo = e.conDeshacer ? ['Undo'] : []
    if (rx) {
      const p = puntos.find((x) => x.id === e.sel)
      const validas = p ? accionesCondicion(p.finding.status).filter((a) => !a.motivo).map((a) => a.accion) : []
      const accion = (['treated', 'monitor', 'refer', 'reactivate'] as const).find((a) => validas.includes(a))
      if (p) return [...undo, ...(accion ? [FRASE_ACCION[accion]!] : []), 'Next finding', 'Fit']
      return [...undo, ...(puntos.length ? [\`Go to finding \${Math.min(3, puntos.length)}\`] : []), ...(estudio.placas.length > 1 ? ['Next image'] : []), 'Zoom in', 'Add finding'].slice(0, 4)
    }
    if (e.regiones.length) return [...undo, 'Add condition', 'Clear']
    return [...undo, \`Select \${(regiones[1] ?? regiones[0])!.nombre.toLowerCase()}\`, e.verFindings ? 'Hide findings' : 'Show findings', 'Radiographic']
  }

  const alternarRegion = (r: string) => setE((s) => ({ ...s, regiones: s.regiones.includes(r) ? s.regiones.filter((x) => x !== r) : [...s.regiones, r] }))
  const dormir = () => setE((s) => ({ ...s, despierto: false, flujo: null, sel: null, zoom: null, regiones: [], tono: 'idle', respuesta: '' }))

  return { e, decir, dormir, alternarRegion, estudio, placa, puntos, delExamen, regiones, tips: sugerencias(), areaDe: (a: AreaRx) => areaElegidaDe(a).chips.join(', ') }
}
`})))()}export{r as n,n as r,i as t};