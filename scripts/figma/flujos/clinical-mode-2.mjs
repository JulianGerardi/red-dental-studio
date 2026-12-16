/* Clinical Mode, segunda tanda (2026-11-16): Treatment (workflows), Radiography y Lab Order en profundidad.
   Physical, ROS, Periodontal, Patient Summary, Prescription y Referral siguen siendo placeholders en la app: se documentan
   desde Platform Design (ver design-reference/figma-docs.md). */
import { clic, pasos, texto, menuFila } from './_util.mjs'

const CM = '/patients/patient-0001/clinical-mode'
const registro = (nombre) => pasos(clic('Records', 'tab'), clic(typeof nombre === 'string' ? new RegExp(`^${nombre}$`, 'i') : nombre, 'button'))

export default {
  pagina: '🦷 Clinical Mode',
  orden: 11,
  resumen: 'Treatment (workflows del encuentro), Radiography y Lab Order en profundidad.',
  jira: ['CON-3114', 'CON-2412', 'CON-2793', 'CON-1649', 'CON-2214', 'CON-2724'],
  flujos: [
    {
      nombre: 'Treatment — Workflows',
      rol: 'Odontólogo',
      jira: ['CON-3114', 'CON-2412', 'CON-2793'],
      resumen: 'Los workflows del encuentro (Chief Complaint, Triage, Social History…): se elige uno, se responde y se guarda el paso.',
      pantallas: [
        { nombre: 'Treatment', ruta: CM, hacer: registro('Treatment'), alto: 'fijo', nota: 'A la izquierda las secciones del workflow elegido con sus preguntas; a la derecha la lista de workflows, el avance y los planes de tratamiento.' },
        { nombre: 'Filter workflows', hacer: clic('Filter workflows'), alto: 'fijo', nota: 'El filtro de la lista de workflows por tipo.' },
        { nombre: 'Workflow actions', ruta: CM, hacer: pasos(registro('Treatment'), clic(/Actions for Chief Complaint/)), alto: 'fijo', nota: 'El ⋮ de cada workflow.' },
        { nombre: 'Workflow selected', ruta: CM, hacer: pasos(registro('Treatment'), clic(/Chief Complaint Questionnaire/)), alto: 'fijo', nota: 'Al elegir un workflow se abren sus preguntas y el avance de pasos.' },
        { nombre: 'Answer question', ruta: CM, hacer: pasos(registro('Treatment'), clic('Yes', 'button', 0)), alto: 'fijo', nota: 'Las respuestas sí/no y de opción múltiple se marcan en el momento; Save Step guarda el paso.' },
        { nombre: 'Hide section', ruta: CM, hacer: pasos(registro('Treatment'), clic(/Hide Triage/)), alto: 'fijo', nota: 'Una sección se puede ocultar con el ojo; Show hidden la vuelve a mostrar.' },
        { nombre: 'Generate Narrative', ruta: CM, hacer: pasos(registro('Treatment'), clic('Generate Narrative')), alto: 'fijo', nota: 'Generate Narrative arma la nota clínica con lo respondido.' },
      ],
    },
    {
      nombre: 'Radiography — Gallery, Upload & Viewer',
      rol: 'Odontólogo',
      jira: ['CON-1649', 'CON-1659', 'CON-1657', 'CON-1658', 'CON-1541'],
      resumen: 'Los estudios radiográficos del paciente, la subida de un estudio y el visor, con la lógica de red.dev (#265 a #280).',
      pantallas: [
        { nombre: 'Gallery', ruta: CM, hacer: clic('Radiographic'), alto: 'fijo', nota: 'Un estudio por card: primera placa, fecha, cantidad de imágenes, quién colaboró, findings y Reviewed. Sin encuentro en curso, Add Exam queda apagado con su motivo.' },
        { nombre: 'Add Exam', ruta: CM, hacer: pasos(clic('Start encounter'), clic('Radiographic'), clic('Add Exam')), alto: 'fijo', nota: 'Con el encuentro en curso, Add Exam abre la subida: PDF, JPG o PNG hasta 10 MB, con el avance real de cada archivo.' },
        { nombre: 'Viewer', ruta: CM, hacer: pasos(clic('Start encounter'), clic('Radiographic'), clic(/Open radiographic exam from 05\/14/)), alto: 'fijo', nota: 'El visor: estudios a la izquierda, la placa con los puntos numerados en el centro, miniaturas y los findings a la derecha.' },
        { nombre: 'Finding selected', hacer: clic(/^Finding 1: /), alto: 'fijo', nota: 'Elegir un finding (en la fila o en su punto) lo marca en los dos lados.' },
        { nombre: 'Add finding', hacer: clic('Add finding'), alto: 'fijo', nota: 'Add finding pasa a marcar: un clic en la placa deja el punto pendiente y abre New condition, con el paso Area.' },
        { nombre: 'Delete image', ruta: CM, hacer: pasos(clic('Start encounter'), clic('Radiographic'), clic(/Open radiographic exam from 05\/14/), clic('Delete image 3')), alto: 'fijo', nota: 'El tacho de la miniatura (al pasar el mouse) pide confirmar, sin Undo. Con findings, la placa no se borra; la última se lleva el estudio (CON-1541).' },
        { nombre: 'Viewer without an encounter', ruta: CM, hacer: pasos(clic('Radiographic'), clic(/Open radiographic exam from 05\/14/)), alto: 'fijo', nota: 'Sin encuentro en curso no se marca ni se cambia nada: cada control apagado dice por qué en su tooltip. Review exam y sumar placas siguen.' },
      ],
    },

  ],
}
