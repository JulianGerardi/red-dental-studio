import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { EMPLEADOS, type Empleado } from '@/data/employees'
import { LinkExistingPerson } from './LinkExistingPerson'
import { Bloque, Lienzo, Muestra, SpecsMedidas, Tabla, TablaPartes, Token } from '@/design-system/kit'

/* Estructura de Buttons (design-system.md, 2026-12-01). Con PersonSearchField desde #288 (employees.md, 2026-11-30). */
const PROVIDER = EMPLEADOS.find((e) => e.esProvider)!
type Args = { vincular: boolean; elegido: boolean }

const meta = {
  title: 'Modules/Settings/LinkExistingPerson',
  parameters: {
    layout: 'padded',
    docs: {
      decisionsFrom: 'components/settings/LinkExistingPerson.tsx',
      description: {
        component: [
          '**Link existing person** del drawer New employee (`LinkExistingPerson`): vincula el empleado nuevo a un provider que ya existe, en vez de cargar sus datos de nuevo.',
          '',
          '- **El buscador de personas de la app** (`PersonSearchField`, #288): resultados y persona elegida con `PersonaFila`, DOB y email como chips; la elegida en `TARJETA_SELECCIONADA` con su ✕, igual que el guardián de New patient.',
          '- Se fue *Reset selection*: repetía la ✕. Toda persona que se busca va con `PersonSearchField` + `chipsPersona`.',
          '- Sólo providers, y nunca el propio empleado (`excluirId`).',
          '',
          '**Probalo:** en *Playground* prendé la casilla, buscá un nombre y elegí; la ✕ lo saca.',
        ].join('\n'),
      },
    },
  },
  args: { vincular: true, elegido: false },
  argTypes: {
    vincular: { control: 'boolean', description: 'La casilla "Link to an existing person".' },
    elegido: { control: 'boolean', description: 'Arranca con un provider elegido.' },
  },
  decorators: [(Story) => <div className="min-h-72 w-[420px] max-w-full"><Story /></div>],
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>
const sinControles = { controls: { disable: true } }

function Demo({ vincular: v0 = true, elegido = false }: Partial<Args>) {
  const [vincular, setVincular] = useState(v0)
  const [persona, setPersona] = useState<Empleado | null>(elegido ? PROVIDER : null)
  return <LinkExistingPerson vincular={vincular} onVincular={setVincular} vinculado={persona} onSeleccionar={setPersona} />
}

export const Playground: Story = { render: (a) => <Demo key={JSON.stringify(a)} {...a} /> }

export const Parts: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <Bloque><div className="w-[420px]"><Demo elegido /></div></Bloque>
      <TablaPartes partes={[
        ['Checkbox', 'Prende el vínculo; al apagarlo se borra lo elegido.', 'LinkPersonCheckbox · ui/checkbox'],
        ['Search', 'Busca entre los providers; sin coincidencias, "No provider matches that search."', 'PersonSearchField'],
        ['Result', 'Nombre y los chips de DOB y email.', 'PersonaFila · chipsPersona'],
        ['Selected person', 'La elegida en la card de lo seleccionado, con su ✕ (hover blanco).', 'TARJETA_SELECCIONADA'],
      ]} />
    </Lienzo>
  ),
}

export const States: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <div className="flex flex-wrap items-start gap-8">
        <Muestra titulo="Off" nota="Sin vínculo: sólo la casilla." ancho={420}><Demo vincular={false} /></Muestra>
        <Muestra titulo="Empty search" nota="La casilla prendida, nada elegido todavía." ancho={420}><Demo /></Muestra>
        <Muestra titulo="Selected" nota="Con TARJETA_SELECCIONADA, sin anillo azul." ancho={420}><Demo elegido /></Muestra>
      </div>
    </Lienzo>
  ),
}

export const Specs: Story = {
  parameters: sinControles,
  render: () => (
    <>
      <SpecsMedidas piezas={[{ nombre: 'Selected person', selector: 'input ~ *, [class*="rounded"]', children: <div className="w-[420px]"><Demo elegido /></div> }]} />
      <Lienzo>
        <Bloque titulo="Colors">
          <Tabla encabezado={['Part', 'Token']} minimo={360}>
            <tr><td className="font-semibold">Selected card</td><td>TARJETA_SELECCIONADA · <Token nombre="info-bg" /></td></tr>
            <tr><td className="font-semibold">✕ hover</td><td><Token nombre="surface" /></td></tr>
          </Tabla>
        </Bloque>
      </Lienzo>
    </>
  ),
}
