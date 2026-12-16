/* Help. Ver design-reference/figma/modulos/help.md. */
import { clic, escribir } from './_util.mjs'

export default {
  pagina: '❓ Help',
  orden: 19,
  resumen: 'Preguntas frecuentes por módulo, con buscador.',
  jira: [],
  flujos: [
    {
      nombre: 'Help — FAQ',
      rol: 'Todos',
      resumen: 'Buscar una respuesta por tema. Sin historia en Jira: es una pantalla del clon. Sin buscador desde #276 (se fue el buscador global del Topbar).',
      pantallas: [
        { nombre: 'Help', ruta: '/help', nota: 'Temas por módulo; el primero arranca abierto. Se llega desde el menú lateral o desde "Frequently asked questions" del Dashboard.' },
        { nombre: 'Topic open', hacer: clic(/^Patients The list/), nota: 'Tocar un tema muestra sus preguntas.' },
        { nombre: 'Answer open', hacer: (p) => p.getByRole('button').filter({ hasText: '?' }).first().click().catch(() => {}), nota: 'Cada pregunta despliega su respuesta.' },
      ],
    },
  ],
}
