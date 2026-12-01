import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ESTUDIOS_RX } from '@/data/clinical-mode'
import { EscenaPlaca, FilaHallazgo, ListaEstudios, PinRx, Placa, RadiographyViewer, TiraPlacas } from './RadiographyViewer'
import { EstudioCard } from './RadiographyPanel'
import { AREA_RX_VACIA, AreaRadiografia, type AreaRx } from './dental/AreaRadiografia'
import { setEstadoEncuentro, type EstadoEncuentro } from '@/lib/encuentro'
import type { Finding } from './dental/data'
import { Bloque, Forzar, Lienzo, Muestra, SpecsMedidas, Tabla, TablaPartes, Token } from '@/design-system/kit'

/* Estructura de Buttons (design-system.md, 2026-12-01). Reemplaza a RadiographyViewer y RadiographyViewer parts.
   Lógica de red.dev en clinical-mode.md y design-reference/red-dev/radiographic/. */
const nada = () => {}
type Args = { estudio: number; encuentro: EstadoEncuentro }

const meta = {
  title: 'Modules/Clinical/Radiographic',
  parameters: {
    layout: 'padded',
    docs: {
      story: { inline: false, iframeHeight: 860 },
      jira: ['CON-1659', 'CON-1541', 'CON-1657', 'CON-1658', 'CON-2069', 'CON-2999'],
      decisionsFrom: ['components/clinical/RadiographyViewer.tsx', 'components/clinical/dental/AreaRadiografia.tsx'],
      description: {
        component: [
          'El examen **Radiographic** de Clinical Mode, con la lógica de red.dev (#265 a #280): la grilla de estudios (`RadiographyPanel`), el **visor** de un estudio (`RadiographyViewer`) y el paso *Area* de New condition (`AreaRadiografia`). La subida tiene su página (*RadiographyUpload*).',
          '',
          '- **Visor:** estudios a la izquierda (`ListaEstudios`), la placa sobre fondo oscuro en el centro con sus miniaturas (`TiraPlacas`) y los findings a la derecha (`FilaHallazgo`). No va en drawer.',
          '- **Marcar tocando la placa:** el punto queda pendiente y abre New condition; cada finding se ve como un punto numerado del color de su estado, sincronizado con su fila (hover y elegido).',
          '- **Sin encuentro en curso** no se marca ni se cambia nada; cada control apagado dice por qué en su tooltip. *Review exam* y sumar placas siguen.',
          '- **Borrar una placa** (CON-1541): tacho al pasar el mouse por la miniatura; bloqueado si tiene findings; la última se lleva el estudio. Sin Undo.',
          '- **Review exam y No findings** como el resto de los exámenes (ver *ExamPanelHeader*): uno por profesional por día; sin findings no se revisa.',
          '',
          '**Probalo:** en *Playground* elegí el estudio y el estado del encuentro desde *Controls*; tocá la placa para marcar y pasá el mouse por los puntos.',
        ].join('\n'),
      },
    },
  },
  args: { estudio: 0, encuentro: 'enCurso' },
  argTypes: {
    estudio: { control: { type: 'inline-radio', labels: { 0: '05/14 · 3 images', 1: '03/30 · 1 image', 2: '12/05 · 4 images' } }, options: [0, 1, 2], description: 'El estudio abierto.' },
    encuentro: { control: 'select', options: ['sinEmpezar', 'enCurso', 'enPausa', 'completado'], description: 'Sin encuentro en curso, el visor queda disabled (sólo mirar).' },
  },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>
const sinControles = { controls: { disable: true } }

function Visor({ estudio, encuentro }: Args) {
  setEstadoEncuentro(encuentro)
  const [id, setId] = useState(ESTUDIOS_RX[estudio]!.id)
  const actual = ESTUDIOS_RX.find((e) => e.id === id) ?? ESTUDIOS_RX[0]!
  return <RadiographyViewer estudios={ESTUDIOS_RX} estudio={actual} onCambiarEstudio={setId} onVolver={nada} onAgregarImagenes={nada} onBorrarPlaca={nada} reviews={[]} onReview={nada} />
}

export const Playground: Story = {
  render: (a) => <Visor key={`${a.estudio}-${a.encuentro}`} {...a} />,
}

/* Sin encuentro en curso: disabled, cada control con el motivo de red.dev en su tooltip. */
export const DisabledWithoutEncounter: Story = {
  parameters: sinControles,
  render: () => <Visor estudio={0} encuentro="sinEmpezar" />,
}

/* Una placa sin findings marcados: el vacío (empty) de la columna. */
export const EmptyImage: Story = {
  parameters: sinControles,
  render: () => <Visor estudio={1} encuentro="enCurso" />,
}

const conteo = (p: string) => (p.endsWith('p1') ? 2 : 0)
/* F-14 del examen, el mismo finding de la app. */
const hallazgo: Finding = { id: 'F-14', area: 'Tooth 5', condition: 'impacted tooth', descriptor: '', date: '05/14/2026', status: 'Active', tooth: 5, provider: 'Elena Martinez', surfaces: ['D', 'O', 'M'], notes: '', linked: [], diagnoses: [], examen: 'Radiographic', kind: 'condition', radiografia: { estudio: 'rx1', placa: 'rx1-p1', x: 31, y: 60 } }
const punto = { id: hallazgo.id, n: 1, x: 31, y: 60, finding: hallazgo }

export const Parts: Story = {
  parameters: { ...sinControles, docs: { story: { inline: true } } },
  render: () => (
    <Lienzo>
      <TablaPartes partes={[
        ['Exam card', 'Un estudio en la grilla: primera placa, fecha, cantidad de imágenes, quién colaboró, findings y Reviewed.', 'EstudioCard'],
        ['Exam list', 'Los estudios del paciente para pasar de uno a otro sin volver a la grilla; el abierto con TARJETA_SELECCIONADA.', 'ListaEstudios'],
        ['Stage', 'La placa sobre fondo oscuro, con los puntos; un clic marca (con encuentro).', 'EscenaPlaca'],
        ['Pin', 'Número del finding en el color de su estado; sin número, el pendiente recién marcado.', 'PinRx'],
        ['Thumbnails', 'Las placas del estudio; la abierta con borde azul, el globo con sus findings y el tacho al pasar el mouse. + suma placas.', 'TiraPlacas'],
        ['Finding row', 'El finding de la placa, con su número; hover y elegido se ven en el punto también.', 'FilaHallazgo · FindingCard'],
        ['Area step', 'New condition elige el área: Teeth con la arcada, u Other areas (Arch, Mouth, Quadrant, landmark).', 'AreaRadiografia'],
      ]} />
      <div className="flex flex-wrap items-start gap-6">
        <Muestra titulo="Exam card" ancho={260}><EstudioCard estudio={ESTUDIOS_RX[0]!} hallazgos={4} revisado onAbrir={nada} /></Muestra>
        <Muestra titulo="Exam list" ancho={220}><ListaEstudios estudios={ESTUDIOS_RX} actual="rx1" conteo={() => 2} onElegir={nada} /></Muestra>
        <Muestra titulo="Pins" nota="Pendiente · finding · elegido."><div className="flex gap-3"><PinRx punto={{ id: 'n', n: 0, x: 0, y: 0 }} /><PinRx punto={punto} /><PinRx punto={punto} activo /></div></Muestra>
        <Muestra titulo="Plate" nota="Grande y miniatura."><div className="flex gap-4"><div className="h-28 w-44"><Placa id="rx1-p1" /></div><div className="h-16 w-[88px]"><Placa id="rx1-p2" chica /></div></div></Muestra>
      </div>
      <Muestra titulo="Thumbnails" nota="La primera con 2 findings."><TiraPlacas estudio={ESTUDIOS_RX[2]!} actual="rx3-p1" conteo={conteo} onElegir={nada} onAgregar={nada} onBorrar={nada} /></Muestra>
      <Muestra titulo="Stage" ancho={640}>
        <EscenaPlaca placa="rx1-p1" puntos={[punto]} activo={null} onActivo={nada} onElegir={nada} marcando={false} onMarcar={nada} enfoque={null} />
      </Muestra>
    </Lienzo>
  ),
}

function Area({ inicial }: { inicial: AreaRx }) {
  const [a, setA] = useState(inicial)
  return <AreaRadiografia value={a} onChange={setA} />
}

export const States: Story = {
  parameters: { ...sinControles, docs: { story: { inline: true } } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Exam list">
        <div className="flex flex-wrap items-start gap-6">
          <Muestra titulo="Selected" nota="El estudio abierto: TARJETA_SELECCIONADA y la fecha en azul." ancho={220}><ListaEstudios estudios={ESTUDIOS_RX.slice(0, 1)} actual="rx1" conteo={() => 4} onElegir={nada} /></Muestra>
          <Muestra titulo="Hover" ancho={220}><Forzar selector="button" estado="hover"><ListaEstudios estudios={ESTUDIOS_RX.slice(1, 2)} actual="rx1" conteo={() => 0} onElegir={nada} /></Forzar></Muestra>
          <Muestra titulo="Horizontal" nota="La franja de arriba del visor en pantallas angostas." ancho={420}><ListaEstudios horizontal estudios={ESTUDIOS_RX} actual="rx2" conteo={() => 1} onElegir={nada} /></Muestra>
        </div>
      </Bloque>
      <Bloque titulo="Thumbnails">
        <div className="flex flex-wrap items-start gap-6">
          <Muestra titulo="Hover: delete" nota="El tacho aparece al pasar el mouse (CON-1541)."><Forzar selector=".group" estado="hover"><TiraPlacas estudio={ESTUDIOS_RX[1]!} actual="rx2-p1" conteo={() => 0} onElegir={nada} onAgregar={nada} onBorrar={nada} /></Forzar></Muestra>
          <Muestra titulo="Without delete" nota="Sin encuentro: no se borra."><TiraPlacas estudio={ESTUDIOS_RX[1]!} actual="rx2-p1" conteo={() => 0} onElegir={nada} onAgregar={nada} /></Muestra>
        </div>
      </Bloque>
      <Bloque titulo="Finding row">
        <div className="flex flex-wrap items-start gap-6">
          <Muestra titulo="Default" ancho={320}><FilaHallazgo punto={punto} activo={false} elegido={false} accion={null} onActivo={nada} onEnfocar={nada} onElegir={nada} /></Muestra>
          <Muestra titulo="Hover (its pin too)" ancho={320}><FilaHallazgo punto={punto} activo elegido={false} accion={null} onActivo={nada} onEnfocar={nada} onElegir={nada} /></Muestra>
          <Muestra titulo="Selected" nota="Con un clic acá o en el punto." ancho={320}><FilaHallazgo punto={punto} activo={false} elegido accion={null} onActivo={nada} onEnfocar={nada} onElegir={nada} /></Muestra>
        </div>
      </Bloque>
      <Bloque titulo="Area step (New condition)">
        <div className="flex flex-wrap items-start gap-6">
          <Muestra titulo="Teeth" nota="La arcada de Lab order; Permanent / Primary." ancho={420}><Area inicial={{ ...AREA_RX_VACIA, dientes: ['14', '15'] }} /></Muestra>
          <Muestra titulo="Other areas" nota="Una opción a la vez." ancho={420}><Area inicial={{ ...AREA_RX_VACIA, modo: 'Other areas', tipo: 'Quadrant', valor: 'Upper right' }} /></Muestra>
        </div>
      </Bloque>
    </Lienzo>
  ),
}

export const Specs: Story = {
  parameters: { ...sinControles, docs: { story: { inline: true } } },
  render: () => (
    <>
      <SpecsMedidas piezas={[
        { nombre: 'Exam card', selector: 'button', children: <div className="w-[260px]"><EstudioCard estudio={ESTUDIOS_RX[0]!} hallazgos={4} revisado={false} onAbrir={nada} /></div> },
        { nombre: 'Exam list item', selector: 'button', children: <ListaEstudios estudios={ESTUDIOS_RX.slice(0, 1)} actual="rx1" conteo={() => 4} onElegir={nada} /> },
        { nombre: 'Thumbnail', selector: '[role=option]', children: <TiraPlacas estudio={ESTUDIOS_RX[1]!} actual="rx2-p1" conteo={() => 0} onElegir={nada} onAgregar={nada} /> },
        { nombre: 'Pin', selector: 'span, div', children: <PinRx punto={punto} /> },
      ]} />
      <Lienzo>
        <Bloque titulo="Colors">
          <Tabla encabezado={['Part', 'Token']} minimo={420}>
            <tr><td className="font-semibold">Open thumbnail · findings count</td><td><Token nombre="dash-blue" /></td></tr>
            <tr><td className="font-semibold">Thumbnail hover</td><td><Token nombre="line-strong" /></td></tr>
            <tr><td className="font-semibold">Exam list hover</td><td><Token nombre="surface-muted" /></td></tr>
            <tr><td className="font-semibold">Reviewed</td><td><Token nombre="dash-ok-fg" /></td></tr>
          </Tabla>
        </Bloque>
      </Lienzo>
    </>
  ),
}
