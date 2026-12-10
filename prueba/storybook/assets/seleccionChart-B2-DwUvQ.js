import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useState, useSyncExternalStore } from 'react'
import { clearSelection, getOdontogramSummary } from 'react-advanced-odontogram'
import { UNIVERSAL_A_FDI } from './estadoOdontograma'

/* Lo elegido en el chart (Dental assessment y Periodontal) es el "Selected area" de New Procedure y New Condition, como en
   red.dev. Ver design-reference/figma/modulos/clinical-mode.md (2026-11-28, Dental assessment y Periodontal). */

export type GrupoChart = 'mouth' | 'upper' | 'lower' | 'q1' | 'q2' | 'q3' | 'q4' | null
export type AreaElegida = { chips: string[]; piezas: number[]; grupo: GrupoChart }

let grupo: GrupoChart = null
/** La botonera avisa qué eligió (Mouth, una arcada, un cuadrante); un clic en una pieza lo borra. */
const oyentes = new Set<() => void>()
export const marcarGrupo = (g: GrupoChart) => { grupo = g; oyentes.forEach((f) => f()) }
export const useGrupoChart = () => useSyncExternalStore((f) => { oyentes.add(f); return () => { oyentes.delete(f) } }, () => grupo)

const NOMBRE: Record<Exclude<GrupoChart, null>, string> = {
  mouth: 'Mouth', upper: 'Upper arch', lower: 'Lower arch', q1: 'Q1', q2: 'Q2', q3: 'Q3', q4: 'Q4',
}

const universalDe = (fdi: number) => UNIVERSAL_A_FDI.indexOf(fdi) + 1
const rango = (desde: number, hasta: number) => Array.from({ length: hasta - desde + 1 }, (_, i) => desde + i)
/* En la vista periodontal no hay piezas dibujadas: las del grupo salen de su rango Universal. */
const PIEZAS_GRUPO: Record<Exclude<GrupoChart, null>, number[]> = {
  mouth: rango(1, 32), upper: rango(1, 16), lower: rango(17, 32), q1: rango(1, 8), q2: rango(9, 16), q3: rango(17, 24), q4: rango(25, 32),
}

/** Las piezas elegidas (Universal, de menor a mayor) y cómo se muestran en el drawer. */
export function leerArea(): AreaElegida {
  const tiles = document.querySelectorAll<HTMLElement>('.odonto-embed .tooth-tile[aria-selected="true"]')
  const piezas = [...new Set([...tiles].map((t) => universalDe(Number(t.dataset.tooth))).filter((n) => n > 0))].sort((a, b) => a - b)
  if (grupo) return { chips: [NOMBRE[grupo]], piezas: piezas.length ? piezas : PIEZAS_GRUPO[grupo], grupo }
  return { chips: piezas.map(String), piezas, grupo: null }
}

/** Las piezas que el odontograma marca como ausentes, en Universal. */
export function piezasAusentes(): number[] {
  /* "teeth marked missing (2): 3, 14": los números después de los dos puntos. */
  const lista = (getOdontogramSummary().missingList ?? '').split(':')[1] ?? ''
  return [...lista.matchAll(/\\d+/g)].map((m) => Number(m[0]))
}

/** Lo elegido en el chart, al día: mira las piezas de la librería y el grupo de la botonera (barra de selección). */
export function useAreaElegida(raiz: HTMLElement | null): AreaElegida {
  const [area, setArea] = useState<AreaElegida>({ chips: [], piezas: [], grupo: null })
  const g = useGrupoChart()
  useEffect(() => {
    if (!raiz) return
    const leer = () => setArea((antes) => { const a = leerArea(); return JSON.stringify(a) === JSON.stringify(antes) ? antes : a })
    leer()
    const mo = new MutationObserver(leer)
    mo.observe(raiz, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-selected'] })
    return () => mo.disconnect()
  }, [raiz, g])
  return area
}

/** Cómo lo dice la barra: "3 teeth selected" y "Teeth 3, 4, 5"; con un grupo, su nombre. */
export function textoArea(a: AreaElegida): { titulo: string; detalle: string } | null {
  if (!a.grupo && !a.piezas.length) return null
  if (a.grupo) return { titulo: \`\${NOMBRE[a.grupo]} selected\`, detalle: \`\${a.piezas.length} teeth\` }
  return { titulo: \`\${a.piezas.length} \${a.piezas.length === 1 ? 'tooth' : 'teeth'} selected\`, detalle: \`\${a.piezas.length === 1 ? 'Tooth' : 'Teeth'} \${a.piezas.join(', ')}\` }
}

export const limpiarArea = () => { clearSelection(); marcarGrupo(null) }
`})))()}export{r as n,n as r,i as t};