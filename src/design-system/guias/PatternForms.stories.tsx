import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@/components/ui/button'
import { StepIndicator } from '@/components/ui/step-indicator'
import { SelectField, TextField } from '@/components/patients/form'
import { C, Guia, Reglas, Seccion, SiNo, Vivo } from './guia'

const meta = {
  title: 'Patterns/Forms and drawers',
  parameters: { layout: 'fullscreen', options: { showPanel: false } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const FormsAndDrawers: Story = {
  name: 'Forms and drawers',
  render: () => (
    <Guia
      titulo="Forms and drawers"
      bajada="Todo pop up es un drawer a la derecha, de alto completo. Crear algo con más de una sección lleva pasos; editar algo ya cargado, pestañas y un solo Save changes. Sólo las preguntas sí / no son un ConfirmDialog."
    >
      <Seccion titulo="Cuál usar">
        <Reglas items={[
          ['Crear con varias secciones → drawer con pasos.', <><C>steps</C> + <C>DrawerStep</C> + <C>DrawerActions</C>, estado con <C>useFormPasos</C>. Cada paso con un nombre corto de lo que se hace (General, Contact, Address), nunca &quot;Step 2&quot;.</>],
          ['Editar algo ya cargado → pestañas y un solo Save changes.', 'Como la ficha de una Location o Edit appointment. Edit patient es una pantalla aparte (/patients/:id/edit), con cards apiladas.'],
          ['Una pregunta sí / no → ConfirmDialog.', 'Borrar, descartar, salir sin guardar, consentimiento pendiente. Ver Patterns / Confirm and delete.'],
          ['Sin bajada en el título.', 'El título dice qué se hace (New patient, Edit procedure); lo que hay que saber va en un Alert dentro del cuerpo.'],
        ]} />
      </Seccion>

      <Seccion titulo="Dentro del drawer">
        <Vivo className="max-w-[520px]">
          <div className="flex flex-col gap-5 rounded-lg bg-surface p-5 shadow-panel">
            <StepIndicator total={3} current={1} labels={['General', 'Contact', 'Address']} />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="First name" required placeholder="John" />
              <TextField label="Last name" required placeholder="Smith" />
              <SelectField label="Gender" options={['Female', 'Male', 'Other']} />
              <TextField label="Email" error="Enter a valid email." value="john@" />
            </div>
            <div className="flex gap-3"><Button variant="secondary" className="flex-1">Cancel</Button><Button className="flex-1">Next step</Button></div>
          </div>
        </Vivo>
        <div className="mt-4">
          <Reglas items={[
            ['Campos de a dos, del mismo ancho; secciones sin caja ni borde.', 'Nunca tres por fila. Un campo que va solo ocupa la mitad.'],
            ['Pie con dos botones del mismo ancho, que nunca se separan.', 'Cancel a la izquierda (secondary), la acción a la derecha (primary). FormFooter no deja que se apilen.'],
            ['El error vive en el campo.', <>Borde rojo y el mensaje debajo, recién después del primer intento de guardar. Campo obligatorio vacío: siempre <i>This field is required.</i> (<C>OBLIGATORIO</C>). Si no pasa la validación, no hay toast.</>],
            ['Salir con cambios pregunta.', 'Cerrar un drawer con datos cargados abre el ConfirmDialog de descartar cambios.'],
            ['Cards adentro: TARJETA_INTERNA; lo elegido, TARJETA_SELECCIONADA.', <>Resultados, opciones y filas para elegir van en <C>TARJETA_INTERNA</C> con hover gris; lo elegido en <C>TARJETA_SELECCIONADA</C>, sin anillo azul ni hovers con opacidad. El drawer cierra animando la salida (X, Escape, clic afuera) y recién después llama a <C>onClose</C> (#259, #279).</>],
          ]} />
        </div>
      </Seccion>

      <Seccion titulo="Do / Don't">
        <SiNo
          si={{ texto: 'Dos campos por fila, del mismo ancho.', ejemplo: <div className="grid w-[320px] grid-cols-2 gap-3"><TextField label="City" placeholder="Miami" /><TextField label="ZIP code" placeholder="33101" /></div> }}
          no={{ texto: 'Tres por fila o anchos desparejos.', ejemplo: <div className="grid w-[320px] grid-cols-[2fr_1fr_1fr] gap-2"><TextField label="City" placeholder="Miami" /><TextField label="State" placeholder="FL" /><TextField label="ZIP" placeholder="331" /></div> }}
        />
      </Seccion>
    </Guia>
  ),
}
