import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bloque, ConRotulo, Lienzo, Muestras, SpecsMedidas, TablaPartes } from '@/design-system/kit'
import { DateNav, type PeriodoFecha } from './date-nav'

type Args = { periodo: PeriodoFecha; comoFiltro: boolean }

const meta = {
  title: 'Components/Forms and input/DateNav',
  parameters: {
    layout: 'padded',
    docs: {
      jira: ['CON-2212', 'CON-2214', 'CON-2321'],
      description: {
        component: [
          'El bloque de fecha: flecha anterior, **Today**, flecha siguiente y el campo que abre el calendario. Es el del Dashboard y Scheduling, y desde el 2026-11-27 también el filtro de fecha de las tablas de Lab order, Prescription y Referral (por mes).',
          '',
          '**Today** va en azul pleno (`SELECCIONADO`) cuando se ve el día de hoy. Como filtro admite `value: null` con el texto de `vacio` (*All dates*) y la ✕ para sacar la fecha.',
          '',
          '**Probalo:** en *Playground* cambiá el período (día, semana, mes) y prendé *comoFiltro* para verlo sin fecha y con la ✕.',
        ].join('\n'),
      },
    },
  },
  args: { periodo: 'day', comoFiltro: false },
  argTypes: {
    periodo: { control: 'inline-radio', options: ['day', 'week', 'month'], description: 'Cuánto mueven las flechas y qué dice el campo.' },
    comoFiltro: { control: 'boolean', description: 'Filtro de una tabla: arranca sin fecha (All dates) y con la ✕ para sacarla.' },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>

function Vivo({ periodo, comoFiltro, inicial }: Args & { inicial?: Date | null }) {
  const [d, setD] = useState<Date | null>(inicial !== undefined ? inicial : comoFiltro ? null : new Date())
  return <DateNav value={d} onChange={setD} periodo={periodo} vacio={comoFiltro ? 'All dates' : undefined} onClear={comoFiltro ? () => setD(null) : undefined} label={comoFiltro ? 'Filter lab orders by expiration date' : undefined} />
}

export const Playground: Story = { render: (a) => <Vivo key={`${a.periodo}-${a.comoFiltro}`} {...a} /> }

export const Parts: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[
          ['Flechas', 'Un período atrás o adelante.', 'Button ghost iconOnly'],
          ['Today', 'Vuelve a hoy; azul pleno cuando ya se ve hoy.', 'Button + SELECCIONADO'],
          ['Campo', 'La fecha o el período; abre el calendario con los días con contenido marcados.', 'DatePicker'],
          ['✕', 'Sólo como filtro con una fecha elegida: vuelve a All dates.', 'button'],
        ]} />
      </Bloque>
    </Lienzo>
  ),
}

const AYER = new Date(Date.now() - 864e5)

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="States">
        <Muestras>
          <ConRotulo rotulo="Today (selected)"><Vivo periodo="day" comoFiltro={false} /></ConRotulo>
          <ConRotulo rotulo="Another day"><Vivo periodo="day" comoFiltro={false} inicial={AYER} /></ConRotulo>
          <ConRotulo rotulo="Week"><Vivo periodo="week" comoFiltro={false} /></ConRotulo>
          <ConRotulo rotulo="Month"><Vivo periodo="month" comoFiltro={false} /></ConRotulo>
          <ConRotulo rotulo="Filter: all dates (empty)"><Vivo periodo="month" comoFiltro /></ConRotulo>
          <ConRotulo rotulo="Filter: month chosen"><Vivo periodo="month" comoFiltro inicial={new Date()} /></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
  ),
}

export const Specs: Story = {
  parameters: { controls: { disable: true } },
  render: () => <SpecsMedidas piezas={[{ nombre: 'Today', selector: 'button:nth-of-type(2)', children: <Vivo periodo="day" comoFiltro={false} /> }]} />,
}
