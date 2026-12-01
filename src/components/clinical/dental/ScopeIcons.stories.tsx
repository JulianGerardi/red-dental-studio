import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArchIcon, Cuadrante, IconoArea, IconoDental, ScopeIcon, type FormaDental } from './ScopeIcons'
import { CajaIcono } from './ProcedureRow'
import { SCOPES } from './data'
import { Bloque, Lienzo, Muestra, SpecsMedidas, Tabla, TablaPartes, Token } from '@/design-system/kit'

/* Estructura de Buttons (design-system.md, 2026-12-01). Iconografía dental de #284 (clinical-mode.md, 2026-11-30). */
const FORMAS: FormaDental[] = ['Tooth', 'Surface', 'Quadrant', 'Arch', 'Mouth']
const AREAS = ['Tooth', 'Range', 'Quadrant', 'Arch', 'Mouth', 'Intraoral', 'Extraoral'] as const
type Args = { forma: FormaDental; enCaja: boolean }

const meta = {
  title: 'Modules/Clinical/Dental/ScopeIcon',
  parameters: {
    layout: 'padded',
    docs: {
      jira: ['CON-3700'],
      decisionsFrom: 'components/clinical/dental/ScopeIcons.tsx',
      description: {
        component: [
          'La **iconografía dental** (`IconoDental` en `ScopeIcons.tsx`): diente, superficie, cuadrante, arcada y boca dibujados con el trazo de lucide (24 px de caja, trazo 2, puntas redondeadas), así conviven con el resto de los íconos de la app.',
          '',
          '- `ScopeIcon` elige el ícono del alcance de un procedimiento y `IconoArea` el del área de tratamiento de un finding (CON-3700).',
          '- `tooth.svg`, `arch.svg` y `mouth.svg` dejaron de usarse (#284). *Mouth* lleva la boca; la cara de landmark va en blanco.',
          '- Van **blancos sobre su cuadrado** (`CajaIcono`, `CuadradoArea`), como en las filas para elegir de New procedure y New condition.',
          '',
          '**Probalo:** en *Playground* elegí la forma y si va sobre su cuadrado desde *Controls*.',
        ].join('\n'),
      },
    },
  },
  args: { forma: 'Tooth', enCaja: true },
  argTypes: {
    forma: { control: 'inline-radio', options: FORMAS, description: 'Qué dibuja.' },
    enCaja: { control: 'boolean', description: 'Sobre el cuadrado azul (blanco), como en la app; si no, en el color del texto.', table: { category: 'Preview' } },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>
const sinControles = { controls: { disable: true } }

export const Playground: Story = {
  render: ({ forma, enCaja }) => enCaja
    ? <CajaIcono estado="default"><IconoDental forma={forma} /></CajaIcono>
    : <IconoDental forma={forma} className="size-6 text-ink" />,
}

export const Parts: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <div className="flex flex-wrap items-center gap-6">
        {FORMAS.map((f) => <Muestra key={f} titulo={f}><IconoDental forma={f} className="size-6 text-ink" /></Muestra>)}
      </div>
      <TablaPartes partes={[
        ['Tooth', 'La pieza dental, con la corona y dos raíces.', 'IconoDental forma="Tooth"'],
        ['Surface', 'El diente con una cara marcada.', 'IconoDental forma="Surface"'],
        ['Quadrant', 'Un cuarto de la boca.', 'Cuadrante'],
        ['Arch', 'La arcada.', 'IconoDental forma="Arch" · ArchIcon'],
        ['Mouth', 'La boca entera ("Entire oral cavity").', 'IconoDental forma="Mouth"'],
      ]} />
      <Bloque titulo="Quadrant alone" nota="Cuadrante es el trazo del cuadrante, sin el svg alrededor.">
        <svg viewBox="0 0 24 24" className="size-6 text-ink" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><Cuadrante /></svg>
      </Bloque>
    </Lienzo>
  ),
}

export const States: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <Bloque titulo="Procedure scope" nota="ScopeIcon sobre su cuadrado, como en las filas de New procedure.">
        <div className="flex flex-wrap items-center gap-4">
          {SCOPES.map((s) => <span key={s} className="flex items-center gap-1.5 text-sm"><CajaIcono estado="default"><ScopeIcon scope={s} /></CajaIcono> {s}</span>)}
          <span className="flex items-center gap-1.5 text-sm"><CajaIcono estado="default"><ArchIcon /></CajaIcono> ArchIcon</span>
        </div>
      </Bloque>
      <Bloque titulo="Treatment area" nota="IconoArea de cada tipo de área de un finding (CON-3700).">
        <div className="flex flex-wrap items-center gap-4">
          {AREAS.map((t) => <span key={t} className="flex items-center gap-1.5 text-sm"><CajaIcono estado="default"><IconoArea tipo={t} /></CajaIcono> {t}</span>)}
        </div>
      </Bloque>
      <Bloque titulo="Box states" nota="El cuadrado cambia con la fila: default, elegido y apagado.">
        <div className="flex flex-wrap items-center gap-4">
          {(['default', 'selected', 'disabled'] as const).map((e) => (
            <Muestra key={e} titulo={e}><CajaIcono estado={e}><IconoDental forma="Tooth" /></CajaIcono></Muestra>
          ))}
        </div>
      </Bloque>
    </Lienzo>
  ),
}

export const Specs: Story = {
  parameters: sinControles,
  render: () => (
    <>
      <SpecsMedidas piezas={FORMAS.map((f) => ({ nombre: f, selector: 'span', children: <CajaIcono estado="default"><IconoDental forma={f} /></CajaIcono> }))} />
      <Lienzo>
        <Bloque titulo="Colors">
          <Tabla encabezado={['Part', 'Token']} minimo={360}>
            <tr><td className="font-semibold">Icon on its box</td><td><Token nombre="white" /></td></tr>
            <tr><td className="font-semibold">Box</td><td><Token nombre="dash-blue" /></td></tr>
          </Tabla>
        </Bloque>
      </Lienzo>
    </>
  ),
}
