import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bloque, ConRotulo, Lienzo, Muestras, SpecsMedidas, TablaPartes } from '@/design-system/kit'
import { DateNav, type PeriodoFecha } from './date-nav'

type Args = { periodo: PeriodoFecha; comoFiltro: boolean; rango: boolean }

const meta = {
  title: 'Components/Forms and input/DateNav',
  parameters: {
    layout: 'padded',
    docs: {
      jira: ['CON-2212', 'CON-2214', 'CON-2321'],
      description: {
        component: [
          'El bloque de fecha: flecha anterior, **Today**, flecha siguiente y el campo que abre el calendario. Es el del Dashboard y Scheduling, desde el 2026-11-27 también el filtro de fecha de las tablas de Lab order, Prescription y Referral (por mes) y desde el 2026-12-02 el de *Notifications* (un día o un rango). Para filtrar por fecha, esta pieza; no `DateFilter`.',
          '',
          '**Con `rango`** (Notifications): en el calendario, el primer clic filtra ese día y el segundo cierra el rango, con la franja hasta el día bajo el mouse y abajo *Pick a day, or two days for a range.* El campo dice el rango ("Nov 20 – 26, 2026"), las flechas lo corren entero (*Previous 7 days*) y *Today* vuelve a un día. `onChange(desde, hasta?)`.',
          '',
          '**Today** va en azul pleno (`SELECCIONADO`) cuando se ve el día de hoy. Como filtro admite `value: null` con el texto de `vacio` (*All dates*) y la ✕ para sacar la fecha.',
          '',
          '**Probalo:** en *Playground* cambiá el período (día, semana, mes), prendé *comoFiltro* para verlo sin fecha y con la ✕, y *rango* para elegir dos días en el calendario.',
        ].join('\n'),
      },
    },
  },
  args: { periodo: 'day', comoFiltro: false, rango: false },
  argTypes: {
    periodo: { control: 'inline-radio', options: ['day', 'week', 'month'], description: 'Cuánto mueven las flechas y qué dice el campo.' },
    comoFiltro: { control: 'boolean', description: 'Filtro de una tabla: arranca sin fecha (All dates) y con la ✕ para sacarla.' },
    rango: { control: 'boolean', description: 'Dos clics en el calendario arman un rango (Notifications). Va con comoFiltro y periodo day.' },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>

function Vivo({ periodo, comoFiltro, rango, inicial, finInicial, label }: Omit<Args, 'rango'> & { rango?: boolean; inicial?: Date | null; finInicial?: Date; label?: string }) {
  const [d, setD] = useState<Date | null>(inicial !== undefined ? inicial : comoFiltro ? null : new Date())
  const [fin, setFin] = useState<Date | undefined>(finInicial)
  const cambiar = (a: Date, b?: Date) => { setD(a); setFin(b) }
  return <DateNav value={d} hasta={fin} rango={rango} onChange={cambiar} periodo={periodo} vacio={comoFiltro ? 'All dates' : undefined} onClear={comoFiltro ? () => { setD(null); setFin(undefined) } : undefined} label={label ?? (comoFiltro ? 'Filter lab orders by expiration date' : undefined)} />
}

export const Playground: Story = { render: (a) => <Vivo key={`${a.periodo}-${a.comoFiltro}-${a.rango}`} {...a} /> }

export const Parts: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[
          ['Flechas', 'Un período atrás o adelante.', 'Button ghost iconOnly'],
          ['Today', 'Vuelve a hoy; azul pleno cuando ya se ve hoy.', 'Button + SELECCIONADO'],
          ['Campo', 'La fecha o el período; abre el calendario con los días con contenido marcados.', 'DatePicker'],
          ['✕', 'Sólo como filtro con una fecha elegida: vuelve a All dates (Clear date; con rango, Clear dates).', 'button'],
          ['Texto del calendario', 'Sólo con rango: Pick a day, or two days for a range / Now pick the end date.', 'p · ink-muted'],
        ]} />
      </Bloque>
    </Lienzo>
  ),
}

const AYER = new Date(Date.now() - 864e5)
const HACE_SEMANA = new Date(Date.now() - 7 * 864e5)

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
          <ConRotulo rotulo="Filter with range: all dates (Notifications)"><Vivo periodo="day" comoFiltro rango label="Filter notifications by date" /></ConRotulo>
          <ConRotulo rotulo="Filter with range: today (Notifications)"><Vivo periodo="day" comoFiltro rango inicial={new Date()} label="Filter notifications by date" /></ConRotulo>
          <ConRotulo rotulo="Filter with range: range chosen (Notifications)"><Vivo periodo="day" comoFiltro rango inicial={HACE_SEMANA} finInicial={AYER} label="Filter notifications by date" /></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
  ),
}

export const Specs: Story = {
  parameters: { controls: { disable: true } },
  render: () => <SpecsMedidas piezas={[{ nombre: 'Today', selector: 'button:nth-of-type(2)', children: <Vivo periodo="day" comoFiltro={false} /> }]} />,
}
