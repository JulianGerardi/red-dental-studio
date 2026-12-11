import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  EXAM_PANEL_TABS, ExamPanelHeader, type ExamPanelTab,
  MOTIVO_NO_FINDING_CON_CONDICIONES, MOTIVO_NO_FINDING_YA_MARCADO, MOTIVO_REVIEW_SIN_CONDICIONES, MOTIVO_REVIEW_YA_HECHO,
} from './ExamPanelHeader'
import { Button } from '@/components/ui/button'
import { ConMotivo } from '@/components/ui/tooltip'
import { Bloque, Forzar, Lienzo, Muestra, SpecsMedidas, Tabla, TablaPartes, Token } from '@/design-system/kit'

/* Estructura de Buttons (design-system.md, 2026-12-01). Reglas de red.dev en clinical-mode.md (#280). */
type NoFinding = 'available' | 'withConditions' | 'alreadyMarked'
type Review = 'available' | 'noConditions' | 'reviewed'
type Args = { tab: ExamPanelTab; noFinding: NoFinding; review: Review }

const MOTIVO_NF: Record<NoFinding, string | undefined> = { available: undefined, withConditions: MOTIVO_NO_FINDING_CON_CONDICIONES, alreadyMarked: MOTIVO_NO_FINDING_YA_MARCADO }
const REVIEW: Record<Review, { motivo?: string; revisado?: boolean }> = {
  available: {}, noConditions: { motivo: MOTIVO_REVIEW_SIN_CONDICIONES }, reviewed: { motivo: MOTIVO_REVIEW_YA_HECHO, revisado: true },
}
const nada = () => {}

const meta = {
  title: 'Modules/Clinical/Dental/ExamPanelHeader',
  parameters: {
    layout: 'padded',
    docs: {
      decisionsFrom: 'components/clinical/dental/ExamPanelHeader.tsx',
      description: {
        component: [
          'El encabezado del panel de cada examen (`ExamPanelHeader`): **Findings | Review exam** como segmented control y, a la derecha, la acción de la mitad activa, con las reglas de red.dev (#280; `reglasReview` y `reglasNoFinding` en `ExamLayout`, para todos los exámenes).',
          '',
          '- **No finding** (Findings): pregunta antes de marcar. Apagado (disabled) si el examen ya tiene condiciones o si ya lo marcaste hoy.',
          '- **Review Exam** (Review exam): uno por profesional por día; después dice *Reviewed* con tilde. Sin findings no se revisa.',
          '- **El motivo va en un tooltip** del botón apagado (`ConMotivo`): el span recibe el hover, porque un botón apagado no dispara eventos.',
          '',
          '**Probalo:** en *Playground* cambiá la pestaña y el estado de cada acción desde *Controls*; pasá el mouse por el botón apagado.',
        ].join('\n'),
      },
    },
  },
  args: { tab: 'Findings', noFinding: 'available', review: 'available' },
  argTypes: {
    tab: { control: 'inline-radio', options: EXAM_PANEL_TABS, description: 'La mitad activa del panel.' },
    noFinding: { control: 'inline-radio', options: ['available', 'withConditions', 'alreadyMarked'], description: 'Estado de No finding (pestaña Findings).' },
    review: { control: 'inline-radio', options: ['available', 'noConditions', 'reviewed'], description: 'Estado de Review Exam (pestaña Review exam).' },
  },
  decorators: [(Story) => <div className="w-[520px] max-w-full"><Story /></div>],
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>
const sinControles = { controls: { disable: true } }

function Demo({ tab: inicial, noFinding, review }: Args) {
  const [tab, setTab] = useState<ExamPanelTab>(inicial)
  return <ExamPanelHeader tab={tab} onTabChange={setTab} onNewReview={nada} noFinding={{ motivo: MOTIVO_NF[noFinding], onMarcar: nada }} review={REVIEW[review]} />
}
const Encabezado = (a: Partial<Args>) => <Demo tab="Findings" noFinding="available" review="available" {...a} />

export const Playground: Story = { render: (a) => <Demo key={JSON.stringify(a)} {...a} /> }

export const Parts: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <Bloque><Encabezado /></Bloque>
      <TablaPartes partes={[
        ['Segmented control', 'Findings | Review exam: cambia la mitad del panel.', 'ui/tabs'],
        ['No finding', 'Marca el examen sin hallazgos, con confirmación. Sólo en Findings.', 'buttonClasses sm · ConfirmDialog'],
        ['Review Exam', 'Abre la nota del review; ya hecho hoy dice Reviewed. Sólo en Review exam.', 'buttonClasses sm'],
        ['Reason', 'El motivo del botón apagado, en un tooltip abajo.', 'ConMotivo · Tooltip'],
      ]} />
    </Lienzo>
  ),
}

export const States: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <div className="flex flex-col gap-6">
        <Muestra titulo="No finding · available"><Encabezado /></Muestra>
        <Muestra titulo="No finding · disabled, conditions present" nota={MOTIVO_NO_FINDING_CON_CONDICIONES}><Encabezado noFinding="withConditions" /></Muestra>
        <Muestra titulo="No finding · disabled, already marked today" nota={MOTIVO_NO_FINDING_YA_MARCADO}><Encabezado noFinding="alreadyMarked" /></Muestra>
        <Muestra titulo="Review Exam · available"><Encabezado tab="Review exam" /></Muestra>
        <Muestra titulo="Review Exam · disabled, no conditions" nota={MOTIVO_REVIEW_SIN_CONDICIONES}><Encabezado tab="Review exam" review="noConditions" /></Muestra>
        <Muestra titulo="Reviewed" nota={MOTIVO_REVIEW_YA_HECHO}><Encabezado tab="Review exam" review="reviewed" /></Muestra>
        <Muestra titulo="Reason tooltip" nota="Hover sobre el botón apagado.">
          <div className="pb-14"><Forzar selector="span[tabindex]" estado="click">
            <ConMotivo motivo={MOTIVO_REVIEW_SIN_CONDICIONES}><Button size="sm" disabled>Review Exam</Button></ConMotivo>
          </Forzar></div>
        </Muestra>
      </div>
    </Lienzo>
  ),
}

export const Specs: Story = {
  parameters: sinControles,
  render: () => (
    <>
      <SpecsMedidas piezas={[
        { nombre: 'No finding', selector: 'button:not([role=tab])', children: <Encabezado /> },
        { nombre: 'Disabled', selector: 'button:not([role=tab])', children: <Encabezado noFinding="withConditions" /> },
      ]} />
      <Lienzo>
        <Bloque titulo="Colors">
          <Tabla encabezado={['Part', 'Token']} minimo={420}>
            <tr><td className="font-semibold">Action</td><td>Button primary sm</td></tr>
            <tr><td className="font-semibold">Disabled fill</td><td><Token nombre="surface-muted" /></td></tr>
            <tr><td className="font-semibold">Disabled text</td><td><Token nombre="ink-faint" /></td></tr>
          </Tabla>
        </Bloque>
      </Lienzo>
    </>
  ),
}
