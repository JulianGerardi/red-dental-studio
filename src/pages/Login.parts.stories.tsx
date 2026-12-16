import type { Meta, StoryObj } from '@storybook/react-vite'
import { DiaEnVivo } from './Login'
import { Dispositivos } from '@/design-system/Dispositivos'
import { Bloque, Lienzo, Tabla, TablaPartes, Token } from '@/design-system/kit'

/* Estructura de Buttons (design-system.md, 2026-12-02). Panel sólo desde lg: README, Responsive (2026-12-01, #307). */
const HISTORIAS = { Login: 'screens--login', 'Forgot password': 'screens--forgot-password' } as const
type Args = { pantalla: keyof typeof HISTORIAS }

const meta = {
  title: 'Screens/Parts/Login',
  parameters: {
    layout: 'padded',
    docs: {
      devices: { disable: true },
      description: {
        component: [
          '**Login y Forgot password**, las dos pantallas de entrada: el formulario a la derecha y, en escritorio, un panel de color a la izquierda.',
          '',
          '- **El panel sólo desde `lg` (1024px).** En celular y tablet se va y el formulario ocupa todo el ancho, centrado. Forgot password lo tenía siempre y dejaba el formulario en dos tercios del celular; desde #307 va como Login.',
          '- **Login:** panel celeste con el Dashboard de la app quieto (Stat strip + Appointments) y un aviso que cambia cada 3,8s: check in, diente cargado, pago. **Forgot password:** el fondo `auth-mesh`, sin dashboard.',
          '- El mismo título (26px Bold), la marca redonda de la clínica y el pie en las dos.',
          '',
          '**Probalo:** en *Playground* elegí la pantalla desde *Controls* y pasá por Phone, Tablet y Desktop.',
        ].join('\n'),
      },
    },
  },
  args: { pantalla: 'Forgot password' },
  argTypes: { pantalla: { control: 'inline-radio', options: Object.keys(HISTORIAS), description: 'Qué pantalla de entrada se ve.' } },
} satisfies Meta<Args>

export default meta
type Story = StoryObj<Args>
const sinControles = { controls: { disable: true } }

export const Playground: Story = { render: (a) => <Dispositivos key={a.pantalla} storyId={HISTORIAS[a.pantalla]} alto={760} /> }

export const Parts: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <TablaPartes partes={[
        ['Side panel', 'Color de la marca a la izquierda. Login: el pitch, el Dashboard y el aviso que rota. Forgot password: sólo el fondo. Oculto debajo de 1024px.', 'Login · ForgotPassword (hidden lg:flex / lg:block)'],
        ['Brand mark', 'La marca de la clínica, redonda: no es una persona, no va con Avatar.', '—'],
        ['Title and help', '26px Bold y la bajada gris.', '—'],
        ['Form', 'Field y el botón primario a todo el ancho de la columna (448px como mucho).', 'ui/field · ui/button'],
        ['Footer', 'Back to login (Forgot password) y el copyright.', '—'],
      ]} />
      <Bloque titulo="Login panel" nota="El Dashboard quieto (500px como mucho) y el aviso de cada slide: check in, diente cargado, pago.">
        <div className="flex flex-wrap items-start gap-6">
          {[0, 1, 2].map((n) => <Vitrina key={n} slide={n} />)}
        </div>
      </Bloque>
    </Lienzo>
  ),
}

export const States: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <Bloque titulo="Forgot password" nota="Phone y Tablet: sin panel, el formulario centrado a todo el ancho. Desktop: el panel a la izquierda (40%).">
        <Dispositivos storyId={HISTORIAS['Forgot password']} alto={760} />
      </Bloque>
      <Bloque titulo="Login" nota="La misma regla: el panel celeste con el Dashboard sólo en Desktop (46%).">
        <Dispositivos storyId={HISTORIAS.Login} alto={760} />
      </Bloque>
    </Lienzo>
  ),
}

/* El panel solo, un slide por historia (login.md, "Decisión final"). */
const Vitrina = ({ slide }: { slide: number }) => (
  <div className="flex h-[520px] w-[560px] bg-[linear-gradient(160deg,var(--color-info-subtle)_0%,var(--color-info-strong-bg)_100%)] p-8">
    <DiaEnVivo slide={slide} />
  </div>
)
export const CheckIn: Story = { parameters: sinControles, render: () => <Vitrina slide={0} /> }
export const ToothCharted: Story = { parameters: sinControles, render: () => <Vitrina slide={1} /> }
export const PaymentPosted: Story = { parameters: sinControles, render: () => <Vitrina slide={2} /> }

export const Specs: Story = {
  parameters: sinControles,
  render: () => (
    <Lienzo>
      <Bloque titulo="Layout">
        <Tabla encabezado={['Item', 'Value']} minimo={480}>
          <tr><td className="font-semibold">Side panel</td><td>Desde 1024px (lg). Login 46%, Forgot password 40%; alto de pantalla.</td></tr>
          <tr><td className="font-semibold">Form column</td><td>El resto del ancho; contenido de 448px como mucho, centrado. Padding 32×48.</td></tr>
          <tr><td className="font-semibold">Login dashboard</td><td>500px como mucho, centrado; 4 turnos; aviso cada 3,8s.</td></tr>
          <tr><td className="font-semibold">Brand mark</td><td>60×60, redonda.</td></tr>
          <tr><td className="font-semibold">Title</td><td>26px Bold, leading tight.</td></tr>
        </Tabla>
      </Bloque>
      <Bloque titulo="Colors">
        <Tabla encabezado={['Part', 'Token']} minimo={360}>
          <tr><td className="font-semibold">Login panel</td><td><Token nombre="info-subtle" /> → <Token nombre="info-strong-bg" /></td></tr>
          <tr><td className="font-semibold">Brand mark</td><td><Token nombre="dash-blue" /></td></tr>
          <tr><td className="font-semibold">Title</td><td><Token nombre="ink" /></td></tr>
          <tr><td className="font-semibold">Help · Back to login</td><td><Token nombre="ink-muted" /></td></tr>
          <tr><td className="font-semibold">Footer</td><td><Token nombre="ink-faint" /></td></tr>
        </Tabla>
      </Bloque>
    </Lienzo>
  ),
}
