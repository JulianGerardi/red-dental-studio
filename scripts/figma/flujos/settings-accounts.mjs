/* Settings → Accounts. Ver design-reference/figma/modulos/settings-accounts.md. */
import { clic, menuFila } from './_util.mjs'

export default {
  pagina: '⚙️ Settings — Accounts',
  orden: 13,
  resumen: 'La cuenta de la clínica: una clínica ve sólo la suya (Settings › Account, 2026-11-20).',
  jira: ['CON-895'],
  flujos: [
    {
      nombre: 'Accounts — Edit Account',
      rol: 'Administración',
      jira: ['CON-895'],
      resumen: 'La cuenta propia o la de una clínica, en pestañas.',
      pantallas: [
        { nombre: 'Edit Account · Information', ruta: '/settings/account', nota: 'Information: logo, datos generales, contacto y dirección.' },
        { nombre: 'Subscription', hacer: clic('Subscription', 'tab'), nota: 'Subscription: plan y licencias.' },
        { nombre: 'Owner', hacer: clic('Owner', 'tab'), nota: 'Owner: el dueño de la práctica.' },
        { nombre: 'Account from the list', ruta: '/settings/accounts/c10', nota: 'Desde la lista, la misma pantalla con los datos de esa cuenta.' },
      ],
    },
    {
      nombre: 'Preferences — Appearance',
      rol: 'Todos',
      jira: [],
      resumen: 'Las preferencias de la cuenta del usuario: el tema (Light, Dark, System), cada uno con su miniatura.',
      pantallas: [
        { nombre: 'Preferences', ruta: '/settings/preferences', nota: 'Appearance con las tres miniaturas; lo elegido se guarda en el navegador. Sin formato de fecha (2026-11-26).' },
      ],
    },
  ],
}
