import type { Meta, StoryObj } from '@storybook/react-vite'
import { ESTUDIOS_RX } from '@/data/clinical-mode'
import { RadiographyViewer } from './RadiographyViewer'

const meta = {
  title: 'Modules/Clinical/RadiographyViewer',
  component: RadiographyViewer,
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, iframeHeight: 760 } } },
  args: { estudio: ESTUDIOS_RX[0], onClose: () => {}, onAgregarImagenes: () => {}, reviews: [], onReview: () => {} },
} satisfies Meta<typeof RadiographyViewer>

export default meta
type Story = StoryObj<typeof meta>

/* Estudio con tres placas: puntos numerados con el color de su estado y la columna de findings de la placa. */
export const Default: Story = {}

/* Una placa sin findings marcados: el vacío de la columna. */
export const EmptyImage: Story = { args: { estudio: ESTUDIOS_RX[1] } }
