import type { Meta, StoryObj } from '@storybook/react-vite'
import { ESTUDIOS_RX } from '@/data/clinical-mode'
import { EscenaPlaca, PinRx, Placa, TiraPlacas } from './RadiographyViewer'

const meta = {
  title: 'Modules/Clinical/RadiographyViewer parts',
  parameters: { layout: 'padded', docs: { story: { inline: false, iframeHeight: 560 } } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Plate: Story = {
  render: () => <div className="flex gap-4"><div className="h-40 w-64"><Placa id="a" /></div><div className="h-24 w-40"><Placa id="b" chica /></div></div>,
}
/* El punto: número del finding y color de su estado; sin finding, el pendiente recién marcado. */
export const Pins: Story = {
  render: () => <div className="flex gap-3"><PinRx punto={{ id: 'n', n: 0, x: 0, y: 0 }} /><PinRx punto={{ id: 'a', n: 2, x: 0, y: 0 }} activo /></div>,
}
export const Stage: Story = {
  render: () => (
    <div className="w-[640px]">
      <EscenaPlaca placa="rx1-p1" puntos={[]} activo={null} onActivo={() => {}} onElegir={() => {}} marcando={false} onMarcar={() => {}} enfoque={null} />
    </div>
  ),
}
export const Thumbnails: Story = {
  render: () => <TiraPlacas estudio={ESTUDIOS_RX[2]} actual="rx3-p1" conteo={(p) => (p === 'rx3-p1' ? 1 : 0)} onElegir={() => {}} onAgregar={() => {}} />,
}
