import type { Meta, StoryObj } from '@storybook/react-vite'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TextField } from '@/components/patients/form'
import { C, Guia, Reglas, Seccion, SiNo, Valores } from './guia'

const meta = {
  title: 'Content/Writing guidelines',
  parameters: { layout: 'fullscreen', options: { showPanel: false } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const WritingGuidelines: Story = {
  name: 'Writing guidelines',
  render: () => (
    <Guia
      titulo="Writing guidelines"
      bajada="La app está en inglés y le habla a recepción, odontólogos y administración en medio de su día: textos cortos, claros y que digan qué pasa. Estas reglas valen para botones, títulos, campos, avisos y estados vacíos."
    >
      <Seccion titulo="Voz">
        <Reglas items={[
          ['Desde el lado del usuario.', 'Lo que puede hacer o lo que pasó, no cómo funciona el sistema: "Patient saved.", no "The record was persisted successfully."'],
          ['Corto y concreto.', 'Una idea por frase. Sin "please", sin signos de exclamación, sin jerga interna.'],
          ['Sentence case en todo.', 'Mayúscula sólo en la primera palabra: New patient, Date of birth, Check in, No show. Quedan las siglas (CDT, PPO, DOB, ZIP), los nombres propios y Clinical Mode, que es el nombre de la función. Los datos de catálogo (tipos de pago, templates) se escriben como los carga la clínica.'],
        ]} />
      </Seccion>

      <Seccion titulo="Cada texto">
        <Valores filas={[
          ['Botón', <Button size="sm"><Plus /> New patient</Button>, 'Verbo + objeto. Plus para todo New / Add. Cancel y la acción con su verbo (Save changes, Delete), nunca OK ni Yes.'],
          ['Título de pantalla', <span className="text-[15px] font-semibold">Consents</span>, 'El nombre del menú; un ítem por su nombre; lo nuevo con la acción (New role). Igual al último tramo del rastro.'],
          ['Paso de un drawer', <span className="text-[13px]">General · Contact · Address</span>, 'Una o dos palabras de lo que se completa. Nunca "Step 2".'],
          ['Placeholder de búsqueda', <span className="text-[13px] text-ink-faint">Search patients by name</span>, 'Search + lo que lista (+ por qué campo).'],
          ['Campo obligatorio vacío', <span className="text-[11px] text-field-error">This field is required.</span>, <>Siempre ese texto (<C>OBLIGATORIO</C>). Los específicos sólo para un valor inválido: Enter a valid email.</>],
          ['Toast', <span className="text-[13px]">Patient saved.</span>, 'Lo que pasó, en pasado, con punto. Si hay algo para hacer, el botón (Undo, Go to Mar 3).'],
          ['Estado vacío', <span className="text-[13px]">No documents yet</span>, 'Qué falta, sin punto; la bajada dice cómo resolverlo.'],
          ['Deshabilitado', <span className="text-[13px] text-ink-muted">Only pending orders can be edited.</span>, 'El tooltip dice por qué no se puede.'],
          ['Contador', <span className="text-[13px]">Appointments · 9</span>, 'Para el lector y el tooltip, lo que cuenta: "9 appointments to check in".'],
        ]} />
      </Seccion>

      <Seccion titulo="Do / Don't">
        <SiNo
          si={{ texto: 'El error dice qué hacer.', ejemplo: <div className="w-[240px]"><TextField label="Email" value="sarah@" error="Enter a valid email." /></div> }}
          no={{ texto: 'Un error que culpa o no orienta.', ejemplo: <div className="w-[240px]"><TextField label="Email" value="sarah@" error="Invalid input!" /></div> }}
        />
        <div className="mt-4">
          <SiNo
            si={{ texto: 'Sentence case.', ejemplo: <Button size="md">Save changes</Button> }}
            no={{ texto: 'Title Case o mayúsculas.', ejemplo: <Button size="md">Save Changes</Button> }}
          />
        </div>
      </Seccion>
    </Guia>
  ),
}
