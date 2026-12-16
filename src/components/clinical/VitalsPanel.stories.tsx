import { useEffect, useRef, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { userEvent, within } from 'storybook/test'
import { Tabs } from '@/components/ui/tabs'
import { Bloque, ConRotulo, Lienzo, Muestra, Muestras, SpecsMedidas, TablaPartes } from '@/design-system/kit'
import { esperar, pulsarRol } from '@/design-system/play'
import { BMI_ESCALA, BMI_ZONAS, DIASTOLICA, SIMPLES, SISTOLICA, type CampoVital } from '@/data/vitales'
import { Valor, VitalMeasuresFlotante } from './VitalMeasuresFlotante'
import { CampoVitalInput, Lectura, Medidor, TarjetaVital, VitalsPanel } from './VitalsPanel'

const meta = {
  title: 'Modules/Clinical/Vitals',
  component: VitalsPanel,
  parameters: {
    layout: 'padded',
    docs: {
      jira: ['CON-2806', 'CON-2827', 'CON-2828', 'CON-2829', 'CON-2830', 'CON-3188', 'CON-2936', 'CON-1575', 'CON-1576'],
      story: { inline: false, iframeHeight: 900 },
      description: {
        component: [
          'El examen **Vitals** de Clinical Mode, como red.dev (clinical-mode.md, 2026-11-29): seis cards que arrancan en "--" (Anthropometry, Blood pressure, Temperature, Respiration, Heart rate, SpO2), la card **Note** y **Save**, que se habilita con una medición (CON-1575). Arriba, sólo **Vital measures**: el historial flota como la Problem List (CON-1576).',
          '',
          'Cada card lleva título, subtítulo, la pill de la categoría de Jira, el **medidor** con las zonas clínicas pintadas en la pista, el **campo** con − y + adentro y el **rango** como pie. Campos y pie van abajo de todo: en una fila de cards quedan a la misma altura. **Anthropometry** tiene los switches arriba a la izquierda (Weight / Height / BMI y la unidad); BMI se calcula solo y no tiene unidad ni campo (CON-3188, CON-2936).',
          '',
          '**Probalo:** en *Playground* arrastrá un medidor o usá − / +; cargá peso y altura y pasá a BMI; escribí un valor fuera de rango para ver el mensaje de Jira; abrí *Vital measures*.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof VitalsPanel>

export default meta
type Story = StoryObj<typeof meta>
type Contexto = { canvasElement: HTMLElement }

/* El input (no el slider del medidor, que se llama igual). */
const cargar = (nombre: string, valor: string) => async (c: Contexto) => {
  const el = await within(c.canvasElement).findByRole('textbox', { name: nombre }) as HTMLInputElement
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(el, valor)
  el.dispatchEvent(new Event('input', { bubbles: true }))
}
const pasos = (...p: ((c: Contexto) => Promise<void>)[]) => async (c: Contexto) => { for (const x of p) await x(c) }

/* Vacío, como abre en red.dev: todo en "--" y Save apagado. */
export const Playground: Story = {}

/* Con mediciones: cada pill y cada arco toman el color de su categoría. */
export const Filled: Story = {
  play: pasos(
    cargar('Weight in lb', '180'), cargar('Systolic', '132'), cargar('Diastolic', '84'), cargar('Temperature', '100.7'),
    cargar('Respiration', '16'), cargar('Heart rate', '128'), cargar('SpO2', '93'), esperar(/Stage 1 HTN/),
  ),
}

/* Peso y altura cargados: BMI calcula solo (180 lb y 5'9" dan 26.58, Overweight, como red.dev). */
export const BmiCalculated: Story = {
  name: 'BMI calculated',
  play: pasos(
    cargar('Weight in lb', '180'), pulsarRol('tab', /^Height$/), cargar('Height feet', '5'), cargar('Height inches', '9'),
    pulsarRol('tab', /^BMI$/), esperar(/Overweight/),
  ),
}

/* Fuera de rango: el mensaje de la historia y el valor no se toma (en red.dev se cortaba al máximo sin avisar). */
export const WithValidationErrors: Story = {
  name: 'With validation errors',
  play: pasos(cargar('Heart rate', '300'), cargar('Temperature', 'abc'), esperar(/Heart rate must be between/)),
}

/* Vital measures abierto: la tabla estándar con su pie y el paginado. */
export const VitalMeasuresOpen: Story = {
  name: 'Vital measures open',
  render: () => <div className="min-h-[640px]"><VitalMeasuresFlotante abierta onAbierta={() => {}} /></div>,
  play: esperar(/Showing 1 to 10 of 14 results/),
}

/* Las piezas de una card y qué componente es cada una. */
export const Parts: Story = {
  parameters: { controls: { disable: true }, docs: { story: { inline: true } } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Parts" nota="Todas las cards se arman con las mismas piezas; sólo cambian los arcos, el campo y el rango.">
        <TablaPartes partes={[
          ['Card', 'Título, subtítulo y pill arriba; campos y pie abajo de todo.', 'TarjetaVital + TARJETA_PANEL'],
          ['Pill', 'La categoría de Jira, del color de la zona. Weight y Height no tienen.', 'ui/pill'],
          ['Switches', 'Sólo Anthropometry: Weight / Height / BMI y la unidad (lb / kg, ft / in / cm), juntos arriba a la izquierda.', 'ui/tabs size="sm"'],
          ['Gauge', 'Pista con las zonas al 20 %, arco y perilla del color de la categoría. Se arrastra y anda con teclado (slider).', 'Medidor'],
          ['Reading', 'El valor al centro del medidor; "--" sin valor.', 'Lectura'],
          ['Field', 'Un campo de 36 px con − y + adentro; valida números y rango con el mensaje de Jira.', 'CampoVitalInput'],
          ['Range', 'El pie: "Range" a la izquierda y el rango a la derecha. BMI no lleva.', 'TarjetaVital pie'],
          ['Vital measures', 'Botón que abre el historial flotando: DataTable compacta con el pie estándar.', 'VitalMeasuresFlotante'],
        ]} />
      </Bloque>
    </Lienzo>
  ),
}

const TEMP = SIMPLES[0]!.campo
const PULSO = SIMPLES[2]!.campo

function Campo({ campo, inicial, label, error }: { campo: CampoVital; inicial: number | null; label?: string; error?: string }) {
  const [v, setV] = useState(inicial)
  const ref = useRef<HTMLDivElement>(null)
  /* El error nace de escribir: se escribe una vez al montar. */
  useEffect(() => {
    const i = ref.current?.querySelector('input')
    if (!i || !error) return
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(i, error)
    i.dispatchEvent(new Event('input', { bubbles: true }))
  }, [error])
  return (
    <div ref={ref} className="w-[240px]">
      <CampoVitalInput campo={campo} valor={v} onChange={setV} label={label ?? ''} nombre={campo.id} />
    </div>
  )
}

const medidorDe = (campo: CampoVital, valor: number | null, unidad: string) => (
  <div className="w-[240px]">
    <Medidor arcos={[{ etiqueta: campo.id, min: campo.min, max: campo.max, paso: campo.paso, valor, zonas: campo.zonas, onValor: () => {} }]}>
      <Lectura texto={valor === null ? null : String(valor)} unidad={unidad} />
    </Medidor>
  </div>
)

/* Cada pieza en sus estados. */
export const States: Story = {
  parameters: { controls: { disable: true }, docs: { story: { inline: true } } },
  render: () => (
    <Lienzo>
      <Bloque titulo="Gauge" nota="Vacío en azul; con valor, del color de la zona: ok (dash-ok-fg), warn (warn-fg), bad (dash-bad-fg). Weight y Height no tienen zonas y van en azul.">
        <Muestras>
          <ConRotulo rotulo="Empty">{medidorDe(TEMP, null, '°F')}</ConRotulo>
          <ConRotulo rotulo="Normal">{medidorDe(PULSO, 72, 'bpm')}</ConRotulo>
          <ConRotulo rotulo="Elevated">{medidorDe(PULSO, 140, 'bpm')}</ConRotulo>
          <ConRotulo rotulo="High">{medidorDe(PULSO, 190, 'bpm')}</ConRotulo>
        </Muestras>
      </Bloque>
      <Bloque titulo="Two arcs and read only" nota="Blood pressure: sistólica afuera y diastólica adentro, cada una con su escala. BMI es de sólo lectura: se calcula y la perilla no se arrastra.">
        <Muestras>
          <ConRotulo rotulo="Blood pressure">
            <div className="w-[240px]">
              <Medidor arcos={[
                { etiqueta: 'Systolic', min: SISTOLICA.min, max: SISTOLICA.max, paso: 1, valor: 132, zonas: SISTOLICA.zonas, onValor: () => {} },
                { etiqueta: 'Diastolic', min: DIASTOLICA.min, max: DIASTOLICA.max, paso: 1, valor: 84, zonas: DIASTOLICA.zonas, onValor: () => {} },
              ]}><Lectura texto="132/84" unidad="mmHg" chica /></Medidor>
            </div>
          </ConRotulo>
          <ConRotulo rotulo="BMI (read only)">
            <div className="w-[240px]">
              <Medidor arcos={[{ etiqueta: 'BMI', min: BMI_ESCALA.min, max: BMI_ESCALA.max, paso: 0.1, valor: 26.58, zonas: BMI_ZONAS }]}><Lectura texto="26.58" /></Medidor>
            </div>
          </ConRotulo>
        </Muestras>
      </Bloque>
      <Bloque titulo="Field" nota="Vacío, + arranca en el mínimo más un paso y − en el mínimo (como red.dev). En el mínimo se apaga − (disabled) y en el máximo +. Fuera de rango o con letras, el mensaje de Jira y borde field-error.">
        <Muestras>
          <ConRotulo rotulo="Empty"><Campo campo={TEMP} inicial={null} /></ConRotulo>
          <ConRotulo rotulo="With value"><Campo campo={TEMP} inicial={98.6} /></ConRotulo>
          <ConRotulo rotulo="At minimum (− disabled)"><Campo campo={PULSO} inicial={40} /></ConRotulo>
          <ConRotulo rotulo="Error"><Campo campo={PULSO} inicial={null} error="300" /></ConRotulo>
          <ConRotulo rotulo="With label"><Campo campo={SISTOLICA} inicial={120} label="Systolic" /></ConRotulo>
        </Muestras>
      </Bloque>
      <Bloque titulo="Card">
        <Muestras>
          <Muestra titulo="With category and range" ancho={300}>
            <TarjetaVital titulo="Heart rate" subtitulo="Measurement" categoria="Elevated" tono="warn" medidor={<div className="mt-4">{medidorDe(PULSO, 140, 'bpm')}</div>} pie="40 – 220 bpm">
              <div className="mt-3 flex"><Campo campo={PULSO} inicial={140} /></div>
            </TarjetaVital>
          </Muestra>
          <Muestra titulo="Empty, without category" ancho={300}>
            <TarjetaVital titulo="Temperature" subtitulo="Measurement" medidor={<div className="mt-4">{medidorDe(TEMP, null, '°F')}</div>} pie="93 – 108 °F">
              <div className="mt-3 flex"><Campo campo={TEMP} inicial={null} /></div>
            </TarjetaVital>
          </Muestra>
        </Muestras>
      </Bloque>
      <Bloque titulo="Table value" nota="En Vital measures, fuera de lo normal suma el triángulo del color de su zona; sin dato, una raya.">
        <Muestras>
          <ConRotulo rotulo="Normal"><Valor v={72} unidad="bpm" zonas={PULSO.zonas} /></ConRotulo>
          <ConRotulo rotulo="Elevated"><Valor v={140} unidad="bpm" zonas={PULSO.zonas} /></ConRotulo>
          <ConRotulo rotulo="High"><Valor v={190} unidad="bpm" zonas={PULSO.zonas} /></ConRotulo>
          <ConRotulo rotulo="Empty"><Valor /></ConRotulo>
        </Muestras>
      </Bloque>
    </Lienzo>
  ),
}

/* Medidas leídas de las piezas ya dibujadas. */
export const Specs: Story = {
  parameters: { controls: { disable: true }, docs: { story: { inline: true } } },
  render: () => (
    <SpecsMedidas
      nota="Medidas leídas de cada pieza ya dibujada. El medidor ocupa el ancho de la card hasta 236 px; la pista mide 12 y el arco del valor 6."
      piezas={[
        { nombre: 'Field', selector: 'div.flex.h-9', children: <Campo campo={TEMP} inicial={98.6} /> },
        { nombre: 'Step button', selector: 'button', children: <Campo campo={TEMP} inicial={98.6} /> },
        { nombre: 'Card', selector: 'section', children: <TarjetaVital titulo="Temperature" subtitulo="Measurement" medidor={null} pie="93 – 108 °F" /> },
        { nombre: 'Range', selector: 'p', children: <TarjetaVital titulo="Temperature" subtitulo="Measurement" medidor={null} pie="93 – 108 °F" /> },
        { nombre: 'Switch', selector: '[role=tablist]', children: <Tabs size="sm" aria-label="Weight unit" tabs={['lb', 'kg'] as const} value="lb" onChange={() => {}} className="w-fit" /> },
      ]}
    />
  ),
}

/* Abre Vital measures desde la barra del examen (como en la app). */
export const VitalMeasuresFromButton: Story = {
  name: 'Vital measures from the button',
  play: async (c) => {
    await userEvent.click(await within(c.canvasElement).findByRole('button', { name: /vital measures/i }))
    await esperar(/Taken at/)(c)
  },
}
