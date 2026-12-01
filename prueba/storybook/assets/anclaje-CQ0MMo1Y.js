import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useLayoutEffect, useState, type CSSProperties, type RefObject } from 'react'

/* Los popovers anclados se dibujaban a la altura de la card. Si la card estaba
   abajo de todo, el panel quedaba fuera de la pantalla y había que scrollear
   para leerlo. Acá se mide el panel ya montado y se lo corre hacia arriba lo
   justo para que entre entero, sin despegarlo de su card.

   Devuelve coordenadas de DOCUMENTO: con position:absolute el panel acompaña
   el scroll y no se separa de la card. */
export function useAnclaje(
  ref: RefObject<HTMLElement | null>,
  anchor: DOMRect,
  anchoMax: number,
  { gap = 10, margen = 12 }: { gap?: number; margen?: number } = {},
) {
  const ancho = Math.min(anchoMax, window.innerWidth - margen * 2)
  const [top, setTop] = useState(() => anchor.top + window.scrollY)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const alto = el.offsetHeight
    const disponible = window.innerHeight - margen * 2
    /* Si no entra ni corriéndolo, se pega al borde de arriba y scrollea solo. */
    const arriba = alto > disponible
      ? margen
      : Math.min(Math.max(anchor.top, margen), window.innerHeight - alto - margen)
    setTop(arriba + window.scrollY)
  }, [ref, anchor.top, margen])

  const cabeDerecha = anchor.right + gap + ancho <= window.innerWidth
  const cabeIzquierda = anchor.left - gap - ancho >= margen
  const bruto = cabeDerecha
    ? anchor.right + gap
    : cabeIzquierda
      ? anchor.left - gap - ancho
      : (window.innerWidth - ancho) / 2
  const left = Math.max(margen, Math.min(bruto, window.innerWidth - ancho - margen)) + window.scrollX

  return { left, top, ancho }
}

/* La ficha se despliega desde el borde de la card que la abrió, a la altura de su centro, y vuelve hacia ella al cerrarse
   (\`ficha-in\` / \`ficha-out\` en index.css). Coordenadas de documento, como las de useAnclaje. */
export function origenFicha(anchor: DOMRect, left: number, top: number, ancho: number): CSSProperties {
  const izq = anchor.left + window.scrollX
  const der = anchor.right + window.scrollX
  const y = Math.max(0, Math.round(anchor.top + window.scrollY + anchor.height / 2 - top))
  if (left >= der - 1) return { transformOrigin: \`0 \${y}px\`, ['--ficha-dx' as string]: '-12px' }
  if (left + ancho <= izq + 1) return { transformOrigin: \`100% \${y}px\`, ['--ficha-dx' as string]: '12px' }
  return { transformOrigin: '50% 0', ['--ficha-dx' as string]: '0px' }
}
`})))()}export{n,i as r,r as t};