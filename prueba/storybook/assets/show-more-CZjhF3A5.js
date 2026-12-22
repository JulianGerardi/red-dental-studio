import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

/* Lista larga dentro de una card: una caja del alto de los primeros \`limit\` ítems, con el resto adentro de un scroll y un
   degradé abajo que avisa que hay más. Sin botón "Show N more" (Julián, 2026-12-03): ver design-reference/figma/README.md,
   "Regla: listas largas con scroll interno". */

/* Lo que asoma de la fila siguiente, bajo el degradé de 32px. */
export const ASOMA = 24

export function ShowMore({
  total, limit, llenarAlto, filas, cargarAlScroll, alPie, acordeon, label = 'items', fade = 'from-surface', className, children,
}: {
  /** Cuántos ítems hay en total. */
  total: number
  /** Cuántos entran en la caja antes de scrollear. Con \`llenarAlto\`, es sólo el valor inicial hasta medir. */
  limit: number
  /** La caja toma el alto que le da su panel (\`flex-1\` o un alto fijo) y se mide cuántas filas entran (patients.md,
      2026-10-19). Sin \`filas\`, \`children\` devuelve las filas sueltas, no un \`<ul>\` que las envuelva. */
  llenarAlto?: boolean
  /** Filas dentro de grupos o de una lista (\`:scope > ul > li\`): selector de la fila. Sin esto, cada hijo es una fila. */
  filas?: string
  /** Con \`llenarAlto\`: al acercarse al final del scroll suma otra tanda de ítems, hasta mostrarlos todos (Pending Task,
      Julián 2026-10-28). */
  cargarAlScroll?: boolean
  /** La caja se estira hasta el pie del panel: columnas que comparten fila (Dashboard) terminan parejas. */
  alPie?: boolean
  /** Filas que se despliegan (las salas del Dashboard): la caja mide con las filas cerradas (el primer hijo de cada fila es
      su cabecera) y lo abierto se recorre adentro, sin estirar la página, también con el filtro puesto. */
  acordeon?: boolean
  /** Nombre de lo que se lista, para el lector de pantalla ("appointments"). */
  label?: string
  /** Color del fondo de abajo, para el degradé que avisa que hay más: el de la card (blanco) o el de la página. */
  fade?: string
  /** Clases de la lista: grilla, columna con gap… */
  className?: string
  /** Dibuja los primeros \`cuantos\` ítems. */
  children: (cuantos: number) => ReactNode
}) {
  const [alFinal, setAlFinal] = useState(false)
  /* Sólo con \`cargarAlScroll\`: cuántos ítems sumó el scroll hasta ahora. null = todavía la primera tanda. */
  const [visiblesScroll, setVisiblesScroll] = useState<number | null>(null)
  /* Alto de la caja: hasta el pie de la fila número \`limit\`. null hasta medir. */
  const [altoTope, setAltoTope] = useState<number | null>(null)
  const ref = useRef<HTMLDivElement>(null)
  const contenidoRef = useRef<HTMLDivElement>(null)
  const [limiteMedido, setLimiteMedido] = useState<number | null>(null)
  const topeLista = useRef<{ columnas: number; total: number; alto: number } | null>(null)
  const limiteEfectivo = llenarAlto ? (limiteMedido ?? limit) : limit
  /* acordeon: con pocas filas también hay scroll si lo abierto no entra en la caja. */
  const [desborda, setDesborda] = useState(false)
  const scroll = total > limiteEfectivo || (!!acordeon && desborda)
  /* Arranca con dos tandas: con una sola, si entra justa en la caja no asoma nada para scrollear. */
  const mostrando = cargarAlScroll ? Math.min(visiblesScroll ?? limiteEfectivo * 2, total) : total

  const filasDe = (contenido: HTMLElement) =>
    [...(filas ? contenido.querySelectorAll<HTMLElement>(filas) : (contenido.children as HTMLCollectionOf<HTMLElement>))]

  /* Cambió el filtro (otro total): la próxima tanda vuelve a arrancar en \`limiteEfectivo\`. */
  useLayoutEffect(() => {
    if (cargarAlScroll) setVisiblesScroll(null)
  }, [cargarAlScroll, total])

  /* llenarAlto: cuántas filas enteras entran en el alto que le dan a la caja. */
  useLayoutEffect(() => {
    if (!llenarAlto) return
    const caja = ref.current
    const contenido = contenidoRef.current
    if (!caja || !contenido) return
    const medir = () => {
      const dibujadas = filasDe(contenido)
      if (!dibujadas.length) return
      /* La más alta: si unas filas envuelven a más renglones que otras, ninguna queda cortada. */
      const altoFila = Math.max(...dibujadas.map((f) => f.offsetHeight))
      if (!altoFila) return
      const estilo = getComputedStyle(caja)
      const aire = (parseFloat(estilo.paddingTop) || 0) + (parseFloat(estilo.paddingBottom) || 0)
      const alrededor = filas ? contenido.offsetHeight - dibujadas.reduce((a, f) => a + f.offsetHeight, 0) : 0
      const gap = filas ? 0 : parseFloat(getComputedStyle(contenido).rowGap || '0') || 0
      const cuantas = Math.max(1, Math.floor((caja.clientHeight - aire - alrededor + gap) / (altoFila + gap)))
      setLimiteMedido((previo) => (previo === cuantas ? previo : cuantas))
    }
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(caja)
    return () => ro.disconnect()
  }, [llenarAlto, filas, total])

  /* cargarAlScroll: con filas de distinto alto, dos tandas pueden no llenar la caja; suma otra hasta que asome algo. */
  useLayoutEffect(() => {
    const [caja, contenido] = [ref.current, contenidoRef.current]
    if (!llenarAlto || !cargarAlScroll || mostrando >= total || !caja?.clientHeight || !contenido) return
    if (contenido.offsetHeight < caja.clientHeight + ASOMA) setVisiblesScroll(Math.min(mostrando + limiteEfectivo, total))
  }, [llenarAlto, cargarAlScroll, mostrando, total, limiteEfectivo])

  /* Sin llenarAlto: la caja mide \`limit\` filas y asoma el borde de la siguiente bajo el degradé, para que se vea que
     hay más. Se vuelve a medir si cambia el ancho. */
  useLayoutEffect(() => {
    const caja = ref.current
    const contenido = contenidoRef.current
    if (llenarAlto || !(scroll || acordeon) || !caja || !contenido) return
    const medir = () => {
      const estilo = getComputedStyle(caja)
      const aire = (parseFloat(estilo.paddingTop) || 0) + (parseFloat(estilo.paddingBottom) || 0)
      if (acordeon) {
        setDesborda(contenido.offsetHeight + aire > caja.clientHeight + 1)
        setAlFinal(caja.scrollTop + caja.clientHeight >= caja.scrollHeight - 4)
        const dibujadas = filasDe(contenido)
        if (!dibujadas.length) return
        const grilla = getComputedStyle(contenido)
        const columnas = grilla.gridTemplateColumns.split(' ').length || 1
        const gap = parseFloat(grilla.rowGap) || 0
        const cerrada = (f: HTMLElement) =>
          ((f.firstElementChild as HTMLElement | null)?.offsetHeight ?? f.offsetHeight) + f.offsetHeight - f.clientHeight
        /* Las primeras \`limit\` filas cerradas, por renglón de la grilla (el más alto de cada uno), y lo que asoma. */
        let alto = ASOMA + aire
        for (let i = 0; i < Math.floor(limit / columnas); i++) {
          const renglon = dibujadas.slice(i * columnas, (i + 1) * columnas)
          alto += (renglon.length ? Math.max(...renglon.map(cerrada)) : Math.max(...dibujadas.map(cerrada))) + gap
        }
        /* Con filtro vale el tope que se midió con la lista más larga, y la caja crece con lo abierto hasta ahí. */
        const previo = topeLista.current
        if (!previo || previo.columnas !== columnas || total >= previo.total) topeLista.current = { columnas, total, alto }
        else alto = previo.alto
        const final = Math.ceil(total > limit ? alto : Math.min(contenido.offsetHeight + aire, alto))
        return setAltoTope((previo) => (previo === final ? previo : final))
      }
      const siguiente = filasDe(contenido)[limit]
      if (!siguiente) return
      const alto = Math.ceil(siguiente.getBoundingClientRect().top + ASOMA - contenido.getBoundingClientRect().top + aire)
      setAltoTope((previo) => (previo === alto ? previo : alto))
    }
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(contenido)
    ro.observe(caja)
    return () => ro.disconnect()
  }, [llenarAlto, scroll, filas, limit, total, acordeon])

  /* Si todo entra sin scroll, no hay nada abajo que avisar: el degradé no va. */
  useLayoutEffect(() => {
    const el = ref.current
    if (scroll && el) setAlFinal(el.scrollTop + el.clientHeight >= el.scrollHeight - 4)
  }, [scroll, total, altoTope])

  /* A ~120px del final suma otra tanda, para que lleguen antes de que el usuario vea el borde de la lista. */
  const alScrollear = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    setAlFinal(el.scrollTop + el.clientHeight >= el.scrollHeight - 4)
    if (cargarAlScroll && mostrando < total && el.scrollTop + el.clientHeight >= el.scrollHeight - 120) {
      setVisiblesScroll(Math.min(mostrando + limiteEfectivo, total))
    }
  }

  /* alPie: el alto de \`limit\` filas es la base y la caja crece hasta el pie del panel. */
  const alto = (scroll || acordeon) && !llenarAlto && altoTope !== null
    ? (alPie ? { flex: \`1 0 \${altoTope}px\`, height: 0 } : { maxHeight: \`\${altoTope}px\` })
    : undefined

  return (
    <div data-show-more-lista className={cn('flex flex-col gap-2', (llenarAlto || alPie) && 'min-h-0 flex-1')}>
      {/* -m-1 p-1: aire para que el scroll no corte la sombra de las cards. */}
      <div
        ref={ref}
        role={scroll ? 'region' : undefined}
        aria-label={scroll ? \`All \${label}\` : undefined}
        tabIndex={scroll ? 0 : undefined}
        onScroll={scroll ? alScrollear : undefined}
        className={cn(
          '-m-1 p-1',
          /* relative: los sr-only de las filas (absolute) quedan dentro del scroll y no estiran la página. */
          (scroll || acordeon) && 'relative overflow-y-auto overscroll-contain rounded-lg focus-visible:outline-2 focus-visible:outline-dash-blue',
          llenarAlto && 'min-h-0 flex-1',
          /* Redondeo de la cuenta de filas: si una mide una fracción de más, que se recorte en vez de asomar. */
          llenarAlto && !scroll && 'overflow-hidden',
        )}
        style={alto}
      >
        <div ref={contenidoRef} className={className}>{children(mostrando)}</div>
        {/* En Mac la barra de scroll no se ve hasta que se scrollea: el degradé avisa que hay más abajo. */}
        {scroll && (
          <div aria-hidden className={cn('pointer-events-none sticky -bottom-1 -mt-8 h-8 bg-gradient-to-t to-transparent transition-opacity', fade, alFinal && 'opacity-0')} />
        )}
      </div>
    </div>
  )
}
`})))()}export{r as n,n as r,i as t};