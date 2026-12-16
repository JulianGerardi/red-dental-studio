import{n as e,r as t}from"./rolldown-runtime-DkW27tQK.js";var n=t({default:()=>r}),r;function i(){return(i=e((()=>{r=`/* Marco único de los mails: un layout (cabecera, cuerpo y pie según quién escribe) y siete bloques fijos que arman HTML apto para clientes de correo (tablas,
   estilos inline, 600px). El backend sólo reemplaza {{variables}}: nada de bucles ni condicionales. Las decisiones,
   en design-reference/figma/modulos/emails.md. */

/* Los mails no leen variables CSS: los colores van en hex, copiados de los tokens de @theme (src/index.css). */
export const COLOR = {
  marca: '#1d56bc', // dash-blue (botón primario de la app)
  tinta: '#09090b', // ink
  texto: '#3f3f46', // ink-soft
  apagado: '#71717a', // ink-muted
  linea: '#e4e4e7', // line
  fondo: '#f4f4f5', // surface-muted
  caja: '#fafafa', // surface-subtle
  franja: '#e8eef8', // brand-tint
} as const

/* Los tonos del Alert de la app (ui/alert): fondo, color del ícono y del título, y el borde, que es ese color al 25%
   sobre el fondo (border-<color>/25), ya mezclado porque Outlook no entiende transparencias. */
export type TonoAviso = 'info' | 'success' | 'warning' | 'danger'
const TONO_AVISO: Record<TonoAviso, { fondo: string; color: string }> = {
  info: { fondo: '#f0f5ff', color: '#174596' }, // info-bg · dash-busy-fg
  success: { fondo: '#f0fcf5', color: '#1a804d' }, // dash-ok-bg · dash-ok-fg
  warning: { fondo: '#fffaf0', color: '#99660d' }, // warn-bg · warn-fg
  danger: { fondo: '#fff2f2', color: '#b22626' }, // dash-bad-bg · dash-bad-fg
}
const mezclar = (color: string, fondo: string, a: number) =>
  '#' + [1, 3, 5].map((i) => Math.round(parseInt(color.slice(i, i + 2), 16) * a + parseInt(fondo.slice(i, i + 2), 16) * (1 - a)).toString(16).padStart(2, '0')).join('')

const FUENTE = "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"

export type Bloque =
  | { tipo: 'titulo'; texto: string }
  | { tipo: 'parrafo'; texto: string }
  | { tipo: 'aviso'; tono: TonoAviso; titulo: string; texto?: string }
  | { tipo: 'detalles'; titulo: string; estado?: { tono: TonoAviso; texto: string }; filas: [icono: IconoDetalle, rotulo: string, valor: string][] }
  | { tipo: 'boton'; texto: string; enlace: string }
  | { tipo: 'nota'; texto: string }
  | { tipo: 'firma'; despedida: string; equipo: string }

/** Íconos de lucide (los de la app) que llevan las filas de una card de detalles; salen en PNG de scripts/emails-recursos.mjs. */
export const ICONOS_DETALLE = ['calendar', 'clock', 'user', 'map-pin', 'key', 'calendar-x', 'calendar-clock'] as const
export type IconoDetalle = (typeof ICONOS_DETALLE)[number]

/* Card de detalles: con estado toma el tono del Pill de la app (cabecera, pastilla e íconos); sin estado queda neutra. */
export type TonoDetalle = TonoAviso | 'neutral'
export const TONO_DETALLE: Record<TonoDetalle, { fondo: string; color: string; cabecera: string; borde: string }> = {
  ...(Object.fromEntries(Object.entries(TONO_AVISO).map(([k, t]) => [k, { ...t, cabecera: t.fondo, borde: mezclar(t.color, t.fondo, 0.25) }])) as Record<TonoAviso, { fondo: string; color: string; cabecera: string; borde: string }>),
  neutral: { fondo: COLOR.fondo, color: '#52525b', cabecera: COLOR.caja, borde: COLOR.linea }, // surface-muted · ink-medium
}

/** Quién habla: la clínica (paciente, guardian, empleado) o Confidentally (dueño de la cuenta). */
export type Remitente = 'clinica' | 'plataforma'

const BOTON_FALLA = 'If the button doesn’t work, copy and paste this link into your browser:'
const LINK = \`color:\${COLOR.marca};text-decoration:none;\`

/** Un enlace con el estilo de los mails, para usar adentro de los textos. */
export const enlace = (href: string, texto = href) => \`<a href="\${href}" style="\${LINK}">\${texto}</a>\`

function bloque(b: Bloque): string {
  switch (b.tipo) {
    case 'titulo':
      return \`<p style="margin:0 0 16px;font-size:18px;line-height:28px;font-weight:600;color:\${COLOR.tinta};">\${b.texto}</p>\`
    case 'parrafo':
      return \`<p style="margin:0 0 16px;font-size:16px;line-height:26px;color:\${COLOR.texto};">\${b.texto}</p>\`
    case 'aviso': {
      // El Alert de la app: caja redondeada con borde fino, ícono, título en el color del tono y texto en tinta.
      const t = TONO_AVISO[b.tono]
      return \`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 20px;"><tr>
<td bgcolor="\${t.fondo}" style="background:\${t.fondo};border:1px solid \${mezclar(t.color, t.fondo, 0.25)};border-radius:8px;padding:12px 16px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td valign="top" style="padding:3px 12px 0 0;width:16px;"><img src="{{assets_url}}/alert-\${b.tono}.png" width="16" height="16" alt="" style="display:block;border:0;width:16px;height:16px;"></td>
<td valign="top"><p style="margin:0;font-size:14px;line-height:22px;font-weight:600;color:\${t.color};">\${b.titulo}</p>\${b.texto ? \`
<p style="margin:2px 0 0;font-size:14px;line-height:22px;color:\${COLOR.tinta};">\${b.texto}</p>\` : ''}</td>
</tr></table>
</td></tr></table>\`
    }
    case 'detalles': {
      // Cabecera teñida con el título y la pastilla del estado; cada fila, ícono en un cuadrado del tono y rótulo sobre el valor.
      const t = TONO_DETALLE[b.estado?.tono ?? 'neutral']
      const tono = b.estado?.tono ?? 'neutral'
      const pastilla = b.estado
        ? \`<td class="det-estado" align="right" valign="middle" style="padding-left:12px;"><span style="display:inline-block;padding:2px 10px;border:1px solid \${t.color};border-radius:999px;background:#ffffff;font-size:11px;line-height:16px;font-weight:600;color:\${t.color};white-space:nowrap;">\${b.estado.texto}</span></td>\`
        : ''
      const filas = b.filas.map(([icono, r, v]) => \`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 14px;"><tr>
<td valign="top" style="width:32px;padding:0 12px 0 0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td width="32" height="32" align="center" valign="middle" bgcolor="\${t.fondo}" style="width:32px;height:32px;border-radius:8px;background:\${t.fondo};"><img src="{{assets_url}}/icon-\${icono}-\${tono}.png" width="16" height="16" alt="" style="display:block;border:0;width:16px;height:16px;margin:0 auto;"></td></tr></table></td>
<td valign="top"><p style="margin:0;font-size:12px;line-height:16px;color:\${COLOR.apagado};">\${r}</p><p style="margin:0;font-size:14px;line-height:20px;font-weight:600;color:\${COLOR.tinta};word-break:break-word;">\${v}</p></td>
</tr></table>\`).join('\\n')
      return \`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 24px;border-collapse:separate;"><tr>
<td style="background:#ffffff;border:1px solid \${t.borde};border-radius:8px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td bgcolor="\${t.cabecera}" style="background:\${t.cabecera};border-bottom:1px solid \${t.borde};border-radius:8px 8px 0 0;padding:12px 20px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td class="det-titulo" valign="middle" style="font-size:12px;line-height:16px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:\${b.estado ? t.color : COLOR.tinta};">\${b.titulo}</td>\${pastilla}
</tr></table>
</td></tr>
<tr><td style="padding:18px 20px 4px;">
\${filas}
</td></tr></table>
</td></tr></table>\`
    }
    case 'boton':
      // Botón "a prueba de balas": la celda lleva el color, así Outlook también lo pinta. El enlace de respaldo va siempre.
      return \`<table role="presentation" cellpadding="0" cellspacing="0" border="0" class="boton" style="margin:0 0 20px;"><tr>
<td align="center" bgcolor="\${COLOR.marca}" style="border-radius:8px;background:\${COLOR.marca};">
<a href="\${b.enlace}" target="_blank" style="display:inline-block;padding:14px 28px;font-family:\${FUENTE};font-size:16px;line-height:20px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:8px;">\${b.texto}</a>
</td></tr></table>
<p style="margin:0 0 4px;font-size:13px;line-height:20px;color:\${COLOR.apagado};">\${BOTON_FALLA}</p>
<p style="margin:0 0 20px;font-size:13px;line-height:20px;word-break:break-all;"><a href="\${b.enlace}" target="_blank" style="\${LINK}">\${b.enlace}</a></p>\`
    case 'nota':
      return \`<p style="margin:0 0 12px;font-size:14px;line-height:22px;color:\${COLOR.apagado};">\${b.texto}</p>\`
    case 'firma':
      return \`<p style="margin:12px 0 4px;font-size:16px;line-height:24px;color:\${COLOR.texto};">\${b.despedida}</p>
<p style="margin:0;font-size:16px;line-height:24px;font-weight:600;color:\${COLOR.tinta};">\${b.equipo}</p>\`
  }
}

/* Cabecera: el degradé arranca en blanco y sigue blanco hasta 280 px, así el logo (hasta 240 px más el margen) apoya
   siempre sobre blanco, sea del color que sea, también en celular. Sin degradé (Outlook) queda blanca. */
const DEGRADE = 'linear-gradient(100deg,#ffffff 0px,#ffffff 280px,#e8eef8 380px,#c9dafa 100%)'

function cabecera(remitente: Remitente): string {
  const contenido = remitente === 'clinica'
    // Logo de la clínica: PNG de 88 px de alto (se ve a 44) y hasta 480 de ancho (240). Si no carga, el alt muestra su nombre.
    ? \`<img src="{{practice_logo_url}}" height="44" alt="{{practice_name}}" style="display:block;border:0;height:44px;width:auto;max-width:240px;font-size:20px;line-height:28px;font-weight:600;color:\${COLOR.tinta};">\`
    : \`<img src="{{assets_url}}/confidentally-logo.png" width="150" height="48" alt="Confidentally" style="display:block;border:0;width:150px;height:auto;">\`
  return \`<tr><td class="px" bgcolor="#ffffff" style="background:#ffffff;background-image:\${DEGRADE};padding:28px 40px;">\${contenido}</td></tr>\`
}

const PIE_TEXTO = \`font-size:12px;line-height:18px;color:\${COLOR.apagado};\`
const LEGALES = \`<p style="margin:0;font-size:12px;line-height:18px;"><a href="{{privacy_url}}" style="\${LINK}">Privacy Policy</a><span style="color:\${COLOR.apagado};">&nbsp;&nbsp;&bull;&nbsp;&nbsp;</span><a href="{{terms_url}}" style="\${LINK}">Terms of Service</a></p>\`

/* Pie: el de la clínica dice quién es, dónde está y cómo contactarla, con "Powered by Confidentally"; el de
   Confidentally, el copyright y su dirección. */
function pie(remitente: Remitente): string {
  const contenido = remitente === 'clinica'
    ? \`<p style="margin:0 0 4px;\${PIE_TEXTO}">{{practice_name}}</p>
<p style="margin:0 0 8px;\${PIE_TEXTO}">{{practice_address}}</p>
<table role="presentation" align="center" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto 4px;"><tr>
<td style="\${PIE_TEXTO}">Powered by&nbsp;</td>
<td style="padding:0 3px 0 2px;"><img src="{{assets_url}}/confidentally-mark.png" width="12" height="14" alt="" style="display:block;border:0;width:12px;height:14px;"></td>
<td style="\${PIE_TEXTO}">Confidentally</td>
</tr></table>
<p style="margin:0 0 8px;\${PIE_TEXTO}">\${enlace('mailto:{{practice_email}}', '{{practice_email}}')}<span>&nbsp;&middot;&nbsp;</span>\${enlace('tel:{{practice_phone}}', '{{practice_phone}}')}</p>\`
    : \`<p style="margin:0 0 4px;\${PIE_TEXTO}">&copy; {{year}} Confidentally. All rights reserved.</p>
<p style="margin:0 0 8px;\${PIE_TEXTO}">{{company_address}}</p>\`
  return \`<tr><td align="center" class="px" bgcolor="\${COLOR.caja}" style="background:\${COLOR.caja};border-top:1px solid \${COLOR.linea};padding:28px 40px;font-family:\${FUENTE};">
\${contenido}
\${LEGALES}
</td></tr>\`
}

export function armarMail({ asunto, preheader, remitente, bloques }: {
  asunto: string
  preheader: string
  remitente: Remitente
  bloques: Bloque[]
}): string {
  return \`<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>\${asunto}</title>
<style>
  body { margin:0; padding:0; width:100% !important; -webkit-text-size-adjust:100%; }
  a { color:\${COLOR.marca}; }
  @media (max-width: 620px) {
    .marco { padding:0 !important; }
    .tarjeta { border-radius:0 !important; border-left:0 !important; border-right:0 !important; }
    .px { padding-left:24px !important; padding-right:24px !important; }
    .boton { width:100% !important; }
    .boton a { display:block !important; }
    .det-titulo, .det-estado { display:block !important; width:auto !important; }
    .det-estado { padding:8px 0 0 !important; text-align:left !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background:\${COLOR.fondo};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">\${preheader}&#8203;&nbsp;&#8203;&nbsp;&#8203;&nbsp;&#8203;&nbsp;&#8203;&nbsp;&#8203;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="\${COLOR.fondo}" style="background:\${COLOR.fondo};">
<tr><td align="center" class="marco" style="padding:32px 16px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="tarjeta" style="width:100%;max-width:600px;background:#ffffff;border:1px solid \${COLOR.linea};border-radius:12px;overflow:hidden;font-family:\${FUENTE};">
\${cabecera(remitente)}
<tr><td class="px" style="padding:36px 40px;font-family:\${FUENTE};">
\${bloques.map(bloque).join('\\n')}
</td></tr>
\${pie(remitente)}
</table>
</td></tr>
</table>
</body>
</html>
\`
}

/** Las variables que usa un HTML, en orden de aparición y sin repetir. */
export function variablesDe(html: string): string[] {
  return [...new Set([...html.matchAll(/\\{\\{\\s*(\\w+)\\s*\\}\\}/g)].map((m) => m[1]))]
}

const escapar = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Lo que hace el backend: reemplaza cada {{variable}} por su valor (escapado). Las que falten quedan a la vista. */
export function completar(html: string, datos: Record<string, string>): string {
  return html.replace(/\\{\\{\\s*(\\w+)\\s*\\}\\}/g, (todo, v: string) => (v in datos ? escapar(datos[v]) : todo))
}
`})))()}export{r as n,n as r,i as t};