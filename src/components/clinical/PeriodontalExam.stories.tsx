import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bloque, ConRotulo, Lienzo, Muestras, TablaPartes } from '@/design-system/kit'
import { calcularEstimado, type EstimadoProcedimiento } from '@/data/estimaciones'
import { NewConditionDrawer } from './dental/NewConditionDrawer'
import { CONDICIONES } from './dental/condiciones'
import { ProcedureEstimate } from './dental/ProcedureEstimate'
import { PeriodontalExam } from './PeriodontalExam'

const meta = {
  title: 'Modules/Clinical/Periodontal and conditions',
  parameters: {
    layout: 'padded',
    docs: {
      story: { inline: false, iframeHeight: 820 },
      jira: ['CON-2529', 'CON-2083', 'CON-810'],
      description: {
        component: [
          '**Periodontal** como red.dev (2026-11-28): el selector de exámenes, *New exam* como borrador con *Cancel* / *Save measures*, el chart del alto de Dental assessment y los Findings hasta el final.',
          '',
          '**New condition** (`dental/NewConditionDrawer`): la lista de conditions del examen (`dental/condiciones.ts`), cada una con su tipo de área; las que no aplican al área elegida en el chart (piezas, cuadrante, arcada o Mouth) quedan apagadas con el motivo.',
          '',
          '**Procedure estimate** (`dental/ProcedureEstimate`): Primary, Secondary y Adjustment calculados con la tabla de cobertura, o a mano; sin fee no se estima (CON-2529).',
          '',
          '**Probalo:** en *Playground* creá un examen nuevo y cargá medidas; en *New condition* elegí una condition; en *Estimate* pasá a manual y cambiá un importe.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const nada = () => {}

export const Playground: Story = { render: () => <PeriodontalExam /> }

export const NewCondition: Story = {
  name: 'New condition drawer',
  render: () => (
    <NewConditionDrawer open area={{ chips: ['Tooth 19'], piezas: [19], grupo: null }} ausentes={[1, 16]} condiciones={CONDICIONES['Dental assessment']} onClose={nada} onSave={nada} />
  ),
}

function Estimado({ bloqueo }: { bloqueo?: string }) {
  const auto = calcularEstimado('D2740', 1200)
  const [v, setV] = useState<EstimadoProcedimiento>({ automatico: true, primario: auto.primario, secundario: 0, ajuste: auto.ajuste })
  return <ProcedureEstimate codigo="D2740" cobrado={1200} value={v} onChange={setV} bloqueo={bloqueo} />
}

export const Estimate: Story = {
  name: 'Procedure estimate',
  render: () => (
    <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[
          ['Automatic', 'Calculado con la tabla de cobertura del plan; los importes no se editan.', 'ProcedureEstimate'],
          ['Manual', 'Primary, Secondary y Adjustment a mano; el paciente paga el resto.', 'CampoMonto'],
          ['Bloqueo', 'Fuera de los estados que se estiman, el motivo en lugar de los campos.', 'bloqueo'],
        ]} />
      </Bloque>
      <Bloque titulo="States">
        <Muestras>
          <ConRotulo rotulo="Automatic / manual"><div className="w-[520px]"><Estimado /></div></ConRotulo>
          <ConRotulo rotulo="Blocked"><div className="w-[520px]"><Estimado bloqueo="The estimate is locked once the case is accepted." /></div></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
  ),
}
