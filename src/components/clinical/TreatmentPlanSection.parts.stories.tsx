import type { Meta, StoryObj } from '@storybook/react-vite'
import { Pencil } from 'lucide-react'
import { TooltipProvider } from '@/components/ui/tooltip'
import { CASOS } from '@/data/treatment-plan'
import { esperar, pulsar, secuencia } from '@/design-system/play'
import {
  Dialogo, DialogoBorrarCaso, DialogoCompletar, DialogoMover, DialogoNuevoGrupo, OpcionRadio, Rail, VistaCaso, EstadoConsentimiento, AccionCaso, CitaVisita, AvisoEstimacion, EstadoEstimacion, DialogoCierreBloqueado, BotonTotal, ItemsCaso,
} from './TreatmentPlanSection'
import { RowActionsMenu } from '@/components/ui/row-actions-menu'
import type { EstadoCaso } from '@/data/treatment-plan'

const meta = {
  title: 'Modules/Clinical/TreatmentPlanSection parts',
  parameters: { layout: 'padded', docs: { story: { inline: false, iframeHeight: 560 } } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const BaseDialog: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => <Dialogo titulo="Discard case" bajada={['This action can be undone.']} texto={["Are you sure you want to discard this case?"]} onConfirm={() => {}} onClose={() => {}} confirmar="Discard" />,
}
export const MoveDialog: Story = { parameters: { layout: 'fullscreen' }, render: () => <DialogoMover onClose={() => {}} /> }
export const NewGroupDialog: Story = { parameters: { layout: 'fullscreen' }, render: () => <DialogoNuevoGrupo onClose={() => {}} /> }
export const CompleteDialog: Story = { parameters: { layout: 'fullscreen' }, render: () => <DialogoCompletar onClose={() => {}} /> }
export const DeleteCaseDialog: Story = { parameters: { layout: 'fullscreen' }, render: () => <DialogoBorrarCaso onConfirm={() => {}} onClose={() => {}} /> }

/* Opción de un grupo de radios dentro de los diálogos: elegida y sin elegir. */
export const RadioOption: Story = {
  render: () => (
    <div className="flex w-[380px] flex-col gap-2">
      <OpcionRadio on titulo="Move all procedures" detalle="Every procedure of this case goes to the destination." onClick={() => {}} />
      <OpcionRadio on={false} titulo="Copy procedures" detalle="Keep them in this case too." onClick={() => {}} />
    </div>
  ),
}

export const CaseRail: Story = {
  render: () => <div className="w-[300px]"><Rail casos={CASOS} vista="caso" casoId={CASOS[0].id} onUnassigned={() => {}} onCaso={() => {}} /></div>,
}

/* La tabla de procedimientos tiene su página: Modules / Clinical / TreatmentPlanSection table. */

export const CaseView: Story = {
  render: () => <VistaCaso caso={CASOS[0]} favorito={false} onFavorito={() => {}} onDialogo={() => {}} onMover={() => {}} onCompletar={() => {}} />,
}

/* Planeado, esperando ser presentado: lápiz, ojo y Move to deshabilitados con su tooltip; la categoría queda como texto. */
export const CaseViewPending: Story = {
  render: () => <VistaCaso caso={{ ...CASOS[0], estado: 'Pending' }} favorito={false} onFavorito={() => {}} onDialogo={() => {}} onMover={() => {}} onCompletar={() => {}} />,
}

/* Presentado: sólo el ojo de vista previa se habilita. */
export const CaseViewPresented: Story = {
  render: () => <VistaCaso caso={{ ...CASOS[0], estado: 'Presented' }} favorito={false} onFavorito={() => {}} onDialogo={() => {}} onMover={() => {}} onCompletar={() => {}} />,
}

/* Aceptado: lápiz, ojo y Move to deshabilitados con su tooltip, y la categoría como texto. */
export const CaseViewAccepted: Story = {
  render: () => <VistaCaso caso={{ ...CASOS[0], estado: 'Accepted' }} favorito={false} onFavorito={() => {}} onDialogo={() => {}} onMover={() => {}} onCompletar={() => {}} />,
}

/* Estado del consentimiento de cada procedimiento del caso (columna Consent). */
export const ConsentStatus: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {(['Not required', 'Not generated', 'Requested', 'Accepted', 'Rejected', 'Discarded'] as const).map((e) => <EstadoConsentimiento key={e} estado={e} />)}
    </div>
  ),
}

/* El caso plegado: el encabezado conserva el estado y el total, y la categoría, las notas y las fechas se esconden. */
export const CaseViewCollapsed: Story = {
  render: () => <VistaCaso caso={CASOS[0]} favorito={false} onFavorito={() => {}} onDialogo={() => {}} onMover={() => {}} onCompletar={() => {}} />,
  play: secuencia(pulsar(/collapse case/i), esperar(/^Total amount$/)),
}

/* Ícono de acción del encabezado del caso: habilitado en su estado; fuera de él, deshabilitado con el tooltip que dice cuándo se usa. */
export const CaseAction: Story = {
  render: () => (
    <TooltipProvider delayDuration={150}>
      <div className="flex items-center gap-6 text-ink-medium">
        <AccionCaso habilitado tooltip="Rename case" tooltipDeshabilitado="Only while planning" aria-label="Rename case"><Pencil className="size-4" /></AccionCaso>
        <AccionCaso habilitado={false} tooltip="Rename case" tooltipDeshabilitado="Only while planning" aria-label="Rename case (disabled)"><Pencil className="size-4" /></AccionCaso>
      </div>
    </TooltipProvider>
  ),
}

/* El turno de la visita: sin turno avisa que el encuentro no tiene uno; con turno muestra la fecha y abre el detalle. */
export const VisitAppointment: Story = {
  render: () => (
    <div className="flex w-[420px] flex-col gap-3">
      <div className="flex items-center justify-between text-[14px] font-semibold text-ink">Visit 1 - $30 <CitaVisita /></div>
      <div className="flex items-center justify-between text-[14px] font-semibold text-ink">Visit 2 - $30 <CitaVisita cita={{ fecha: 'Sep 2, 2026', hora: '10:00 AM', proveedor: 'Perez Martinez' }} /></div>
    </div>
  ),
}

/* Un caso de una ubicación sin permiso: el aviso de acceso limitado y nada para editar. */
export const CaseViewLimitedAccess: Story = {
  render: () => <VistaCaso caso={{ ...CASOS[0], sinPermiso: true }} favorito={false} onFavorito={() => {}} onDialogo={() => {}} onMover={() => {}} onCompletar={() => {}} />,
}

/* El Total amount del caso es un botón: abre Estimate details (clinical-mode.md, 2026-10-29; CON-3695). */
export const TotalAmountButton: Story = { render: () => <BotonTotal total="$1,872.00" onClick={() => {}} /> }
/* CON-2529: cambió algo que afecta las estimaciones. El aviso pregunta antes de recalcular. */
export const EstimateNotice: Story = { render: () => <AvisoEstimacion onActualizar={() => {}} /> }
/* Expire / Cancel con lab orders o referrals activos: no se confirma hasta resolverlos (como red.dev). */
export const ExpireBlocked: Story = {
  render: () => (
    <DialogoCierreBloqueado accion="expire" onClose={() => {}} grupos={[{ kind: 'Lab orders', filas: [
      { id: 'l1', kind: 'Lab orders', state: 'Requested', person: 'Mara Otero', initials: 'MO', provider: 'Dr. Salgado', register: '01/28/2026', expiration: '01/29/2026', updated: '01/28/2026', lab: { laboratorio: 'Test Lab' } as never },
    ] }]} />
  ),
}
/* La card de estado de la estimación, como red.dev (clinical-mode.md, 2026-11-29). */
export const EstimateStatus: Story = {
  render: () => (
    <div className="flex max-w-[480px] flex-col gap-3">
      <EstadoEstimacion estado="sin-calcular" onCalcular={() => {}} />
      <EstadoEstimacion estado="al-dia" />
    </div>
  ),
}

/* El ⋮ del caso (README, botoneras por entidad y estado): subtítulos Case y Treatment sólo si los dos tienen acciones. */
const menuCaso = (estado: EstadoCaso) => (
  <div className="flex h-72 flex-col items-start gap-1">
    <span className="text-[12px] font-semibold text-ink">{estado}</span>
    <RowActionsMenu label={`Case in ${estado}`} abierto><ItemsCaso estado={estado} onElegir={() => {}} /></RowActionsMenu>
  </div>
)
export const CaseMenuPlanning: Story = { render: () => menuCaso('Planning') }
export const CaseMenuPresented: Story = { render: () => menuCaso('Presented') }
export const CaseMenuAccepted: Story = { render: () => menuCaso('Accepted') }
