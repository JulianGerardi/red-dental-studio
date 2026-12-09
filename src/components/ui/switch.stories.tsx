import { useState, type ReactNode } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Switch } from './switch'
import { Toggle } from '@/components/settings/primitives'
import { Bloque, ConRotulo, Lienzo, Muestras, Tabla, TablaPartes, useMedidas } from '@/design-system/kit'

type Forma = 'form' | 'inline' | 'row'
type Args = { forma: Forma; label: string; checked: boolean; size: 'default' | 'sm'; disabled: boolean; invalid: boolean }

const meta = {
  title: 'Components/Forms and input/Switch',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'Prende o apaga algo que tiene efecto enseguida (`@/components/ui/switch`, 36×20; sm 28×16). Para elegir opciones que se guardan después con Save, casilla.',
          '',
          '**Siempre con nombre:** un rótulo al lado o, si el título de la fila ya lo dice, `aria-label`. El switch solo no dice qué prende.',
          '',
          '**Dónde va (#310, 2026-12-01): dos formas, nada más.**',
          '- **En un formulario**, entre otros campos: rótulo arriba, como el resto, y el switch con *Yes / No* al lado (`Toggle` de Settings). Employee, Prescription, New room.',
          '- **En el resto**: rótulo a la izquierda y el switch después (`Toggle inline`), o en una fila con título y bajada, el switch al borde derecho con `aria-label`. Sin *Yes / No*: la posición ya dice el estado. Show plan history, Is clinical practitioner, Billing profile, Insurance defaults.',
          '- **En una tabla**: su columna al final, antes del ⋮ (excepto Working hours y Predeterminations). Ver *Specs › Placement*.',
          '',
          '**Probalo:** en *Playground* cambiá la forma, el rótulo, el tamaño y el estado desde *Controls*.',
        ].join('\n'),
      },
    },
  },
  args: { forma: 'inline', label: 'Show plan history', checked: true, size: 'default', disabled: false, invalid: false },
  argTypes: {
    forma: { control: 'inline-radio', options: ['form', 'inline', 'row'], description: 'form: rótulo arriba y Yes / No · inline: rótulo a la izquierda · row: título y bajada, switch al borde.' },
    label: { control: 'text', description: 'Qué prende o apaga.' },
    checked: { control: 'boolean', description: 'Cómo arranca. Se puede tocar.' },
    size: { control: 'inline-radio', options: ['default', 'sm'], description: 'default en formularios y filas · sm en listas densas.' },
    disabled: { control: 'boolean', description: 'Mientras falta otro dato. Sin permiso, `motivo` (ver States).' },
    invalid: { control: 'boolean', description: 'Borde rojo cuando falta elegir.' },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>

/* Fila con título y bajada, como Billing profile e Insurance defaults de una Location. */
function FilaConSwitch({ titulo, bajada, children }: { titulo: string; bajada: string; children: ReactNode }) {
  return (
    <div className="flex w-full max-w-[560px] flex-wrap items-start justify-between gap-4 rounded-lg bg-surface p-4 shadow-xs">
      <div className="min-w-0 max-w-[400px]">
        <p className="text-[13px] font-semibold text-ink">{titulo}</p>
        <p className="mt-1 text-xs leading-relaxed text-ink-muted">{bajada}</p>
      </div>
      {children}
    </div>
  )
}

function Demo({ forma, label, checked, size, disabled, invalid }: Args) {
  const [on, setOn] = useState(checked)
  const [visto, setVisto] = useState(checked)
  if (visto !== checked) { setVisto(checked); setOn(checked) }
  if (forma === 'form') return <Toggle label={label} on={on} onChange={setOn} disabled={disabled} />
  if (forma === 'row') {
    return (
      <FilaConSwitch titulo={label} bajada="Set the billing identity, contacts and credentials this location uses on claims.">
        <Switch checked={on} onCheckedChange={setOn} size={size} disabled={disabled} aria-invalid={invalid || undefined} aria-label={label} />
      </FilaConSwitch>
    )
  }
  return (
    <label className="flex w-fit items-center gap-2 text-[13px] text-ink">
      <span className={disabled ? 'opacity-60' : undefined}>{label}</span>
      <Switch checked={on} onCheckedChange={setOn} size={size} disabled={disabled} aria-invalid={invalid || undefined} />
    </label>
  )
}

export const Playground: Story = { render: (args) => <Demo {...args} /> }

/* Qué lleva cada forma. */
export const Parts: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Switch" nota="Pista y círculo. Azul prendido, gris apagado; el círculo se estira al apretar.">
        <Muestras>
          <ConRotulo rotulo="default · off"><Switch aria-label="Off" /></ConRotulo>
          <ConRotulo rotulo="default · on"><Switch defaultChecked aria-label="On" /></ConRotulo>
          <ConRotulo rotulo="sm · on"><Switch size="sm" defaultChecked aria-label="Small on" /></ConRotulo>
        </Muestras>
      </Bloque>
      <TablaPartes partes={[
        ['Label', 'Qué prende o apaga. Arriba en un formulario; a la izquierda en el resto.', 'Toggle label'],
        ['Switch', 'El control. Toda la fila del rótulo lo prende y lo apaga.', 'ui/switch'],
        ['Yes / No', 'Sólo en un formulario: repite el estado junto a los demás campos.', 'Toggle'],
        ['aria-label', 'Cuando el título de la fila ya lo dice y el switch va al borde.', 'Toggle ariaLabel'],
      ]} />
    </Lienzo>
  ),
}

/* Estados del switch. */
export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Tabla encabezado={['State', 'Sample', 'What it means']} minimo={720}>
      <tr><td className="font-semibold">Off</td><td><Switch aria-label="Off" /></td><td className="text-ink-medium">Apagado.</td></tr>
      <tr><td className="font-semibold">On</td><td><Switch defaultChecked aria-label="On" /></td><td className="text-ink-medium">Prendido: el cambio ya se aplicó.</td></tr>
      <tr><td className="font-semibold">Disabled</td><td><div className="flex gap-3"><Switch disabled aria-label="Disabled off" /><Switch disabled defaultChecked aria-label="Disabled on" /></div></td><td className="text-ink-medium">Falta otro dato; el rótulo baja al 60%.</td></tr>
      <tr><td className="font-semibold">Disabled with reason</td><td><div className="flex gap-3"><Switch defaultChecked motivo="You do not have permission to update payment methods." aria-label="No permission" /><Switch defaultChecked motivo="System adjustment types cannot be deactivated." aria-label="System type" /></div></td><td className="text-ink-medium">Sin permiso o un registro del sistema (<code>motivo</code>): apagado y el motivo en un tooltip. Settings › Ledger. Ver Patterns / Permissions.</td></tr>
      <tr><td className="font-semibold">Invalid</td><td><div className="flex gap-3"><Switch aria-invalid aria-label="Invalid off" /><Switch aria-invalid defaultChecked aria-label="Invalid on" /></div></td><td className="text-ink-medium">Falta elegir: borde rojo (aria-invalid).</td></tr>
    </Tabla>
  ),
}

function Medida({ size }: { size: 'default' | 'sm' }) {
  const { ref, m } = useMedidas()
  return (
    <tr>
      <td className="font-semibold">{size}</td>
      <td><div ref={ref} className="inline-flex"><Switch size={size} defaultChecked aria-label={size} /></div></td>
      <td className="tabular-nums">{m ? `${m.ancho} × ${m.alto}` : '—'}</td>
      <td className="tabular-nums">{m?.radio}</td>
    </tr>
  )
}

export const Specs: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Placement" nota="Dos formas, nada más (#310). En un formulario, rótulo arriba y Yes / No. En el resto, rótulo a la izquierda y el switch después, o al borde de una fila con título y bajada, sin Yes / No. En una tabla, su columna al final, antes del ⋮.">
        <div className="flex flex-col gap-5">
          <ConRotulo rotulo="In a form · Employee, Prescription, New room">
            <Toggle label="Is active" on onChange={() => {}} />
          </ConRotulo>
          <ConRotulo rotulo="Label first · Show plan history, Is clinical practitioner">
            <Toggle inline label="Is clinical practitioner" on onChange={() => {}} />
          </ConRotulo>
          <ConRotulo rotulo="Row with a description · Billing profile, Insurance defaults">
            <FilaConSwitch titulo="Warn when the selected provider is not contracted" bajada="Show a warning when the provider used for PPO write-offs is not contracted with the patient's carrier.">
              <Toggle on onChange={() => {}} ariaLabel="Warn when the selected provider is not contracted" />
            </FilaConSwitch>
          </ConRotulo>
        </div>
      </Bloque>
      <Bloque titulo="Don't" nota="El switch antes del rótulo, o el Yes / No fuera de un formulario: se leía “[switch] Yes Is clinical practitioner”.">
        <label className="flex w-fit items-center gap-2 text-[13px] text-ink-muted line-through decoration-field-error">
          <Switch defaultChecked aria-label="Wrong order" /> Yes Is clinical practitioner
        </label>
      </Bloque>
      <Bloque titulo="Switch" nota="Medidas leídas del switch dibujado.">
        <Tabla encabezado={['Size', 'Sample', 'Size', 'Radius']} minimo={480}>
          <Medida size="default" />
          <Medida size="sm" />
        </Tabla>
      </Bloque>
    </Lienzo>
  ),
}
