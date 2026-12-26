/* Clinical Mode, registros (2026-11-29): Lab order, Prescription, Referral y Patient summary, como están en la app desde
   el 2026-11-27 (RegistrosPanel, las fichas y la nota clínica). Reemplaza la tanda del 2026-11-16, que documentaba los
   placeholders con el diseño de Platform Design. Ver design-reference/figma/modulos/clinical-mode.md. */
import { clic, pasos } from './_util.mjs'

const CM = '/patients/patient-0001/clinical-mode'
const registro = (nombre) => pasos(clic('Records', 'tab'), clic(new RegExp(`^${nombre}$`, 'i'), 'button'))
const menu = (tipo) => clic(new RegExp(`^Actions for ${tipo}`), 'button', 0)
const opcion = (o) => clic(new RegExp(`^${o}`), 'menuitem')

const flujoRegistro = (titulo, tipo, nombre, jira, notas) => ({
  nombre: `${titulo} — List, new and actions`,
  rol: 'Odontólogo · asistente',
  jira,
  resumen: notas.resumen,
  pantallas: [
    { nombre: `${titulo} list`, ruta: CM, hacer: registro(titulo), alto: 'fijo', nota: notas.lista },
    { nombre: 'Filter', hacer: clic(new RegExp(`^Filter ${tipo}s`)), alto: 'fijo', nota: 'Filter por Status y Provider, con la cantidad y el color de cada estado.' },
    { nombre: 'Row actions', ruta: CM, hacer: pasos(registro(titulo), menu(tipo)), alto: 'fijo', nota: 'El ⋮ de la fila: Edit primero en Pending; después, View (la ficha de sólo lectura, sin Save), y las acciones del estado; Reject y Cancel en rojo.' },
    { nombre: `New ${nombre}`, ruta: CM, hacer: pasos(registro(titulo), clic(new RegExp(`^New ${nombre}`))), alto: 'fijo', nota: notas.nuevo },
    { nombre: `New ${nombre} · required`, hacer: clic(/^Save/), alto: 'fijo', nota: 'Save con obligatorios vacíos: cada campo dice This field is required. y arriba el aviso Uncompleted fields.' },
  ],
})

export default {
  pagina: '🦷 Clinical Mode',
  orden: 13,
  resumen: 'Los registros del encuentro: Lab order, Prescription, Referral y Patient summary, con la misma tabla, la misma ficha y la misma máquina de estados que Pending Task.',
  jira: ['CON-2212', 'CON-2214', 'CON-2321', 'CON-2727', 'CON-2731'],
  flujos: [
    flujoRegistro('Lab order', 'lab order', 'lab order', ['CON-2214', 'CON-2215', 'CON-2218'], {
      resumen: 'Pedir un trabajo al laboratorio: Pending → Requested → Delivered, Delayed, Rejected o Cancelled. Sólo Pending se edita.',
      lista: 'Tabla estándar: provider, estado, fechas (el vencimiento en rojo si vence pronto), PDF y el ⋮. Sólo Filter y New lab order.',
      nuevo: 'New lab order: General information (laboratorio, procedimiento, Teeth & surface con las arcadas de red.dev) y Details (trabajo, indicaciones, adjuntos). Ordering provider y Order date se completan solos.',
    }),
    flujoRegistro('Prescription', 'prescription', 'prescription', ['CON-2212', 'CON-2354', 'CON-2230'], {
      resumen: 'Recetar: Pending → Active → Expired o Cancelled. Al activarla, las medicaciones pasan a la lista del paciente.',
      lista: 'La misma tabla con la columna Medication: la primera en un chip y el resto detrás de +N, que despliega.',
      nuevo: 'New prescription: las medicaciones (nombre, fuerza, forma, cantidad, refills, genérico y controlada; dosis, vía, frecuencia y duración) y las indicaciones. El vencimiento va en el título.',
    }),
    flujoRegistro('Referral', 'referral', 'referral', ['CON-2321', 'CON-2323', 'CON-2584'], {
      resumen: 'Derivar a otro profesional: Pending → Requested → Completed, Rejected o Cancelled.',
      lista: 'La misma tabla; una derivación Requested suma Complete y Reject en el ⋮.',
      nuevo: 'New referral: Referred provider (con New provider para darlo de alta), los procedimientos a derivar, ASAP, Mandatory to continue treatment, la nota y los adjuntos.',
    }),
    {
      nombre: 'Patient summary — Encounters and clinical note',
      rol: 'Odontólogo',
      jira: ['CON-2727', 'CON-2728', 'CON-2730', 'CON-2731'],
      resumen: 'Los encuentros del paciente y su nota clínica: se firma con el encuentro Completed o Fulfilled; firmada, suma Add addendum.',
      pantallas: [
        { nombre: 'Patient summary', ruta: CM, hacer: registro('Patient summary'), alto: 'fijo', nota: 'Fecha, provider, procedimientos (el primero y +N), Exams, Ref, Lab y Prescription (tilde o raya) y la nota con su firma.' },
        { nombre: 'Encounter actions', hacer: clic(/^Actions for/, 'button', 0), alto: 'fijo', nota: 'El ⋮ de cada encuentro: Edit abre la nota clínica (sin View, como toda botonera).' },
        { nombre: 'Clinical note', hacer: opcion('Edit'), alto: 'fijo', nota: 'La plantilla Clinical note de src/pdfs completada con los eventos del encuentro, en el visor de documentos. Sin salir de la pestaña (?note=).' },
      ],
    },
  ],
}
