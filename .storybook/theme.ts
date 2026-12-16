import { create } from 'storybook/theming/create'

/* La interfaz de Storybook usa los mismos valores que la app (src/index.css):
   riel #fafafa, azul #1d56bc para lo activo, bordes #e7e7e7, Inter. Así la
   plataforma y el design system se sienten una sola cosa. Si cambia un token
   en index.css, cambiar acá el mismo valor. Ver design-reference/design-system.md. */

/* El logo de Confidentally en negro, el mismo de los mails y los PDFs (header-sidebar.md, 2026-12-03). */

export default create({
  base: 'light',
  brandTitle: 'Confidentally UI',
  brandImage: './logo-confidentally-negro.png',
  brandTarget: '_self',

  colorPrimary: '#1d56bc',
  colorSecondary: '#1d56bc',

  appBg: '#fafafa',
  appContentBg: '#ffffff',
  appPreviewBg: '#f5f5f5',
  appBorderColor: '#e7e7e7',
  appBorderRadius: 8,

  fontBase: '"Inter", ui-sans-serif, system-ui, sans-serif',
  fontCode: 'ui-monospace, SFMono-Regular, Menlo, monospace',

  textColor: '#09090b',
  textInverseColor: '#ffffff',
  textMutedColor: '#71717a',

  barBg: '#ffffff',
  barTextColor: '#4a5565',
  barHoverColor: '#1d56bc',
  barSelectedColor: '#1d56bc',

  buttonBg: '#ffffff',
  buttonBorder: '#e4e4e7',
  booleanBg: '#f4f4f5',
  booleanSelectedBg: '#1d56bc',
  inputBg: '#ffffff',
  inputBorder: '#e4e4e7',
  inputTextColor: '#09090b',
  inputBorderRadius: 6,
})
