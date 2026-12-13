import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect } from 'react'
import { clearSelection } from 'react-advanced-odontogram'
import { OdontogramEmbed } from '../OdontogramEmbed'
import { SIN_ENCUENTRO_ACCIONES } from '../AvisoEncuentro'
import { findingDeCondicion } from '../ExamLayout'
import { CONDICIONES, motivoCondicion } from '../dental/condiciones'
import { fdiDe } from '../dental/estadoOdontograma'
import { NOMBRE_GRUPO, PIEZAS_GRUPO, piezasAusentes, textoArea, type AreaElegida, type GrupoChart } from '../dental/seleccionChart'
import { numero } from './comandos'
import { aviso, dictarCondicion, hecho, pide, type ContextoVoz, type ModuloVoz, type NuevaCondicion, type Respuesta } from './modulos'
import { ALTO_DOCK, ARRIBA, ChartAjustado } from './piezas'

/* Dental assessment por voz: se eligen piezas, arcadas o cuadrantes diciéndolos (la botonera del examen) y New Condition
   sigue los pasos del drawer, validada contra las piezas ausentes. Ver clinical-mode.md (2026-12-13). */

export type EstadoDental = { piezas: number[]; grupo: GrupoChart; flujo: NuevaCondicion | null; ausentes: number[] }

const GRUPOS: [RegExp, Exclude<GrupoChart, null>][] = [
  [/^(upper arch|upper|maxillary)$/, 'upper'], [/^(lower arch|lower|mandibular)$/, 'lower'], [/^(mouth|all teeth|entire mouth|whole mouth)$/, 'mouth'],
  [/^(upper right|quadrant (1|one)|q1)$/, 'q1'], [/^(upper left|quadrant (2|two)|q2)$/, 'q2'], [/^(lower left|quadrant (3|three)|q3)$/, 'q3'], [/^(lower right|quadrant (4|four)|q4)$/, 'q4'],
]

/** "19", "three and four", "3 4 5" o "3 to 6": piezas en Universal, o null si algo no es una pieza. */
export function piezasDichas(t: string): number[] | null {
  const rango = t.match(/^(.+) (?:to|through) (.+)$/)
  const a = rango ? numero(rango[1]!) : null, b = rango ? numero(rango[2]!) : null
  const lista = rango
    ? (a && b && a <= b ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : [null])
    : (t.includes(' and ') ? t.split(' and ') : /^[\\d ]+$/.test(t) ? t.split(' ') : [t]).map((x) => numero(x.trim()))
  return lista.every((n): n is number => !!n && n <= 32) ? [...new Set(lista)].sort((x, y) => x - y) : null
}

/** Lo elegido, en el chart de la librería: como la botonera, con un clic por pieza. */
export function mostrarPiezas(piezas: number[]) {
  clearSelection()
  piezas.forEach((n, i) => document.querySelector<HTMLElement>(\`.odonto-embed .tooth-tile[data-tooth="\${fdiDe(n)}"]\`)
    ?.dispatchEvent(new MouseEvent('click', { bubbles: true, metaKey: i > 0, ctrlKey: i > 0 })))
}

const areaDe = (piezas: number[], grupo: GrupoChart): AreaElegida => ({ chips: grupo ? [NOMBRE_GRUPO[grupo]] : piezas.map(String), piezas, grupo })

/** New Condition de Dental assessment y Periodontal, dicha: devuelve el flujo que sigue (null al guardar o cancelar). */
export function condicionDental(fl: NuevaCondicion, f: string, c: ContextoVoz, area: AreaElegida, ausentes: number[]): Respuesta & { fl: NuevaCondicion | null } {
  if (f === 'cancel') return { ...hecho('Cancelled'), fl: null }
  const lista = CONDICIONES[c.examen as keyof typeof CONDICIONES]
  const r = dictarCondicion(fl, f, lista.map((x) => x.nombre), (nombre) => motivoCondicion(lista.find((x) => x.nombre === nombre)!, area, ausentes))
  if (r !== 'save') return 'aviso' in r ? { ...aviso(r.aviso), fl } : { ...pide(r.respuesta), fl: r.fl }
  const nuevo = findingDeCondicion({ condicion: lista.find((x) => x.nombre === fl.condicion)!, chips: area.chips, piezas: area.piezas, descriptors: fl.descriptors }, area.grupo, c.examen)
  c.setFindings((l) => [nuevo, ...l])
  c.anotar(\`\${fl.condicion} removed\`, () => c.setFindings((l) => l.filter((x) => x.id !== nuevo.id)))
  return { ...hecho(\`Saved · \${nuevo.area} · \${fl.condicion}\`), fl: null }
}

/** "Add condition" sobre lo elegido: sin encuentro no se carga nada, igual que en el examen. */
export function abrirCondicion(c: ContextoVoz, area: AreaElegida): Respuesta & { fl: NuevaCondicion | null } {
  if (!c.conEncuentro) return { ...aviso(SIN_ENCUENTRO_ACCIONES), fl: null }
  const lugar = area.grupo ? area.chips : area.piezas.length ? [\`\${area.piezas.length === 1 ? 'Tooth' : 'Teeth'} \${area.piezas.join(', ')}\`] : ['Mouth']
  return { ...pide('New condition · which one?'), fl: { tipo: 'condicion', regiones: lugar, descriptors: {} } }
}

export const DENTAL: ModuloVoz<EstadoDental> = {
  inicial: () => ({ piezas: [], grupo: null, flujo: null, ausentes: [] }),
  info: (s) => { const t = textoArea(areaDe(s.piezas, s.grupo)); return t ? \`\${t.titulo} · \${t.detalle}\` : '' },
  tips(s) {
    if (s.flujo) return !s.flujo.condicion ? (s.flujo.opciones ? [...s.flujo.opciones.map((_, i) => String(i + 1)), 'Cancel'] : ['Dental caries', 'Cancel']) : ['Red', 'Save', 'Cancel']
    return s.piezas.length ? ['Add condition', 'Next tooth', 'Clear'] : ['Tooth 19', 'Upper right', 'Show findings']
  },
  orden(s, f, c) {
    const area = areaDe(s.piezas, s.grupo)
    if (s.flujo) { const { fl, ...r } = condicionDental(s.flujo, f, c, area, s.ausentes); return { ...r, s: { ...s, flujo: fl } } }
    const elegir = (piezas: number[], grupo: GrupoChart = null) => {
      mostrarPiezas(piezas)
      const t = textoArea(areaDe(piezas, grupo))
      return { ...hecho(t ? \`\${t.titulo} · \${t.detalle}\` : 'Selection cleared'), s: { ...s, piezas, grupo } }
    }
    if (f === 'add condition') { const { fl, ...r } = abrirCondicion(c, area); return { ...r, s: { ...s, flujo: fl, ausentes: piezasAusentes() } } }
    if (f === 'add procedure') return aviso('Procedures can’t be added by voice yet.')
    if (f === 'clear' || f === 'clear selection') return elegir([])
    if (f === 'next tooth' || f === 'previous tooth') {
      /* Como las flechas de la botonera: desde la última o la primera elegida; sin ninguna, la 1. */
      const desde = s.piezas.length ? (f === 'next tooth' ? s.piezas[s.piezas.length - 1]! + 1 : s.piezas[0]! - 1) : 1
      return elegir([Math.min(32, Math.max(1, desde))])
    }
    const sin = f.replace(/^select /, '')
    const grupo = GRUPOS.find(([re]) => re.test(sin))?.[1]
    if (grupo) return elegir(PIEZAS_GRUPO[grupo], grupo)
    const pedido = sin.match(/^(?:(add|and|also|deselect|remove) )?(?:(tooth|teeth) )?(.+)$/)
    const dichas = pedido && (pedido[1] || pedido[2]) ? piezasDichas(pedido[3]!) : null
    if (!dichas) return null
    if (!pedido![1]) return elegir(dichas)
    const quita = pedido![1] === 'deselect' || pedido![1] === 'remove'
    return elegir(quita ? s.piezas.filter((p) => !dichas.includes(p)) : [...new Set([...s.piezas, ...dichas])].sort((x, y) => x - y))
  },
}

/* El Dental chart del examen, ampliado: la librería no admite dos montadas, así que la pantalla de atrás no se dibuja
   mientras tanto (ClinicalMode). */
export function EscenaDental({ W, H }: { W: number; H: number }) {
  const alto = H - ARRIBA - ALTO_DOCK - 16
  /* Arranca sin nada elegido: la selección de la librería sobrevive al examen de atrás. */
  useEffect(() => { clearSelection() }, [])
  return (
    <div data-voz-chart className="absolute inset-x-0 flex items-center justify-center" style={{ top: ARRIBA, height: alto }}>
      <ChartAjustado ancho={1180} maxW={W - 96} maxH={alto} tope={1.6}><OdontogramEmbed vista="odontogram" controlesAbiertos={false} onCerrarControles={() => {}} /></ChartAjustado>
    </div>
  )
}
`})))()}export{r as n,n as r,i as t};