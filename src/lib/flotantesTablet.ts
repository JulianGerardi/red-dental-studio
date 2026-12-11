import { useMedia } from '@/lib/media'

/* Tablet: de 768 a 1279 (README, Responsive · Tablet táctil). */
export const useModoTablet = () => useMedia('(min-width: 768px) and (max-width: 1279px)')
