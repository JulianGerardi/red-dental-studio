import type { Meta, StoryObj } from '@storybook/react-vite'
import { CalendarCheck, DollarSign, Users, Wallet } from 'lucide-react'
import { Bloque, ConRotulo, Lienzo, Muestras, SpecsMedidas, TablaPartes } from '@/design-system/kit'
import { TARJETA_PANEL } from '@/lib/estilos'
import { StatCard } from './stat-card'

type Args = { label: string; value: string; info: string; interna: boolean }

const meta = {
  title: 'Components/Text and data display/StatCard',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'La métrica **estándar**: ícono, rótulo, ⓘ con qué cuenta el número y el valor destacado. Ledger (Patient balance, Unapplied credits…), Billing (Today) y el resumen de *Compare fees*. La métrica **compacta** del Dashboard (rótulo y número en una línea) es `StatStrip`.',
          '',
          'Sobre el fondo gris va como card de página; adentro de otra card, con `interna` (InnerCard). `enFila` alinea los valores aunque un rótulo ocupe dos líneas; `filaSiNoEntra` la pasa a una fila cuando el panel es bajo (Today de Billing).',
          '',
          '**Probalo:** en *Playground* cambiá el rótulo, el valor y prendé `interna`.',
        ].join('\n'),
      },
    },
  },
  args: { label: 'Patient balance', value: '$10,998.00', info: 'What the patient owes after insurance.', interna: false },
  argTypes: {
    label: { control: 'text' }, value: { control: 'text' }, info: { control: 'text', description: 'El ⓘ: qué cuenta el número. Toda métrica lleva el suyo.' },
    interna: { control: 'boolean', description: 'Adentro de otra card.' },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>

export const Playground: Story = {
  render: (a) => <div className={a.interna ? `${TARJETA_PANEL} w-[320px] p-4` : 'w-[280px]'}><StatCard icon={DollarSign} {...a} /></div>,
}

export const Parts: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[
          ['Ícono', 'En su cuadrado celeste, arriba a la izquierda.', 'LucideIcon'],
          ['Rótulo', '13px ink-muted; hasta dos líneas.', 'span'],
          ['ⓘ', 'Qué cuenta el número.', 'InfoTip'],
          ['Valor', '26px Bold, cifras del mismo ancho.', 'span'],
        ]} />
      </Bloque>
    </Lienzo>
  ),
}

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Variants">
        <Muestras>
          <ConRotulo rotulo="Page card"><div className="w-[260px]"><StatCard icon={Wallet} label="Unapplied credits" value="$150.00" info="Payments not applied to a charge yet." /></div></ConRotulo>
          <ConRotulo rotulo="Inside a card (interna)"><div className={`${TARJETA_PANEL} w-[300px] p-4`}><StatCard interna icon={CalendarCheck} label="Payments today" value="12" info="Payments posted today." /></div></ConRotulo>
          <ConRotulo rotulo="Long label"><div className="w-[220px]"><StatCard icon={Users} label="Open charges older than 90 days" value="8" info="Charges with balance older than 90 days." /></div></ConRotulo>
        </Muestras>
      </Bloque>
      <Bloque titulo="In a row (enFila)" nota="Los valores quedan alineados aunque un rótulo ocupe dos líneas.">
        <div className="grid max-w-[720px] grid-cols-3 gap-4">
          <StatCard enFila icon={DollarSign} label="Patient balance" value="$10,998.00" info="Balance" />
          <StatCard enFila icon={Users} label="Patient responsibility after insurance" value="$6,308.00" info="Responsibility" />
          <StatCard enFila icon={Wallet} label="Unapplied credits" value="$150.00" info="Credits" />
        </div>
      </Bloque>
    </Lienzo>
  ),
}

export const Specs: Story = {
  parameters: { controls: { disable: true } },
  render: () => <SpecsMedidas piezas={[{ nombre: 'StatCard', children: <StatCard icon={DollarSign} label="Patient balance" value="$10,998.00" info="Balance" /> }]} />,
}
