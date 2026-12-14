<!-- Generado partiendo dashboard-findings.md por módulo.
     Índice general: design-reference/figma/README.md -->

# Header y Sidebar — hallazgos del Figma

**Jira** (funcionamiento de la app; índice en [jira.md](../../jira.md)):

- Historias de abril: CON-2933
  ([Jira](https://confidetally.atlassian.net/issues?jql=key%20in%20%28CON-2933%29%20ORDER%20BY%20key%20ASC))

## Botón Accessibility en el Topbar (2026-12-13)

Sin historia de Jira. Julián pidió sumar el panel de accesibilidad de asteroidtechs.com con el diseño de Confidentally.
Va como botón de ícono al lado de la campana (`BOTON_TOPBAR`, con su nombre en tooltip) y no como burbuja flotante: la
app ya tiene dos flotantes (Patients y Confibot) y una tercera taparía contenido. En celular queda en la barra de
arriba, entre la sede y la campana. Abre el drawer *Accessibility*; el detalle está en
`design-reference/accesibilidad.md` (regla 27). Clinical Mode y el modo voz respetan los ajustes pero no tienen el
botón en su barra.

## Header y Sidebar (2026-08-25, segunda pasada)

Nodos: Sidebar `3605:56447` · Header Secretary `3636:57489` · Header Provider
con dropdown abierto `3605:56446`.

### Sidebar — medido y verificado
`rail 58px` sobre `#fafafa` (no blanco) · bloque de logo `58×64` en `#1a4da9`
(un azul más oscuro que el `#1d56bc` del ítem activo) · ítems `32×32` con
**pitch de 50px** · icono 16px · **9 ítems**, incluido `CircleHelp` que faltaba ·
Settings al pie. Se hizo `sticky` porque con la página larga quedaba en y=1390.

> Actualizado el 2026-10-13: el rail pasa a **blanco** a pedido de Julián (ver *Menú en blanco*, al final).

**Settings no cambia de lugar al colapsar (pedido de Julián).** Va al pie del
rail en los dos estados, con el ícono a la misma altura: el ítem colapsado mide
32 y el expandido 36, así que colapsado lleva 2px más de padding abajo. (Se
probó pegarlo a los demás íconos y se descartó: Julián lo quería donde está
expandido.) Los ítems del rail colapsado llevan tooltip con el nombre; Settings
no, porque su menú flotante ya abre al hover en ese lugar.

Ojo con los tooltips: los `NavLink` van envueltos con `asChild`, y Radix Slot
no combina una `className` que es función -la pasa como texto y el link pierde
todos sus estilos-. Por eso el estado activo se calcula en el Sidebar y llega
como string.

### Header — correcciones de esta pasada
- **Toggle**: es un botón con borde `#e4e4e7` y esquinas redondeadas, no un icono
  suelto. Alterna `PanelLeftOpen` ↔ `PanelLeftClose` según el estado, con
  `active:scale-90` y transición (respetando `prefers-reduced-motion`).
- **Campana**: es `BellDot` (con punto), no `Bell` plano.
- **Divisor** antes del perfil: `border-l 1px #e4e4e7`, 42px de alto.
- **Dropdown de locación**: panel de 304px, radio 12, con título "Select location",
  badge "40 locations" (`#f5f0ff` / `#6633a6`), buscador, y filas de locación con
  timezone, check, estrella y tags de rol. El selector toma **borde azul** mientras
  está abierto y el chevron rota.

### Factor de escala del modal
El nodo del dropdown viene escalado **0.798**. Todos sus valores raros son limpios
divididos por eso: `303.072 = 380×0.798`, `19.141 = 24×0.798`,
`12.761 = 16×0.798`, `11.166 = 14×0.798`. Se implementó con la geometría
renderizada (304px, para que mida lo mismo que en el frame) y tipografía subida.

### Anomalías nuevas (10 a 12)

10. **El search difiere entre frames.** Provider: `263×28`, placeholder 14px.
    Secretary: `304×32`, placeholder 11px. Se tomó el de Secretary, que además
    coincide con el componente `input` del design system.
11. **El glifo ⌘ del buscador existe solo en Provider.** Se replicó esa diferencia
    (prop `showCommandHint`).
12. **El bloque de perfil difiere entre frames.** Provider: nombre negro medium +
    rol gris semibold. Secretary: ambos gris semibold. Se tomó el de Provider,
    que da jerarquía real.

### Cambio del usuario en el Figma (recepcionista)
- **Se quitó la fila de tabs** del panel Pending Task en la vista recepcionista.
  Provider la mantiene — verificado por diff de píxeles: la región cambiada es
  exactamente `x 97-425, y 389-963` en Secretary, y en Provider el diff da `None`.
- **Fondo de página `#FAFBFE`** en ambas vistas. La réplica usaba `#f5f5f5`
  (el `--page-background` del sistema original). Corregido con un override en
  `index.css`; `tokens.json` queda intacto porque documenta el original.


## El rail necesita su propio nivel de apilamiento (2026-08-30)

El menú flotante de Settings se dibujaba **detrás** del contenido en Scheduling
y en el dashboard del paciente. No era el z-index del panel: `position: sticky`
crea su propio contexto de apilamiento, así que el `z-50` del flotante sólo
competía adentro del rail. El rail estaba en `md:z-auto`, o sea que se pintaba
en orden de documento —antes que `<main>`— y cualquier caja posicionada del
contenido le pasaba por encima.

Ahora el rail va en `md:z-40`: sube entero, con el flotante adentro. Los modales
y popovers del contenido usan `z-50` y lo siguen tapando, que es lo correcto.

Es el mismo tipo de bug que el `overflow-y-auto` que recortaba el flotante: en
los dos casos una propiedad del contenedor cambia lo que puede hacer un hijo
absoluto.

## Menú de cuenta en el header (2026-09-08)

La flecha al lado del nombre no abría nada. Ahora despliega el menú que pasó
Julián en captura: título **My Account**, separador, **Profile · Suscription
· Support**, separador, **Help center · Log out**. Mismo `DropdownMenu` de
shadcn que ya usan el picker de columnas y los filtros.

**"Suscription" va con esa ortografía a propósito.** Así está en el diseño y
acá el contenido se replica tal cual -misma regla que dejó "Start Enconter"
en el panel del paciente y el título "New Credit (+) Adjustment" en un botón
que dice "Charge Adjustment (+)"-.

Destinos: Profile → `/settings/account` (desde el 2026-12-03, `/profile`: ver [profile.md](profile.md)), Suscription → `/billing`, Support y
Help center → `/help`, y **Log out → `/login`** con su toast. Ese Log out es,
además, la única puerta de entrada al login desde la app: antes `/login`
existía como ruta pero no había forma de llegar sin escribir la URL, que es
por lo que Julián no lo veía.

## Notificaciones: banner arriba + campana (2026-09-08)

Pedido de Julián. Son **tareas pendientes**, no avisos de paso: quedan hasta
que se resuelven -para lo efímero ya están los toasts-.

**Banner**, arriba de todo y debajo del header. Muestra una por vez con
flechas ‹ › y el contador al medio. Probado tal cual lo describió:
"1 of 2 · Document awaiting your signature" → siguiente → "2 of 2 · Referral
expires today" → anterior → vuelve a la primera.

**El cursor se recorta al ocultar**, así nunca queda apuntando a algo que ya
no se muestra: verificado parado en "2 of 2", ocultando esa, y el banner pasa
a mostrar la que queda en vez de vaciarse. Con una sola pendiente las flechas
y el contador desaparecen -no hay entre qué moverse-.

**La X del banner no borra: oculta.** Corrección de Julián. La tarea sigue
pendiente y sigue en la campana -borrarla de verdad sería dar por hecha una
tarea que nadie completó-, así que la X sólo la saca del banner y avisa con
un toast ("Moved to notifications"). Por eso el badge de la campana **no
baja** al ocultar: verificado, queda en 2 con una sola en el banner.

**Abrirla desde la campana la devuelve al banner**, además de llevar a la
tarea: vuelve al estado de siempre, sin nada escondido. Mientras está oculta,
la campana se lo dice con un "Hidden from banner" debajo del detalle. La
campana ya no tiene X propia: no hay forma de borrar una tarea sin
completarla, que es justo lo que Julián pidió.

**La campana aloja las mismas**: no es una lista aparte. Lleva el número de
pendientes como badge, las lista con su detalle, cada una se puede descartar
desde ahí, y sin pendientes dice "You're all caught up".

> Actualizado el 2026-09-29: la campana ahora sigue la lógica de la pantalla
> Notifications (ver `notifications.md`): el número es cuántas hay **sin
> leer**, muestra las 5 más nuevas con *Mark all as read* y lleva a todas
> con **View all notifications**. El banner sigue mostrando sólo tareas.

El estado vive en `AppShell`, no en cada pantalla: tiene que sobrevivir a la
navegación y lo comparten banner y campana.

**Color: ámbar, no azul** (pedido de Julián). Se reusa el par de "atención"
que el proyecto ya tenía -`#fffbeb` de fondo con `#b45309`, el mismo que
usan `GuarantorBanner` y `NewHoursModal` y el que declara el badge
`warning`- en vez de inventar un amarillo nuevo. El azul lo hacía leer como
información; en ámbar se lee como algo pendiente de hacer.

## El panel del paciente se re-abría al cambiar de ítem (2026-09-08)

Colapsabas el panel, clickeabas otra sección y volvía a aparecer expandido.
El motivo: `colapsado` era `useState`, y el panel **se vuelve a montar en
cada pantalla del paciente** -cada página renderiza su propia instancia-.
Se pasa al mismo mecanismo fuera de React que ya usaba el botón de encuentro
en ese archivo, y por la misma razón. Verificado: colapsar en Ledger, ir a
Treatments, sigue en 60px.

## Billing abre su menú flotante (2026-10-06)

> Reemplazado el 2026-10-13: Billing vuelve a ser un link directo (ver *Billing sin menú* más abajo).

Como Settings: al pasar el mouse por Billing (o con su flecha, expandido o en el celular) se abre al costado un menú
con **Billing**, **Fee Schedules**, **Carriers** y **Coverage Table** (las tablas de Settings → Billing). Billing queda
activo en `/billing` y en esas tres; Settings deja de marcarse ahí. `BillingItem` en `Sidebar.tsx`, con la lógica de
abrir y cerrar compartida (`useFlotante`). Design system: *Elements / Navigation → States → Billing menu*.

## Menú expandido más angosto: 234 → 176px (2026-10-07)

Pedido de Julián, con una captura y una línea negra marcando hasta dónde: con 234px el menú abierto le quitaba
demasiado a la pantalla. La línea caía a ~178px reales (la captura venía escalada ×1,33: el bloque del logo, de 64px,
medía 85); se tomó **176**. Entra todo sin cortar: "Confidentally", "Scheduling" y "Documents" son lo más largo, y los
ítems quedan a 12px de cada borde (`mx-3`, de 12 a 164). Colapsado sigue en 58.

**Sólo escritorio.** En el celular el menú es un panel encima del contenido y no le roba lugar a nadie, así que sigue
en 234: ahí además el menú de Settings se despliega adentro, con sus sub-items.

**Settings se salía del rail 12px.** Su ítem llevaba `w-full` además del `mx-3` de todos: medía el ancho entero del
rail más el margen y se pasaba por la derecha (se ve en la captura de Julián, la barra azul cruza el borde). Se quitó el
`w-full`; ahora va de 12 a 164 como el resto, en escritorio y en el celular.

Verificado con Playwright en `/settings/consents` a 1500px: rail de 176, ningún ítem desborda, desborde horizontal 0,
y los flotantes de Billing y Settings siguen saliendo al costado.

**Navigation en Storybook, completa** (misma fecha). Con la regla nueva de documentar todo antes de subir, la página
*Elements / Navigation* deja de ser una lista de historias y pasa a Playground (con *open* para tooltip y menús),
Parts, States y Specs. Specs lee del rail dibujado: 176 y 58 de ancho, logo de 64, ítem expandido 152×36 con 12px de
padding, colapsado 32×32. No lleva estado de foco: los ítems no tienen anillo propio (usan el del navegador) y el addon
de pseudo-estados sólo fuerza reglas de CSS, así que la muestra salía igual al default.

## Menú en blanco (2026-10-13)

Pedido de Julián: "cambiar el color del menú a blanco". El fondo del rail pasa de `#fafafa` (`surface-subtle`, el del
Figma) a **blanco**, en escritorio (58 y 176) y en el panel del celular. Es un desvío consciente del Figma.

- **El bloque del logo sigue azul** (`dash-blue-hover`): es la marca y se alinea con el alto del header; el pedido es
  por el fondo del menú, no por la marca.
- **Sin borde nuevo.** Header y rail quedan blancos los dos y arman una "L" alrededor del contenido sobre
  `page-background` (`#FAFBFE`), igual que el header, que tampoco lleva línea. Agregar una línea sería algo nuevo.
- Hover (`black/5`), ítem activo, tooltip y menús flotantes no cambian; el texto `dash-muted` sobre blanco gana un poco
  de contraste.
- La interfaz de Storybook sigue con su riel en `#fafafa` (`.storybook/theme.ts`): es el menú del sitio de
  documentación, no el de la app.

Verificado con Playwright en `/`, `/scheduling` y `/patients` a 1440, 820 y 390px: el `aside` da `rgb(255, 255, 255)`
en todos. Design system: *Elements / Navigation → Specs → Colors* (Rail → `white`).

## El banner de punta a punta (2026-10-13)

Julián, con una captura: el banner amarillo va **de punta a punta del contenido de la página** (alineado con el título
y con las cards de abajo), no del ancho de su texto como se había elegido el 2026-10-06. Adentro, la tarea, *Review* y
el paginador siguen juntos a la izquierda y la **X va sola en el extremo derecho** (`ml-auto`). Es el mismo componente
en todas las pantallas (`NotificationBanner` en `AppShell`), así que cambia en toda la app. Verificado: en
Notifications y en el Dashboard el banner mide lo mismo que la lista y el título (1334px a 1440).

Desde que Notifications no tiene *Pending* ni *Archived* (`notifications.md`, 2026-10-13), el banner muestra las
**tareas sin leer** no ocultas con la X.

## El banner sin margen arriba ni a los costados, ni tope de ancho (2026-10-19)

Pedido de Julián: el banner amarillo va con **0 padding arriba y a los costados** (antes `px-4 pt-4 sm:px-6`), pegado
al header y a los bordes del contenido de la página. Primer intento: sólo saqué el padding pero dejé `ANCHO_PAGINA`
(`max-w-[1400px] 2xl:max-w-[1800px]`), así que en pantallas muy anchas seguía recortado y centrado, con aire a los
costados — Julián mandó una captura propia mostrándolo de punta a punta de verdad. Ajustado: el componente ya no usa
`ANCHO_PAGINA`, mide el 100% de la columna de contenido (la sidebar aparte), no el ancho acotado que usa el título y
las cards de abajo.

## El banner sin esquinas redondeadas, y colapsable (2026-10-20)

Dos pedidos de Julián sobre el mismo aviso:

- **Sin esquinas redondeadas.** Con el banner ya de punta a punta y sin padding (2026-10-19), el `rounded-lg` quedaba
  fuera de lugar: se saca, 0px en las cuatro esquinas.
- **Colapsable**, con una flecha que lo deja escondido pero visible para volver a abrirlo. Es distinto de la X que ya
  existe: la X oculta **esa tarea puntual** del banner (la tarea sigue sin leer en la campana); la flecha nueva
  colapsa **el aviso entero**, sea cual sea la tarea que esté mostrando. Colapsado queda una tira angosta de punta a
  punta, con el total ("4 pending tasks") y una flecha hacia abajo para reabrirlo; al reabrir vuelve mostrando la
  misma tarea en la que estaba.
  - `ChevronUp` junto a la X, en el extremo derecho del aviso abierto; `ChevronDown` en la tira cerrada.
  - Estado local (`useState` en `NotificationBanner`): no se guarda entre sesiones ni recarga de página, a diferencia
    de ocultar una tarea con la X (que sí persiste en `notificacionesStore`). **A validar con Julián/usuarios:**
    si conviene que el colapso también persista (localStorage o el store), y qué pasa si llega una tarea nueva
    estando colapsado -por ahora, nada: el total de la tira se actualiza solo, sin reabrirse solo-.

## El borde sólo abajo (2026-10-20)

Pedido de Julián: el `border` de las cuatro caras pasa a `border-b` (ya era así en la tira colapsada). Con el aviso
pegado al header, al rail y al borde de la ventana, esas tres caras ya quedan delimitadas por lo que tienen al lado;
sólo la de abajo, contra `page-background`, necesita la línea.

## Billing sin menú: las tablas viven sólo en Settings (2026-10-13)

Pedido de Julián, con una captura del menú de Billing marcando en amarillo Fee Schedules, Carriers y Coverage Table:
"no irían, solo queda Billing; eso va solamente en Settings". Son la configuración que alimenta Billing (aranceles,
aseguradoras y coberturas): se arman una vez y las toca administración, no recepción en el día a día, así que su lugar
es Settings → Billing, donde ya estaban.

**Sin menú, no un menú de un solo ítem.** Con sólo "Billing" el flotante repetía el destino del propio ícono: un paso
y una flecha de más para llegar al mismo lugar. Billing pasa a ser un ítem como Patients o Scheduling: link directo,
con tooltip cuando el rail está colapsado. Se borran `BillingItem` y `billingMenu` (`navigation-preview.ts`).

**El azul sigue a Settings.** En `/settings/finance/*` el ítem activo vuelve a ser Settings (antes se marcaba Billing),
y su menú abre Billing desplegado con la tabla actual en azul. Billing se marca sólo en `/billing`.

Design system: *Elements / Navigation → States* reemplaza *Billing menu* por *Billing* (link directo) y suma *Settings
menu · Billing tables*; el Playground ya no ofrece *billing menu* en *open*.

## Favicon de la marca en la app y en Storybook (2026-10-26)

Julián: "tanto en el Storybook como en el prototipo tengamos un favicon de la marca".

- El favicon era el rayo violeta que trae Vite por defecto. Pasa a ser la marca del sidebar: el ícono `GalleryVerticalEnd` en blanco sobre el azul `#1a4da9` del bloque del logo (el mismo cuadrado con esquinas redondeadas, 32px, radio 7). No hay un logo oficial en el repo: se derivó del que ya usan el sidebar y el tema de Storybook.
- `public/favicon.svg` (la marca), `public/favicon-32.png` (respaldo para navegadores sin favicon SVG) y `public/apple-touch-icon.png` (180px, sin esquinas redondeadas: iOS las pone). Los tres salen del mismo SVG.
- La app los enlaza en `index.html`. Storybook toma `public/` como `staticDirs` (por eso `favicon.svg` es el mismo) y `.storybook/manager-head.html` suma los PNG.
- **A validar:** si hay un logo oficial de Confidentally (Figma o marca), reemplazar los tres archivos; el título de la pestaña pasó de `red-clone` a `Confidentally` (2026-10-26, a pedido de Julián).

## Colapsar es el logo del Sidebar (2026-11-30)

Julián: el botón de colapsar "lo pondría en otro lugar, en el menú, así no compite con el Hi Dentist". Sale junto con el
saludo en dos renglones (dashboard.md, misma fecha).

- **Primero al pie del rail** (debajo de Settings). Julián: "queda muy abajo, dificulta la experiencia". De tres
  opciones para subirlo (primer ítem del menú, el logo como botón, un botón redondo en el borde del rail) eligió **el
  logo**: al lado de "Confidentally" no entra (el rail de 176 se pasaba ~11px).
- **El logo es el botón**, en los dos estados (patrón de ChatGPT y Claude): en reposo se ve el logo; al pasar el mouse
  o con foco de teclado, el cuadrado blanco al 15% y el ícono cambia a `PanelLeftClose` (expandido) o `PanelLeftOpen`
  (colapsado), con tooltip "Collapse sidebar" abajo o "Expand sidebar" a la derecha.
- **Alineación** (Julián: "no queda alineado el ícono con la palabra Dashboard"): el bloque del logo pasa de `px-5` a
  `px-6`; expandido, logo y nombre caen en la columna del ícono y del texto de los ítems (24 y 52px). Colapsado ya
  coincidían (21px).
- **En celular sigue en el Topbar** (`md:hidden`): con el panel cerrado no hay rail, y es la única forma de abrir el
  menú. Con el panel abierto, el logo lo cierra.
- Sin el botón delante, el Topbar pasa a `md:pl-6`: el saludo arranca en el mismo borde que el título de la pantalla.
- Reemplaza el **Toggle** del Header de la segunda pasada (2026-08-25) en escritorio.
- **A validar con usuarios:** que se descubra colapsar sin una pista visible en reposo.

### Topbar alineado con la página en pantallas anchas (2026-11-30)

Julián: "no quedó alineado el ícono con la palabra Dashboard". Hasta 1440px coincidían; desde ~1480px (cuando entra el
ancho máximo de `ANCHO_PAGINA`) el cuadrado del saludo quedaba **12px a la derecha** del título. Causa: `<main>` lleva
`sm:pr-6` (el lugar de la pestaña *Currently being seen*) y el `<header>` no, así que los dos centraban su caja en anchos
distintos.

- El `<header>` lleva el mismo `sm:pr-6` y su contenido `md:px-6`, como la página. Medido a 1024, 1280, 1440, 1500,
  1920 y 2560: el cuadrado y el título en el mismo borde, y el borde derecho del perfil en el del contenido (antes quedaba
  32px más afuera). En celular no cambia.

## Selector de location: un solo borde izquierdo (2026-11-30)

Julián: "cuando seleccionás la location en el header, no creo que esté alineado". El panel abría alineado con el botón,
pero adentro había tres bordes: el título y el buscador a 16px del panel, los rótulos FAVORITES / ALL LOCATIONS a 20px
(`px-1`) y el cuadrado de cada fila a 26px (el `p-2.5` de la fila).

- Todo arranca en el mismo borde: la lista va con `-mx-2.5`, así el fondo de la fila (elegida y hover) sale al padding
  del panel y su contenido queda en la línea del título; los rótulos y el vacío pasan a `px-2.5`.
- El buscador del panel pasa a `ui/search-input` `sm` (28px), el de adentro de una card; antes era un input armado a mano
  de 32px. El texto sigue siendo "Search...".

### El selector como el saludo y el perfil (opción B)

Julián: "no me gusta cómo queda el selector con el ícono, siento que no tiene nada que ver con la app" (el pin y el
nombre en azul, la ciudad en negro, en una caja con borde; en el panel, cuadrados con iniciales). De tres propuestas
(A: botón secondary; B: como el saludo; C: como el campo de fecha) eligió la **B**:

- **Botón sin caja:** `CAJA_ICONO` de 32 con el pin y dos renglones, la sede arriba (14 Medium `ink`) y la ciudad abajo
  (13 `ink-muted`), con el chevron gris. Las mismas medidas que el saludo; hover y abierto con `bg-surface-muted`.
  `aria-label` "Location: <sede>, <ciudad>".
- **Panel:** cada sede lleva `CAJA_ICONO` con `Hospital` en vez del cuadrado con iniciales (ícono que nombra, *Foundations
  / Icons*); en la elegida el cuadrado va blanco sobre el celeste de la fila.
- A 1024 entra con el nombre más largo (Northgate Clinic) sin desbordar: el buscador se achica.
- El flujo de Figma (`header-sidebar.mjs` › Select location) abre el selector por su `aria-label`.

### Sin el buscador global (2026-11-30)

Julián: "ese search no sé qué busca, saquémoslo; eso nos da lugar para que quede mejor lo de location". Buscaba en una
lista fija de 3 pacientes y 4 pantallas (`INDICE`) y el ⌘ no abría nada. Se va `GlobalSearch`, su `INDICE` y la prop
`showCommandHint` del `Topbar`; también sus dos stories (*Topbar parts › Search*) y la pantalla *Search* del flujo de Figma
de Header & Sidebar. Buscar pacientes sigue en la pantalla Patients.

### Location a la derecha, antes de la campana (opción B)

Referencias de software dental y médico: Dentally deja la sede activa arriba a la derecha con un desplegable; Cerbo la
elige al entrar y la cambia desde el menú de la cuenta; Dentrix Ascend, con un ícono junto a Settings; WebPT pasa el
cambio a un menú lateral sólo para quien maneja varias clínicas; Digitail y Dentrix Ascend muestran el selector sólo a
quien tiene más de una sede. De cuatro propuestas (A: el contexto a la izquierda; B: donde estaba; C: dentro del perfil;
D: en el Sidebar) Julián eligió primero la A y después la **B**:

- El saludo a la izquierda; a la derecha la location, la campana y el perfil, como en Dentally. Sin el buscador, la
  location gana aire: 24px hasta la campana (`gap-6`).
- Al bajar el ancho cae primero el saludo (`lg`) y después la location (`md`). Medido a 800, 1024, 1440 y 1920: sin
  desborde y todo centrado a 32px.
- **Con una sola sede** (`locations` con un elemento) se muestra igual pero sin flecha ni menú: no hay a dónde cambiar.
  Hoy la app siempre tiene cinco; la regla de quién ve qué sedes no está en Jira (a validar).


## Menú en celular como ui.shadcn.com (2026-11-30)

CON-2933. Pedido de Julián con un video del menú de ui.shadcn.com en celular.

1. **El botón del header** deja el cuadrado con borde y el ícono de panel: ahora son dos líneas con "Menu" al lado, y
   al abrir las líneas se cruzan en una X (`Topbar`, 220 ms). `aria-label` *Open menu* / *Close menu*.
2. **El panel abre debajo del header** (`top-16`), y el fondo oscuro también: el botón queda a la vista para cerrar.
   Antes el panel tapaba el header entero y el único botón visible era el logo, que al tocarlo mostraba el ícono de
   colapsar (en táctil el hover queda pegado). En celular el bloque del logo no se muestra; desde `md` todo sigue igual.

## Logo de Confidentally en el menú y favicon (2026-12-03)

Pedido de Julián, con los dos logos adjuntos (el de color y uno gris que se desvanece a la derecha).

- **Menú:** el ícono genérico (`GalleryVerticalEnd`) del bloque azul pasa a ser el logo de Confidentally **en blanco**
  (`src/assets/logo-confidentally-blanco.png`, la silueta del logo de color). Sobre el azul `dash-blue-hover` el de color
  no tiene contraste, y el gris se desvanece: a 20 px no se lee. Va a 20 px (antes 16) y conserva el cambio a
  Collapse / Expand al pasar el mouse.
- **Favicon:** el logo de color (`public/favicon.svg`, `favicon-32.png` y `apple-touch-icon.png`, este con fondo blanco
  porque iOS no respeta la transparencia). El de color recortado queda en `src/assets/logo-confidentally.png`.
- Los PNG salen tal cual de los archivos que pasó Julián (recortados al logo y centrados en un cuadrado). Si hay un SVG
  oficial, conviene reemplazarlos.
- El login sigue con su ícono genérico en el círculo azul: no entró en el pedido.

## Logo en negro: Storybook, mails y PDFs (2026-12-03)

Pedido de Julián: el logo en negro en Storybook y en el encabezado y el favicon de las páginas de Emails y PDFs.

- **Mails y PDFs: sólo el encabezado de la página y su favicon** (Julián: "es solo el header y favicon en los mails, no
  cambies el logo en el contenido mismo"). Las páginas Emails y PDFs muestran arriba `public/logo-confidentally-negro.png`
  y su favicon es `favicon-negro.svg`. El logo dentro de los mails (`public/emails/confidentally-logo.png` y la "C" del
  "Powered by") sigue **a color**, como lo reciben los usuarios; los PDF no llevan el logo de Confidentally.
- **Storybook:** el logo del sidebar (`brandImage`) es `public/logo-confidentally-negro.png`; la cabecera del sitio del design
  system (`Sitio.tsx`) y la de cada pieza (`Foco.tsx`) usan la "C" en negro en vez de `GalleryVerticalEnd` sobre azul; el
  favicon de Storybook es `favicon-negro.svg` / `favicon-negro-32.png` / `apple-touch-icon-negro.png`. La app sigue con el
  favicon de color.
- Anomalía previa (no se tocó): en la cabecera del sitio del design system, "Confidentally UI · Design system" se parte en dos
  renglones a 1440 px.

### Corrección: los archivos oficiales del logo, sin el nombre escrito a mano (2026-12-03)

Julián pasó el logo en todas sus versiones (horizontal gris oscuro, horizontal blanco, "C" gris oscuro y "C" a color) y marcó
que "en algunos casos inventaste tipografías". Las imágenes ya eran las oficiales; lo inventado era el nombre escrito como
texto en Inter al lado de la "C":

- **Sidebar:** se probó el horizontal blanco oficial con el menú abierto, pero a 176 px el nombre no se lee. Julián: "dejalo
  como estaba antes", así que queda la "C" blanca y "Confidentally" escrito, sin cambios.
- **Cabecera del design system (`Sitio.tsx`):** "C" + "Confidentally UI" → el horizontal oficial en gris oscuro + "Design
  system" en un renglón (se corrige la anomalía de que se partía). **`Foco.tsx`:** la "C" y "Design system".
- **Colores:** el "negro" oficial es gris oscuro (#303030), no `ink`: favicons negros, `public/logo-confidentally-negro.png`
  (Storybook, encabezado de Emails y PDFs) y la "C" negra salen de los archivos tal cual. El favicon de color y la "C" de color
  salen de la "C" a color oficial.
- Sin tocar: el logo dentro de los mails (ya era el oficial) y textos como "Powered by Confidentally" o el copyright.

### El logo del menú con la estructura del horizontal (2026-12-03)

Julián pidió el nombre del menú en la letra de la marca. Se probaron el nombre oficial en imagen (112, 120 y 87 px), el
horizontal oficial completo (48 px) y "Confidentally" en Montserrat (la letra del logo: el ancho de cada letra coincide con un
error de 0,29 contra 0,58 de Gotham). Al final pasó un ejemplo de cómo debe quedar ("tamaño, proporciones del logo") y pidió
sacar Montserrat y usar el nombre oficial en blanco, en el mismo lugar.

- **Estructura del ejemplo** (la misma que el horizontal a color del login): la "C" mide ~4,1 veces el alto del nombre, el
  nombre es ~4,4 veces el alto de la "C" de ancho y los separa ~0,1 del alto de la "C".
- La "C" de **28 px** y el nombre blanco oficial (`src/assets/nombre-confidentally-blanco.png`) de **123 px** de ancho (~7 px
  de alto), centrados en el alto.
- **El menú abierto pasa de 176 a 200 px** (Julián: "dale más espacio al menú, así no queda tan amontonado el logo"). La "C"
  arranca en x 24, alineada con los íconos de las secciones, y el nombre termina en x 176: 24 px de aire a cada lado. A 1280 px
  de ancho ninguna pantalla desborda.
- La "C" sigue siendo el botón de plegar: abierto, el botón mide lo mismo que la "C" (`size-7`) para que el fondo al pasar no
  pise el nombre, y muestra el ícono de plegar. Plegado, la "C" de 20 px como siempre y el nombre se oculta.
- No se carga ninguna fuente nueva.

### El logo negro del design system, Emails y PDFs, y favicons con fondo blanco (2026-12-03)

Julián: "lo mismo pero en color negro en design system (separalo con una línea el logo de la palabra Design system y que
tenga el mismo tamaño), replicá el logo en mail y en PDF" y "los favicons del PDF, email y design system con fondo blanco
redondeado y el logo de Confidentally en negro".

- **Logo negro** (`src/assets/logo-horizontal-negro.png` y `public/logo-confidentally-negro.png`): la geometría oficial del
  horizontal a color (la "C" ~4,1 veces el alto del nombre) toda en el gris oscuro oficial (#303030). Reemplaza al horizontal
  gris de "C" grande.
- **Mismo tamaño que el menú:** 28 px de alto (149 px de ancho; el nombre ~122 px).
- **Design system:** cabecera del sitio (`Sitio.tsx`) y barra de foco (`Foco.tsx`): el logo, una línea vertical (`h-5 w-px
  bg-line`) y "Design system". Para que entre a 1440 px el buscador mide 176 px y los ítems de secciones van con `px-2.5` hasta
  `2xl`. Anomalía previa: entre 1024 y ~1400 px la cabecera ya se pasaba de ancho (~1400 px de contenido); ahora mide 1392.
- **Emails y PDFs:** como la cabecera del design system: el logo (28 px), la línea y "Design emails" / "Design PDF" (los
  nombres que pidió Julián). Se sacaron el título ("Emails" / "PDFs") y la bajada: "Design emails" / "Design PDF" es el
  `h1` de la página (mismo aspecto, 14 px gris), así no queda sin encabezado. El logo dentro de los mails no cambia.
- **Favicons negros** (`favicon-negro.svg`, `favicon-negro-32.png`; los usan Emails, PDFs y Storybook): cuadrado blanco con
  las puntas redondeadas (radio 28 de 128) y la "C" negra oficial. `apple-touch-icon-negro.png` va con fondo blanco lleno
  porque iOS redondea solo.

## Tablet: Patients y Confibot en el Topbar; sidebar expandido flota (2026-12-09)

Detalle y porqué en `figma/README.md` (Responsive · Tablet táctil). De 768 a 1279: las pestañas flotantes del borde
pasan a dos botones del Topbar (`FlotantesTablet`, estado en `lib/flotantesTablet`), con el panel colgado del Topbar
(`DockFlotantes fijo`); el sidebar expandido va encima del contenido con fondo oscuro y se cierra al navegar.

## Tablet: Patients y Confibot vuelven al costado (2026-12-11)

Julián: "en la parte de tablet no pondría el Confibot y el Patient arriba, lo dejaría al costado como todo". Se deshace la
parte de los flotantes del 2026-12-09: se fueron `FlotantesTablet` del Topbar, el estado de `lib/flotantesTablet` (queda
sólo `useModoTablet`) y `DockFlotantes fijo`. En tablet son las mismas pestañas del borde derecho que en escritorio y
`<main>` y el Topbar recuperan el `sm:pr-6` que les reserva el lugar. El sidebar expandido que flota sigue igual.

## Tablet: el ícono de Settings se toca entero (2026-12-11)

Recorrido de tablet con Julián. Con el rail plegado, el link de Settings medía 32 × 16 px dentro de su caja de 32: un
toque en el borde de arriba o de abajo del cuadrado no hacía nada. El link ahora ocupa la caja entera (`self-stretch`).
*Review* del aviso de arriba (24 px de alto) suma área de toque (README, *Tablet táctil*).

## Celular: barra al pie y menú como hoja (2026-12-12)

Pedido de Julián: seguir el diseño de celular en el resto de la app (README, *Celular*). Debajo de 768 px:

- **Barra fija al pie** (`ui/barra-inferior`) con Dashboard, Patients, Scheduling, Billing y *Menu*. *Menu* abre el
  resto del sidebar como hoja encima de la barra y queda activo cuando la ruta no es una de las cuatro.
- **Topbar:** sin el botón "☰ Menu"; a la izquierda va la sede (`LocationSelector`, que se abre como hoja). Antes en
  celular no se podía cambiar de sede. `Topbar` ya no recibe `expanded` ni `onToggleSidebar`.
- **Aviso de arriba** (`NotificationBanner`): arranca plegado ("4 pending notifications"); abierto ocupa dos renglones
  (título completo; abajo *Review* y el paginador). Entero se comía el título ("Doc…").
- **Settings** en la hoja: el submenú por hover sólo responde al mouse; con el dedo, el toque entra a Settings.

- **Sin pestañas en el borde** (ok de Julián, 2026-12-12): `AppShell` no monta `DockFlotantes` en celular. La hoja de
  *Menu* trae arriba la lista de *Currently being seen* (`EnSesionMenu`: la misma lista de la card, con su contador,
  el link a la ficha y Check out; con más de tres hace scroll adentro) y *Confibot* como ítem después de Help. El chat
  de Confibot se abre como hoja apoyada sobre la barra y se cierra con su X o tocando afuera. La hoja de *Menu* puede
  crecer hasta debajo del Topbar, para que entre sin scroll en un teléfono de 667 px de alto.

**A validar:** si los cuatro destinos de la barra son los que más usa recepción desde el teléfono (Message podría
merecer un lugar), y si alcanza con ver quién está en el sillón al abrir *Menu* o hace falta un aviso en la barra
(sería algo nuevo: propuesto, no hecho).

## Tablet: las pestañas del borde, sólo el ícono (2026-12-12)

Ok de Julián a la propuesta de la auditoría de tablet. Entre 768 y 1279 px las dos pestañas del borde derecho
(pacientes en sesión y Confibot) medían 64 px y pisaban lo que estaba contra el margen: *Create claim* en el Ledger,
*Add relationship*, *Download*, la última columna del calendario. Cerradas muestran sólo el ícono (36 × 32 px,
`PESTANA_TABLET` en `lib/estilos`) y entran en el margen de 48 px de la página. Abiertas vuelven a mostrar la flecha
y el nombre, como siempre. Escritorio y celular no cambian.

## Hoja de Menu en celular, ordenada (2026-12-14)

Julián: "el menú lo veo desordenado, los currently being no los pondría ahí". Sin historia de Jira.

- La hoja es una sola lista: Message, Contacts, Documents, Reports, Help, Confibot y Settings, cada uno una fila con
  su ícono, nombre y flecha (`FilaMenu` en `Sidebar.tsx`). Los íconos son los del sidebar, sin caja ni cambio de tamaño
  (Julián: "los íconos del menú no los cambies").
- Settings es una fila más y lleva a la portada de Settings; el desplegable con sus secciones queda para tablet y
  escritorio.
- *Currently being seen* ya no está en la hoja. En celular no tiene otro lugar propio: quién está en cada sala se ve
  en Dashboard › Rooms. Tablet y escritorio siguen con la pestaña del borde.

## Menú general: letras e íconos en negro (2026-12-14)

Pedido de Julián: "el menú quedó con letras gris, van con letras negras, y el ícono negro" (el menú general).

1. Los ítems sin elegir del menú pasan de `dash-muted` a `ink`, texto e ícono, en el rail (58 y 176), en Settings al pie
   y en la hoja de Menu del celular, donde el texto ya era `ink` y el ícono quedaba gris. La barra al pie del celular
   (`ui/barra-inferior`) pasa de `ink-muted` a `ink`; como es la misma pieza, también cambia la de Clinical Mode.
2. No cambian: el ítem elegido (blanco sobre azul en el rail, azul en la hoja y en la barra, que además lleva el punto), el hover, la flecha de cada fila de la
   hoja (`ink-muted`, es la seña de que abre) ni el menú flotante de Settings.
3. Reemplaza lo anotado en *Menú en blanco* (2026-10-13) sobre el texto `dash-muted`.

