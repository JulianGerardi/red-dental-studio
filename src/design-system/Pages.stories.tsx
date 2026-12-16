import type { Meta, StoryObj } from '@storybook/react-vite'
import { PantallaReal } from './pantalla'
import { EnSede } from './sede'

/* Cada pantalla de la app, montada con las mismas rutas y providers que en
   producción (src/AppRoutes.tsx). `npm run ds:coverage` avisa si una ruta
   nueva no aparece acá. */
const Pantalla = ({ ruta }: { ruta: string }) => <PantallaReal ruta={ruta} />

const meta = {
  title: 'Screens',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen', router: false, options: { showPanel: false } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const pantalla = (ruta: string): Story => ({ render: () => <Pantalla ruta={ruta} /> })
/* La misma pantalla en otra Location, con sus permisos (Patterns / Permissions); `error`: el pedido de permisos falla. */
const pantallaEn = (ruta: string, sede: string, error = false): Story => ({ render: () => <EnSede sede={sede} error={error}><Pantalla ruta={ruta} /></EnSede> })

const P = '/patients/patient-0001'

export const Login = pantalla('/login')
export const ForgotPassword = pantalla('/forgot-password')
export const Dashboard = pantalla('/')
/* Un día real (35 turnos, 8 en espera, 28 tareas): las filas con tope y "Show N more" (dashboard.md, 2026-10-12). */
export const DashboardBusyDay = pantalla('/?day=busy')
export const Patients = pantalla('/patients')
export const PatientOverview = pantalla(`${P}`)
export const PatientTreatments = pantalla(`${P}/treatments`)
export const PatientDocuments = pantalla(`${P}/documents`)
export const PatientInsurance = pantalla(`${P}/insurance`)
export const PatientLedger = pantalla(`${P}/ledger`)
/* Riverside Care no lee ni postea transacciones: aviso Read permission denied y los tres botones apagados (CON-4218, CON-4131). */
export const PatientLedgerWithoutPermission = pantallaEn(`${P}/ledger`, 'Riverside Care')
/* El pedido de permisos falla: fail closed, todo apagado con "Unable to verify permissions". */
export const PatientLedgerPermissionsError = pantallaEn(`${P}/ledger`, 'Abril', true)
export const PatientRelationships = pantalla(`${P}/relationships`)
export const AddRelationship = pantalla(`${P}/relationships/new`)
export const EditPatient = pantalla(`${P}/edit`)
export const ClinicalMode = pantalla(`${P}/clinical-mode`)
/* La nota clínica de una tarea de Pending Task, para firmar (CON-2731). */
export const ClinicalNote = pantalla(`${P}/clinical-note/paciente-clinical-note-1`)
export const Scheduling = pantalla('/scheduling')
export const Billing = pantalla('/billing')
/* Bayside Dental no exporta billing: Export CSV apagado con el motivo. */
export const BillingWithoutExport = pantallaEn('/billing', 'Bayside Dental')
export const Help = pantalla('/help')
export const Notifications = pantalla('/notifications')
export const UnderConstruction = pantalla('/message')
export const NotFound = pantalla('/nope')
export const SettingsGeneral = pantalla('/settings/general')
export const SettingsLocations = pantalla('/settings/locations')
export const SettingsNewLocation = pantalla('/settings/locations/new')
export const SettingsLocationDetail = pantalla('/settings/locations/abril')
export const SettingsTeam = pantalla('/settings/team')
export const SettingsNewEmployee = pantalla('/settings/team/new')
export const SettingsEmployeeDetail = pantalla('/settings/team/elena-martinez')
export const SettingsAccounts = pantalla('/settings/accounts')
export const SettingsAccountDetail = pantalla('/settings/accounts/c3')
export const SettingsMyAccount = pantalla('/settings/account')
/* Bayside Dental no actualiza la cuenta: aviso Read-only access, campos apagados y Save con el motivo. */
export const SettingsMyAccountReadOnly = pantallaEn('/settings/account', 'Bayside Dental')
export const SettingsConsents = pantalla('/settings/consents')
export const SettingsLedgerOptions = pantalla('/settings/ledger')
/* Bayside Dental no actualiza tipos de ajuste ni métodos de pago: todos los switches apagados con el motivo. */
export const SettingsLedgerOptionsWithoutPermission = pantallaEn('/settings/ledger', 'Bayside Dental')
export const SettingsBilling = pantalla('/settings/finance')
export const SettingsFeeSchedules = pantalla('/settings/finance/fee-schedule')
export const SettingsNewFeeSchedule = pantalla('/settings/finance/fee-schedule/new')
export const SettingsEditFeeSchedule = pantalla('/settings/finance/fee-schedule/ucr-red/edit')
export const SettingsFeeScheduleRedirect = pantalla('/settings/finance/fee-schedule/ppo-premium')
export const SettingsCarriers = pantalla('/settings/finance/carriers')
export const SettingsNewCarrier = pantalla('/settings/finance/carriers/new')
export const SettingsCarrierRedirect = pantalla('/settings/finance/carriers/aetna')
export const SettingsEditCarrier = pantalla('/settings/finance/carriers/aetna/edit')
export const SettingsCarrierPlans = pantalla('/settings/finance/carriers/aetna/edit/insurance-plans')
export const SettingsNewInsurancePlan = pantalla('/settings/finance/carriers/aetna/edit/insurance-plans/new')
export const SettingsEditInsurancePlan = pantalla('/settings/finance/carriers/aetna/edit/insurance-plans/acme-ppo/edit')
export const SettingsInsurancePlanCoverage = pantalla('/settings/finance/carriers/aetna/edit/insurance-plans/acme-ppo/edit?section=coverage-table')
export const SettingsCoverageTables = pantalla('/settings/finance/coverage-table')
export const SettingsNewCoverageTable = pantalla('/settings/finance/coverage-table/new')
export const SettingsEditCoverageTable = pantalla('/settings/finance/coverage-table/standard-ppo/edit')
export const SettingsCoverageTableRedirect = pantalla('/settings/finance/coverage-table/premium-ppo')
export const SettingsRoles = pantalla('/settings/roles')
export const SettingsNewRole = pantalla('/settings/roles/new')
export const SettingsRoleDetail = pantalla('/settings/roles/insurance-permisions')
export const SettingsPreferences = pantalla('/settings/preferences')
