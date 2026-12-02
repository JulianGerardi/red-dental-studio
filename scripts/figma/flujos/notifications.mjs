/* Notifications. Ver design-reference/figma/modulos/notifications.md. */
import { clic, pasos } from './_util.mjs'

/* Los datos son relativos a hoy: el rango también (días con notificaciones; en el mes anterior si hace falta). */
const haceDias = (n) => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate() - n) }
const nombreDia = (d) => d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
const DESDE = haceDias(12)
const HASTA = haceDias(6)
const mesAtras = DESDE.getMonth() !== new Date().getMonth() ? [clic('Previous month')] : []

export default {
  pagina: '🔔 Notifications',
  orden: 18,
  resumen: 'Las alertas del usuario: campana en el header, banner de la más urgente y la pantalla con todo el historial.',
  jira: ['CON-3611'],
  flujos: [
    {
      nombre: 'Notifications — Inbox',
      rol: 'Todos',
      jira: ['CON-3611'],
      resumen: 'Ver lo nuevo desde la campana, entrar al historial, filtrar por un día o un rango y marcar como leído.',
      pantallas: [
        { nombre: 'Bell menu', ruta: '/', hacer: clic(/^Notifications/), nota: 'La campana muestra las últimas sin leer. View all notifications lleva a la pantalla.' },
        { nombre: 'Notifications', ruta: '/notifications', nota: 'Inbox agrupado por fecha (Today, Yesterday, This week…). Pestañas Inbox y Unread.' },
        { nombre: 'Unread', hacer: clic(/Unread/, 'tab'), nota: 'Unread deja sólo las no leídas; el ojo de cada fila la marca leída o no leída.' },
        { nombre: 'Date filter', ruta: '/notifications', hacer: clic(/^All dates/), alto: 'fijo', nota: 'El filtro de fecha es la DateNav del Dashboard: All dates muestra todo. El calendario elige un día o, con dos clics, un rango.' },
        { nombre: 'Range start', hacer: pasos(...mesAtras, clic(nombreDia(DESDE))), alto: 'fijo', nota: 'El primer clic filtra ese día y el calendario sigue abierto: Now pick the end date.' },
        { nombre: 'Range', hacer: clic(nombreDia(HASTA)), nota: 'El segundo clic cierra el rango: el campo lo dice, las flechas lo corren entero y la ✕ (Clear dates) vuelve a All dates.' },
        { nombre: 'Today', hacer: clic('Today'), nota: 'Today vuelve a un solo día, hoy, con el bloque en azul.' },
        { nombre: 'Mark all as read', ruta: '/notifications', hacer: clic('Mark all as read'), nota: 'Mark all as read vacía Unread.' },
      ],
    },
  ],
}
