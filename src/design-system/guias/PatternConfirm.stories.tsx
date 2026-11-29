import type { Meta, StoryObj } from '@storybook/react-vite'
import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BOTON_BORRAR, ICONO_TACHO } from '@/lib/estilos'
import { cn } from '@/lib/utils'
import { C, Guia, Reglas, Seccion, SiNo, Vivo } from './guia'

const meta = {
  title: 'Patterns/Confirm and delete',
  parameters: { layout: 'fullscreen', options: { showPanel: false } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/* El diálogo dibujado en el lugar, sin portal: la pieza real se prueba en Components / Overlays / ConfirmDialog. */
function Dialogo({ titulo, texto, accion, peligro }: { titulo: string; texto: string; accion: string; peligro?: boolean }) {
  return (
    <div className="w-[380px] rounded-xl bg-surface p-5 shadow-floating">
      <p className="m-0 text-[15px] font-semibold text-ink">{titulo}</p>
      <p className="m-0 mt-2 text-[13px] leading-relaxed text-ink-muted">{texto}</p>
      <div className="mt-5 flex justify-end gap-2"><Button variant="secondary">Cancel</Button><Button variant={peligro ? 'destructive' : 'primary'}>{accion}</Button></div>
    </div>
  )
}

export const ConfirmAndDelete: Story = {
  name: 'Confirm and delete',
  render: () => (
    <Guia
      titulo="Confirm and delete"
      bajada="Preguntar sólo cuando la acción no se puede deshacer o afecta a otros. Borrar algo de una lista se hace en el momento y se deshace desde el toast; descartar un documento firmado o un caso, con ConfirmDialog."
    >
      <Seccion titulo="Reglas">
        <Reglas items={[
          ['Toda eliminación se puede deshacer.', 'El toast que confirma el borrado trae Undo y devuelve el elemento a su lugar, no al final.'],
          ['ConfirmDialog sólo para preguntas sí / no.', 'Título que es la pregunta (Delete lab order?), una línea con la consecuencia y dos salidas: Cancel y la acción con su verbo (Delete, Discard, Confirm). Nunca "OK" ni "Yes".'],
          ['Rojo sólo si se pierde algo.', <><C>tone=&quot;danger&quot;</C> y el botón destructive cuando no se recupera. Lo demás, primario azul.</>],
          ['El tacho es rojo y tiene un solo formato.', <><C>ICONO_TACHO</C> sólo ícono en una fila; <C>BOTON_BORRAR</C> sobre un Button con texto (Remove).</>],
          ['Afecta a otros → mostrarlos.', 'Cambiar horarios lista los turnos afectados; desactivar un template, los procedimientos que lo usan.'],
        ]} />
      </Seccion>

      <Seccion titulo="Ejemplos">
        <Vivo className="flex flex-wrap items-start gap-6">
          <Dialogo titulo="Delete lab order?" texto="The order and its PDF are removed from the patient record." accion="Delete" peligro />
          <Dialogo titulo="Discard changes?" texto="You have unsaved changes in this prescription." accion="Discard" peligro />
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Delete range" className={ICONO_TACHO}><Trash2 className="size-4" /></button>
            <Button variant="secondary" size="sm" className={cn(BOTON_BORRAR)}><Trash2 /> Remove</Button>
          </div>
        </Vivo>
      </Seccion>

      <Seccion titulo="Do / Don't">
        <SiNo
          si={{ texto: 'La pregunta en el título y el verbo en el botón.', ejemplo: <Dialogo titulo="Delete room?" texto="Room 3 has no appointments." accion="Delete" peligro /> }}
          no={{ texto: 'Un título genérico y botones que no dicen qué pasa.', ejemplo: <Dialogo titulo="Are you sure?" texto="This action cannot be undone." accion="OK" /> }}
        />
      </Seccion>
    </Guia>
  ),
}
