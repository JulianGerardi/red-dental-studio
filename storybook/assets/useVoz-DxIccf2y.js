import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useRef, useState } from 'react'
import { ESTUDIOS_RX } from '@/data/clinical-mode'
import { HOY, PROFESIONAL_SESION, esDelExamen, useFindingsPaciente } from '../ExamLayout'
import { NOMBRE_ESTADO, estadoEncuentro, setEstadoEncuentro } from '@/lib/encuentro'
import { useConEncuentro } from '../AvisoEncuentro'
import { avisoEstado } from '../ClinicalTopBar'
import { ACCION_CONDICION, accionesCondicion } from '../accionesCondicion'
import { CONDICIONES_RX } from '../dental/condiciones'
import { areaElegidaDe, motivoArea, tratamientoDe, type AreaRx } from '../dental/AreaRadiografia'
import { REGION_CONDITIONS, type Finding, type FindingStatus } from '../dental/data'
import { textoDescriptores } from '../dental/DescriptorFields'
import {
  COLUMNAS, EXAMENES_VOZ, FILAS, FRASE_ACCION, REGIONES_VOZ, areaRx, cambioEstado, celda, cual, examenDicho, frases, limpiar, numero, regionesDichas, enLetras, sinRelleno,
  type ExamenVoz,
} from './comandos'
import { dictarCondicion, type ContextoVoz, type ModuloVoz, type NuevaCondicion, type TonoVoz } from './modulos'
import { VITALS } from './vozVitals'
import { CONDICIONES_VOZ } from './vozCondiciones'
import { DENTAL } from './vozDental'
import { PERIO } from './vozPerio'

/* El estado del modo voz y lo que hace cada orden sobre los findings del paciente, con las mismas reglas que los
   exámenes (encuentro en curso, estados válidos, área de la condición). Ver clinical-mode.md (2026-12-12). */

/* Los exámenes que no son la placa ni un gráfico de regiones: cada uno con su módulo (modulos.ts, 2026-12-13). */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const MODULOS: Partial<Record<ExamenVoz, ModuloVoz<any>>> = { Vitals: VITALS, ROS: CONDICIONES_VOZ, Physical: CONDICIONES_VOZ, 'Dental assessment': DENTAL, Periodontal: PERIO }
/* Los que listan sus findings con "Show findings": en Vitals no hay y en ROS y Physical ya son la pantalla. */
const CON_LISTA: ExamenVoz[] = ['Extraoral', 'Intraoral', 'Dental assessment', 'Periodontal']
export type { NuevaCondicion, TonoVoz }
export type FlujoVoz = { tipo: 'celda' } | { tipo: 'sub'; col: number; fila: number } | NuevaCondicion | null
export type EstadoVoz = {
  /** Escucha desde que se entra; sólo se pausa con "Stop listening" (clinical-mode.md, 2026-12-12). */
  pausado: boolean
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
  /** El estado del módulo del examen, si tiene uno. */
  mod: unknown
}
export type PuntoVoz = { id: string; n: number; x: number; y: number; finding: Finding }
type Cambio = Partial<EstadoVoz>

/* Escuchando. También es la respuesta a lo que no es una orden: en la consulta se habla de otras cosas. */
const ESCUCHA = { tono: 'listen', respuesta: 'You can say' } as const satisfies Cambio
/* En vivo: "Start encounter. Save" dicho de corrido tiene que ver el encuentro ya empezado. */
const hayEncuentro = () => estadoEncuentro() === 'enCurso'
/* Corto y con la salida: el aviso de la app no entra en la barra y no dice cómo seguir (clinical-mode.md, 2026-12-14, video). */
const SIN_ENCUENTRO: Cambio = { tono: 'warn', respuesta: 'No active encounter · say “Start encounter”' }
/* "Add finding" y "Add condition" son lo mismo en cualquier examen; "at finding" es como lo escribe el navegador con acento. */
const AGREGAR = ['add finding', 'add condition', 'new finding', 'new condition', 'add findings', 'at finding', 'at findings']
const aviso = (respuesta: string): Cambio => ({ tono: 'warn', respuesta })
const ZOOM_MAX = 4
/* Las órdenes de cada pantalla, para reconocerlas por sonido (clinical-mode.md, 2026-12-14, reconocimiento por sonido). */
const SIEMPRE = ['undo', 'exit voice mode', 'stop listening', 'start listening', 'start encounter', 'resume encounter']
const DE_PLACA = ['next image', 'previous image', 'next finding', 'previous finding', 'zoom in', 'zoom out', 'fit image', 'reset zoom', 'show all', ...AGREGAR]
/* En singular también: por sonido "hide finding" y "add finding" son iguales, y lo ambiguo no se adivina. */
const DE_LISTA = ['show findings', 'hide findings', 'show finding', 'hide finding']
const DE_CHART = [...AGREGAR, 'clear selection']
const DE_ESTADO = Object.values(FRASE_ACCION).map((x) => x.toLowerCase())
const EXAMENES = EXAMENES_VOZ.map((x) => x.toLowerCase())
const ESTADOS: FindingStatus[] = ['Active', 'Monitoring', 'In treatment', 'Treated', 'Externally treated', 'No treatment needed', 'Patient declined', 'Clinic declined', 'Discarded', 'Referred']

export function useVoz(examenInicial: ExamenVoz, onSalir: (examen: ExamenVoz) => void) {
  const { findings, setFindings } = useFindingsPaciente()
  const conEncuentro = useConEncuentro()
  /* El estudio más reciente; los que se suben en la sesión viven en el panel de Radiographic (pendiente en el .md). */
  const estudio = ESTUDIOS_RX[0]!
  const [e, setE] = useState<EstadoVoz>({
    pausado: false, examen: examenInicial, placa: 0, sel: null, zoom: null, flujo: null, regiones: [], verFindings: false,
    ...ESCUCHA, conDeshacer: false, mod: MODULOS[examenInicial]?.inicial(),
  })
  const deshacer = useRef<{ vuelta: () => unknown; texto: string; modulo?: boolean } | null>(null)

  const rx = e.examen === 'Radiographic'
  const placa = estudio.placas[e.placa]?.id ?? ''
  const puntos: PuntoVoz[] = findings.filter((f) => f.radiografia?.placa === placa)
    .map((f, i) => ({ id: f.id, n: i + 1, x: f.radiografia!.x, y: f.radiografia!.y, finding: f }))
  const delExamen = findings.filter((f) => esDelExamen(f, e.examen))
  const regiones = REGIONES_VOZ[e.examen as 'Intraoral' | 'Extraoral'] ?? []
  const contexto = (examen: ExamenVoz): ContextoVoz => ({
    examen, conEncuentro: hayEncuentro(), findings, setFindings, anotar: (texto, vuelta) => { deshacer.current = { vuelta, texto, modulo: true } }, olvidar: () => { deshacer.current = null },
  })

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

  /** Lo que se puede decir en este momento. */
  function ordenesDe(s: EstadoVoz): string[] {
    const fl = s.flujo
    if (fl) return [...SIEMPRE, 'cancel', ...(fl.tipo === 'sub' || (fl.tipo === 'condicion' && fl.area && !fl.condicion) ? ['back'] : []), ...(fl.tipo === 'condicion' && fl.condicion ? ['save'] : [])]
    const lista = CON_LISTA.includes(s.examen) ? DE_LISTA : []
    if (s.examen !== 'Radiographic') return [...SIEMPRE, ...EXAMENES, ...lista, ...(MODULOS[s.examen] ? [] : DE_CHART)]
    return [...SIEMPRE, ...EXAMENES, ...DE_PLACA, ...DE_ESTADO, ...puntos.map((p) => \`go to finding \${enLetras(p.n)}\`), ...puntos.map((p) => limpiar(p.finding.area)), ...estudio.placas.map((_, i) => \`image \${enLetras(i + 1)}\`)]
  }

  function enFlujo(s: EstadoVoz, f: string, aprox: boolean): Cambio {
    const fl = s.flujo!
    if (f === 'cancel') return { flujo: null, zoom: null, tono: 'ok', respuesta: fl.tipo === 'condicion' && fl.punto ? 'The mark was removed.' : 'Cancelled' }
    if (fl.tipo === 'celda') {
      const c = celda(f, aprox)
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
      const area = areaRx(f, aprox)
      /* La respuesta dice el área que se entendió: con acento puede no ser la dicha. */
      return area ? { flujo: { ...fl, area }, tono: 'listen', respuesta: \`\${areaElegidaDe(area).chips.join(', ')} · which condition?\` } : aviso('Say the area, like “Tooth 19” or “Lower left”.')
    }
    /* Antes de la condición, el área se corrige diciéndola de nuevo, o con "Back" (clinical-mode.md, 2026-12-14). */
    if (fl.punto && fl.area && !fl.condicion && !fl.opciones) {
      if (f === 'back') return { flujo: { ...fl, area: undefined }, tono: 'listen', respuesta: 'Which area?' }
      const otra = areaRx(f, false)
      if (otra) return { flujo: { ...fl, area: otra }, tono: 'listen', respuesta: \`\${areaElegidaDe(otra).chips.join(', ')} · which condition?\` }
    }
    /* Radiographic: sólo las condiciones que admiten el área elegida (motivoArea, CON-2069). */
    const todas = fl.area ? CONDICIONES_RX.filter((c) => c.areas.length) : []
    const nombres = fl.area ? todas.filter((c) => !motivoArea(c, fl.area!)).map((c) => c.nombre) : REGION_CONDITIONS.map((c) => c.label)
    const r = dictarCondicion(fl, f, nombres, undefined, aprox)
    if (r === 'save') return guardar(s, fl)
    if ('fl' in r) return { flujo: r.fl, tono: 'listen', respuesta: r.respuesta }
    const fuera = fl.condicion ? undefined : todas.find((c) => limpiar(c.nombre).includes(f))
    return aviso(fuera ? \`\${fuera.nombre}: \${motivoArea(fuera, fl.area!)}\` : r.aviso)
  }

  function enPlaca(s: EstadoVoz, f: string, aprox: boolean): Cambio {
    const ir = (p: PuntoVoz): Cambio => ({ sel: p.id, zoom: { x: p.x, y: p.y, z: 2.4 }, tono: 'ok', respuesta: \`Finding \${p.n} · \${p.finding.area}\` })
    const pedido = f.match(/^(?:go to |show |select )?finding (?:number )?(.+)$/)
    if (pedido) {
      const n = numero(pedido[1]!)
      const p = puntos[(n ?? 0) - 1]
      return p ? ir(p) : aviso(\`There is no finding \${n ?? pedido[1]} on this image.\`)
    }
    /* "Tooth 30", o el lugar del finding ("maxillary sinus"): va al finding de ese diente (clinical-mode.md, 2026-12-14). */
    const lugar = f.replace(/^(?:go to |show |select )/, ''), area = areaRx(lugar, aprox, false)
    const enLugar = puntos.find((x) => (area?.dientes.length ? x.finding.tooth === Number(area.dientes[0]) : limpiar(x.finding.area) === lugar))
    if (enLugar) return ir(enLugar)
    if (/^(?:tooth|teeth|toot|tuth) /.test(lugar)) return aviso(\`There is no finding on \${area?.dientes.length ? \`tooth \${area.dientes[0]}\` : lugar} on this image.\`)
    if (f === 'next finding' || f === 'previous finding') {
      if (!puntos.length) return aviso('No findings on this image.')
      const i = puntos.findIndex((p) => p.id === s.sel)
      return ir(puntos[(i + (f === 'next finding' ? 1 : i < 0 ? 0 : -1) + puntos.length) % puntos.length]!)
    }
    const imagen = f.match(/^(?:go to |show )?image (?:number )?(.+)$/)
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
    if (['fit', 'fit image', 'reset zoom', 'show all', 'all findings', 'show all findings'].includes(f)) return { zoom: null, sel: null, tono: 'ok', respuesta: 'Whole image' }
    if (AGREGAR.includes(f)) return hayEncuentro() ? { flujo: { tipo: 'celda' }, sel: null, zoom: null, tono: 'listen', respuesta: 'Where is it? Say a square' } : SIN_ENCUENTRO
    const cambio = cambioEstado(f)
    const estado = cambio && !cambio.accion ? ESTADOS.find((x) => x.toLowerCase() === cambio.pedido) : undefined
    if (!cambio || (!cambio.accion && !estado)) return ESCUCHA
    const p = puntos.find((x) => x.id === s.sel)
    if (!p) return aviso('Say “Go to finding” and its number first.')
    if (!hayEncuentro()) return SIN_ENCUENTRO
    if (!cambio.accion) return aviso(\`Finding \${p.n} can’t be set to \${estado} by voice.\`)
    const antes = p.finding.status
    if (!accionesCondicion(antes).some((a) => a.accion === cambio.accion && !a.motivo)) return aviso(\`\${ACCION_CONDICION[cambio.accion].label} isn’t available for a finding in \${antes}.\`)
    const status = ACCION_CONDICION[cambio.accion].a as FindingStatus
    const poner = (a: FindingStatus) => setFindings((all) => all.map((x) => (x.id === p.id ? { ...x, status: a } : x)))
    poner(status)
    return { ...anotar(() => poner(antes), \`Finding \${p.n} is \${antes} again\`), tono: 'ok', respuesta: \`Finding \${p.n} is now \${status}\` }
  }

  function enChart(s: EstadoVoz, f: string, aprox: boolean): Cambio {
    const cuantas = (n: number) => \`\${n} \${n === 1 ? 'region' : 'regions'} selected\`
    if (f === 'clear' || f === 'clear selection') return { regiones: [], tono: 'ok', respuesta: 'Selection cleared' }
    if (AGREGAR.includes(f) || f === 'add procedure') {
      const que = f === 'add procedure' ? 'procedure' : 'condition'
      /* El mismo aviso de los exámenes (ExamLayout, red.dev). */
      if (!s.regiones.length) return aviso(\`Select at least one area on the chart to add a \${que}.\`)
      if (!hayEncuentro()) return SIN_ENCUENTRO
      if (que === 'procedure') return aviso('Procedures can’t be added by voice yet.')
      return { flujo: { tipo: 'condicion', regiones: s.regiones, descriptors: {} }, tono: 'listen', respuesta: 'New condition · which one?' }
    }
    const orden = f.match(/^(select|deselect|remove) (.+)$/)
    const dichas = regionesDichas(orden ? orden[2]! : f, regiones, aprox)
    if (!dichas) return orden ? aviso(\`There is no region “\${orden[2]}” on this chart.\`) : ESCUCHA
    const nuevas = orden && orden[1] !== 'select' ? s.regiones.filter((r) => !dichas.includes(r)) : [...new Set([...s.regiones, ...dichas])]
    return { regiones: nuevas, tono: 'ok', respuesta: cuantas(nuevas.length) }
  }

  /** \`aprox\`: lo oído se toma también por cómo suena, contra lo que se puede decir en ese momento. */
  function orden(s: EstadoVoz, dicho: string, aprox: boolean): Cambio {
    const limpio = sinRelleno(dicho)
    const f = aprox ? cual(limpio, ordenesDe(s)) ?? limpio : limpio
    if (s.pausado) return f === 'start listening' || f === 'resume' ? { pausado: false, ...ESCUCHA } : {}
    if (f === 'exit voice mode' || f === 'exit') { onSalir(s.examen); return {} }
    if (f === 'stop listening') return { pausado: true, tono: 'idle', respuesta: '' }
    if (f === 'help' || f === 'what can i say') return ESCUCHA
    /* El encuentro también se arranca hablando, con el aviso del botón de la cabecera. */
    if (f === 'start encounter' || f === 'resume encounter') {
      const estado = estadoEncuentro()
      if (estado === 'enCurso') return aviso('The encounter is already in progress.')
      if (estado !== 'sinEmpezar' && estado !== 'enPausa') return aviso('There is no encounter to start for this patient.')
      setEstadoEncuentro('enCurso')
      return { tono: 'ok', respuesta: avisoEstado(NOMBRE_ESTADO.enCurso) }
    }
    if (f === 'undo') {
      if (!deshacer.current) return aviso('Nothing to undo.')
      const { vuelta, texto, modulo } = deshacer.current
      const vuelve = vuelta()
      deshacer.current = null
      return { ...(modulo && vuelve !== undefined ? { mod: vuelve } : {}), conDeshacer: false, tono: 'ok', respuesta: \`Undone · \${texto}\` }
    }
    if (s.flujo) return enFlujo(s, f, aprox)
    const m = MODULOS[s.examen]
    /* Con New Condition a medio cargar no se cambia de examen: primero Save o Cancel. */
    const examen = (s.mod as { flujo?: unknown } | undefined)?.flujo ? undefined : examenDicho(f)
    if (examen) return { examen, sel: null, zoom: null, regiones: [], verFindings: false, mod: MODULOS[examen]?.inicial(), tono: 'listen', respuesta: \`\${examen} exam\` }
    if (CON_LISTA.includes(s.examen)) {
      if (f === 'show findings' || f === 'show finding') return { verFindings: true, tono: 'ok', respuesta: \`\${delExamen.length} \${delExamen.length === 1 ? 'finding' : 'findings'} in \${s.examen}\` }
      if (f === 'hide findings' || f === 'hide finding') return { verFindings: false, tono: 'ok', respuesta: 'Findings hidden' }
    }
    if (m) {
      const r = m.orden(s.mod, f, contexto(s.examen))
      return r ? { mod: r.s ?? s.mod, tono: r.tono, respuesta: r.respuesta, conDeshacer: !!deshacer.current } : ESCUCHA
    }
    return s.examen === 'Radiographic' ? enPlaca(s, f, aprox) : enChart(s, f, aprox)
  }

  /** Lo que se dijo, entero: cada orden parte del estado que dejó la anterior. \`otras\`: lo que el navegador dudó haber oído. */
  /** Devuelve lo que se entendió como orden ('' si nada): la charla con el paciente no queda escrita en la pantalla. */
  function decir(texto: string, otras: string[] = []) {
    const opciones = [...new Map([texto, ...otras].map((t) => [frases(t).join('|'), t])).values()]
    /* Si lo primero que se entiende es un aviso, antes se prueba otra versión de lo oído: un aviso no cambia nada. */
    const correr = (t: string, probar: boolean, aprox: boolean) => {
      let s = e, hubo = false, todas = true
      const es = (c: Cambio) => c !== ESCUCHA && Object.keys(c).length > 0
      for (const f of frases(t)) {
        /* Cada orden de la frase, primero tal cual y después por sonido. */
        let c = orden(s, f, false)
        if (aprox && !es(c)) c = orden(s, f, true)
        if (probar && es(c) && !hubo && c.tono === 'warn') return null
        hubo ||= es(c); todas &&= es(c)
        s = { ...s, ...c }
      }
      return { s, hubo, todas, t }
    }
    /* Primero tal cual se oyó, en todas sus versiones; recién después, por cómo suena. */
    let conAviso: { t: string; aprox: boolean } | undefined, r: ReturnType<typeof correr> = null
    buscar: for (const aprox of [false, true]) for (const t of opciones) {
      r = correr(t, true, aprox)
      /* Tal cual, tienen que entenderse todas las órdenes de la frase: si falta una, se prueba por sonido. */
      if (aprox ? r?.hubo : r?.todas) break buscar
      if (!r) conAviso ??= { t, aprox }
    }
    if (!r?.hubo) r = correr(conAviso?.t ?? texto, false, conAviso?.aprox ?? false)!
    /* Dos a cuatro palabras que no se entendieron: parece una orden, se avisa qué se oyó (más largo es charla). */
    const palabras = limpiar(texto).split(' ').length
    if (!r.hubo && !e.pausado && palabras >= 2 && palabras <= 4) r = { ...r, s: { ...r.s, ...aviso(\`Didn’t catch “\${texto}” · say it again\`) } }
    setE(r.s)
    return r.hubo ? r.t : ''
  }

  /* "Decí lo que ves": lo que se puede decir ahora, según dónde está. */
  function sugerencias(): string[] {
    if (e.pausado) return []
    const fl = e.flujo
    if (fl?.tipo === 'celda') return ['F4', 'Cancel']
    if (fl?.tipo === 'sub') return ['5', 'Back', 'Cancel']
    if (fl) {
      if (fl.punto && !fl.area) return ['Tooth 19', 'Lower left', 'Cancel']
      if (!fl.condicion) return fl.opciones ? [...fl.opciones.map((_, i) => String(i + 1)), 'Cancel'] : [fl.punto ? 'Periapical lesion' : 'Blister', 'Cancel']
      return ['Red', 'Save', 'Cancel']
    }
    /* Recién avisado de que falta el encuentro: lo primero que se ofrece es empezarlo. */
    const undo = [...(!conEncuentro && /encounter/.test(e.respuesta) && e.tono === 'warn' ? ['Start encounter'] : []), ...(e.conDeshacer ? ['Undo'] : [])]
    const m = MODULOS[e.examen]
    if (m) return [...((e.mod as { flujo?: unknown })?.flujo ? [] : undo), ...m.tips(e.mod, contexto(e.examen))].slice(0, 4)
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

  return {
    e, decir, alternarRegion, estudio, placa, puntos, delExamen, regiones, findings, tips: sugerencias(), areaDe: (a: AreaRx) => areaElegidaDe(a).chips.join(', '),
    conLista: CON_LISTA.includes(e.examen), info: MODULOS[e.examen]?.info?.(e.mod, contexto(e.examen)) ?? '',
  }
}
`})))()}export{r as n,n as r,i as t};