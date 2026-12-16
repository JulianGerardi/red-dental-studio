/* Ficha del paciente → Ledger. Ver design-reference/figma/modulos/ledger.md. */
import { clic, pasos, llenar } from './_util.mjs'

export default {
  pagina: '💵 Patient record — Ledger',
  orden: 8,
  resumen: 'La cuenta del paciente: cargos, pagos y ajustes, con el detalle de cada fila y las vistas Patient / Guarantor.',
  jira: ['CON-3732'],
  flujos: [
    {
      nombre: 'Ledger — Transactions',
      rol: 'Administración',
      jira: ['CON-3732'],
      resumen: 'Leer la cuenta: métricas arriba, tabla de transacciones, detalle desplegable por fila.',
      pantallas: [
        { nombre: 'Ledger', ruta: '/patients/1/ledger', nota: 'Métricas (Patient balance, Patient responsibility, Unapplied credits, Open charges) y la tabla de transacciones.' },
        { nombre: 'Charge detail', hacer: clic(/Toggle details/, 'button', 0), nota: 'La flecha despliega el detalle del cargo: su caso, la plata y lo que recibió. Sin buscador ni filtro, como red.dev.' },
                { nombre: 'Row actions', ruta: '/patients/1/ledger', hacer: clic(/^Actions for Periodontal scaling/), nota: 'El ⋮ de un procedimiento lleva a su estimación en Clinical Mode.' },
        { nombre: 'Columns', ruta: '/patients/1/ledger', hacer: clic('Columns'), nota: 'Columns elige qué columnas se ven.' },
        { nombre: 'Guarantor View', ruta: '/patients/1/ledger', hacer: clic('Guarantor View', 'tab'), nota: 'Guarantor View suma a todo el Household y cambia las métricas.' },
      ],
    },
    {
      nombre: 'Ledger — Post payment & adjustments',
      rol: 'Administración',
      jira: ['CON-3732', 'CON-4147'],
      resumen: 'Cargar un pago o un ajuste desde la cuenta del paciente (los mismos drawers que Billing).',
      pantallas: [
        { nombre: 'Patient Payment (-)', ruta: '/patients/1/ledger', hacer: clic(/^Patient payment/), nota: 'Pago del paciente: monto, método (varios con + / −) y a qué cargos se aplica.' },
        { nombre: 'Credit Adjustment (-)', ruta: '/patients/1/ledger', hacer: clic(/^Credit adjustment/), nota: 'Ajuste a favor del paciente: tipo, monto y aplicación.' },
        { nombre: 'Charge Adjustment (+)', ruta: '/patients/1/ledger', hacer: clic(/^Charge adjustment/), nota: 'Ajuste de cargo: suma Provider y Visit date; no lleva tabla de aplicación.' },
      ],
    },
  ],
}
