import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bloque, Lienzo, TablaPartes } from '@/design-system/kit'
import { ENCUENTROS_HISTORIAL } from '@/data/historial'
import { TAREAS_PACIENTE } from '@/components/dashboard/dashboard-data'
import { documentoTarea } from '@/components/dashboard/documentoTarea'
import { FirmarDialog, VistaDocumento } from '@/pages/ClinicalNote'
import { PatientSummaryNote } from './PatientSummaryNote'
import { PatientSummaryPanel } from './PatientSummaryPanel'

const meta = {
  title: 'Modules/Clinical/Patient summary',
  parameters: {
    layout: 'padded',
    docs: {
      story: { inline: false, iframeHeight: 760 },
      jira: ['CON-2727', 'CON-2728', 'CON-2730', 'CON-2731'],
      description: {
        component: [
          'La pestaña **Patient summary** de Clinical Mode (antes *Planned*): la tabla de encuentros del paciente con fecha, provider, los procedimientos (el primero y "+N"), Exams, Ref, Lab y Prescription (tilde o raya), la nota y su estado de firma, y el ⋮ con *View clinical note*.',
          '',
          'La nota abre en `ui/document-viewer` sin salir de la pestaña (`?note=<id>`) y es la plantilla *Clinical note* de `src/pdfs` completada con los eventos del encuentro. Se firma con el encuentro Completed o Fulfilled (pide usuario y contraseña otra vez, `FirmarDialog`); firmar pasa Completed a Fulfilled. Una nota firmada suma *Add addendum*. Download baja el archivo que genera el backend.',
          '',
          '**Probalo:** en *Playground* elegí encuentros, abrí la nota desde el ⋮, firmala y sumale un addendum.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const nada = () => {}
const sinFirmar = ENCUENTROS_HISTORIAL.find((e) => (e.estado === 'Completed' || e.estado === 'Fulfilled') && !e.firmada) ?? ENCUENTROS_HISTORIAL[0]!
const nota = TAREAS_PACIENTE.find((t) => t.kind === 'Clinical note') ?? TAREAS_PACIENTE[0]!

export const Playground: Story = { render: () => <PatientSummaryPanel /> }

export const Parts: Story = {
  render: () => (
    <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[
          ['Tabla de encuentros', 'Tabla estándar: Date, Provider, Procedures (+N despliega la lista), Exams, Ref, Lab, Prescription y Clinical note.', 'PatientSummaryPanel'],
          ['Celdas', 'El primer procedimiento y "+N"; tilde o raya; la nota con Signed / Unsigned.', 'ProcedimientosCelda · Hecho · NotaCelda'],
          ['Nota', 'El visor con la plantilla Clinical note completada, Sign y Add addendum.', 'PatientSummaryNote · DocumentViewer'],
          ['Firma', 'Login to sign: usuario y contraseña; con addendum, el texto y el login juntos.', 'FirmarDialog'],
          ['Documento de una tarea', 'La nota de Pending tasks como hoja armada (/patients/:id/clinical-note/:noteId).', 'VistaDocumento'],
        ]} />
      </Bloque>
    </Lienzo>
  ),
}

export const Note: Story = {
  name: 'Clinical note (unsigned)',
  parameters: { layout: 'fullscreen' },
  render: () => <PatientSummaryNote encuentro={sinFirmar} paciente="John Smith" onBack={nada} />,
}

export const SignDialog: Story = {
  name: 'Sign dialog',
  render: () => <FirmarDialog onCancel={nada} onFirmar={nada} />,
}

export const AddendumDialog: Story = {
  name: 'Add addendum dialog',
  render: () => <FirmarDialog addendum onCancel={nada} onFirmar={nada} />,
}

export const TaskNote: Story = {
  name: 'Task clinical note (sheet)',
  render: () => <div className="max-w-[860px]"><VistaDocumento doc={documentoTarea(nota)} /></div>,
}
