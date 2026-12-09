import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bloque, ConRotulo, Lienzo, Muestras, SpecsMedidas, TablaPartes } from '@/design-system/kit'
import { EnSede } from '@/design-system/sede'
import { LABORATORIOS } from '@/data/laboratorios'
import { RegistrosPanel } from './RegistrosPanel'
import { LabOrderDetail } from './LabOrderDetail'
import { PrescriptionDetail } from './PrescriptionDetail'
import { ReferralDetail } from './ReferralDetail'
import { Adjuntos, AvisosFicha, BotonDocumento, ProcedimientoResumen, ProcedimientosVinculados, type Adjunto } from './FichaClinica'
import { Credenciales, type Credencial } from './Credenciales'
import { NewLaboratoryDrawer } from './NewLaboratoryDrawer'
import { NewProviderDrawer } from './NewProviderDrawer'
import { ArcadaAnatomica } from './dental/ArcadaAnatomica'
import { RuedaSuperficies, type SuperficieLab } from './dental/RuedaSuperficies'
import { PROCEDIMIENTOS_LAB, PROCEDIMIENTOS_REFERRAL, nuevoRegistro, registrosDe, type TipoRegistro } from './registros'

const ANCHOS = { desktop: 1180, tablet: 768, phone: 390 } as const
type Args = { kind: TipoRegistro; width: keyof typeof ANCHOS }

const meta = {
  title: 'Modules/Clinical/Lab order, Prescription and Referral',
  parameters: {
    layout: 'padded',
    docs: {
      story: { inline: false, iframeHeight: 780 },
      jira: ['CON-2212', 'CON-2214', 'CON-2215', 'CON-2218', 'CON-2321', 'CON-2323', 'CON-2354', 'CON-2584', 'CON-2641', 'CON-2643', 'CON-3904'],
      description: {
        component: [
          'Las pestañas **Lab order**, **Prescription** y **Referral** de Clinical Mode comparten todo: el panel (`RegistrosPanel`, tabla estándar con *Filter* —Status y Provider— y *New*), la ficha (`FichaClinica`: título con quién y cuándo, el PDF y el ⋮) y la máquina de estados de Pending Task (`MAQUINA` en `dashboard/tareas`).',
          '',
          '**Estados:** Lab order Pending → Requested → Delivered / Delayed / Rejected / Cancelled; Prescription Pending → Active → Expired / Cancelled; Referral Pending → Requested → Completed / Rejected / Cancelled. Sólo *Pending* se edita: fuera de Pending, *View* (sólo lectura) y *Edit* apagado con su motivo. *Delete* en el ⋮. A la ficha se entra sólo desde el ⋮ (sin clic en la fila). Ninguna pide encuentro abierto.',
          '',
          '**Documento:** cada registro abre su plantilla de `src/pdfs` completada con lo cargado; mientras no existe, el botón *PDF* se ve apagado con el motivo en un tooltip.',
          '',
          '**Permisos (CON-4218, CON-4131):** sin permiso de crear en la Location, *New* queda apagado con el motivo; el ⋮ de una fila pide los permisos al abrirse (spinner la primera vez) y las acciones que no se pueden quedan grises con su motivo, menos *Edit*, que abre la ficha de sólo lectura. En la ficha, el aviso *Update permission denied* (o *Access denied* en una nueva) arriba, *Save* apagado con el motivo y *Back* en vez de *Cancel*. La regla está en *Patterns / Permissions*; se ve en *Without permission* (Riverside Care).',
          '',
          '**Probalo:** en *Playground* elegí la pestaña desde *Controls* (Lab orders, Prescriptions, Referrals), filtrá, abrí el ⋮ de una fila y entrá a una ficha; *New* abre una vacía.',
        ].join('\n'),
      },
    },
  },
  args: { kind: 'Lab orders', width: 'desktop' },
  argTypes: {
    kind: { control: 'inline-radio', options: ['Lab orders', 'Prescriptions', 'Referrals'], description: 'Qué pestaña de Clinical Mode.' },
    width: { control: 'inline-radio', options: Object.keys(ANCHOS), description: 'Ancho del contenedor.' },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>

export const Playground: Story = {
  render: ({ kind, width }) => (
    <div className="max-w-full" style={{ width: ANCHOS[width] }}>
      <RegistrosPanel key={`${kind}-${width}`} kind={kind} />
    </div>
  ),
}

const nada = () => {}
const de = (kind: TipoRegistro, estado: string) => registrosDe(kind).find((r) => r.state === estado) ?? registrosDe(kind)[0]!

/* Las tres fichas: nueva, Pending (editable) y fuera de Pending (sólo lectura). */
export const LabOrderDetails: Story = {
  name: 'Lab order detail',
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo className="max-w-[1180px]">
      <Bloque titulo="New lab order" nota="Ordering provider y Order date se completan solos (CON-2215). Teeth & surface arranca en Permanent con la arcada a la vista."><LabOrderDetail registro={nuevoRegistro('Lab orders')} nuevo onVolver={nada} onAccion={nada} /></Bloque>
      <Bloque titulo="Pending: editable"><LabOrderDetail registro={de('Lab orders', 'Pending')} onVolver={nada} onAccion={nada} /></Bloque>
      <Bloque titulo="Delivered: read only" nota="El aviso dice por qué no se edita (CON-2218)."><LabOrderDetail registro={de('Lab orders', 'Delivered')} onVolver={nada} onAccion={nada} /></Bloque>
    </Lienzo>
  ),
}

export const PrescriptionDetails: Story = {
  name: 'Prescription detail',
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo className="max-w-[1180px]">
      <Bloque titulo="New prescription"><PrescriptionDetail registro={nuevoRegistro('Prescriptions')} nuevo onVolver={nada} onAccion={nada} /></Bloque>
      <Bloque titulo="Pending: editable"><PrescriptionDetail registro={de('Prescriptions', 'Pending')} onVolver={nada} onAccion={nada} /></Bloque>
      <Bloque titulo="Active: read only" nota="El documento se habilita en Active, Expired y Canceled (CON-2354)."><PrescriptionDetail registro={de('Prescriptions', 'Active')} onVolver={nada} onAccion={nada} /></Bloque>
    </Lienzo>
  ),
}

export const ReferralDetails: Story = {
  name: 'Referral detail',
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo className="max-w-[1180px]">
      <Bloque titulo="New referral"><ReferralDetail registro={nuevoRegistro('Referrals')} nuevo onVolver={nada} onAccion={nada} /></Bloque>
      <Bloque titulo="Pending: editable"><ReferralDetail registro={de('Referrals', 'Pending')} onVolver={nada} onAccion={nada} /></Bloque>
      <Bloque titulo="Requested: read only" nota="Requested suma Complete y Reject en el ⋮ (CON-2323)."><ReferralDetail registro={de('Referrals', 'Requested')} onVolver={nada} onAccion={nada} /></Bloque>
    </Lienzo>
  ),
}

function AdjuntosVivo({ inicial = [] as Adjunto[], disabled = false }) {
  const [v, setV] = useState<Adjunto[]>(inicial)
  return <Adjuntos value={v} onChange={setV} disabled={disabled} />
}
function CredencialesVivo({ intento = false }) {
  const [v, setV] = useState<Credencial[]>([{ id: 1, tipo: 'NPI', numero: '1234567890', vence: '' }])
  return <Credenciales value={v} onChange={setV} intento={intento} />
}
function DientesVivo() {
  const [marcados, setMarcados] = useState<string[]>(['19'])
  const [actual, setActual] = useState<string | null>('19')
  const [sup, setSup] = useState<SuperficieLab[]>(['O'])
  return (
    <div className="flex flex-wrap items-center gap-6">
      <ArcadaAnatomica denticion="Permanent" marcados={marcados} actual={actual} onToggle={(d) => { setMarcados((m) => (m.includes(d) ? m.filter((x) => x !== d) : [...m, d])); setActual(d) }} className="w-[420px]" />
      <RuedaSuperficies diente={actual} value={sup} onChange={setSup} />
    </div>
  )
}

export const Parts: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const lab = de('Lab orders', 'Pending')
    return (
      <Lienzo>
        <Bloque titulo="Parts">
          <TablaPartes partes={[
            ['Panel', 'Tabla estándar con Filter (Status, Provider), New y el ⋮ por fila. El pie de todas las tablas.', 'RegistrosPanel'],
            ['Título de la ficha', 'Volver, título con el estado, quién y cuándo, el PDF y el ⋮.', 'EncabezadoFicha · BotonDocumento'],
            ['Avisos', 'Por qué no se edita (fuera de Pending o sin permiso de update / create) y los campos que faltan al guardar.', 'AvisosFicha'],
            ['Procedimiento', 'Caso o Independent, diente y superficie; uno debajo del otro, cada uno con su tacho.', 'ProcedimientoResumen · ProcedimientosVinculados'],
            ['Teeth & surface', 'Las arcadas de red.dev y la rueda de superficies del diente elegido (Lab order).', 'ArcadaAnatomica · RuedaSuperficies'],
            ['Attachments', 'Soltar o elegir PDF, JPG o PNG hasta 10MB; cada archivo con su ✕.', 'Adjuntos'],
            ['Credentials', 'Tipo, número y vencimiento del provider externo (New provider).', 'Credenciales'],
            ['Alta rápida', 'New laboratory y New provider, sin salir de la ficha.', 'NewLaboratoryDrawer · NewProviderDrawer'],
          ]} />
        </Bloque>
        <Bloque titulo="Title actions">
          <Muestras>
            <ConRotulo rotulo="PDF available"><BotonDocumento registro={{ ...lab, pdf: true }} onAccion={nada} /></ConRotulo>
            <ConRotulo rotulo="PDF not yet (tooltip with the reason)"><BotonDocumento registro={{ ...lab, pdf: false }} onAccion={nada} /></ConRotulo>
          </Muestras>
        </Bloque>
        <Bloque titulo="Linked procedures">
          <div className="flex max-w-[520px] flex-col gap-3">
            <ProcedimientoResumen p={PROCEDIMIENTOS_LAB[0]!} />
            <ProcedimientosVinculados items={PROCEDIMIENTOS_REFERRAL.slice(0, 2)} onRemove={nada} />
          </div>
        </Bloque>
        <Bloque titulo="Teeth & surface" nota="Tocá un diente para marcarlo y elegí sus superficies en la rueda."><DientesVivo /></Bloque>
        <Bloque titulo="Attachments"><div className="max-w-[520px]"><AdjuntosVivo inicial={[{ nombre: 'panoramic-2026-11.png', bytes: 482000 }]} /></div></Bloque>
        <Bloque titulo="Credentials"><div className="max-w-[640px]"><CredencialesVivo /></div></Bloque>
      </Lienzo>
    )
  },
}

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Notices">
        <div className="flex max-w-[640px] flex-col gap-3">
          <ConRotulo rotulo="Read only (outside Pending)"><AvisosFicha editable={false} nombre="lab order" /></ConRotulo>
          <ConRotulo rotulo="Uncompleted fields"><AvisosFicha editable nombre="prescription" incompleto /></ConRotulo>
          <ConRotulo rotulo="Other error"><AvisosFicha editable nombre="referral" error="Date cannot be in the past." /></ConRotulo>
          <ConRotulo rotulo="Update permission denied"><AvisosFicha editable nombre="referral" sinPermiso="You do not have permission to update this referral." /></ConRotulo>
          <ConRotulo rotulo="Access denied (new record)"><AvisosFicha editable nombre="referral" nuevo sinPermiso="You don't have permission to create referrals." /></ConRotulo>
        </div>
      </Bloque>
      <Bloque titulo="Teeth & surface">
        <Muestras>
          <ConRotulo rotulo="No tooth: wheel off"><RuedaSuperficies diente={null} value={[]} onChange={nada} size={120} /></ConRotulo>
          <ConRotulo rotulo="Disabled (read only)"><RuedaSuperficies diente="19" value={['O', 'D']} onChange={nada} size={120} disabled /></ConRotulo>
          <ConRotulo rotulo="Primary dentition"><ArcadaAnatomica denticion="Primary" marcados={['K']} actual="K" onToggle={nada} className="w-[320px]" /></ConRotulo>
        </Muestras>
      </Bloque>
      <Bloque titulo="Attachments">
        <Muestras>
          <ConRotulo rotulo="Empty"><div className="w-[360px]"><AdjuntosVivo /></div></ConRotulo>
          <ConRotulo rotulo="Disabled"><div className="w-[360px]"><AdjuntosVivo inicial={[{ nombre: 'xray.pdf', bytes: 120000 }]} disabled /></div></ConRotulo>
        </Muestras>
      </Bloque>
      <Bloque titulo="Credentials with errors" nota="Después de intentar guardar con una fila incompleta."><div className="max-w-[640px]"><CredencialesVivo intento /></div></Bloque>
      <Bloque titulo="Linked procedures, read only"><div className="max-w-[520px]"><ProcedimientosVinculados items={PROCEDIMIENTOS_REFERRAL.slice(0, 2)} onRemove={nada} disabled /></div></Bloque>
    </Lienzo>
  ),
}

/* En Riverside Care no se crean ni actualizan referrals: New apagado, el ⋮ carga y apaga, la ficha avisa. */
export const WithoutPermission: Story = {
  name: 'Without permission',
  parameters: { controls: { disable: true }, docs: { story: { inline: false, iframeHeight: 1600 } } },
  render: () => (
    <EnSede sede="Riverside Care">
      <Lienzo className="max-w-[1180px]">
        <Bloque titulo="Panel: New disabled, ⋮ loads and disables" nota="Pasá el mouse por New y abrí el ⋮ de una fila: la primera vez muestra el spinner mientras pide los permisos; Request, Cancel y Delete quedan grises con el motivo, Edit abre la ficha de sólo lectura."><RegistrosPanel kind="Referrals" /></Bloque>
        <Bloque titulo="New referral: Access denied" nota="El aviso arriba, los campos apagados, Save con el motivo y Back."><ReferralDetail registro={nuevoRegistro('Referrals')} nuevo onVolver={nada} onAccion={nada} /></Bloque>
        <Bloque titulo="Pending referral: Update permission denied" nota="Pending, pero sin update.referral: mismo trato que una ficha de sólo lectura, con el motivo del backend."><ReferralDetail registro={de('Referrals', 'Pending')} onVolver={nada} onAccion={nada} /></Bloque>
      </Lienzo>
    </EnSede>
  ),
}

export const Drawers: Story = {
  parameters: { controls: { disable: true }, docs: { story: { inline: false, iframeHeight: 760 } } },
  render: () => <NewLaboratoryDrawer existentes={LABORATORIOS} onClose={nada} onGuardar={nada} />,
}

export const NewProvider: Story = {
  name: 'New provider drawer',
  parameters: { controls: { disable: true }, docs: { story: { inline: false, iframeHeight: 760 } } },
  render: () => <NewProviderDrawer onClose={nada} onGuardar={nada} />,
}

export const Specs: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SpecsMedidas piezas={[
      { nombre: 'PDF button', selector: 'button', children: <BotonDocumento registro={{ ...de('Lab orders', 'Pending'), pdf: true }} onAccion={nada} /> },
      { nombre: 'Procedure card', children: <ProcedimientoResumen p={PROCEDIMIENTOS_LAB[0]!} /> },
      { nombre: 'Notice', children: <AvisosFicha editable={false} nombre="lab order" /> },
    ]} />
  ),
}
