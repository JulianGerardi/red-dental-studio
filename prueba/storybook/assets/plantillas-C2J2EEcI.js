import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`/* Los mails de la app. Desde el 2026-12-14 el texto sale de las historias de Jira (épica CON-4272, revisadas por Abril):
   el nombre de cada mail es el título de su historia. Detalle y anomalías en design-reference/figma/modulos/emails.md. */
import { armarMail, variablesDe, type Bloque, type Remitente, type TonoAviso } from './marco.ts'

export type Categoria =
  | 'Onboarding' | 'Scheduling' | 'Treatment plan' | 'Consent/Document' | 'Patient' | 'Employee' | 'Subscription' | 'Guardian'

export interface Mail {
  id: string
  categoria: Categoria
  /** Nombre del mail: el título de su historia de Jira, sin "[Email]". */
  nombre: string
  /** Acción que dispara el envío, como la escribe el documento. */
  disparador: string
  destinatario: string
  asunto: string
  preheader: string
  remitente: Remitente
  /** Historia de esta plantilla (épica CON-4272) y las historias de la app que la disparan. */
  historia: string
  jira: string[]
  /** Datos de ejemplo propios de este mail (el nombre de quien lo recibe, por ejemplo). */
  ejemplo?: Record<string, string>
  bloques: Bloque[]
}

/* Piezas que se repiten igual en varios mails: si cambian, cambian en todos. */
const hola: Bloque = { tipo: 'parrafo', texto: 'Hello {{first_name}},' }
const FIRMA_CLINICA: Bloque = { tipo: 'firma', despedida: 'Best regards,', equipo: 'The {{account_name}} team' }
const FIRMA_PLATAFORMA: Bloque = { tipo: 'firma', despedida: 'Best regards,', equipo: 'The Confidentally team' }
/* La card del turno lleva el estado en que queda, con el tono del Pill de la app (emails.md, 2026-12-16). */
const turno = (titulo: string, tono: TonoAviso, estado: string): Bloque => ({
  tipo: 'detalles',
  titulo,
  estado: { tono, texto: estado },
  filas: [
    ['calendar', 'Date', '{{appointment_date}}'],
    ['clock', 'Time', '{{appointment_time}}'],
    ['user', 'Provider', '{{provider_name}}'],
    ['map-pin', 'Location', '{{location_name}}<br>{{location_address}}'],
  ],
})
/* Acceso con contraseña temporal (emails.md, 2026-11-25). */
const ACCESO: Bloque[] = [
  { tipo: 'detalles', titulo: 'Your sign-in details', filas: [['user', 'Username', '{{username}}'], ['key', 'Temporary password', '{{temporary_password}}']] },
  { tipo: 'parrafo', texto: 'To sign in, use the temporary password above.' },
  { tipo: 'boton', texto: 'Sign in', enlace: '{{login_link}}' },
]
const SOLO_LECTURA: Bloque = {
  tipo: 'aviso',
  tono: 'warning',
  titulo: 'Your account is in read-only mode',
  texto: 'Your team can still view and export information, but cannot create, edit or delete records until full access is restored.',
}

export const MAILS: Mail[] = [
  {
    id: 'clinic-account-ready',
    categoria: 'Onboarding',
    nombre: 'Clinic account created',
    disparador: 'Creación de una nueva cuenta',
    destinatario: 'Account owner',
    asunto: 'Your Confidentally account has been created',
    preheader: 'Complete the setup steps to activate your clinic account.',
    remitente: 'plataforma',
    historia: 'CON-4273',
    jira: ['CON-3325', 'CON-3451'],
    ejemplo: { first_name: 'Alexander' },
    bloques: [
      { tipo: 'titulo', texto: 'Account ready for setup' },
      hola,
      { tipo: 'parrafo', texto: 'Your Confidentally account for {{account_name}} has been created.<br>To activate it, complete the setup.' },
      { tipo: 'boton', texto: 'Set up account', enlace: '{{setup_link}}' },
      FIRMA_PLATAFORMA,
    ],
  },
  {
    id: 'appointment-request',
    categoria: 'Scheduling',
    nombre: 'Appointment proposed',
    disparador: 'Appointment propuesto por secretaria',
    destinatario: 'Patient',
    asunto: 'Your appointment has been proposed: please confirm',
    preheader: 'Confirm your visit within 24 hours to keep the time slot.',
    remitente: 'clinica',
    historia: 'CON-4274',
    jira: [],
    bloques: [
      { tipo: 'titulo', texto: 'Appointment awaiting confirmation' },
      hola,
      { tipo: 'parrafo', texto: 'Your appointment at {{account_name}} has been proposed.' },
      turno('Appointment details', 'warning', 'Awaiting confirmation'),
      { tipo: 'parrafo', texto: 'To keep the time, confirm it within 24 hours. After that, the request expires and the time slot may no longer be available.' },
      { tipo: 'boton', texto: 'Confirm appointment', enlace: '{{portal_link}}' },
      FIRMA_CLINICA,
    ],
  },
  {
    id: 'appointment-booked',
    categoria: 'Scheduling',
    nombre: 'Appointment scheduled',
    disparador: 'Appointment booked por secretaria',
    destinatario: 'Patient',
    asunto: 'Your appointment has been scheduled',
    preheader: '{{account_name}} has scheduled an appointment for you.',
    remitente: 'clinica',
    historia: 'CON-4275',
    jira: [],
    bloques: [
      { tipo: 'titulo', texto: 'Appointment scheduled' },
      hola,
      { tipo: 'parrafo', texto: 'Your appointment at {{account_name}} has been scheduled.' },
      turno('Appointment details', 'info', 'Scheduled'),
      FIRMA_CLINICA,
    ],
  },
  {
    id: 'appointment-confirmed',
    categoria: 'Scheduling',
    nombre: 'Appointment confirmed',
    disparador: 'Aceptación de propuesta desde el portal por el paciente',
    destinatario: 'Patient',
    asunto: 'Your appointment has been confirmed',
    preheader: 'Your visit on {{appointment_date}} is confirmed.',
    remitente: 'clinica',
    historia: 'CON-4276',
    jira: [],
    bloques: [
      { tipo: 'titulo', texto: 'Appointment confirmed' },
      hola,
      { tipo: 'parrafo', texto: 'Your appointment at {{account_name}} has been confirmed.' },
      turno('Appointment details', 'success', 'Confirmed'),
      FIRMA_CLINICA,
    ],
  },
  {
    id: 'appointment-rescheduled',
    categoria: 'Scheduling',
    nombre: 'Appointment rescheduled (scheduled)',
    disparador: 'Reprogramación de appointment por secretaria (booked)',
    destinatario: 'Patient',
    asunto: 'Your appointment has been rescheduled',
    preheader: 'Your appointment has a new date and time.',
    remitente: 'clinica',
    historia: 'CON-4277',
    jira: ['CON-478'],
    bloques: [
      { tipo: 'titulo', texto: 'Appointment rescheduled' },
      hola,
      { tipo: 'parrafo', texto: 'Your appointment at {{account_name}} has been rescheduled.' },
      turno('New appointment details', 'info', 'Rescheduled'),
      { tipo: 'parrafo', texto: 'No further action is needed.' },
      FIRMA_CLINICA,
    ],
  },
  {
    id: 'appointment-rescheduled-request',
    categoria: 'Scheduling',
    nombre: 'Appointment rescheduled (proposed)',
    disparador: 'Reprogramación de appointment por secretaria (proposed)',
    destinatario: 'Patient',
    asunto: 'Your appointment has been rescheduled: please confirm',
    preheader: 'Confirm the new date within 24 hours to keep the time slot.',
    remitente: 'clinica',
    historia: 'CON-4278',
    jira: ['CON-478'],
    bloques: [
      { tipo: 'titulo', texto: 'Appointment awaiting confirmation' },
      hola,
      { tipo: 'parrafo', texto: 'A new date and time has been proposed for your appointment at {{account_name}}.' },
      turno('New appointment details', 'warning', 'Awaiting confirmation'),
      { tipo: 'parrafo', texto: 'To keep the new time, confirm it within 24 hours. After that, the request expires and the time slot may no longer be available.' },
      { tipo: 'boton', texto: 'Confirm appointment', enlace: '{{portal_link}}' },
      FIRMA_CLINICA,
    ],
  },
  {
    id: 'appointment-cancelled',
    categoria: 'Scheduling',
    nombre: 'Appointment canceled',
    disparador: 'Cancelación de appointment desde el portal por el paciente o por secretaria',
    destinatario: 'Patient',
    asunto: 'Your appointment has been canceled',
    preheader: 'This appointment is no longer on your schedule.',
    remitente: 'clinica',
    historia: 'CON-4279',
    jira: [],
    bloques: [
      { tipo: 'titulo', texto: 'Appointment canceled' },
      hola,
      { tipo: 'parrafo', texto: 'Your appointment at {{account_name}} has been canceled.' },
      turno('Canceled appointment', 'danger', 'Canceled'),
      FIRMA_CLINICA,
    ],
  },
  {
    id: 'treatment-plan-ready',
    categoria: 'Treatment plan',
    nombre: 'Treatment plan ready',
    disparador: 'Treatment plan ready',
    destinatario: 'Patient',
    asunto: 'Your treatment plan has been prepared',
    preheader: 'Review your treatment plan in the patient portal.',
    remitente: 'clinica',
    historia: 'CON-4280',
    jira: ['CON-3189'],
    bloques: [
      { tipo: 'titulo', texto: 'Treatment plan ready' },
      hola,
      { tipo: 'parrafo', texto: 'Your treatment plan at {{account_name}} has been prepared.' },
      { tipo: 'parrafo', texto: 'To review it, open the treatment plan.' },
      { tipo: 'boton', texto: 'Review treatment plan', enlace: '{{portal_link}}' },
      FIRMA_CLINICA,
    ],
  },
  {
    id: 'document-signature',
    categoria: 'Consent/Document',
    nombre: 'Document ready to sign',
    disparador: 'Envío de documentos que requieren firma al paciente/provider',
    destinatario: 'Patient or provider',
    asunto: 'Your {{document_type}} has been prepared for signature',
    preheader: 'Review and sign your {{document_type}}.',
    remitente: 'clinica',
    historia: 'CON-4281',
    jira: ['CON-2908', 'CON-2909'],
    bloques: [
      { tipo: 'titulo', texto: 'Ready for your signature' },
      hola,
      { tipo: 'parrafo', texto: 'Your {{document_type}} from {{account_name}} has been prepared.' },
      { tipo: 'parrafo', texto: 'To sign it, open the {{document_type}}.' },
      { tipo: 'boton', texto: 'Sign {{document_type}}', enlace: '{{document_link}}' },
      FIRMA_CLINICA,
    ],
  },
  {
    id: 'patient-welcome',
    categoria: 'Patient',
    nombre: 'Patient account created',
    disparador: 'Creación de un nuevo paciente',
    destinatario: 'Patient',
    asunto: 'Your patient account has been created',
    preheader: 'Sign in to view your appointments and treatment information.',
    remitente: 'clinica',
    historia: 'CON-4282',
    jira: ['CON-2895'],
    bloques: [
      { tipo: 'titulo', texto: 'Patient account created' },
      hola,
      { tipo: 'parrafo', texto: 'Your patient account at {{account_name}} has been created.' },
      { tipo: 'parrafo', texto: 'With your account, you can view your appointments, review your treatment information, and manage your account details.' },
      ...ACCESO,
      FIRMA_CLINICA,
    ],
  },
  {
    id: 'employee-welcome',
    categoria: 'Employee',
    nombre: 'Employee account created',
    disparador: 'Creación de un nuevo empleado',
    destinatario: 'Employee',
    asunto: 'Your employee account has been created',
    preheader: 'Sign in to access {{account_name}}’s workspace.',
    remitente: 'clinica',
    historia: 'CON-4283',
    jira: ['CON-4061'],
    ejemplo: { first_name: 'John' },
    bloques: [
      { tipo: 'titulo', texto: 'Employee account created' },
      hola,
      { tipo: 'parrafo', texto: 'Your employee account at {{account_name}} has been created.' },
      { tipo: 'parrafo', texto: 'With your account, you can access {{account_name}}’s Confidentally workspace and use the features included in your role.' },
      ...ACCESO,
      FIRMA_CLINICA,
    ],
  },
  {
    id: 'subscription-suspended',
    categoria: 'Subscription',
    nombre: 'Subscription suspended',
    disparador: 'Se suspende la suscripción de la cuenta',
    destinatario: 'Account owner',
    asunto: 'Your subscription has been suspended',
    preheader: 'Your account is in read-only mode. Contact support to restore full access.',
    remitente: 'plataforma',
    historia: 'CON-4284',
    jira: ['CON-3268'],
    ejemplo: { first_name: 'Alexander' },
    bloques: [
      { tipo: 'titulo', texto: 'Subscription suspended' },
      hola,
      { tipo: 'parrafo', texto: 'Your Confidentally subscription for {{account_name}} has been suspended.' },
      { tipo: 'detalles', titulo: 'Subscription details', estado: { tono: 'danger', texto: 'Suspended' }, filas: [['calendar-x', 'Suspended on', '{{suspension_date}}']] },
      SOLO_LECTURA,
      { tipo: 'parrafo', texto: 'To restore full access, contact our support team.' },
      FIRMA_PLATAFORMA,
    ],
  },
  {
    id: 'subscription-cancelled',
    categoria: 'Subscription',
    nombre: 'Subscription canceled',
    disparador: 'Se cancela la suscripción de la cuenta',
    destinatario: 'Account owner',
    asunto: 'Your subscription has been canceled',
    preheader: 'Your account is in read-only mode. Contact support to restore full access.',
    remitente: 'plataforma',
    historia: 'CON-4285',
    jira: ['CON-3501'],
    ejemplo: { first_name: 'Alexander' },
    bloques: [
      { tipo: 'titulo', texto: 'Subscription canceled' },
      hola,
      { tipo: 'parrafo', texto: 'Your Confidentally subscription for {{account_name}} has been canceled.' },
      { tipo: 'detalles', titulo: 'Subscription details', estado: { tono: 'danger', texto: 'Canceled' }, filas: [['calendar-x', 'Canceled on', '{{cancellation_date}}']] },
      SOLO_LECTURA,
      { tipo: 'parrafo', texto: 'To restore full access, contact our support team.' },
      FIRMA_PLATAFORMA,
    ],
  },
  {
    id: 'subscription-expired',
    categoria: 'Subscription',
    nombre: 'Subscription expired',
    disparador: 'Se expira la suscripción de la cuenta',
    destinatario: 'Account owner',
    asunto: 'Your subscription has expired',
    preheader: 'Renew your subscription to keep using Confidentally.',
    remitente: 'plataforma',
    historia: 'CON-4286',
    jira: ['CON-3499'],
    ejemplo: { first_name: 'Alexander' },
    bloques: [
      { tipo: 'titulo', texto: 'Subscription expired' },
      hola,
      { tipo: 'parrafo', texto: 'Your Confidentally subscription for {{account_name}} has expired.' },
      { tipo: 'detalles', titulo: 'Subscription details', estado: { tono: 'danger', texto: 'Expired' }, filas: [['calendar-clock', 'Expired on', '{{expiration_date}}']] },
      SOLO_LECTURA,
      { tipo: 'parrafo', texto: 'To renew it, contact our support team.' },
      FIRMA_PLATAFORMA,
    ],
  },
  {
    id: 'guardian-invitation',
    categoria: 'Guardian',
    nombre: 'Guardian account created',
    disparador: 'Se asigna un paciente a un guardian que no tiene usuario',
    destinatario: 'Guardian',
    asunto: 'Your guardian account for {{patient_name}} has been created',
    preheader: 'Sign in to view {{patient_name}}’s appointments and treatment information.',
    remitente: 'clinica',
    historia: 'CON-4287',
    jira: ['CON-3162', 'CON-3998'],
    ejemplo: { first_name: 'John' },
    bloques: [
      { tipo: 'titulo', texto: 'Guardian account created' },
      hola,
      { tipo: 'parrafo', texto: 'Your guardian access to {{patient_name}} at {{account_name}} has been created.' },
      { tipo: 'parrafo', texto: 'With your account, you can view {{patient_name}}’s appointments, review treatment information, and manage account details on their behalf.' },
      ...ACCESO,
      FIRMA_CLINICA,
    ],
  },
  {
    id: 'guardian-access-added',
    categoria: 'Guardian',
    nombre: 'Guardian access granted',
    disparador: 'Se asigna un paciente a un guardian que ya tiene usuario',
    destinatario: 'Guardian',
    asunto: 'Your guardian access to {{patient_name}} has been granted',
    preheader: 'Sign in with your existing account to view {{patient_name}}’s information.',
    remitente: 'clinica',
    historia: 'CON-4288',
    jira: ['CON-3162', 'CON-3998'],
    ejemplo: { first_name: 'John' },
    bloques: [
      { tipo: 'titulo', texto: 'Guardian access granted' },
      hola,
      { tipo: 'parrafo', texto: 'Your guardian access to {{patient_name}} at {{account_name}} has been granted.' },
      { tipo: 'parrafo', texto: 'With your existing account, you can now also view {{patient_name}}’s appointments, review treatment information, and manage account details on their behalf.' },
      { tipo: 'parrafo', texto: 'To sign in, use your existing credentials.' },
      { tipo: 'boton', texto: 'Sign in', enlace: '{{login_link}}' },
      FIRMA_CLINICA,
    ],
  },
]

export const htmlDe = (m: Mail) => armarMail({ asunto: m.asunto, preheader: m.preheader, remitente: m.remitente, bloques: m.bloques })

/** Las variables del mail: las del asunto y las del cuerpo. */
export const variablesDeMail = (m: Mail) => variablesDe(\`\${m.asunto} \${htmlDe(m)}\`)

/** Datos de ejemplo para la vista previa (los de Red Dental Studio del Figma). */
export const EJEMPLO: Record<string, string> = {
  account_name: 'Red Dental Studio',
  account_phone: '(212) 555-0187',
  account_email: 'red_dental@gmail.com',
  account_address: '2550 Maple Grove Drive, Austin, Texas 12345',
  first_name: 'Lily',
  patient_name: 'Lily Evans',
  document_type: 'treatment consent form',
  appointment_date: 'Thursday, November 26, 2026',
  appointment_time: '10:00 – 10:45 AM',
  provider_name: 'Sarah Miller',
  location_name: 'Downtown Clinic',
  location_address: '123 Main Street, Suite 100, Springfield, IL 62701',
  portal_link: 'https://red-dental-studio.confidentally.com/portal',
  login_link: 'https://red-dental-studio.confidentally.com/portal/login',
  document_link: 'https://red-dental-studio.confidentally.com/document',
  setup_link: 'https://red-dental-studio.confidentally.com/setup',
  username: 'lily.evans@outlook.com',
  temporary_password: 'x7B9-mQ2pW5nL8v-Q2p',
  suspension_date: 'December 14, 2026',
  cancellation_date: 'December 14, 2026',
  expiration_date: 'December 14, 2026',
  terms_url: 'https://confidentally.com/terms',
  privacy_url: 'https://confidentally.com/privacy',
  company_address: '123 Main Street, Suite 100, City, State 12345',
  year: '2026',
  assets_url: 'https://juliangerardi.github.io/red-dental-studio/emails',
  account_logo_url: 'https://juliangerardi.github.io/red-dental-studio/emails/sample-practice-logo.png',
}
`})))()}export{r as n,n as r,i as t};