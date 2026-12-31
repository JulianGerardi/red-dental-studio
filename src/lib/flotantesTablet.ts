import { useMedia } from '@/lib/media'

/* Tablet: de 768 a 1279 (README, Responsive · Tablet táctil). */
export const useModoTablet = () => useMedia('(min-width: 768px) and (max-width: 1279px)')

/* Clinical Mode, celular y tablet vertical: las secciones van en la barra de abajo (clinical-mode.md, 2026-12-31, menú de tablet). */
export const useMenuAbajo = () => useMedia('(max-width: 767px), (max-width: 1279px) and (orientation: portrait)')
/* Toda tablet, también la de 13" acostada, que mide como un escritorio. */
export const useTabletODedo = () => useMedia('(min-width: 768px) and (max-width: 1279px), (min-width: 768px) and (pointer: coarse)')
