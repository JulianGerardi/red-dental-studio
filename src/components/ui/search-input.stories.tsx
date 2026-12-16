import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Bloque, ConRotulo, Lienzo, Muestras, SpecsMedidas, TablaPartes } from '@/design-system/kit'
import { SearchInput, type SearchInputSize } from './search-input'

type Args = { size: SearchInputSize; clearable: boolean; disabled: boolean; placeholder: string }

const meta = {
  title: 'Components/Forms and input/SearchInput',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'El buscador de una lista: lupa, el texto y, con `clearable`, la ✕ para borrar. Mismos tamaños que `Button` (sm 28 · md 32 · lg 36), 320 px por defecto. Lo usan las tablas (md), los paneles y las cards (sm: Today appointments, Recent patients, Find patient) y `SettingsSearch`.',
          '',
          'El placeholder dice qué lista: *Search patients by name*, *Search fee schedules* (ver *Content / Writing guidelines*). Filtra mientras se escribe.',
          '',
          '**Probalo:** en *Playground* escribí, cambiá el tamaño y prendé `clearable`.',
        ].join('\n'),
      },
    },
  },
  args: { size: 'md', clearable: true, disabled: false, placeholder: 'Search patients by name' },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'], description: 'sm dentro de una card, md en la barra de una tabla, lg en un formulario.' },
    clearable: { control: 'boolean', description: 'La ✕ para borrar cuando hay texto.' },
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>

function Vivo({ inicial = '', ...a }: Partial<Args> & { inicial?: string }) {
  const [v, setV] = useState(inicial)
  return <SearchInput value={v} onChange={setV} aria-label={a.placeholder ?? 'Search'} placeholder="Search patients by name" {...a} />
}

export const Playground: Story = { render: (a) => <Vivo {...a} /> }

export const Parts: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Parts">
        <TablaPartes partes={[
          ['Lupa', 'A la izquierda, ink-faint; no recibe clics.', 'Search (lucide)'],
          ['Campo', 'Texto del tamaño del botón; borde line y foco azul.', 'input'],
          ['✕', 'Sólo con clearable y texto: borra y devuelve el foco.', 'button'],
        ]} />
      </Bloque>
    </Lienzo>
  ),
}

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="States">
        <Muestras>
          <ConRotulo rotulo="Empty"><Vivo /></ConRotulo>
          <ConRotulo rotulo="With text"><Vivo inicial="Sarah" clearable /></ConRotulo>
          <ConRotulo rotulo="Disabled"><Vivo disabled /></ConRotulo>
          <ConRotulo rotulo="sm (in a card)"><Vivo size="sm" placeholder="Search today's appointments" /></ConRotulo>
          <ConRotulo rotulo="lg (in a form)"><Vivo size="lg" /></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
  ),
}

export const Specs: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SpecsMedidas piezas={(['sm', 'md', 'lg'] as const).map((s) => ({ nombre: s, selector: 'input', children: <Vivo size={s} /> }))} />
  ),
}
