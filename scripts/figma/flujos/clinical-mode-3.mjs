/* Clinical Mode, tercera tanda (2026-11-16): Dental Assessment en profundidad (Tooth information, hallazgos, New Procedure,
   Edit Procedure). Se contrasta con Platform Design · Clinical Exam — Dental Assessment. */
import { clic, pasos, texto } from './_util.mjs'

const CM = '/patients/patient-0001/clinical-mode'
const DA = pasos(clic('Dental assessment'))

export default {
  pagina: '🦷 Clinical Mode',
  orden: 12,
  resumen: 'Dental Assessment en profundidad: información del diente, acciones sobre un hallazgo y New / Edit Procedure.',
  jira: ['CON-2083', 'CON-1751', 'CON-2833', 'CON-2067'],
  flujos: [
    {
      nombre: 'Dental Assessment — Tooth & Findings',
      rol: 'Odontólogo',
      jira: ['CON-2083', 'CON-2067'],
      resumen: 'Qué se sabe del diente y qué se puede hacer con un hallazgo: editar, avanzar, cerrarlo con un resultado o borrar.',
      pantallas: [
        { nombre: 'Dental assessment', ruta: CM, hacer: DA, alto: 'fijo', nota: 'Odontograma con el panel de hallazgos (Findings / Review exam), la selección de dientes y las acciones Add Procedure y Add Condition.' },
        { nombre: 'Tooth information', hacer: clic(/Tooth information/), alto: 'fijo', nota: 'La información del diente elegido: caries, obturaciones, endodoncias, diagnósticos, desgaste, estado periodontal.' },
        { nombre: 'Finding menu', ruta: CM, hacer: pasos(DA, clic(/^Actions for Tooth 20$/)), alto: 'fijo', nota: 'El ⋮ de una condición activa, en bloques: Edit │ Monitor · Refer · Clinic declined │ Treated · Treated externally · No treatment needed · Patient declined │ Delete. Treated queda gris si no hay un procedimiento Completed.' },
        { nombre: 'Edit Finding', ruta: CM, hacer: pasos(DA, clic(/^Actions for Tooth 3$/), clic(/^Edit$/, 'menuitem')), alto: 'fijo', nota: 'Edit Finding: descriptors, fecha, examen, provider, diente y superficies.' },
        { nombre: 'Delete finding', ruta: CM, hacer: pasos(DA, clic(/^Actions for Tooth 3$/), clic(/^Delete$/, 'menuitem')), alto: 'fijo', nota: 'Un hallazgo descartado sólo ofrece Edit y Delete; Delete pide confirmar y lo borra del todo.' },
      ],
    },
    {
      nombre: 'Dental Assessment — New Procedure',
      rol: 'Odontólogo',
      jira: ['CON-1751', 'CON-2833'],
      resumen: 'Elegir el procedimiento de un diente: planificado o ya existente, con el área y las superficies.',
      pantallas: [
        { nombre: 'New Procedure · Planned', ruta: CM, hacer: pasos(DA, clic('Add Procedure')), alto: 'fijo', nota: 'La lista de códigos CDT con pestañas Existing y Planned y el área elegida (Upper left).' },
        { nombre: 'Filter by area', hacer: clic('Filter by treatment area'), alto: 'fijo', nota: 'El filtro por área: diente, superficie, cuadrante o arcada.' },
        { nombre: 'New Procedure · Existing', ruta: CM, hacer: pasos(DA, clic('Add Procedure'), clic(/Existing/, 'tab')), alto: 'fijo', nota: 'Existing registra lo que el paciente ya tiene hecho.' },
        { nombre: 'Procedure · Surfaces', ruta: CM, hacer: pasos(DA, clic('Add Procedure'), clic(/Existing/, 'tab'), clic(/D2140 on tooth/), clic(/Next Step/)), alto: 'fijo', nota: 'Si el procedimiento lleva superficie, un segundo paso la elige sobre el diente.' },
      ],
    },
  ],
}
