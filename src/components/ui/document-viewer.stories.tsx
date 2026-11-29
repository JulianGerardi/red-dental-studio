import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bloque, Lienzo, TablaPartes } from '@/design-system/kit'
import { hojaDeRegistro, registrosDe } from '@/components/clinical/registros'
import { Button } from './button'
import { DocumentHtml } from './document-html'
import { DocumentSheet } from './document-sheet'
import { DocumentViewer } from './document-viewer'
import { Pill } from './pill'

type Args = { title: string; loading: boolean; notice: string; conPie: boolean }

const meta = {
  title: 'Components/Overlays/DocumentViewer',
  parameters: {
    layout: 'fullscreen',
    docs: {
      story: { inline: false, iframeHeight: 760 },
      jira: ['CON-2731', 'CON-2727', 'CON-2728', 'CON-2730'],
      description: {
        component: [
          'El visor de documentos a pantalla completa: barra con *Back*, el título y su estado, *View PDF* a la derecha, un aviso opcional debajo y la hoja en el centro. Lo usan el consentimiento, la nota clínica de Patient Summary y los PDF de Lab order, Prescription y Referral.',
          '',
          'La hoja puede ser `DocumentSheet` (armada con piezas: membrete, datos en tres columnas, secciones numeradas y firmas) o `DocumentHtml` (la plantilla de `src/pdfs` completada, la misma que recibe el backend).',
          '',
          '**Probalo:** en *Playground* prendé *loading* (Preparing document…), escribí un aviso o sumá la barra de abajo.',
        ].join('\n'),
      },
    },
  },
  args: { title: 'Lab order', loading: false, notice: '', conPie: false },
  argTypes: {
    title: { control: 'text' },
    loading: { control: 'boolean', description: 'Preparing document… en lugar de la hoja; View PDF espera.' },
    notice: { control: 'text', description: 'Una línea debajo de la barra (firma pendiente, cambios sin guardar).' },
    conPie: { control: 'boolean', description: 'La barra de abajo, sólo cuando hay algo para hacer.' },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>

const registro = registrosDe('Lab orders')[0]!
const html = hojaDeRegistro(registro) ?? '<!DOCTYPE html><p>Lab order</p>'
const nada = () => {}

export const Playground: Story = {
  render: (a) => (
    <DocumentViewer
      title={a.title} subtitle={registro.person} status={<Pill tone="warning" size="sm">{registro.state}</Pill>} backLabel="Back to lab orders"
      onBack={nada} onPdf={nada} loading={a.loading} notice={a.notice || undefined}
      footer={a.conPie ? <div className="flex justify-end gap-2"><Button variant="secondary">Cancel</Button><Button>Sign</Button></div> : undefined}
    >
      <DocumentHtml html={html} title={a.title} />
    </DocumentViewer>
  ),
}

export const Sheet: Story = {
  name: 'DocumentSheet',
  parameters: { controls: { disable: true }, layout: 'padded' },
  render: () => (
    <DocumentSheet
      clinic={{ initials: 'AB', name: 'Abril Dental Studio', detail: '123 Biscayne Blvd, Miami, FL' }}
      meta={['Consent sent', '09/23/2026 — 10:30 AM']}
      type="Informed consent" title="Crown – porcelain/ceramic"
      summary={[{ label: 'Patient', value: 'John Smith' }, { label: 'Date of birth', value: '11/02/1975' }, { label: 'Provider', value: 'Dr. Elena Martinez' }]}
      sections={[{ title: 'Procedure', content: 'Preparation of tooth 19 and placement of a ceramic crown.' }, { title: 'Risks', content: 'Sensitivity, fracture of the crown, need for root canal treatment.' }]}
      signatures={[{ role: 'Patient / legal guardian', name: 'John Smith' }, { role: 'Provider', name: 'Dr. Elena Martinez', signed: { date: '09/23/2026', text: 'Elena Martinez' } }]}
      footer="Abril Dental Studio · Informed consent · John Smith"
    />
  ),
}

export const Parts: Story = {
  parameters: { controls: { disable: true }, layout: 'padded' },
  render: () => (
    <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[
          ['Barra', 'Back con su destino, subtítulo, título, estado y View PDF (en el celular, sólo el ícono).', 'DocumentViewer'],
          ['Aviso', 'Una línea debajo de la barra, en el tono de lo que pasa.', 'notice · noticeTone'],
          ['Hoja HTML', 'La plantilla de src/pdfs con sus datos, en un iframe aislado.', 'DocumentHtml'],
          ['Hoja armada', 'Membrete, datos en tres columnas, secciones numeradas y firmas.', 'DocumentSheet'],
          ['Pie', 'Sólo si hay algo para hacer (Sign, Add addendum).', 'footer'],
        ]} />
      </Bloque>
    </Lienzo>
  ),
}

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <DocumentViewer title="Clinical note" subtitle="John Smith" onBack={nada} onPdf={nada} pdfDisabled loading notice="This note is not signed yet." noticeTone="info">
      <DocumentHtml html={html} title="Clinical note" />
    </DocumentViewer>
  ),
}
