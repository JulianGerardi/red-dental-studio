import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`import { nombreNumero } from '@/data/cargaMaxima'
/* Figma 3847:166205 "Scheduling — Calendar". Colores muestreados del frame. */

export type ApptState =
  | 'Proposed' | 'Check-in' | 'Booked' | 'In progress'
  | 'Fulfilled' | 'No-show' | 'Cancelled'

/* CON-2990: un turno se borra sólo mientras está en un estado temprano. Waiting List no es un estado de la grilla:
   esas solicitudes viven en el panel de Appointment Requests. */
export const esEliminable = (estado: ApptState) => estado === 'Proposed'
/* CON-3249: sólo se reprograma una cita activa; las cerradas quedan como historia. */
export const esEditable = (estado: ApptState) => !['Fulfilled', 'No-show', 'Cancelled'].includes(estado)

/* Los colores son tokens de src/index.css (--color-appt-*): se cambian ahí. */
const c = (estado: string, parte: 'bg' | 'bar' | 'fg' | 'dot') => \`var(--color-appt-\${estado}-\${parte})\`

export const LEGEND: { state: ApptState; dot: string | null }[] = [
  { state: 'Proposed', dot: c('proposed', 'dot') },
  { state: 'Check-in', dot: c('checkin', 'dot') },
  { state: 'Booked', dot: c('booked', 'dot') },
  { state: 'In progress', dot: c('inprogress', 'dot') },
  { state: 'Fulfilled', dot: c('fulfilled', 'dot') },
  /* En el Figma "No-show" es el único sin punto. Se replica tal cual. */
  { state: 'No-show', dot: null },
  { state: 'Cancelled', dot: c('cancelled', 'dot') },
]

const bloque = (estado: string) => ({ bg: c(estado, 'bg'), bar: c(estado, 'bar'), fg: c(estado, 'fg') })

export const BLOCK_STYLE: Record<string, { bg: string; bar: string; fg: string }> = {
  'Check-in': bloque('checkin'),
  'Booked': bloque('booked'),
  'In progress': bloque('inprogress'),
  'Fulfilled': bloque('fulfilled'),
  'Proposed': bloque('proposed'),
  'No-show': bloque('noshow'),
  'Cancelled': bloque('cancelled'),
}

export type CalendarEvent = {
  day: number       // 0-6
  start: number     // hora decimal, ej 8.25 = 08:15
  duration: number  // en horas
  patient: string
  state: ApptState
  provider: string
  room: string
  reason: string
  /** La visita del plan linkeada al turno ('v1'…, las de New Appointment): el detalle la muestra (CON-3698). */
  visita?: string
}

/* El Figma rotula los cuatro eventos "10:00 AM" aunque estén en franjas
   distintas, y ese rótulo fijo era el que se replicaba. Dejó de hacerse: la
   hora ahora sale siempre de \`start\`, así que el bloque, la vista de mes, el
   detalle y el toast dicen lo mismo. Un turno con dos horarios distintos según
   dónde se lo mire no es una anomalía a replicar, es un error de lectura.

   Los arranques se llevaron al cuarto de hora más cercano —los decimales
   venían de medir el alto del frame— para que la hora impresa sea una hora de
   agenda y no "08:12 AM". El bloque se mueve unos pocos píxeles. */
export const EVENTS: CalendarEvent[] = [
  { day: 1, start: 8.25,  duration: 2.5, patient: 'Maria Abril Viola', state: 'Check-in', provider: 'Dr. Elena Martinez', room: 'Operatory 2', reason: 'Routine cleaning appointment' },
  { day: 4, start: 8.25,  duration: 0.5, patient: 'John Smith', state: 'In progress', provider: 'Dr. Salgado', room: 'Operatory 1', reason: 'Prophylaxis - adult' },
  { day: 4, start: 9.5,   duration: 1,   patient: 'Noah James Smith', state: 'Booked', provider: 'Dr. Emily Chen', room: 'Operatory 3', reason: 'Implant consultation', visita: 'v3' },
  { day: 0, start: 13.0,  duration: 1,   patient: 'Elias Aguirre', state: 'Fulfilled', provider: 'Sarah Stone', room: 'Operatory 1', reason: 'Broken crown, in pain', visita: 'v1' },
]

/* Franjas no disponibles (gris) del extremo derecho del frame. */
export const BLOCKED = [
  { day: 6, start: 8, duration: 4 },
  { day: 6, start: 13, duration: 5 },
]

export const START_HOUR = 8
export const END_HOUR = 18
export const HOUR_PX = 63

/* El Figma rotula las siete columnas "THUR" (anomalía 2). Para que Day, Week
   y Month sean la misma agenda vista de tres formas hace falta fecha real, así
   que las columnas muestran el día que corresponde. La anomalía queda
   documentada pero no se replica — ver README.md, Desviaciones. */
export const DIAS_CORTOS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
export const MESES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

/* Fecha de referencia del frame. La agenda arranca en la semana que la
   contiene. */
export const FECHA_ANCLA = new Date(2022, 4, 31)

export const inicioDeSemana = (d: Date) => {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate())
  x.setDate(x.getDate() - x.getDay())
  return x
}
export const sumarDias = (d: Date, n: number) => {
  const x = new Date(d)
  x.setDate(x.getDate() + n)
  return x
}
export const mismoDia = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

/* Los eventos del mock vienen por índice de día; se anclan a la semana de
   referencia para tener fecha propia. */
export type EventoConFecha = Omit<CalendarEvent, 'day'> & { fecha: Date }

/* No está en el Figma: un turno Proposed de ejemplo, el único estado que deja probar Delete (CON-2990). Va aparte de
   \`EVENTS\` para no cambiar el "4 today" del Login. */
const PROPUESTO: CalendarEvent = {
  day: 3, start: 11, duration: 1, patient: 'Sofia Chen', state: 'Proposed',
  provider: 'Dr. Emily Chen', room: 'Operatory 1', reason: 'Consultation',
}

export const EVENTOS_INICIALES: EventoConFecha[] = [...EVENTS, PROPUESTO].map(({ day, ...e }) => ({
  ...e,
  fecha: sumarDias(inicioDeSemana(FECHA_ANCLA), day),
}))

/* Hora decimal a rótulo de agenda: 8.25 -> "08:15 AM". */
export const fmtExacta = (h: number) => {
  const hh = Math.floor(h)
  const mm = Math.round((h - hh) * 60)
  return \`\${String(hh > 12 ? hh - 12 : hh).padStart(2, '0')}:\${String(mm).padStart(2, '0')} \${hh < 12 ? 'AM' : 'PM'}\`
}

/* Agendas por clínica (figma/README.md, "Carga por clínica"), de lunes a viernes, dos semanas antes y dos después de la
   de la demo. Cada franja empieza \`paso\` horas después de la anterior y tiene \`aLaVez\` turnos; \`desfase\` corre el comienzo
   de cada uno y \`duraciones\` reparte el largo, así se pisan a medias como una agenda real. */
const ESTADOS_MAX: ApptState[] = ['Booked', 'Booked', 'Check-in', 'Proposed', 'In progress', 'Fulfilled', 'No-show', 'Cancelled']
const PROFESIONALES_MAX = ['Dr. Elena Martinez', 'Dr. Salgado', 'Dr. Emily Chen', 'Dr. Daniel Anderson', 'Sarah Stone']
/* Uno de cada cuatro turnos trae una visita del plan linkeada (scheduling.md, 2026-12-09). */
const VISITAS_MAX = ['v1', 'v3', 'v4', 'v5']
const MOTIVOS_MAX = ['Routine cleaning appointment', 'Prophylaxis - adult', 'Implant consultation', 'Broken crown, in pain', 'Consultation', 'Filling']

type Franjas = { aLaVez: number; desde: number; filas: number; paso: number; desfase?: number[]; duraciones: number[] }
const generar = (semilla: number, ...tramos: Franjas[]): EventoConFecha[] =>
  [-2, -1, 0, 1, 2].flatMap((semana) => [1, 2, 3, 4, 5].flatMap((dia) => {
    const fecha = sumarDias(inicioDeSemana(FECHA_ANCLA), semana * 7 + dia)
    let n = semilla + ((semana + 2) * 5 + dia) * 80
    return tramos.flatMap(({ aLaVez, desde, filas, paso, desfase = [], duraciones }) =>
      Array.from({ length: filas * aLaVez }, (_, i) => {
        const fila = Math.floor(i / aLaVez)
        const k = i % aLaVez
        n++
        return {
          start: desde + fila * paso + (desfase[k] ?? 0), duration: duraciones[(fila + k) % duraciones.length]!,
          patient: nombreNumero(n), state: ESTADOS_MAX[n % ESTADOS_MAX.length]!, provider: PROFESIONALES_MAX[k % 5]!,
          room: \`Operatory \${k + 1}\`, reason: MOTIVOS_MAX[n % MOTIVOS_MAX.length]!, fecha,
          ...(n % 4 === 1 && { visita: VISITAS_MAX[n % VISITAS_MAX.length]! }),
        }
      }).filter((e) => e.start + e.duration <= 18))
  }))

export const EVENTOS_DE_CARGA: Record<'maxima' | 'alta' | 'media' | 'picos', EventoConFecha[]> = {
  /* Cinco a la vez cada 45 minutos, de 8 a 17:15. */
  maxima: generar(0, { aLaVez: 5, desde: 8, filas: 13, paso: 0.75, duraciones: [0.75] }),
  /* Cuatro sillones cada hora, corridos un cuarto y de 30 a 90 minutos: se pisan a medias. */
  alta: generar(3000, { aLaVez: 4, desde: 8, filas: 9, paso: 1, desfase: [0, 0.25, 0.5, 0], duraciones: [0.5, 1, 1.5, 0.75] }),
  /* Tres sillones cada hora, de 30 a 60 minutos. */
  media: generar(6000, { aLaVez: 3, desde: 8, filas: 9, paso: 1, desfase: [0, 0, 0.5], duraciones: [1, 0.5, 1] }),
  /* La mañana llena (seis a la vez cada media hora, de 8 a 12) y la tarde casi vacía (uno por hora). */
  picos: generar(9000,
    { aLaVez: 6, desde: 8, filas: 8, paso: 0.5, duraciones: [0.5] },
    { aLaVez: 1, desde: 13, filas: 5, paso: 1, duraciones: [0.75] }),
}
`})))()}export{n,i as r,r as t};