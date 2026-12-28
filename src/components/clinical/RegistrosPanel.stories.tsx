import { Fragment, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bloque, ConRotulo, Lienzo, Muestra, Muestras, SpecsMedidas, Tabla, TablaPartes } from '@/design-system/kit'
import { RowActionsMenu } from '@/components/ui/row-actions-menu'
import { ItemsTarea, accionesDe, etiquetaDe, tituloFicha } from '@/components/dashboard/tareas'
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
          'Las pestañas **Lab order**, **Prescription** y **Referral** de Clinical Mode comparten todo: el panel (`RegistrosPanel`, tabla estándar con *Filter* —Status y Provider— y *New*), la ficha (`FichaClinica`: título con quién y cuándo, el PDF y el ⋮) y la máquina de estados de Pending tasks (`MAQUINA` en `dashboard/tareas`).',
          '',
          '**Estados:** Lab order Pending → Requested → Delivered / Delayed / Rejected / Cancelled; Prescription Pending → Active → Expired / Cancelled; Referral Pending → Requested → Completed / Rejected / Cancelled. Sólo *Pending* se edita. *Delete* en el ⋮. A la ficha se entra sólo desde el ⋮ (sin clic en la fila). Ninguna pide encuentro abierto.',
          '',
          '**Edit o View (2026-12-26):** en *Pending*, el ⋮ empieza con *Edit* (lápiz) y la ficha se titula *Edit lab order*, con *Cancel* y *Save*. En todo estado posterior, *View* (ojo) ocupa ese lugar, siempre habilitado: abre la misma ficha con los campos apagados, titulada *View lab order*, y al pie queda sólo *Back*. *View PDF* va segundo. Se ve en *Edit or View by state*.',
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

/* Los estados de cada máquina, en orden; el menú y el título salen del código (`accionesDe`, `tituloFicha`). */
const ESTADOS: [TipoRegistro, string[]][] = [
  ['Lab orders', ['Pending', 'Requested', 'Delayed', 'Delivered', 'Rejected', 'Canceled']],
  ['Prescriptions', ['Pending', 'Active', 'Expired', 'Canceled']],
  ['Referrals', ['Pending', 'Requested', 'Completed', 'Rejected', 'Canceled']],
]

export const EditOrView: Story = {
  name: 'Edit or View by state',
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo className="max-w-[1180px]">
      <Bloque titulo="The ⋮ before and after Pending" nota="View ocupa el lugar de Edit, con el ojo en vez del lápiz. Nunca van los dos juntos.">
        <div className="flex flex-wrap items-start gap-8">
          {(['Pending', 'Requested', 'Delivered'] as const).map((estado) => (
            <Muestra key={estado} titulo={estado} nota={estado === 'Pending' ? 'Se puede modificar: Edit.' : estado === 'Requested' ? 'Ya se pidió: View y los pasos que siguen.' : 'Estado final: View y el documento.'} ancho={260}>
              <div className="flex justify-end pr-2" style={{ height: 300 }}>
                <RowActionsMenu label={`lab order ${estado}`} abierto><ItemsTarea task={de('Lab orders', estado)} onAccion={nada} pdf /></RowActionsMenu>
              </div>
            </Muestra>
          ))}
        </div>
      </Bloque>
      <Bloque titulo="Every state" nota="Leído del código. View PDF se suma en segundo lugar cuando el registro ya tiene documento.">
        <Tabla encabezado={['Record', 'State', 'Title', '⋮', 'Footer']} minimo={820}>
          {ESTADOS.map(([kind, estados]) => (
            <Fragment key={kind}>
              {estados.map((state) => {
                const t = { ...de(kind, state), state }
                const acciones = accionesDe(t).map(etiquetaDe)
                return (
                  <tr key={state}>
                    <td className="font-semibold">{kind}</td>
                    <td>{state}</td>
                    <td>{tituloFicha(t)}</td>
                    <td>{acciones.join(' · ')}</td>
                    <td>{acciones[0] === 'Edit' ? 'Cancel · Save' : 'Back'}</td>
                  </tr>
                )
              })}
            </Fragment>
          ))}
        </Tabla>
      </Bloque>
    </Lienzo>
  ),
}

/* Las tres fichas: nueva, Pending (Edit) y fuera de Pending (View, sólo lectura). */
export const LabOrderDetails: Story = {
  name: 'Lab order detail',
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo className="max-w-[1180px]">
      <Bloque titulo="New lab order" nota="Ordering provider y Order date se completan solos (CON-2215). Teeth & surface arranca en Permanent con la arcada a la vista."><LabOrderDetail registro={nuevoRegistro('Lab orders')} nuevo onVolver={nada} onAccion={nada} /></Bloque>
      <Bloque titulo="Pending: editable"><LabOrderDetail registro={de('Lab orders', 'Pending')} onVolver={nada} onAccion={nada} /></Bloque>
      <Bloque titulo="Delivered: View lab order" nota="Sólo lectura: el aviso dice por qué no se edita (CON-2218) y al pie queda sólo Back."><LabOrderDetail registro={de('Lab orders', 'Delivered')} onVolver={nada} onAccion={nada} /></Bloque>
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
      <Bloque titulo="Active: View prescription" nota="Sólo lectura, sin Save. El documento se habilita en Active, Expired y Canceled (CON-2354)."><PrescriptionDetail registro={de('Prescriptions', 'Active')} onVolver={nada} onAccion={nada} /></Bloque>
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
      <Bloque titulo="Requested: View referral" nota="Sólo lectura, sin Save. Requested suma Complete y Reject en el ⋮ (CON-2323)."><ReferralDetail registro={de('Referrals', 'Requested')} onVolver={nada} onAccion={nada} /></Bloque>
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
            ['Título de la ficha', 'Volver, New / Edit / View y la entidad con su estado, quién y cuándo, el PDF y el ⋮.', 'EncabezadoFicha · tituloFicha · BotonDocumento'],
            ['Avisos', 'Por qué no se edita (fuera de Pending o sin permiso de update / create) y los campos que faltan al guardar.', 'AvisosFicha'],
            ['Pie', 'Cancel y Save; en View, sólo Back.', 'FormFooter'],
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
