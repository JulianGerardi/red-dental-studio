import type { Meta, StoryObj } from '@storybook/react-vite'
import { DentalAssessmentExam } from './DentalAssessmentExam'
import { Dispositivos } from '@/design-system/Dispositivos'
import { Bloque, Lienzo, Tabla, TablaPartes } from '@/design-system/kit'

/* Estructura de Buttons (design-system.md, 2026-12-02). Cabecera en dos renglones en celular: README, Responsive (2026-12-01, #307). */
const enIframe = { controls: { disable: true }, docs: { story: { inline: false, iframeHeight: 720 } } }
const sinControles = { controls: { disable: true }, docs: { story: { inline: true } } }

const meta = {
  title: 'Modules/Clinical/DentalAssessmentExam',
  component: DentalAssessmentExam,
  parameters: {
    layout: 'padded',
    docs: {
      story: { inline: false, iframeHeight: 720 },
      decisionsFrom: 'components/clinical/DentalAssessmentExam.tsx',
      description: {
        component: [
          'El examen **Dental assessment** de Clinical Mode, como red.dev: la botonera de selección, el **Dental chart** de la librería (`OdontogramEmbed`, sin el sondaje, que es el examen Periodontal) y lo elegido como *Selected area* de los drawers.',
          '',
          '- **La cabecera del Dental chart** (título, ayuda, Status / Plan y los íconos de vista) va en una fila en escritorio y tablet. **En celular (menos de 640px) pasa a dos renglones** (#307): antes el título quedaba en una columna de 60px y los íconos se salían de la card.',
          '- La librería es una sola por página: cada estado va en su propio iframe.',
          '',
          '**Probalo:** en *Playground* tocá una pieza o elegí un grupo con la botonera; en *States* pasá a Phone para ver la cabecera en dos renglones.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof DentalAssessmentExam>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = { parameters: enIframe }

export const Parts: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <TablaPartes partes={[
        ['Exam actions', 'Add Procedure, Add Condition y View Problem List, arriba del chart.', 'ExamLayout'],
        ['Selection bar', 'Permanent / Primary, arcadas, cuadrantes, Mouth y Clear: eligen piezas en el chart.', 'BotoneraDientes'],
        ['Tooth information', 'El ícono de la pieza activa, arriba a la derecha del lienzo.', 'ToothInfoTrigger'],
        ['Chart header', 'Dental chart, la ayuda de selección, Status / Plan y los íconos de vista (oclusal, números, encía, raíz, ausentes). En celular, dos renglones.', 'OdontogramEmbed · .chart-header'],
        ['Chart', 'La grilla de la librería; scrollea de costado adentro de la card si no entra.', 'react-advanced-odontogram'],
        ['Findings', 'Lo cargado del examen, al alto del chart.', 'ExamLayout findingsAlAlto'],
      ]} />
    </Lienzo>
  ),
}

export const States: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <Bloque titulo="Chart header on each device" nota="Phone: el título y la ayuda arriba, los íconos de vista abajo, envolviendo si hace falta. Tablet y Desktop: todo en una fila.">
        <Dispositivos storyId="modules-clinical-dentalassessmentexam--playground" alto={900} />
      </Bloque>
      <Bloque titulo="Other states" nota="Cada uno es su historia, en su iframe.">
        <Tabla encabezado={['State', 'When', 'Story']} minimo={560}>
          <tr><td className="font-semibold">Default</td><td>Al entrar al examen.</td><td className="font-mono text-[12px] text-ink-muted">Playground</td></tr>
          <tr><td className="font-semibold">Table view selected</td><td>La vista de tabla elegida: el botón queda presionado (aria-pressed).</td><td className="font-mono text-[12px] text-ink-muted">TableViewSelected</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
  ),
}

/* Vista de tabla elegida: el botón queda presionado (aria-pressed). */
export const TableViewSelected: Story = {
  parameters: enIframe,
  play: async (c) => {
    const { userEvent, within } = await import('storybook/test')
    const botones = await within(c.canvasElement).findAllByRole('button', { pressed: false })
    await userEvent.click(botones.find((b) => /table/i.test(b.textContent ?? b.getAttribute('aria-label') ?? '')) ?? botones[0])
  },
}

export const Specs: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <Bloque titulo="Chart header">
        <Tabla encabezado={['Width', 'Layout']} minimo={480}>
          <tr><td className="font-semibold">640px o más</td><td>Una fila: título y ayuda, Status / Plan, la leyenda y los íconos de vista.</td></tr>
          <tr><td className="font-semibold">Menos de 640px</td><td>Envuelve (flex-wrap) con 10px entre renglones; los íconos también envuelven y no pasan del ancho de la card.</td></tr>
        </Tabla>
      </Bloque>
      <Bloque titulo="Rules">
        <Tabla encabezado={['Rule', 'Why']} minimo={480}>
          <tr><td className="font-semibold">Nada se sale de la card</td><td>En celular la cabecera se acomoda en dos renglones; sólo la grilla scrollea de costado.</td></tr>
          <tr><td className="font-semibold">Uno por página</td><td>La librería busca sus nodos por id: nunca dos charts montados a la vez.</td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
  ),
}
