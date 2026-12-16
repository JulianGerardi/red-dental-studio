import type { Meta, StoryObj } from '@storybook/react-vite'
import { tokensTema } from './tokens'
import { tamanosDeTexto } from './audit'
import { Codigo, Page, Seccion } from './Page'
import { SiNo, Valores } from './guias/guia'

const meta = {
  title: 'Foundations/Typography',
  parameters: { layout: 'fullscreen', options: { showPanel: false } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const EJEMPLO = 'Sarah Stone, treatment plan accepted'

export const Escala: Story = {
  name: 'Typography',
  render: () => (
    <Page
      titulo="Typography"
      bajada="Una sola familia, Inter. La escala sale de lo que el código usa hoy: cada tamaño con la cantidad de veces que aparece."
    >
      <Seccion titulo="Familia">
        <p className="text-[32px] leading-tight font-semibold">Inter</p>
        <p className="mt-1 text-[13px] text-ink-muted">
          <Codigo>--font-sans: {tokensTema['font-sans']}</Codigo>
        </p>
        <div className="mt-4 flex flex-wrap gap-6 text-[20px]">
          {[400, 500, 600, 700].map((w) => (
            <span key={w} style={{ fontWeight: w }}>Aa {w}</span>
          ))}
        </div>
      </Seccion>

      <Seccion
        titulo="Tamaños en uso"
        nota="Lo que el código usa hoy, contado. Los que casi no se usan son ilustraciones (Help, Login, odontograma) o candidatos a unificarse."
      >
        <div className="overflow-hidden rounded-lg border border-line">
          {tamanosDeTexto.map((t) => {
            const px = parseFloat(t.valor.replace('text-[', ''))
            return (
              <div key={t.valor} className="flex items-baseline gap-4 border-t border-line-soft px-4 py-2.5 first:border-t-0">
                <span className="w-24 shrink-0"><Codigo>{t.valor}</Codigo></span>
                <span className="w-24 shrink-0 text-[12px] text-ink-muted">{t.usos} usos</span>
                <span className="min-w-0 truncate" style={{ fontSize: px }}>{EJEMPLO}</span>
              </div>
            )
          })}
        </div>
      </Seccion>

      <Seccion titulo="La escala" nota="Normalización del 2026-11-20 (figma/README.md): mínimo 11 px para texto común y pills; 10 px sólo para rótulos en mayúscula y números dentro de un círculo.">
        <Valores filas={[
          ['PageTitle · 20 / 600', <span className="text-[20px] font-semibold">Patients</span>, 'El título de la pantalla (ui/page-title).'],
          ['Card · 15 / 700', <span className="text-[15px] font-bold">Today appointments</span>, 'El título de una card o un panel.'],
          ['Section · 14 / 700', <span className="text-[14px] font-bold">Contact information</span>, 'Una sección dentro de un formulario o una card, en h2.'],
          ['Body · 13 / 400', <span className="text-[13px]">Sarah Stone, treatment plan accepted</span>, 'Texto, celdas de tabla, botones md y lg.'],
          ['Small · 12 / 500', <span className="text-[12px] font-medium">Date of birth</span>, 'Rótulos de campo, botones sm, metadatos.'],
          ['Caption · 11 / 600', <span className="text-[11px] font-semibold text-ink-muted">STATUS</span>, 'Encabezados de tabla, pills, ayudas y errores de campo.'],
        ]} />
      </Seccion>

      <Seccion titulo="Do / Don't">
        <SiNo
          si={{ texto: 'Los tamaños de la escala, con el peso de su rol.', ejemplo: <div className="flex flex-col gap-1"><span className="text-[15px] font-bold">Recent patients</span><span className="text-[13px] text-ink-muted">3 patients today</span></div> }}
          no={{ texto: 'Tamaños y pesos sueltos (17 / 600, 14.5, text-black).', ejemplo: <div className="flex flex-col gap-1"><span className="text-[17px] font-semibold text-black">Recent patients</span><span className="text-[14.5px] text-ink-muted">3 patients today</span></div> }}
        />
      </Seccion>
    </Page>
  ),
}
