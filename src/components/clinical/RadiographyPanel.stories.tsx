import type { Meta, StoryObj } from '@storybook/react-vite'
import { ESTUDIOS_RX } from '@/data/clinical-mode'
import { EstudioCard, RadiographyPanel } from './RadiographyPanel'
import { escribir, esperar, secuencia } from '@/design-system/play'
import { setEstadoEncuentro } from '@/lib/encuentro'

const meta = {
  title: 'Modules/Clinical/RadiographyPanel',
  component: RadiographyPanel,
  parameters: { layout: 'padded', docs: { story: { inline: false, iframeHeight: 720 } } },
} satisfies Meta<typeof RadiographyPanel>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/* Búsqueda sin resultados: estado vacío "No exams found". */
export const NoResults: Story = { play: secuencia(escribir(/search/i, 'zzzz'), esperar(/no exams found/i)) }

/* La card de un estudio (CON-1659): primera placa, fecha, cantidad de imágenes, profesionales, findings y Reviewed. */
export const ExamCard: Story = {
  render: () => <div className="w-[260px]"><EstudioCard estudio={ESTUDIOS_RX[0]} hallazgos={4} revisado onAbrir={() => {}} /></div>,
}

/* Sin encuentro en curso, Add Exam queda disabled con el motivo de red.dev (ver Modules / Clinical / Radiographic). */
export const DisabledWithoutEncounter: Story = {
  render: () => { setEstadoEncuentro('sinEmpezar'); return <RadiographyPanel /> },
}
