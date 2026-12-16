import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`/* Vitals: rangos y categorías de Jira (CON-2806, CON-2827 a CON-2830, CON-3188) y el historial de Vital measures
   (CON-1576). Ver design-reference/figma/modulos/clinical-mode.md (2026-11-29, Vitals). */

/** El tono de una categoría: el mismo color en la pill, el arco y el punto de la tendencia. */
export type Tono = 'ok' | 'warn' | 'bad'

/** Una zona del medidor: desde el valor anterior hasta \`hasta\` (incluido). La última llega al máximo. */
export type Zona = { hasta: number; categoria: string; tono: Tono }

export type CampoVital = { id: string; label?: string; min: number; max: number; paso: number; inicio: number; zonas?: Zona[]; error: string }

export type VitalSimple = { id: 'temperature' | 'respiration' | 'heart-rate' | 'spo2'; titulo: string; unidad: string; campo: CampoVital }

export const TONO: Record<Tono, { color: string; pill: string }> = {
  ok: { color: 'var(--color-dash-ok-fg)', pill: 'border-dash-ok-fg bg-dash-ok-bg text-dash-ok-fg' },
  warn: { color: 'var(--color-warn-fg)', pill: 'border-warn-fg bg-warn-bg text-warn-fg' },
  bad: { color: 'var(--color-dash-bad-fg)', pill: 'border-dash-bad-fg bg-dash-bad-bg text-dash-bad-fg' },
}

export const zonaDe = (v: number, zonas: Zona[]) => zonas.find((z) => v <= z.hasta) ?? zonas[zonas.length - 1]!

/* Los cortes de Jira son enteros o de un decimal: "≤10" y "11-28" se leen como 10 y 10.9…; se guarda el borde de
   arriba de cada zona. */
export const SIMPLES: VitalSimple[] = [
  {
    id: 'temperature', titulo: 'Temperature', unidad: '°F',
    campo: {
      id: 'temperature', min: 93, max: 108, paso: 0.1, inicio: 98.6, error: 'Temperature must be between 93.0°F and 108.0°F',
      zonas: [{ hasta: 94.9, categoria: 'Out of range', tono: 'bad' }, { hasta: 99.5, categoria: 'Normal', tono: 'ok' }, { hasta: 108, categoria: 'Out of range', tono: 'bad' }],
    },
  },
  {
    id: 'respiration', titulo: 'Respiration', unidad: 'bpm',
    campo: {
      id: 'respiration', min: 4, max: 60, paso: 1, inicio: 16, error: 'Respiration rate must be between 4 and 60 breaths per minute',
      zonas: [{ hasta: 10, categoria: 'Dangerously low', tono: 'bad' }, { hasta: 28, categoria: 'Normal', tono: 'ok' }, { hasta: 35, categoria: 'Elevated', tono: 'warn' }, { hasta: 60, categoria: 'High', tono: 'bad' }],
    },
  },
  {
    id: 'heart-rate', titulo: 'Heart rate', unidad: 'bpm',
    campo: {
      id: 'heart-rate', min: 40, max: 220, paso: 1, inicio: 72, error: 'Heart rate must be between 40 and 220 beats per minute',
      zonas: [{ hasta: 50, categoria: 'Dangerously low', tono: 'bad' }, { hasta: 120, categoria: 'Normal', tono: 'ok' }, { hasta: 160, categoria: 'Elevated', tono: 'warn' }, { hasta: 220, categoria: 'High', tono: 'bad' }],
    },
  },
  {
    id: 'spo2', titulo: 'SpO2', unidad: '%',
    campo: {
      id: 'spo2', min: 80, max: 100, paso: 1, inicio: 98, error: 'Oxygen saturation must be between 80% and 100%',
      zonas: [{ hasta: 84, categoria: 'Dangerously low', tono: 'bad' }, { hasta: 89, categoria: 'Low / Warning', tono: 'warn' }, { hasta: 94, categoria: 'Mild desaturation', tono: 'warn' }, { hasta: 100, categoria: 'Normal', tono: 'ok' }],
    },
  },
]

/* Blood pressure: cada arco con sus zonas; la categoría sale de los dos valores juntos (CON-2827). */
export const SISTOLICA: CampoVital = {
  id: 'systolic', label: 'Systolic', min: 50, max: 250, paso: 1, inicio: 120, error: 'Systolic must be between 50 and 250 mm Hg',
  zonas: [{ hasta: 119, categoria: 'Normal', tono: 'ok' }, { hasta: 139, categoria: 'Elevated', tono: 'warn' }, { hasta: 250, categoria: 'Stage 2 HTN', tono: 'bad' }],
}
export const DIASTOLICA: CampoVital = {
  id: 'diastolic', label: 'Diastolic', min: 30, max: 150, paso: 1, inicio: 80, error: 'Diastolic must be between 30 and 150 mm Hg',
  zonas: [{ hasta: 79, categoria: 'Normal', tono: 'ok' }, { hasta: 89, categoria: 'Stage 1 HTN', tono: 'warn' }, { hasta: 150, categoria: 'Stage 2 HTN', tono: 'bad' }],
}

export function categoriaPresion(s: number, d: number): { categoria: string; tono: Tono } {
  if (s >= 180 || d >= 120) return { categoria: 'Crisis', tono: 'bad' }
  if (s >= 140 || d >= 90) return { categoria: 'Stage 2 HTN', tono: 'bad' }
  if (s >= 130 || d >= 80) return { categoria: 'Stage 1 HTN', tono: 'warn' }
  if (s >= 120) return { categoria: 'Elevated', tono: 'warn' }
  return { categoria: 'Normal', tono: 'ok' }
}

/* Anthropometry (CON-3188): Weight en lb o kg, Height en ft/in o cm, BMI calculado. */
export const PESO = {
  lb: { id: 'weight', min: 0, max: 900, paso: 0.1, inicio: 150, error: 'Weight must be between 0 and 900 lbs.' },
  kg: { id: 'weight', min: 0, max: 408, paso: 0.1, inicio: 68, error: 'Weight must be between 0 and 408 kg.' },
} satisfies Record<string, CampoVital>
export const ALTURA_CM: CampoVital = { id: 'height', min: 20, max: 350, paso: 1, inicio: 170, error: 'Height must be between 20 and 350 cm.' }
export const ALTURA_IN = { min: 8, max: 100 }
export const BMI_ZONAS: Zona[] = [
  { hasta: 18.4, categoria: 'Underweight', tono: 'warn' }, { hasta: 24.9, categoria: 'Normal weight', tono: 'ok' },
  { hasta: 29.9, categoria: 'Overweight', tono: 'warn' }, { hasta: 34.9, categoria: 'Obesity Class I', tono: 'bad' },
  { hasta: 60, categoria: 'Obesity Class II', tono: 'bad' },
]
export const BMI_ESCALA = { min: 10, max: 50 }

const LB_A_KG = 0.453592
export const kgDe = (valor: number, unidad: 'lb' | 'kg') => (unidad === 'lb' ? valor * LB_A_KG : valor)
export const lbDe = (kg: number) => kg / LB_A_KG
/** BMI = kg / m², con 2 decimales; null si falta algo o la altura es 0. */
export const bmiDe = (kg: number | null, metros: number | null) =>
  kg === null || !metros ? null : Math.round((kg / (metros * metros)) * 100) / 100

/* El historial de Vital measures (CON-1576), del más viejo al más nuevo: 14 registros, así la tabla muestra su paginado. */
export type RegistroVital = {
  id: string; fecha: string; hora: string
  sistolica?: number; diastolica?: number; respiracion?: number; temperatura?: number; pulso?: number; spo2?: number
  pesoLb?: number; alturaIn?: number; bmi?: number; nota?: string
}

const conBmi = (r: RegistroVital): RegistroVital =>
  r.pesoLb && r.alturaIn ? { ...r, bmi: bmiDe(kgDe(r.pesoLb, 'lb'), r.alturaIn * 0.0254) ?? undefined } : r

export const HISTORIAL_VITALES: RegistroVital[] = [
  { id: 'v-9', fecha: '01/08/2025', hora: '09:30 AM', sistolica: 116, diastolica: 74, respiracion: 15, temperatura: 97.8, pulso: 68, spo2: 99, pesoLb: 176, alturaIn: 69 },
  { id: 'v-8', fecha: '02/19/2025', hora: '11:15 AM', sistolica: 119, diastolica: 77, respiracion: 16, temperatura: 98.1, pulso: 70, spo2: 98, pesoLb: 177, alturaIn: 69 },
  { id: 'v-7', fecha: '04/03/2025', hora: '02:05 PM', sistolica: 121, diastolica: 78, respiracion: 16, temperatura: 98.4, pulso: 74, spo2: 98, pesoLb: 178, alturaIn: 69 },
  { id: 'v-6', fecha: '05/27/2025', hora: '10:20 AM', sistolica: 117, diastolica: 75, respiracion: 14, temperatura: 97.9, pulso: 66, spo2: 99, pesoLb: 177, alturaIn: 69 },
  { id: 'v-5', fecha: '07/10/2025', hora: '03:40 PM', sistolica: 126, diastolica: 82, respiracion: 18, temperatura: 98.7, pulso: 79, spo2: 97, pesoLb: 179, alturaIn: 69 },
  { id: 'v-4', fecha: '08/21/2025', hora: '09:00 AM', sistolica: 122, diastolica: 79, respiracion: 17, temperatura: 98.3, pulso: 75, spo2: 98, pesoLb: 180, alturaIn: 69 },
  { id: 'v-3', fecha: '10/02/2025', hora: '01:10 PM', sistolica: 128, diastolica: 83, respiracion: 19, temperatura: 99.0, pulso: 83, spo2: 96, pesoLb: 181, alturaIn: 69, nota: 'Mild anxiety before the procedure.' },
  { id: 'v-2', fecha: '11/13/2025', hora: '10:45 AM', sistolica: 120, diastolica: 78, respiracion: 16, temperatura: 98.2, pulso: 72, spo2: 98, pesoLb: 180, alturaIn: 69 },
  { id: 'v-1', fecha: '12/18/2025', hora: '04:15 PM', sistolica: 123, diastolica: 80, respiracion: 17, temperatura: 98.5, pulso: 77, spo2: 97, pesoLb: 181, alturaIn: 69 },
  { id: 'v1', fecha: '03/14/2026', hora: '09:10 AM', sistolica: 118, diastolica: 76, respiracion: 16, temperatura: 97.9, pulso: 72, spo2: 98, pesoLb: 182, alturaIn: 69 },
  { id: 'v2', fecha: '05/02/2026', hora: '10:40 AM', sistolica: 124, diastolica: 79, respiracion: 18, temperatura: 98.2, pulso: 76, spo2: 97, pesoLb: 184, alturaIn: 69 },
  { id: 'v3', fecha: '06/11/2026', hora: '01:30 PM', sistolica: 132, diastolica: 84, respiracion: 17, temperatura: 98.6, pulso: 81, spo2: 96, pesoLb: 186, alturaIn: 69 },
  { id: 'v4', fecha: '08/12/2026', hora: '10:11 AM', sistolica: 138, diastolica: 88, respiracion: 20, temperatura: 99.1, pulso: 88, spo2: 95, pesoLb: 187, alturaIn: 69 },
  { id: 'v5', fecha: '08/25/2026', hora: '01:24 PM', sistolica: 142, diastolica: 91, respiracion: 22, temperatura: 100.7, pulso: 104, spo2: 93, pesoLb: 188, alturaIn: 69, nota: 'Patient reports a mild fever since yesterday.' },
].map(conBmi)
`})))()}export{r as n,n as r,i as t};