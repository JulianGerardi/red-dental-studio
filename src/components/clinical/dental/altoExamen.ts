/* Periodontal mide lo mismo que Dental assessment y scrollea adentro (Julián, 2026-11-28). El alto del chart de Dental
   assessment se guarda al verlo; sin medida, sale de su proporción (607 px + 14,45 % del ancho). Ver clinical-mode.md. */

let medido: { ancho: number; alto: number } | null = null

export const medirDental = (ancho: number, alto: number) => { medido = { ancho, alto } }

export const altoDental = (ancho: number) =>
  medido && Math.abs(medido.ancho - ancho) < 2 ? medido.alto : Math.round(607 + 0.1445 * ancho)
