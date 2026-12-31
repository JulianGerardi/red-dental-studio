import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { useMedia } from '@/lib/media'

/* Tablet: de 768 a 1279 (README, Responsive · Tablet táctil). */
export const useModoTablet = () => useMedia('(min-width: 768px) and (max-width: 1279px)')

/* Clinical Mode, celular y tablet vertical: las secciones van en la barra de abajo (clinical-mode.md, 2026-12-31, menú de tablet). */
export const useMenuAbajo = () => useMedia('(max-width: 767px), (max-width: 1279px) and (orientation: portrait)')
/* Toda tablet, también la de 13" acostada, que mide como un escritorio. */
export const useTabletODedo = () => useMedia('(min-width: 768px) and (max-width: 1279px), (min-width: 768px) and (pointer: coarse)')
`})))()}export{n,i as r,r as t};