/* Clinical Mode, sexta tanda (2026-11-30): Vitals como red.dev (#248, #249, #251). Ver clinical-mode.md, Vitals. */
import { clic, escribir, pasos } from './_util.mjs'

const CM = '/patients/patient-0001/clinical-mode'
const VITALS = clic('Vitals')
const CARGAR = pasos(
  escribir('Weight in lb', '180'), escribir('Systolic', '132'), escribir('Diastolic', '84'), escribir('Temperature', '100.7'),
  escribir('Respiration', '16'), escribir('Heart rate', '128'), escribir('SpO2', '93'),
)

export default {
  pagina: '🦷 Clinical Mode',
  orden: 15,
  resumen: 'Vitals: las mediciones del encuentro, sus categorías de Jira y el historial de Vital measures.',
  jira: ['CON-2806', 'CON-2827', 'CON-2828', 'CON-2829', 'CON-2830', 'CON-3188', 'CON-2936', 'CON-1575', 'CON-1576'],
  flujos: [
    {
      nombre: 'Clinical Mode — Vitals',
      rol: 'Odontólogo / asistente',
      jira: ['CON-2806', 'CON-2827', 'CON-3188', 'CON-2936', 'CON-1575', 'CON-1576'],
      resumen: 'Cargar los signos vitales del encuentro, ver su categoría, calcular el BMI, guardar y revisar el historial.',
      pantallas: [
        { nombre: 'Vitals · empty', ruta: CM, hacer: VITALS, nota: 'Seis cards en "--", Note y Save apagado. Cada card: título, subtítulo, medidor con las zonas de Jira, campo con − / + y el rango al pie. Arriba, sólo Vital measures.' },
        { nombre: 'Measurements entered', hacer: CARGAR, nota: 'Cada valor se escribe, se arrastra en el medidor o se sube con − / +. La pill y el arco toman el color de la categoría (Stage 1 HTN, Out of range, Elevated…). Save se habilita con una medición (CON-1575).' },
        { nombre: 'Anthropometry · Height', hacer: pasos(clic(/^Height$/, 'tab'), escribir('Height feet', '5'), escribir('Height inches', '9')), nota: 'Los switches van arriba a la izquierda: Weight / Height / BMI y la unidad (ft / in o cm). Inches de 0 a 11.' },
        { nombre: 'Anthropometry · BMI', hacer: clic(/^BMI$/, 'tab'), nota: 'BMI se calcula solo con la fórmula métrica (180 lb y 5\'9" → 26.58, Overweight). Sin unidad, sin campo y sin rango, como red.dev (CON-2936).' },
        { nombre: 'Validation error', ruta: CM, hacer: pasos(VITALS, escribir('Heart rate', '300')), nota: 'Fuera de rango, el mensaje de la historia y el valor no se toma. En red.dev se cortaba al máximo sin avisar.' },
        { nombre: 'Saved', ruta: CM, hacer: pasos(VITALS, CARGAR, clic(/^Save$/)), nota: 'Save guarda la medición en el historial, limpia las cards y el aviso ofrece View.' },
        { nombre: 'Vital measures', hacer: clic('Vital measures'), alto: 'fijo', nota: 'El historial flota como la Problem List: la tabla estándar (Date, Taken at, cada vital, Note), lo fuera de lo normal con un triángulo de su color, y el pie con el paginado.' },
      ],
    },
  ],
}
