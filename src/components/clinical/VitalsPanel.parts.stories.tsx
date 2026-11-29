import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DIASTOLICA, HISTORIAL_VITALES, SIMPLES, SISTOLICA } from '@/data/vitales'
import { CampoVitalInput, Medidor } from './VitalsPanel'
import { TendenciaVital } from './VitalMeasuresFlotante'

const meta = { title: 'Modules/Clinical/VitalsPanel parts', parameters: { layout: 'padded' } } satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const TEMP = SIMPLES[0]!.campo

function NumberDemo() {
  const [v, setV] = useState<number | null>(120)
  return <div className="w-[260px]"><CampoVitalInput campo={SISTOLICA} valor={v} onChange={setV} /></div>
}
export const NumberField: Story = { render: () => <NumberDemo /> }

function GaugeDemo() {
  const [v, setV] = useState<number | null>(100.2)
  return (
    <div className="w-[260px]">
      <Medidor arcos={[{ etiqueta: 'Temperature', min: TEMP.min, max: TEMP.max, paso: TEMP.paso, valor: v, zonas: TEMP.zonas, onValor: setV }]}>
        <span className="text-sm">{v ?? '--'} °F</span>
      </Medidor>
    </div>
  )
}
export const Gauge: Story = { render: () => <GaugeDemo /> }

function PressureDemo() {
  const [s, setS] = useState<number | null>(135)
  const [d, setD] = useState<number | null>(85)
  return (
    <div className="w-[260px]">
      <Medidor arcos={[
        { etiqueta: 'Systolic', min: SISTOLICA.min, max: SISTOLICA.max, paso: 1, valor: s, zonas: SISTOLICA.zonas, onValor: setS },
        { etiqueta: 'Diastolic', min: DIASTOLICA.min, max: DIASTOLICA.max, paso: 1, valor: d, zonas: DIASTOLICA.zonas, onValor: setD },
      ]}>
        <span className="text-sm">{s}/{d} mmHg</span>
      </Medidor>
    </div>
  )
}
export const PressureGauge: Story = { render: () => <PressureDemo /> }

export const Trend: Story = {
  render: () => (
    <div className="w-[1000px]">
      <TendenciaVital
        medida={{ nombre: 'Temperature', unidad: '°F', series: [{ nombre: 'Temperature', valor: (r) => r.temperatura, zonas: TEMP.zonas }], banda: [95, 99.5], decimales: 1 }}
        datos={HISTORIAL_VITALES}
      />
    </div>
  ),
}
