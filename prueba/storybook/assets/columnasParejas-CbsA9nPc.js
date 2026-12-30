import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type RefObject } from 'react'

/* Tablas parejas (design-reference/design-system.md, 2026-12-02): como una tabla HTML, cada columna mide lo de su
   contenido más largo y lo que sobra se reparte igual entre todas, así no queda un hueco en una sola. */

/** Lo que ocupa el contenido de una celda (texto, íconos, avatares, pills y campos; no la manija de resize ni lo sr-only),
    aunque esté cortado con "…". El avatar cuenta entero, no sus iniciales: si no, el nombre más largo se corta. */
export function anchoContenido(celda: HTMLElement) {
  let izq = Infinity
  let der = -Infinity
  const sumar = (r: DOMRect) => { if (r.width) { izq = Math.min(izq, r.left); der = Math.max(der, r.right) } }
  const fuera = (el: Element | null) => !!el?.closest('[role="separator"], .sr-only')
  const tw = document.createTreeWalker(celda, NodeFilter.SHOW_TEXT)
  for (let n = tw.nextNode(); n; n = tw.nextNode()) {
    if (fuera(n.parentElement) || !n.textContent?.trim()) continue
    const rango = document.createRange()
    rango.selectNodeContents(n)
    for (const r of rango.getClientRects()) sumar(r)
  }
  for (const el of celda.querySelectorAll('svg, img, [data-slot="avatar"], [data-slot="pill"], [data-slot="chip"], [data-slot="campo-celda"], [role="checkbox"], [role="switch"]')) if (!fuera(el)) sumar(el.getBoundingClientRect())
  /* Una fila de chips (\`data-chips\`) cuenta lo que ocupan enteros y en una línea, aunque ahora estén cortados o en dos
     renglones: así la columna crece si hay lugar (Medication y Procedures, clinical-mode.md, 2026-12-22). */
  for (const fila of celda.querySelectorAll<HTMLElement>('[data-chips]')) {
    const hueco = parseFloat(getComputedStyle(fila).columnGap) || 0
    const enteros = [...fila.children].reduce((a, el, i) => {
      const texto = el.querySelector<HTMLElement>('.truncate')
      return a + el.getBoundingClientRect().width + (texto ? texto.scrollWidth - texto.clientWidth : 0) + (i ? hueco : 0)
    }, 0)
    const r = fila.getBoundingClientRect()
    /* 2 px de margen: el reparto redondea y, por una fracción, el "+N" bajaba de renglón. */
    if (enteros) { izq = Math.min(izq, r.left); der = Math.max(der, r.left + enteros + 2) }
  }
  /* Dentro de un panel que entra con escala, lo medido sale más chico y el texto queda cortado: se lleva a tamaño real. */
  const escala = celda.offsetWidth ? celda.getBoundingClientRect().width / celda.offsetWidth : 1
  return der > izq ? Math.ceil((der - izq) / (Math.abs(escala - 1) > 0.02 ? escala : 1)) : 0
}

/* Si la fuente llega después de medir, el texto crece y quedaría cortado: se vuelve a medir. */
function useAlCargarFuentes(volverAMedir: () => void) {
  const ultima = useRef(volverAMedir)
  ultima.current = volverAMedir
  useEffect(() => {
    const f = document.fonts
    if (!f) return
    const r = () => ultima.current()
    f.addEventListener('loadingdone', r)
    void f.ready.then(r)
    return () => f.removeEventListener('loadingdone', r)
  }, [])
}

const iguales = (a: Record<string, number>, b: Record<string, number>) =>
  Object.keys(a).length === Object.keys(b).length && Object.keys(a).every((k) => Math.abs((b[k] ?? -9) - a[k]) <= 1)

/** El contenido más largo de cada \`[data-col]\` dentro de \`raiz\`, medido después de cada render; con \`data-encabezado\`,
    además, el del encabezado solo en \`<col>:enc\`. */
export function useContenidoColumnas(raiz: RefObject<HTMLElement | null>) {
  const [medidas, setMedidas] = useState<Record<string, number>>({})
  const [, setFuentes] = useState(0)
  useAlCargarFuentes(() => setFuentes((n) => n + 1))
  useLayoutEffect(() => {
    if (!raiz.current) return
    const m: Record<string, number> = {}
    for (const el of raiz.current.querySelectorAll<HTMLElement>('[data-col]')) {
      const w = anchoContenido(el)
      m[el.dataset.col!] = Math.max(m[el.dataset.col!] ?? 0, w)
      if (el.hasAttribute('data-encabezado')) m[\`\${el.dataset.col}:enc\`] = w
    }
    if (!iguales(m, medidas)) setMedidas(m)
  })
  return medidas
}

export type ColumnaPareja = {
  /** Ancho mínimo en px. */
  min: number
  /** Si falta lugar, ésta se achica (hasta \`min\`); las demás no. */
  achica?: boolean
}

/** Para tablas armadas con CSS grid, una fila por grid: las filas llevan \`data-fila-pareja\` y la plantilla
    \`grid-cols-[var(--cols,<la de siempre>)]\`, y el contenedor el \`ref\` y el \`style\` que devuelve. Hasta medir, vale la de
    siempre. */
export function useGridParejo(columnas: ColumnaPareja[], gap = 12) {
  /* Ref de callback: dentro de un drawer la tabla aparece en un portal después del efecto del componente. */
  const [nodo, ref] = useState<HTMLDivElement | null>(null)
  const [medidas, setMedidas] = useState<{ ancho: number; contenido: number[] }>({ ancho: 0, contenido: [] })

  const medir = () => {
    const filas = nodo ? [...nodo.querySelectorAll<HTMLElement>('[data-fila-pareja]')].filter((f) => f.offsetParent) : []
    if (!filas.length) return
    /* La más angosta: si el cuerpo scrollea aparte, la barra le come ancho y el encabezado tiene que alinear con él. */
    const ancho = Math.min(...filas.map((f) => { const s = getComputedStyle(f); return f.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight) }))
    const contenido = columnas.map((_, i) => Math.max(0, ...filas.map((f) => (f.children[i] instanceof HTMLElement ? anchoContenido(f.children[i] as HTMLElement) : 0))))
    setMedidas((p) => (Math.abs(p.ancho - ancho) <= 1 && contenido.every((c, i) => Math.abs((p.contenido[i] ?? -9) - c) <= 1) ? p : { ancho, contenido }))
  }
  useLayoutEffect(medir)
  useAlCargarFuentes(medir)
  useLayoutEffect(() => {
    if (!nodo) return
    const ro = new ResizeObserver(() => medir())
    ro.observe(nodo)
    return () => ro.disconnect()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodo])

  const { ancho, contenido } = medidas
  if (!ancho || contenido.length !== columnas.length) return { ref, style: undefined }
  const libre = ancho - gap * (columnas.length - 1)
  const base = columnas.map((c, i) => Math.max(c.min, contenido[i]))
  const sobra = libre - base.reduce((a, b) => a + b, 0)
  let anchos = base.map((b) => b + Math.max(0, sobra) / columnas.length)
  if (sobra < 0) {
    /* Falta lugar: ceden las que se achican, en proporción a lo que les sobra sobre su mínimo. */
    const cede = columnas.map((c, i) => (c.achica ? base[i] - c.min : 0))
    const total = cede.reduce((a, b) => a + b, 0)
    if (total > 0) { const f = Math.min(1, -sobra / total); anchos = base.map((b, i) => b - cede[i] * f) }
  }
  return { ref, style: { '--cols': anchos.map((a) => \`\${Math.floor(a)}px\`).join(' ') } as CSSProperties }
}
`})))()}export{n,i as r,r as t};