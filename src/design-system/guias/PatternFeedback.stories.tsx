import type { Meta, StoryObj } from '@storybook/react-vite'
import { FileText, Users } from 'lucide-react'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/ui/empty-state'
import { aviso } from '@/components/ui/toaster'
import { TARJETA_PANEL } from '@/lib/estilos'
import { C, Guia, Reglas, Seccion, SiNo, Vivo } from './guia'

const meta = {
  title: 'Patterns/Empty, loading and error',
  parameters: { layout: 'fullscreen', options: { showPanel: false } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const EmptyLoadingError: Story = {
  name: 'Empty, loading and error',
  render: () => (
    <Guia
      titulo="Empty, loading and error"
      bajada="Toda pantalla, panel y tabla resuelve sus estados: vacío, cargando, error y contenido largo. Cada uno con la pieza del sistema: EmptyState, Alert, Toast y el loading de Button."
    >
      <Seccion titulo="Qué pieza va en cada caso">
        <Reglas items={[
          ['Todavía no hay nada → EmptyState.', 'Ícono, título que dice qué falta y, si se puede, la acción que lo resuelve (No patients yet · New patient). Sin resultados de una búsqueda: No patients found, sin acción.'],
          ['Hay que saber algo antes de seguir → Alert.', <>En el cuerpo, al lado de lo que afecta. Cuatro tonos (<C>info</C>, <C>success</C>, <C>warning</C>, <C>danger</C>) y <C>neutral</C>; con <C>action</C> si hay algo para hacer. Un solo aviso por bloque.</>],
          ['Una acción terminó → Toast.', 'Arriba a la derecha, 3 s. Si el resultado quedó en otro lado, ofrece ir (Go to Mar 3) y dura 9 s: el sistema no cambia de pantalla solo. Borrar siempre ofrece Undo.'],
          ['Algo está en curso → loading en el botón.', 'El botón muestra el spinner y queda quieto; el resto de la pantalla sigue visible. Los documentos muestran Preparing document… mientras se arman.'],
          ['No se pudo cargar → EmptyState con reintento.', 'We couldn’t load the patients · Try again. El error de un campo nunca es un toast: vive en el campo.'],
          ['Contenido largo → Show more.', 'Se ven unos pocos y Show N more abre el resto con scroll adentro, sin estirar la página. Ningún +N es una etiqueta muerta: siempre despliega.'],
        ]} />
      </Seccion>

      <Seccion titulo="Ejemplos vivos">
        <Vivo className="grid gap-4 md:grid-cols-2">
          <div className={TARJETA_PANEL}><EmptyState icon={Users} title="No patients yet" detail="Add the first patient to start scheduling." accion={{ label: 'New patient', onClick: () => {} }} /></div>
          <div className={TARJETA_PANEL}><EmptyState icon={FileText} title="No documents yet" /></div>
          <Alert tone="warning" title="Uncompleted fields">Complete the required fields to save the prescription.</Alert>
          <div className="flex items-center gap-3"><Button loading>Saving</Button><Button variant="secondary" onClick={() => aviso.ok('Patient saved.')}>Show toast</Button></div>
        </Vivo>
      </Seccion>

      <Seccion titulo="Do / Don't">
        <SiNo
          si={{ texto: 'El estado vacío dice qué falta y ofrece crearlo.', ejemplo: <div className={TARJETA_PANEL}><EmptyState icon={Users} title="No patients yet" accion={{ label: 'New patient', onClick: () => {} }} /></div> }}
          no={{ texto: 'Una tabla vacía sin explicación, o un toast para un error de formulario.', ejemplo: <div className="w-[260px] rounded-lg border border-line-row bg-surface"><div className="h-11 rounded-t-lg bg-surface-alt" /><div className="h-24" /></div> }}
        />
      </Seccion>
    </Guia>
  ),
}
