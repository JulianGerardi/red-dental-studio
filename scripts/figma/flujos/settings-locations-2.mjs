/* Segunda parte (2026-11-29): Insurance Defaults va en su propio lote, que solo no entraba. Settings → Locations (con Billing Profile e Insurance Defaults). Ver design-reference/figma/modulos/locations.md,
   billing-profile.md e insurance-defaults.md. */
import { clic, pasos, llenar, menuFila } from './_util.mjs'

const LOC = '/settings/locations/abril'

export default {
  pagina: '⚙️ Settings — Locations',
  orden: 15,
  resumen: 'Insurance Defaults de una locación.',
  jira: [],
  flujos: [
    {
      nombre: 'Locations — Insurance Defaults',
      rol: 'Administración',
      jira: ['CON-4029', 'CON-3894', 'CON-3896', 'CON-4030', 'CON-3898', 'CON-3899'],
      resumen: 'Qué Billing Provider, Rendering Provider y referencia contractual usa la sede por defecto.',
      pantallas: [
        { nombre: 'Insurance Defaults', ruta: LOC, hacer: clic('Insurance Defaults', 'tab'), nota: 'Valores iniciales de la sede.' },
        { nombre: 'Specific Billing Profile · required', hacer: pasos(clic('Specific Billing Profile', 'radio'), clic('Save changes')), nota: 'Elegir "Specific" obliga a seleccionar un perfil.' },
        { nombre: 'Select Billing Profile', hacer: clic('Select Billing Profile'), nota: 'El selector lista los Billing Profiles habilitados.' },
        { nombre: 'Defaults saved', hacer: pasos(clic(/Bayside Dental Group/, 'radio'), clic('Select profile'), clic('Save changes')), nota: 'Save changes guarda los defaults.' },
      ],
    },
  ],
}
