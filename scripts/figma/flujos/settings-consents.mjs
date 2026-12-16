/* Settings → Consent Templates. Ver design-reference/figma/modulos/consents.md. */
import { clic , pasos } from './_util.mjs'

export default {
  pagina: '✍️ Settings — Consent Templates',
  orden: 16,
  resumen: 'Las plantillas de consentimiento por procedimiento: lista a la izquierda, editor a la derecha y vista previa.',
  jira: ['CON-2094', 'CON-3118', 'CON-2865'],
  flujos: [
    {
      nombre: 'Consents — Templates',
      rol: 'Administración · Odontólogo',
      jira: ['CON-2865', 'CON-3118'],
      resumen: 'Elegir una plantilla, editarla y revisar cómo la ve el paciente.',
      pantallas: [
        { nombre: 'Consent Templates', ruta: '/settings/consents', nota: 'Lista por estado (Active, System, All) y el editor de la plantilla elegida, con sus procedimientos.' },
        { nombre: 'Tab · System', hacer: clic('System', 'tab'), nota: 'System: las plantillas que trae la plataforma.' },
        { nombre: 'Preview', ruta: '/settings/consents', hacer: clic(/^Preview$/), nota: 'Preview abre la hoja en el visor de documentos, como la ve el paciente; Back to editing vuelve al editor.' },
        { nombre: 'New template', ruta: '/settings/consents', hacer: clic('New template'), nota: 'New template arranca en blanco.' },
        { nombre: 'New template · missing fields', hacer: clic(/^Save$/), nota: 'Save sin nombre ni procedimientos: cada campo dice This field is required.' },
        { nombre: 'Deactivate template', ruta: '/settings/consents', hacer: pasos(clic(/^Actions for Root Canal Consent$/), clic(/^Deactivate/, 'menuitem')), nota: 'Desactivar una plantilla pide confirmar y lista los procedimientos que la usan (CON-3719).' },
      ],
    },
  ],
}
