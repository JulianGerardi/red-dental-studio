# Design system (Storybook)

Vive en el mismo repo que la app y **lee el mismo código**: no hay una copia que
mantener aparte. Publicado junto a la app, en `/storybook`.

```bash
npm run storybook        # localhost:6006 (antes corre ds:scan)
npm run build-storybook  # versión estática (storybook-static/)
npm run ds:scan          # lee el código: looks de UI y cobertura (generated/*.json)
npm run ds:coverage      # qué falta documentar
npm run ds:check         # igual, pero falla si se rompe una regla (CI)
npm run ds:tokenize      # pasa colores escritos a mano a su token
```

## Qué se actualiza solo

| Si cambiás… | Design system |
|---|---|
| Un token de `src/index.css` (`@theme`, `:root`) | Se actualiza solo: la página **Foundations / Colors** parsea el CSS. |
| Un componente existente | Se actualiza solo: los stories lo importan de `src/components`. |
| Una pantalla | Se actualiza solo: **Pages** monta las mismas rutas (`src/AppRoutes.tsx`). |
| Un color escrito a mano (`text-[#09090b]`) | Cambia solo ese lugar. Para que cambie en todos lados tiene que ser un token. |
| Agregás un componente | Aparece en **Components / Catalog** (se lee del código) pero sin preview hasta que le hagas su `.stories.tsx`. |
| Agregás una ruta | Hay que sumarla a `src/design-system/Pages.stories.tsx`; `ds:check` avisa si falta. |

## Estructura del sidebar

Desde el 2026-11-28 las secciones siguen a atlassian.design (ver la sección con esa fecha al final):

- **Welcome**: qué es, cómo está ordenado y cómo probar un elemento.
- **Foundations**: Colors, Typography, Spacing and sizing, Radius and shadows, Interaction states e Icons.
- **Components**: las piezas de `ui/`, por categoría (Actions, Forms and input, Navigation, Messaging, Overlays, Status
  indicators, Text and data display). Antes estaban partidas entre *Elements* y *Components / UI*.
- **Patterns**: Tables, Forms and drawers, Empty loading and error, Confirm and delete, Page structure.
- **Content**: Writing guidelines.
- **Modules**: las piezas de cada módulo (antes *Components / <módulo>*).
- **Screens**: las rutas y sus partes (antes *Pages*).
- **Resources**: Changelog (lee `CAMBIOS.md`) y Audit.
- **El sitio** (`src/design-system/Sitio.tsx`): el design system se ve como
  un sitio de documentación con la estética de primer.style, no como
  Storybook. `.storybook/manager.ts` oculta el menú, la barra de herramientas
  y el panel de Storybook (`layoutCustomisations`; en celular, la barra de
  abajo se oculta en `manager-head.html`). El sitio pone su barra de arriba
  (logo, las cinco secciones, buscador, "Open the app"), el menú de la sección
  a la izquierda (con filtro, grupos plegables y el ítem actual marcado) y en
  celular un menú desplegable. Los links cambian de página sin recargar: le
  piden al Storybook que abra otra página (`navegar.tsx`). El design system
  se llama **Confidentally UI**. Letra Inter,
  la de la app.
- **Welcome** (`Inicio.tsx`): título, el buscador grande (`Buscador.tsx` +
  `buscar.ts`: nombre, descripción, ejemplos y sinónimos en castellano),
  *Explorá tocando* (`piezas.tsx`: 18 piezas reales, 7 a la vista y *View
  more*), las secciones en tarjetas con *Learn more* y cómo se lee una página.
- **Portada de cada sección** (`PortadaSeccion.tsx`, `portadas/*.mdx`,
  título `<Sección>/Overview`): una tarjeta por página, con su muestra si la
  tiene; Components y Pages agrupados por módulo.
- **Página de cada componente** (`DocsPage.tsx`): rastro, nombre, una frase,
  pestañas subrayadas **Overview / Guidelines / Code**, tres tarjetas de
  estado (Component: Ready si tiene Playground y decisiones; Usage; Design) e
  índice *On this page*. Foundations y Audit ahora también tienen página: su
  historia se muestra sin marco (`.ds-informe`) y `Page.tsx` deja el título
  al sitio.
- **Builder** (`constructor/Constructor.tsx`, `portadas/Builder.mdx`): arma
  un componente con las piezas reales de la app, arrastrándolas, y da su
  código. El panel flotante (abajo en el celular) tiene *Components*, la
  paleta: los bloques editables y las partes de pantallas (Screen parts).
  `constructor/paleta.ts` arma además, desde `index.json`, todas las piezas
  de Confidentally UI (Elements y Components por módulo), así que una pieza
  nueva aparece sola; esas no se muestran en la paleta (se sacaron a pedido)
  pero Describe las usa. Cada pieza va por separado: un ítem por ejemplo, y en las páginas que
  juntan varias ("ClinicalTopBar parts", "Insurance modals", las partes de
  Pages) cada ejemplo se llama como la pieza. El componente real y su import
  se leen del archivo de historias (la primera etiqueta de la app en su
  render, si no el `component` de la página). Se busca en castellano con el
  buscador del sitio (`buscar.ts`).
  Cada ítem se arrastra al lienzo (entre bloques, o adentro de una sección,
  una pestaña o un modal abierto) o se suma con un clic: adentro de lo que se
  pidió con *Add block inside*, adentro de la sección o el modal elegidos, si
  no debajo de lo elegido. El lienzo (`constructor/lienzo.tsx`) envuelve cada
  bloque en un marco: un clic lo elige (Supr lo borra, Esc lo suelta), su
  etiqueta lo arrastra y tiene editar, duplicar y borrar; doble clic lo
  edita. Cada lista del lienzo recibe lo que se suelta según la altura del
  puntero; lo que no entra ahí (un modal adentro de una sección) sigue a la
  lista de afuera. `bloques.tsx` sólo expone el contexto `Armado`, así el
  mismo `VerDiseno` sirve para armar y para el link compartido. Una pieza
  real (bloque `pieza`) se dibuja sola en el lienzo, sin iframe: su historia
  con `composeStory` (sus args y decoradores; las que traen su router,
  `parameters.router: false`, no van adentro del del lienzo) y `.pieza-aislada`
  (docs.css) deja en su lugar lo que en la app es fijo, como el fondo de un
  modal. Si al montarse dibuja algo afuera (un diálogo de Radix que bloquea la
  página, un popover en `<body>`) —lo avisa un `focusin` que viaja por el
  árbol de React— va en un iframe transparente; también las historias que
  abren un menú o diálogo al cargar. Se probaron las 358 piezas. Las pantallas
  completas no están en la paleta: una pantalla se arma desde cero con el
  contenedor **App** (menú lateral y barra reales; en el código, el contenido
  de la ruta para AppShell) y el bloque **Columns** (2 a 4 columnas, cada una
  con bloques). *Layers* tiene los puntos de partida (*Blank screen*),
  contenedor App / Page / Card / Panel / None, ancho y la lista de bloques;
  *Code* el TSX con sus imports, para copiar. *Describe* (primera pestaña,
  `constructor/PanelDescribir.tsx`) piensa con animación: un orbe, los pasos
  y, con Gemini, sus pensamientos a medida que llegan; después arma el lienzo
  bloque por bloque (docs.css, `bl-*`). Con una clave de Gemini (plan gratis,
  la pega cada persona y queda en su navegador) piensa `constructor/ia.ts`
  (`pensarDiseno`): `streamGenerateContent` con
  `thinkingConfig.includeThoughts`; Gemini recibe el catálogo (piezas con ids
  cortos p1…, los campos de cada bloque y de cada tabla), el **lienzo actual**
  en JSON con sus ids y los pedidos anteriores de la sesión, y devuelve el
  diseño entero. Así edita: "cambiá el título", "sacá la tabla", "poné los
  turnos a la derecha" tocan sólo eso y lo demás vuelve con el mismo id;
  algo nuevo lo arma de cero. `desdeFormatoIA` valida todo campo contra el
  bloque real (tipos, valores permitidos, columnas que existen) y descarta
  lo que no existe. Un cambio se aplica de una; algo nuevo se arma bloque
  por bloque. Si el modelo no existe prueba el siguiente; si falla (clave,
  límite, red) lo dice —una clave rechazada se marca en rojo y ofrece pegar
  otra— y sigue sin IA. Sin IA también se edita lo que hay
  (`editarSinIA`): agregar una parte, sacar una por su nombre y cambiar el
  título. Sin clave arma con `constructor/describir.ts`, sin IA: parte
  el texto (comas, "y", "a la derecha", "abajo"), reconoce campos (≈45 clases
  de dato, con su control y opciones sacadas de `src/data`: profesionales,
  pacientes, seguros, zonas…), bloques por palabras de UI (tabla de
  pacientes / movimientos / recetas / turnos, pestañas, métricas, agenda…) y
  si no, la pieza real más parecida (`buscarPiezas`, con los sinónimos del
  buscador). Popup con lista → Modal con sus campos; sin lista → el modal
  real; "eliminar" → modal de confirmación; formulario → card con botones;
  pantalla → contenedor App con encabezado y "a la derecha" en Columns. Cada
  parte queda con sus otras opciones para cambiarla, y *Deshacer* vuelve al
  diseño anterior. Si no reconoce nada lo dice. Bloques editables: Layout (Modal con `ModalShell` y
  `FormFooter`, Tabs with content, Columns, Section con `SectionCard`, Tabs,
  Breadcrumb, Steps con `StepIndicator`), Forms (Fields —con el tipo
  Calendar, que usa `DatePicker`—, Payment como el `PatientPaymentPanel` del
  Ledger, Switches, Time slots con `AppointmentSlotPicker`, Search bar como
  la de Patients con `SearchButton` y `FilterMenu`, Upload), Content
  (Heading, Text, Buttons, Pills, Empty state, Divider, Alert en los tonos de
  `Pill`, Person con `Avatar`), Data (Table, Calendar con `VistaDia` /
  `VistaSemana` / `VistaMes` y `StatusLegend`, Stats con `StatCard`, Stat
  strip con `StatStrip`, Details con `InfoBlock`, Appointments, Tasks con
  `PendingTaskCard`, Patient cards con `PatientCard`, Operatories con
  `OperatoryCard`, Pagination) y Clinical (Odontogram con el
  `Odontogram` de Clinical y `makeMockExam`, Prescription). Las tablas tienen
  columnas libres sobre cuatro conjuntos de datos (`constructor/datos.tsx`:
  pacientes, movimientos del Ledger, recetas y turnos). *PNG* baja la imagen
  del componente (o del modal abierto) con `html-to-image`; *Share link* arma
  un link con el diseño comprimido en `#diseno=` (`constructor/compartir.ts`):
  no se sube a ningún servidor. `.storybook/manager.ts` guarda ese `#` al
  abrir el sitio, antes de que Storybook reescriba la dirección, y el Builder
  lo vuelve a poner para que recargar o copiar la dirección siga mostrándolo.
  El link abre una vista con solo el componente (se puede usar), su código y
  *PNG*; no toca el diseño que la persona tenga guardado hasta que toca *Edit
  a copy*, que lo pasa al Builder, borra el `#` y ofrece *Volver a mi diseño*.
  Un link cortado abre el Builder con un aviso. Modal, Section y cada pestaña tienen bloques
  adentro (el panel los muestra anidados); un modal no va adentro de otro
  bloque. En el lienzo el modal se abre sobre el lienzo (`transform-gpu`
  contiene su `position: fixed`) y queda abierto mientras se edita algo de
  adentro; la pestaña que se edita queda a la vista. Cada bloque se dibuja y se escribe en el mismo lugar
  (`constructor/bloques.tsx`: `VerBloque` y `codigoBloque`), así lo que se ve
  y lo que se copia no se separan. Lo armado queda en `localStorage`. En cada
  página hay un botón flotante: en la de una pieza que el constructor conoce
  dice "Build with …" y la agrega. Si se suma un bloque nuevo, generar el
  código de todos los puntos de partida y compilarlo (se probó con `tsc`).
- **Piezas de pantalla completa en un ejemplo** (barras, paneles, banners de
  Components con `layout: 'fullscreen'`): dentro del recuadro de un ejemplo
  o de una vista de dispositivo se muestran con 24px de aire y el fondo de la
  app (decorador en `preview.tsx`), para que no queden pegadas al borde. Los
  modales se ven igual.
- **Una historia sola** (Full screen, una pantalla de Pages): barra fina para
  volver (`Foco.tsx`, decorador en `preview.tsx`) y el panel de Controls.
- **Elements**: las piezas estándar para armar pantallas. Cada una es un
  componente real de la app y su página tiene el mismo orden: **Playground**
  (se personaliza desde el panel *Controls*; *Show code* da el código),
  variantes o tipos, estados, y **Specs** (medidas leídas del componente
  dibujado y colores leídos de sus clases y de `src/index.css`).
  - **Page header** — `Breadcrumb` + `SettingsPageHeader`: rastro, título
    (24px Bold), bajada, acción principal y barra con buscador, botón Search y
    filtro. *Headers in the app* detecta en el código qué encabezado usa cada
    pantalla y marca los que se apartan (hoy conviven varios tamaños de título:
    PageTitle 20px Semibold, h1 sueltos de 20, 24 y 36px).
  - **Navigation** — el menú lateral (`Sidebar` en `AppShell`): colapsado
    58px con tooltip, expandido 176px (234 en el celular). Playground sobre la
    app real (pantalla, cómo arranca y *open* para dejar abierto el tooltip o un
    menú flotante); *Parts*, *States* (expandido y colapsado, hover, menús de
    Billing y Settings, tooltip) y *Specs* (medidas leídas de los dos rails y
    colores) con el rail solo.
  - **Patient menu** — `PatientSidePanel` solo, sin la pantalla (las
    pantallas del paciente están en *Pages*). Tiene su propio router: tocar una
    sección cambia el ítem activo, y un recuadro punteado marca dónde va la
    pantalla y mide el ancho que le queda (colapsar le da 158px más). Historias:
    Playground (sección, colapsado, encuentro, nombre y *open* para dejar
    abierto un tooltip, la tarjeta de datos o las opciones del encuentro),
    *Parts* (qué hace cada parte, expandido y colapsado), *States* (hover y
    foco en una sección, encuentro pendiente y sus opciones, colapsado con
    tooltip, estado y tarjeta) y *Specs*.
  - **Appointment cards** — las cuatro cards de un turno, cada una con su
    componente: `AppointmentCard` (Dashboard), `AppointmentCard compact`
    (Patients, con kebab: Edit y Go to appointment), `PatientAppointmentCard` (Overview del paciente, antes escrita
    a mano en `PatientDetail.tsx`) y `TurnoCalendario` (Scheduling: bloque,
    chip de Month y fila del celular, antes repetido tres veces en
    `CalendarViews.tsx`). *Which card goes where*, estados de cada una, los
    siete estados del calendario en sus tres formas y *Specs*. Tocarlas abre lo
    mismo que en la app (ficha rápida, detalle del turno, modal de edición).
    Suma la solicitud de turno (`SolicitudCard`), que es la misma card que la del
    Overview (`TarjetaTurno`, 2026-10-12).
  - El Playground de **Navigation** monta la app con `PantallaReal`
    (`src/design-system/pantalla.tsx`, lo mismo que usa *Pages*); *Parts*,
    *States* y *Specs* montan sólo el `Sidebar` con su router (`Rail`, alto fijo
    y sin el z-40, que lo ponía encima de la barra del sitio). Lo que en la
    app se abre con el mouse se deja a la vista con dos contextos que la app no
    usa: `NavigationPreview` (`components/layout/navigation-preview.ts`:
    expanded, tooltip, settingsMenu) y `PatientMenuPreview`
    (`components/patients/patient-menu-preview.ts`: collapsed y encounter por
    instancia, tooltip, infoCard, encounterOptions). Abrirlos con una función
    `play` no alcanza: al terminar, la historia se vuelve a dibujar. Para
    hover, foco o un menú abierto en una parte de una muestra está `Forzar`
    (`src/design-system/kit.tsx`).
  - Una página de Elements puede documentar varios archivos:
    `docs.decisionsFrom` acepta una lista, y *Design decisions* y *Where it is
    used* los juntan.
  - **Buttons** — `src/components/ui/button.tsx`. Variantes `primary`,
    `secondary`, `ghost`, `link`, `destructive` (el look más usado en el código
    para cada tipo) y tamaños `sm` 28 · `md` 32 · `lg` 36 (las tres alturas más
    usadas). Resuelve una sola vez hover, presionado, foco con teclado (anillo
    de 2px del color de la variante: rojo en destructive), deshabilitado y
    cargando (`loading`).
  - **Fields** — `src/components/patients/form.tsx` (TextField, SelectField,
    SearchField, DateTextField, TextArea, OptionCheckbox). Todos comparten el
    mismo aspecto (`control()`): foco azul, error rojo con mensaje, y ahora
    `disabled` y `hint` (texto de ayuda).
  - **Pills** — `src/components/ui/pill.tsx`, con *Statuses in the app*: qué
    estado usa qué tono, leído del código, marcando los que usan dos tonos.
  - **Counts** — `src/components/ui/count.tsx` (2026-10-07): el globo con una cuenta (alergias, medicación…), círculo
    con un dígito y píldora con dos, 20 px de alto. No marca un estado —eso es `Pill`—. Prop `active` para el globo
    sobre la card azul abierta. Lo usa el dashboard del paciente; los otros conteos redondos de la app
    (`OperatoryCard`, la barra de Clinical Mode) siguen con su propia clase y se pueden migrar.
  - **Cards** — `src/components/ui/card.tsx` (Card, CardHeader, CardTitle,
    CardDescription, CardContent, CardFooter): qué es una card, Playground
    para armarla, anatomía y las cards reales de la app, incluida la de la
    portada de Settings (`SettingsSectionCard`).
  - **Tables** — `src/components/ui/data-table.tsx`: la tabla estándar
    (barra → encabezado → filas → pie) armada con columnas y filas; selección,
    menú de fila, paginación, densidad y estado vacío se prenden con props. Trae
    también las funciones del Ledger para **reducir, achicar y filtrar**, con
    las mismas piezas: `search`, `filter` (FilterMenu), `columnPicker`
    (ColumnPicker; `locked` y `hidden` por columna), `resizable` (ManijaResize +
    useAnchoColumnas) y `rowDetail` (filas que se despliegan, con Expand /
    Collapse all). El Playground deja armar una tabla eligiendo columnas y
    funciones; *Reduce, resize and filter* las muestra todas prendidas y *How to
    build a table* explica los pasos con el código.
    Ya la usan **Patients**, **Team**, **Accounts**, **Locations**,
    **Documents**, **Insurance** y **Billing** (2026-09-26), con `Button` /
    `buttonClasses()` para su acción principal. Para esas pantallas se sumaron:
    selección controlada (`selected`, `onSelectedChange`), filas por página
    (`pageSizeOptions`), `reorder` (manija para
    reordenar arrastrando o con ↑ ↓; Insurance), filas clickeables con teclado
    (Billing) y filas que crecen si una celda tiene dos líneas.
    **Anchos (2026-12-02):** como una tabla HTML, cada columna mide lo de su
    contenido más largo y lo que sobra se reparte igual entre los huecos que
    separan las columnas (mitad de cada lado), así el espacio entre contenidos
    es el mismo aunque una columna esté alineada a la derecha (Locations,
    2026-12-03). Si falta lugar, cada columna baja hasta su contenido y sólo se
    achica la que no tiene `width`, hasta 160 px; una columna arrastrada a mano
    queda fija. Rige para todas las tablas de la app, con
    `lib/columnasParejas.ts`: `DataTable` y Ledger (`useContenidoColumnas`;
    en Ledger, si falta lugar, cede cada columna en proporción a lo que le sobra
    sobre su encabezado) y las tablas armadas con CSS grid (`useGridParejo`:
    filas con `data-fila-pareja` y plantilla `grid-cols-[var(--cols,…)]`; hoy
    Fee schedules, Compare fees, Predeterminations, Payment table, historial de
    consentimientos, ROS/Physical y Execution history). Quedan fuera las tablas
    de formulario, donde el campo llena la celda (Ranges, Deductibles, Benefits,
    Coordination, Fee by location, Location numbers), Exceptions (texto que
    baja de renglón) y las `<table>` nativas (Treatment plan, Estimate, detalle
    del Ledger), que el navegador ya reparte por contenido.
    **Estados:** `loading` (filas grises con la forma de las columnas),
    `error` (motivo + *Try again*), `disabled` (toda la tabla de sólo lectura, al
    60%) e `isRowDisabled` (filas atenuadas, sin casilla ni menú; *seleccionar
    todo* las saltea), además de vacío, sin resultados, seleccionadas y compacta. Las tablas de
    Clinical (`<table>` nativas) y las del Ledger todavía no.
- **Components**: las piezas de cada módulo (Dashboard, Layout, Scheduling,
  Patients, Ledger, Settings, Billing, Clinical, Help, UI). *Components /
  Catalog* es el inventario de todos los archivos de `src/components`.
- **Pages**: las 30 pantallas, con las rutas reales. Sus piezas internas están
  en **Pages / Parts**.
- **Audit**: para quien migra código, lo que la app hace hoy y se aparta del
  estándar. *Colors in code* (colores sin token), *Buttons / Fields / Cards /
  Pills in code* (tamaños, colores y estados en uso, con todas las variantes
  que el código dibuja), *Tables in the app* (cada tabla medida en pantalla y
  comparada), *States in code*, *Duplicates* y *Documentation coverage*. Estas
  páginas se generan leyendo el código (`scripts/scan-recipes.mjs`, que lee
  cada rama de un condicional como un look aparte).

Los componentes estándar (Button, DataTable, las partes de Card) todavía no
reemplazan a los `<button>` y tablas escritos a mano en las pantallas: la
migración es un paso aparte. *Documentation coverage* lista qué exportados no
usa todavía la app.

## La biblia: qué tiene cada página de componente

Cada página de docs (`src/design-system/DocsPage.tsx`) muestra, sola:
qué es y cuándo usarlo, **Playground** con controles, las historias (estados),
**On each device** (la historia principal en un iframe de 390, 768 y 1280px,
escalado para entrar; `Dispositivos.tsx`), **Where it is used** (archivos que
lo importan, de `catalog.ts`), **Design decisions** (los comentarios del
código del componente, cada uno con la línea que explica; `decisiones.tsx`) y
el código. Las páginas de Elements que documentan un componente de otro
archivo lo indican con `parameters.docs.decisionsFrom`.

`npm run ds:coverage` mide *Playground con controles* y *Decisiones en el
código* (no frenan el build) y los muestra en *Documentation coverage → UX
bible*. Al 2026-09-27: 89 de 111 con Playground y 107 de 111 con decisiones.
Todo `ui/` tiene Playground: Avatar, Tooltip, Popover, HoverCard, Dialog,
DropdownMenu, Toast, Switch, además de Button, Pill, Card, Tabs y DataTable.

**Tabs** (`ui/tabs.tsx`) es el control segmentado de la app (antes 13 copias a
mano en Ledger, Billing, Account, LedgerOptions, LocationDetail, Employees,
PatientDetail, Scheduling, Consents, ExamPanelHeader y NewProcedureModal):
tamaños md/sm, `fullWidth`, cantidades, íconos, pestaña deshabilitada, flechas
del teclado y deslizamiento cuando no entran. *Elements / Tabs* deja sumar
pestañas, nombrarlas y achicar el ancho.

## Interfaz de Storybook

La interfaz usa la identidad de la app para que plataforma y design system se
sientan una sola cosa: tema claro con el riel `#fafafa` y el azul `#1d56bc`
para lo activo (como el ítem activo del sidebar), bordes `#e7e7e7`, Inter,
logo azul `#1a4da9` con el ícono y el nombre del bloque superior del sidebar,
y el fondo gris `page-background` con contenido en cajas blancas, igual que
`<main>` en `AppShell`. Está en `.storybook/theme.ts` (valores), `manager.ts`
y `manager-head.html` (fuente y retoques de CSS) y `Page.tsx`. Si cambia un
token de `src/index.css`, cambiar el mismo valor en `theme.ts`.

## Cómo se mide que no falte nada

`npm run ds:check` (y la página *Documentation coverage*) comprueban cuatro
cosas contra el código:

1. **Cada archivo de `src/components` tiene su `.stories.tsx`** (o está en
   `exentos.json` con el motivo, si sólo vive dentro de otro).
2. **Cada función de React tiene story**, exportada o no: 328 en total. Las
   piezas chicas -`FilaRol`, `Dialogo`, `HeadCell`…- se exportaron para poder
   mostrarlas, y viven en `X.parts.stories.tsx`. Se cuenta por importación
   desde su propio archivo, no por nombre.
3. **Cada estado que un componente soporta tiene un story que lo muestra**:
   `disabled`, `error`, `loading`, `empty`, `selected`. El detector lee el
   código (`scripts/states-lib.mjs`). Si el estado nace de una interacción
   (un error de validación, una búsqueda sin resultados), el story la hace con
   una función `play` y **comprueba que el estado esté en pantalla**
   (`esperar(/required/i)`): si no aparece, el story falla. Lo que no se puede
   mostrar va a `state-waivers.json` con motivo, y cada exención se valida
   contra un story real.
4. **Cada ruta tiene su story en Pages**, y **ningún color escrito a mano que
   ya tenga token**.

Además informa los **15 componentes exportados que ninguna pantalla usa**
(los seis paneles de `clinical/panels.tsx`, `StatCard`, `ViewToggle`,
`GuarantorBanner`, `LinkTreatmentPlanDrawer`, `Tabs` y cuatro piezas de
`ui/card`): siguen documentados, pero son candidatos a borrarse o conectarse.

`hover`, `focus` y `active` no llevan story propio: se ven con el addon de
pseudo-estados (`storybook-addon-pseudo-states`) en las páginas de Elements.

**Cada página Docs muestra el código** (`src/design-system/DocsPage.tsx`): la nota
de diseño del encabezado del archivo, el componente, sus controles, y al final
*Source* (el `.tsx` del componente) y *Stories source* (el `.stories.tsx`),
leídos con `?raw`. Los modales, drawers y paneles anchos se dibujan en un
iframe dentro de Docs (`docs.story.inline: false`): son `position: fixed` y
inline quedaban con alto cero, o sea que la página no mostraba nada.

## Tokens (2026-09-25)

Había **1.885 colores hex escritos a mano** en 110 archivos
(`text-[#09090b]` ×314, `border-[#e4e4e7]` ×281, …). El design system no podía
"vincularse" a nada: cambiar un color obligaba a buscar y reemplazar.

`scripts/tokenize-colors.mjs` los pasó a tokens **sin cambiar ningún píxel**:
cada token vale exactamente el hex que reemplazó (`--color-ink: #09090b`).
Verificado comparando los colores calculados (`getComputedStyle` de todos los
elementos) de 29 rutas antes y después: idénticos.

| Familia | Tokens | Uso |
|---|---|---|
| Texto | `ink`, `ink-soft`, `ink-medium`, `ink-muted`, `ink-slate`, `ink-faint` | `text-ink-muted` |
| Líneas | `line`, `line-strong`, `line-row`, `line-soft`, `line-hair` | `border-line` |
| Fondos | `surface-subtle`, `surface-muted`, `surface-alt`, `surface-slate` | `bg-surface-subtle` |
| Estados | `dash-ok-*`, `dash-bad-*`, `dash-busy-*`, `field-error`, `required`, `warn-*`, `attn-fg`, `info-bg`, `purple-fg` | `text-dash-ok-fg` |
| Marca | `dash-blue`, `dash-blue-hover`, `dash-ring` | `bg-dash-blue` |

Los **estados del calendario** (`--color-appt-<estado>-bg|bar|fg|dot`) también son
tokens: `calendar-data.ts` los lee con `var(--color-appt-…)`, así que la
paleta de turnos se cambia en `src/index.css` y se ve en la grilla, la
leyenda y el detalle. Apuntan a tokens de apoyo (`brand-tint`, `green`,
`green-deep`, `amber`…), no a hex.

Los tokens propios van en `@theme static`: Tailwind sólo emite las variables
que alguna clase usa, y estos también se leen desde JS y desde Storybook.

**Quedan 103 colores en clases sin token** (55 valores, casi todos de 1 a 5
usos) y ~110 en estilos en línea, SVG y datos (el odontograma, el mosaico
de UnderConstruction, el visor de radiografías). Unificarlos cambia el aspecto
(muchos son casi iguales entre sí), así que necesitan una decisión de diseño;
están listados en **Foundations / Color audit**. `scripts/ds-baseline.json`
guarda el tope: `ds:check` falla si crece.

## Reglas

1. Nunca escribas `text-[#xxxxxx]`. Usá un token, o creá uno en `src/index.css`.
2. Todo componente nuevo lleva su `.stories.tsx` al lado.
3. Toda ruta nueva se suma a `Pages.stories.tsx`.
4. Los stories importan componentes reales: no copies markup.

## Cómo está armado

- `.storybook/main.ts`: Storybook 10 + `@storybook/react-vite`, reusa `vite.config.ts`
  (mismo Tailwind y alias `@`). `preview.tsx` carga `src/index.css` y envuelve
  cada story en `MemoryRouter` + `TooltipProvider` + `Toaster`; las pantallas
  (`parameters.router: false`) traen los suyos.
- `src/design-system/tokens.ts`: parsea `src/index.css` (`?raw`).
- `src/design-system/audit.ts` y `catalog.ts`: leen el código con
  `import.meta.glob(..., { query: '?raw' })`.
- `.github/workflows/deploy-pages.yml`: construye Storybook en `dist/storybook`.

## Pop ups: drawer para todo, confirmación chica para preguntas (2026-10-06)

Julián pidió que todo lo que se abre encima de una pantalla sea un **drawer**, con la lógica, los pasos y la
organización de Confidentally 2.0 (`~/Desktop/Work/dashboard-figma`) y los colores, la tipografía y los componentes de
esta plataforma (antes la regla era la contraria: nada de drawers salvo Add Procedure).

1. **`ui/drawer`** (*Components / UI / Drawer*), como los Sheet de 2.0: márgenes de 24px; título y bajada; si hay varias
   partes, el `StepIndicator` (en `ui/step-indicator`, *Elements / StepIndicator*) debajo del título, sin línea, con el
   **nombre de cada paso** (desde 2026-10-06; antes "Step" y el número como en 2.0). Contenido en **una columna**, con secciones de título suelto **sin caja ni borde**
   (`DrawerSection`; `SectionCard` se dibuja así dentro de un drawer) y campos de a dos por fila. Cada parte de un
   formulario con pasos es un `DrawerStep` (la que no se ve no se desmonta). **Pie** (`DrawerActions`): dos botones del
   mismo ancho, Cancel o Return a la izquierda y Next Step o Save a la derecha. Anchos de 2.0: md 480, lg 560, xl 760.
   **`aside`**: un panel de apoyo que se despliega a la izquierda del drawer (en angosto, al pie del contenido).
2. **`ModalShell`** (los formularios de Patients, Settings, Scheduling, Billing, Ledger, Insurance) abre un drawer: el
   ancho que pedía elige el tamaño (hasta 480 md, hasta 640 lg, más xl); `actions` recibe un `DrawerActions`.
3. **Copiados de 2.0**: New Patient (General con las tres casillas -vincular una persona existente, Interpreter
   Required, crear usuario-; vincular cambia los datos por un buscador con el aviso de guardián y suma el paso Guardian,
   que también aparece si es menor; Demography de a dos), New Appointment (paso 1 "Patient and Scheduling" en una
   columna; paso 2 "Link to treatment plan visit" con Additional y Notes; el calendario del día se despliega **al
   costado del drawer** al tocar la fecha o la hora), Edit Contact Details y Edit Relationship (un paso, sin cajas),
   New Procedure / Condition (pie de 2.0).
4. **Con pasos, sin equivalente en 2.0**: Edit Patient (General, Demography, Address), New Subscription y Manage
   Subscription (Subscriber, Subscription), Post payment (Payment, Allocation), New Condition de Radiography.
5. **Drawer de un paso**: medicamentos, condiciones y alergias, Apply unapplied credit, detalle de un movimiento del
   Ledger, New Room / Hours / Availability / Exception, Assign Role, New Depender, Move Procedure / New Group /
   Complete / Delete Case del Treatment Plan, Consent history, el preview de Consents (lg, 2026-10-07), Review Exam, Exam
   review y el AI Narrative Editor (xl).
6. **Siguen como confirmación chica** (`ui/confirm-dialog`, *Elements / ConfirmDialog*), igual que en 2.0: las
   preguntas de sí o no -Discard and close?, Back to permanent dentition?, limpiar la selección del odontograma,
   Discard / Expire / Cancel / Present / Accept del caso, Confirm procedure-, el aviso de Clinical Note y *Move treatment
   visit?* de New Appointment (2026-10-17).
7. **No cambian** los desplegables anclados (popovers, calendario, filtros) ni el visor de radiografías.
   `AppointmentDetailsDrawer` es una card anclada al turno y `LinkTreatmentPlanDrawer` no se usa en la app.
8. **Add Relationship** (2026-10-06): drawer de 2.0 con Person, Contact y Relationship (*Components / Patients /
   AddRelationshipDrawer*).
9. **Settings** (2026-10-06, segunda vuelta): New Location y New Employee dejan de ser pantallas aparte (General,
   Contact, Address; `/settings/locations/new` y `/settings/team/new` abren la lista con el drawer abierto); New Account
   (Information, Address, Owner, como las pestañas de Edit Account; queda en Draft) y Manage Licenses (un paso; no baja
   de las licencias en uso, sin plan avisa y no guarda). Next valida sólo el paso a la vista (`lib/useFormPasos`).
10. **Animación de los pasos**: al completar un paso el tilde rebota, el anillo verde se abre y la línea se llena (la de
   New Procedure); además el contenido del paso nuevo entra deslizándose desde la derecha con Next y desde la izquierda
   con Return (`paso-entra` / `paso-vuelve`).
11. **Cada paso dice su nombre, en todos los drawers** (Julián, 2026-10-06: "en vez de steps debe coincidir con el paso
    que estoy haciendo, así el usuario tiene noción de lo que está haciendo"): General · Contact · Address, Person ·
    Contact · Relationship, Procedure · Surfaces · Link to finding · Link to diagnosis… Reemplaza el "Step" de 2.0.
12. **La línea entre círculos es la misma en todos los drawers**: el rótulo del paso ("Step" o un nombre) va encima
    del círculo sin ocupar ancho (el primero alineado a la izquierda, el último a la derecha). Antes, los nombres largos
    de New Procedure acortaban la línea y la despegaban de los círculos.

## Banner, filtros y Treatment plans (2026-10-06)

- **Banner de notificaciones**: Julián eligió la tarjeta -el aviso ámbar del design system (tono warning de Alert), del
  ancho de su contenido y alineado con la página-, con la tarea, Review, el paginador y la X juntos. Ya no hay barra de
  punta a punta con hueco en el medio.
- **Filtro único** (`ui/filter-menu`, *Elements / Filter*) en toda la app; **el buscador va siempre primero**, en las
  barras (buscador, después Filter) y dentro del menú (la búsqueda arriba de las opciones).
- **Columns** (`ColumnPicker`) usa el mismo botón que el filtro (`filterTriggerClasses`): en la barra del Ledger y en las
  tablas, Filter y Columns tienen el mismo alto, letra y borde.
- **Títulos**: Settings, Help y las fichas de Settings usan `PageTitle` (20px semibold) y la bajada de 12px, como el
  resto de las pantallas (antes 24px bold y 36px en la home de Settings); Confibot titula como los drawers (18px y 12px).
- **Menú**: Billing, como Settings, abre al costado un menú con Billing, Fee Schedules, Carriers y Coverage Table.
- **Pending Task**: cuatro columnas desde 1360px, para que las tareas del día llenen las filas sin hueco.
- **Cards de la página, en toda la app** (`Card`, `TARJETA_PANEL` en `lib/estilos`, la Card de Settings y `SectionCard`):
  blancas, con la sombra de los paneles del Dashboard y **sin borde**: Dashboard, pantallas del paciente, Clinical Mode,
  Billing, Help, Notifications y Settings. Las tablas y la grilla del calendario mantienen su borde. *Elements / Cards →
  Card on the page*.
- **Cards adentro de un panel** (`InnerCard`, `TARJETA_INTERNA`): todas con fondo blanco y `shadow-inner-card`: un
  stroke de medio pixel en gris tenue por dentro de la card (sombra inset, negro al 12%: un border de 0.5px se redondea
  a 1px y una línea por fuera la recortan las listas con scroll) y una sombra casi nula (0 1px 2px, 4%): Appointments, Waiting Room, Rooms y Pending Task del Dashboard, los turnos y tareas del Patient
  Dashboard y las cards chicas de Patients y Scheduling. *Elements / Cards → Card inside a panel*.
- **Cards de Treatment Plan**: en el Overview y en la card *Treatment plans* del workflow quedan las publicadas. Se
  probaron una compacta con anillo de avance y una por visita (un procedimiento por línea); Julián se quedó con las
  actuales porque muestran el detalle de cada procedimiento. Segunda vuelta (2026-10-06): para la del workflow se
  propusieron B (progreso por plan) y C (recorrido por visita) con el mismo detalle; Julián volvió a elegir **A** y las
  otras dos se sacaron del código.

## Cómo se documenta lo nuevo (2026-10-06)

Todo lo que se sumó en esta tanda tiene su página con la estructura de *Elements / Buttons* (Playground primero con
controles, después Parts, States y Specs, con el kit `src/design-system/kit.tsx`; para drawers de formulario,
`src/design-system/kit-drawer.tsx` con las tablas de pasos, estados y specs):

- *Elements / StepIndicator* (rótulos, animación, la línea de círculo a círculo) y *Components / UI / Drawer*
  (los nombres de los pasos, reglas de Next Step, dónde hay pasos).
- *Components / Settings*: NewLocationDrawer, NewEmployeeDrawer, NewAccountDrawer, ManageLicensesDrawer;
  *Components / Patients*: AddRelationshipDrawer; *Elements / Cards* (la card adentro de un panel).
- *Components / Clinical*: Treatment plans card (la A, la elegida), TreatmentPanel, NarrativeEditor, ProblemList,
  TreatmentPlanList y Dental / NewProcedureDrawer.
- *Elements / Filter* (Columns con el mismo botón) y *Components / Ledger / ColumnPicker*; *Elements / Navigation*
  (Billing menu); *Components / UI / PageTitle* (la escala de títulos); *Components / Help / Confibot*;
  *Components / Layout / NotificationBanner*; *Elements / ConfirmDialog*.

## Patients: Today Appointments (2026-10-07)

- `AppointmentCardCompacta` cambió la flecha por el kebab (`RowActionsMenu`) con *Edit* y *Go to appointment*; sigue en
  *Elements / Appointment cards* (Patients list: descripción y tabla *Which card goes where*) y en *Components /
  Dashboard / AppointmentCard parts → CompactRow*.
- *Elements / Appointment cards → Patients list card: states*: Default, Kebab hover, Menu open (Edit / Go to
  appointment), Long name y la lista de los 10 turnos. El Playground de *Patients list* abre el modal de Edit. Para
  dejar el menú a la vista, `RowActionsMenu` suma `abierto` (sólo stories; ver *Components / UI / RowActionsMenu →
  Open*) y `AppointmentCardCompacta` suma `menuAbierto`.
- La pantalla Patients ya no tiene Recent Patients; `PatientCard` sigue en *Elements / Cards* y sus stories. Decisiones
  y motivos en `figma/modulos/patients.md` (2026-10-07).


## Consents: el preview en un drawer (2026-10-07)

- El preview de Settings → Consents deja de ser la tercera columna y se abre en un **drawer lg** desde *Preview*, en el
  pie fijo del editor (al lado de Cancel y Save). El panel entero es el escritorio gris con la hoja blanca; pie con
  *Back to editor* y *Save*. Se suma al punto 5 de *Pop ups* (drawer de un paso).
- *Pages › Parts › Consents*: Playground en iframe con el control *previewOpen*; *Preview · Clinic view / Patient view*
  con el drawer abierto; Specs con el botón Preview y la regla nueva. Decisiones en `figma/modulos/consents.md`.

## Sidebar: menú expandido de 176px (2026-10-07)

- El rail expandido pasa de 234 a **176px** en escritorio (colapsado sigue en 58; en el celular el panel sigue en 234,
  porque tapa el contenido y no le quita lugar). El ítem de Settings ya no se sale 12px del rail.
- *Elements / Navigation* pasa a la estructura de *Elements / Buttons* (antes era una lista suelta de historias):
  **Playground** sobre la app real con *screen*, *expanded* y *open* (tooltip, menú de Billing o de Settings);
  **Parts** (logo, ítems, Billing, Confibot, Settings, toggle, y qué hace cada uno colapsado); **States** (expandido:
  default, hover, menú de Billing, menú de Settings; colapsado: default, tooltip, menú de Settings) y **Specs** (rail
  176/58 × su alto, logo 64, ítem 152×36 y 32×32, Settings, separaciones y colores con token). El celular queda en
  *Guidelines › On each device*. No hay muestra de foco: los ítems usan el anillo del navegador y no se puede forzar.
- *Components / Layout / Sidebar parts*: las muestras de Settings y Billing van en 176. Decisiones en
  `figma/modulos/header-sidebar.md` (2026-10-07).


## Consents: Parts y States, y el pie en angosto (2026-10-07)

- *Pages › Parts › Consents* pasa a la estructura de *Elements / Buttons*: **Playground**, **Parts** (la pantalla y una
  tabla con qué hace cada parte y su componente), **States** (cada parte en cada estado, una muestra por estado con su
  nota, incluido *Narrow footer*), **Preview · Clinic view / Patient view** (el drawer abierto, en iframe) y **Specs**
  (Colors corrige *Panels*: sombra, sin borde). Ya no hay historias sueltas.
- Editor de Consents: el pie fijo hace wrap; en angosto Cancel y Save bajan juntos a otra línea y Preview queda arriba
  (*Narrow footer*, en un iframe de 320px). Decisiones
  en `figma/modulos/consents.md` (segunda vuelta del 2026-10-07).

## Clinical Mode: detalle de fila en la Problem List (2026-10-08)

- *Components / Clinical / RecordDetail* (nuevo): Playground (registro y ancho: tabla del Overview, flotante del examen,
  teléfono), **Parts** (el detalle, los bloques de procedimiento y de problema, cada pieza y la tabla de qué hace cada
  una), **States** (todo vinculado, caso histórico, antes de aceptar, vacío, problema con procedimientos, problema con
  derivación propia, flotante y angosto), *More open*, *Full record* y *Full record · problem* (el drawer, en iframe),
  *Contents* y **Specs** (columnas por container query, bloques, tipografía y reglas).
- *Components / Clinical / ProblemList*: *Expanded row* y *Jump to finding*; States y Specs suman la fila desplegada,
  el salto entre pestañas y los anchos de columna nuevos.
- *Elements / Tables*: `defaultExpanded` (la fila arranca abierta y la tabla abre en su página), *States → Expanded
  row*, y la regla de que el detalle queda en la parte visible cuando la tabla scrollea de costado.
- Decisiones en `figma/modulos/clinical-mode.md` (2026-10-08).
- Segunda vuelta (2026-10-08): el detalle pasa de cards a **lista** (filas una debajo de la otra, título a la izquierda).
  *RecordDetail* actualiza Parts (Rows of a procedure / problem, Row, Entry), States, *More open* y Specs (lista, título
  de 150px, línea de 24px).

## Clinical Mode: Lab Order con la tabla estándar (2026-10-08)

- *Components / Clinical / LabOrderPanel* pasa a la estructura de *Elements / Buttons*: **Playground** con *orders*
  (0 a 9: el vacío y la paginación) y *width* (desktop, tablet, phone); **Parts** (Filter, View History, New
  Prescription, las pills de estado y la tabla de qué hace cada parte); **States** (Filter open, Filtered, Row menu,
  Canceled, No results, Empty, Phone, cada uno con su story) y **Specs**. Ya no hay historias sueltas.
- *Elements / Tables*: el `filter` de `DataTable` acepta opciones con cantidad y color (`FilterOption`); el Playground
  lo muestra y Specs → Rules lo suma. *Audit / Tables in the app* mide Lab Order desde su Playground.
- Decisiones en `figma/modulos/clinical-mode.md` (2026-10-08).

## Dashboard: fila de fecha (2026-10-09)

- *Pages / Parts / Dashboard* deja de ser una lista suelta: **Playground** con la fila de fecha (*day*, *markedDays*),
  **Parts** (selector, Today, línea de alcance; botón de filtro), **States** (otro día, hoy, Today en hover, calendario
  abierto; filtro sin y con selección) y **Specs** (alto, padding, texto, radio, borde e ícono del selector y de Today,
  leídos del render, y los tokens de Today).
- Regla: Today es `Button` secondary md, 32px como el selector. Decisiones en `figma/modulos/dashboard.md` (2026-10-09).

## Clinical Mode: View Problem List más ancho (2026-10-09)

- *Components / Clinical / ExamLayout*: el flotante de View Problem List mide hasta 1240px y llega hasta el borde de
  abajo de la pantalla con scroll adentro. Stories nuevas: *Problem list open*, *Problem list · row open* y **Specs**
  (ancho, alto, posición y sombra del flotante). Decisiones en `figma/modulos/clinical-mode.md` (2026-10-09).

## Billing: cards como en Patients y la vista de un paciente (2026-10-09)

- *Pages › Parts › Billing* pasa a la estructura de *Elements / Buttons* (antes era una sola historia suelta):
  **Playground** en iframe (paciente o None para el resumen, Patient / Guarantor View, filtro, búsqueda y actividad
  vacía), **Parts** (la pantalla con un paciente y qué hace cada parte), **States** (Header: resumen y con paciente;
  Patient card: patient, guarantor y nombre largo; Patient result: default, hover, selected, focus y nombre largo; Find
  Patient: resumen, con paciente, buscando y sin resultados; Recent Billing Activity: resumen, Patient View, Guarantor
  View, paciente sin movimientos, filtrado sin filas, vacío y angosto; Numbers) y **Specs**. `Billing.tsx` exporta
  `EncabezadoBilling`, `PacienteElegido`, `ResultadoPaciente`, `BuscarPaciente` y `ActividadReciente`, y `Billing`
  acepta `inicial` (sólo stories).
- *Components / Dashboard / Panel and StatusPill* pasa a Playground, Parts, States y Specs. `Panel` suma `top` (una
  franja de borde a borde arriba del título) y su encabezado es `min-h-[52px] py-2 flex-wrap`: Tabs de 36px entran
  sin agrandarlo y en el celular bajan abajo del título.
- *Elements / Cards*: la InnerCard clickeable (hover `surface-subtle`) y la elegida (`dash-count-bg`), y dos reglas:
  los números adentro de un panel son InnerCard y el título de un panel no lleva ícono.
- *Components / UI / InfoTip* (nuevo): el círculo de info de una card con número, sobre `HoverCard` (abre con mouse,
  toque y Tab). Playground, Parts, States (default, hover, focus, abierto, dos líneas) y Specs. Lo usan los números de
  Billing (`Stat info`).
- Animación nueva `paciente-entra` (`src/index.css`): sutil, estilo Apple: 2px, desenfoque leve que se aclara y
  opacidad, 360ms con `cubic-bezier(0.32, 0.72, 0, 1)`.
- Queda para decidir: la card elegida tiene dos lenguajes, el anillo azul (Card de página y AppointmentCard del
  Dashboard) y el celeste (los resultados de Billing). Decisiones en `figma/modulos/billing.md`.

## Settings → Billing desde red.dev (2026-10-09)

Reemplaza la sección del 2026-10-08 de este mismo PR (#18), que nunca llegó a `main`.

- *Pages*: las rutas de red.dev (Fee Schedules en tabla, Edit Fee Schedule con la lista, New Fee Schedule, Carriers, Edit
  Carrier y sus planes, New Insurance Plan, Edit Insurance Plan y su Coverage Table, Coverage Table con la lista, su alta
  y los redirects de `/:id`). *Pages › Parts › Billing settings*: CarrierForm, CarrierPlans, las siete pestañas del plan,
  FeeScheduleEditor y CoverageTableEditor, con Playground (parte e ítem), Parts, States (New, Missing fees, Empty, Save
  disabled, Selected rows) y Specs (rutas y medidas).
- *Components / Finance*, todos con Playground, Parts, States y Specs:
  - **Fields** (UnitField, PhoneFields, MoneyInput) y **RangesTable** (la tabla de rangos de plantillas y planes).
  - **MasterList**: la lista de la izquierda de red.dev (buscador, filtro, punto de estado, ⋮).
  - **Assignments**: el número con desglose en Popover (hover o clic) y el drawer *View assignments*.
  - **CompareFeesDrawer**: la diferencia por código contra una referencia explícita.
  - Drawers con `kit-drawer`: CarrierDrawer, PlanDrawer (más *Fields* con los grupos de `PlanFields`),
    LocationNumberDrawer, CopyFromDrawer, FeeScheduleTools (Copy form, Increase All / Increase Selected) y
    ExceptionsDrawer (lista y asistente de cuatro pasos).
- Salieron CoverageBar, CoverageSummary, EditableAmount, PlansTable, FeeScheduleDrawer, AdjustFeesDrawer,
  CoverageTableDrawer y CoverageRuleDrawer con sus páginas.
- `patients/form`: `hideLabel` en TextField y SelectField (rótulo sólo para lectores de pantalla, para campos dentro de
  una celda) y `control()` exportado para inputs propios con el mismo borde. Siguen de la primera vuelta
  **SettingsSearch**, `etiquetas` en SettingsPageHeader y `detail` en SettingsSectionCard.
- `play.ts` suma `pulsarRol(rol, nombre)` para tocar una pestaña, un radio, una casilla o una opción de menú desde un
  `play`.
- Decisiones y anomalías en `figma/modulos/settings-billing.md`; relevamiento en `red-dev/settings-billing/`.

## Patrón de tablas y drawers sin títulos repetidos (2026-10-09)

- **Todas las tablas iguales** (Julián: "solo está en azul cuando tiene un hipervínculo"; guía: Locations, Employees y
  Patients). Encabezado en banda `surface-alt` con 11px Semibold `ink-muted`; celdas en 13px Regular `ink-soft`, también
  códigos, montos y descripciones; azul `dash-blue` Semibold sólo en lo que navega. Quedan el color semántico de un dato
  (crédito verde, vencido rojo) y las pills.
- Clases en `src/lib/estilos.ts`: `TABLA_MARCO`, `TABLA_ENCABEZADO`, `TABLA_FILA`, `TABLA_TEXTO` y `TABLA_LINK`.
  `DataTable` las usa y las tablas propias (`role="table"`) también. *Elements / Tables › Specs* suma el bloque
  *Pattern for every table*.
- Ajustes: Carriers e Insurance Plans (nombre como link), Accounts (link en Semibold, Plan sin negrita), Billing (Patient y
  Balance sin negrita), Lab Order (personas sin negrita), Documents (sin `ink-medium`), Problem List (de 12px negro a 13px
  `ink-soft`, columnas reacomodadas para que entre a 1440px), Treatment Plan (todas las celdas en `ink-soft`) y las tablas
  propias de Billing (fees, rangos, Compare fees, Location Number, Exceptions y las pestañas del plan). `AmountCell` deja
  el Medium. `TextCell strong` queda sólo para el Builder.
- **Drawers**: un título de sección no repite el rótulo del campo ni el título del drawer; un drawer de un solo campo va
  sin sección. Arreglados Copy form, Increase All, Location Number, Copy from, Manage Exceptions, Add Relationship y Edit
  Relationship.
- Decisiones de Billing en `figma/modulos/settings-billing.md` (16 a 20).

## Chips y tablas que no recortan (2026-10-09)

- *Elements / Chips* (nuevo, `ui/chip`): lo elegido que se puede sacar. Celeste `dash-count-bg`, texto `dash-blue` 12px
  Medium, ✕ a la derecha, 24px de alto. Playground, Parts (y Chip vs Pill), States (default, read only, disabled, long
  text, en lista) y Specs. Reemplaza los chips a mano de Manage Exceptions (gris), Consents y los filtros de Treatment.
  Segunda vuelta: también *Selected area* (New Procedure y Radiography) y las franjas de Working Hours. **Regla: la ✕ va
  siempre a la derecha** (Julián, 2026-10-09).
- Patrón de tablas: `TABLA_MARCO` deja `overflow-hidden` porque escondía la lista de los `SelectField` de una celda; las
  esquinas las redondean el encabezado (`rounded-t`) y la última fila (`last:rounded-b`). *Elements / Tables › Specs*
  lo suma a la regla.

## Campos de los drawers: de a dos y del mismo ancho (2026-10-10)

- **Regla** (Julián, sobre una captura de Post payment: "no están prolijos o no tienen el mismo tamaño… esa regla aplica
  para todo"): los campos van en `grid gap-4 sm:grid-cols-2` y llenan su celda; nunca anchos fijos, `flex-wrap` ni tres
  por fila. El que queda solo va en la columna izquierda; sólo Notes y la búsqueda de paciente o persona ocupan el ancho
  entero. Casillas una debajo de la otra. Rótulo siempre `FieldLabel` y controles de 36px (`control()` para un input
  propio). En una card de página, la misma regla con `lg:grid-cols-4` (Ledger).
- *Components / UI / Drawer*: **Parts → Fields** (Post payment armado con la regla) y **Specs → Fields** (la tabla de
  reglas); tamaño nuevo **2xl** (1000px) para un paso con una tabla ancha, en el control *size* y en *Specs → Sizes*.
- **`npm run ds:campos`** (`scripts/ds-campos.mjs`): con Storybook andando, abre cada story y mide los campos de los
  drawers abiertos (mismo ancho por fila, alineados a la grilla, mismo alto y sin mezclar media columna con ancho entero
  en un mismo paso). Las búsquedas con lupa y las barras de catálogo quedan afuera. `STORYBOOK_URL` y `CHROMIUM_PATH`
  opcionales.
- Arreglados con la medición: Post payment, New Patient, Edit Patient, Edit Contact Details, New Allergy / Medication /
  Medical Condition / Past Surgery, New Subscription, New Depender, New Exception, New Hours, New Location, New Account,
  New Employee, New Appointment, New Carrier (y *Information*), PhoneFields, Increase All, New Procedure, New Condition
  y los paneles Payment / Credit / Charge del Ledger. Decisiones en el `.md` de cada módulo (2026-10-10).


## Cards: la sombra no se recorta (2026-10-10)

- *Elements / Cards → Specs* suma el bloque *Shadow room* (bien: la card scrollea adentro; mal: un contenedor con
  `overflow-hidden` le corta la sombra) y la regla en *Rules*: **una card no va dentro de un `overflow-hidden`**; para
  topar el alto, el scroll va dentro de la card. Lo disparó Today Appointments en Patients, que se veía sin sombra (ver
  `figma/modulos/patients.md`, 2026-10-10).
- **Sombra más suave para todas las cards madre** (Julián: "los shadows de las cards madre están muy duros"). Se
  propusieron tres variantes en una página temporal (*Proposals / Card shadow*, ya borrada) sobre componentes y pantallas
  reales: A · Subtle (sólo el canto), B · Diffuse (contacto + difusa hacia abajo) y C · Floating (amplia y corrida hacia
  abajo). Julián eligió primero la B y después se quedó con **dos alturas**:
  - **Cards madre → A.** `--shadow-panel` pasa de `0 4px 14px` gris al 25% a `0 1px 2px rgb(16 24 40 / 6%), 0 1px 3px
    rgb(16 24 40 / 8%)`: casi planas, la sombra de contacto sólo marca el canto (el blanco casi no contrasta con el fondo
    `#fafbfe`). En gris azulado, el del texto, en vez de gris neutro.
  - **Pop ups flotantes → B.** Token nuevo `--shadow-floating`: `0 1px 2px rgb(16 24 40 / 4%), 0 4px 16px -2px rgb(16 24
    40 / 10%)`. Lo que se abre desde un elemento y queda encima de la pantalla: el detalle del paciente de la card de turno
    (`PatientDetailsPopover`) y su par de Scheduling (`AppointmentDetailsDrawer` en escritorio), `LocationSelector`,
    `ViewFiltersPanel`, Appointment requests, el menú lateral de Billing/Settings (`Sidebar`), `PatientInSessionPopup`,
    `ClinicalPopover`, los flotantes de `ClinicalTopBar`, Problem list en `ExamLayout`, `Confibot` y `CoachMark`. Antes
    cada uno tenía su sombra a mano (`0 8px 24–28px` o `0 12px 32px`, negro del 12% al 22%).
  - Quedan como estaban: las listas de opciones y menús chicos (`shadow-lg`), los toasts, los drawers (tienen fondo
    oscurecido) y la hoja de abajo de Scheduling en el celular (su sombra va hacia arriba). Se pueden sumar después.
- `shadow-stat` (los números del Dashboard: `StatCard` y `StatStrip`) se borra: usan `shadow-panel`. *Elements / Cards →
  Specs* muestra las dos alturas (*Card on the page* y *Floating pop up*) y la regla; *Foundations / Radius and shadows*
  las lee del CSS. No cambian `InnerCard` ni el anillo azul de hover y selección.

## Date filter: un día o un rango (2026-10-12)

- Página nueva *Elements / Date filter* (`ui/date-filter.tsx`): **Playground** (arrancar sin filtro, con un atajo, un
  día o un rango; puntos; deshabilitado), **Parts** (campo, ✕, atajos, mes, día, ayuda), **States** (campo: All dates,
  hover, foco, atajo, un día, rango, deshabilitado; panel: nada elegido, eligiendo el segundo día, atajo), **Open** (el
  popover de verdad) y **Specs** (en Notifications, medidas del campo y del panel, tokens y reglas).
  `DateFilterPanel` es lo de adentro del popover, exportado para mostrarlo abierto; `defaultAnchor` sólo sirve para
  dibujar el estado "eligiendo el segundo día".
- *Pages / Parts / Notifications*: los vacíos de cada pestaña con fechas elegidas (con *Clear dates*) y las reglas de
  los grupos por mes. Decisiones en `figma/modulos/notifications.md` (2026-10-12).
- Arreglo del kit: `Token` (y `colorDeToken` de `medir.ts`) leía negro los tokens de shadcn (`primary`, `accent`…),
  que viven en `@theme inline` sin `--color-*`. Ahora prueba `hsl(var(--<token>))`; se corrige también *Settings
  section card*.

## DatePicker: un calendario para toda la app y el look toolbar (2026-10-12)

- *Components / UI / DatePicker* deja de ser una lista suelta: **Playground** (look, vacío o con fecha, puntos, error),
  **Parts** (campo en los dos looks, el calendario y sus flechas), **States** (field: vacío, elegido, hover, foco, error;
  toolbar: elegido, hover, foco; calendario: elegido y marcados, hoy, con tope), **Open** y **Specs** (*Which one goes
  where*: DatePicker field, DatePicker toolbar y DateFilter; medidas del campo y del calendario; tokens; reglas).
- `MonthCalendar` es el calendario de los dos (`DatePicker` y `DateFilter`) y `fechaTriggerClasses` el campo. El
  `DatePicker` usa el popover de Radix. *Elements / Date filter* y *Pages / Parts / Dashboard* dicen que comparten
  campo y calendario. Decisiones en `figma/modulos/dashboard.md` (2026-10-12).

## Appointment cards: turno del paciente y solicitud, una sola card (2026-10-12)

- Componente nuevo `TarjetaTurno` (`components/scheduling/`), base de `PatientAppointmentCard` (Patient Dashboard) y
  `SolicitudCard` (*Appointment requests* de Scheduling): `InnerCard` con **barra de 3px a la izquierda del color de la
  pill** (`BARRA_TONOS`, un tono de `Pill` → su token de borde), avatar, nombre (hasta dos renglones), `Pill`, motivo,
  fecha, lugar y acciones con `ui/button` sm. Lo pidió Julián: a los turnos del paciente les faltaba la barra que tienen
  las solicitudes. Decisiones en `figma/modulos/patient-dashboard.md` y `scheduling.md` (2026-10-12).
- *Elements / Appointment cards*: *Appointment request* en el Playground (tipo y espera) y en *Which card goes where*;
  *Patient overview and request: one card* (las dos lado a lado y Parts); *Request card: states* (ASAP, Waiting List,
  hover y foco de Schedule, celular); *Long name* en los estados del Overview; *Specs* mide la solicitud y lista la barra
  de cada estado. *Components / Scheduling / TarjetaTurno* con sus variantes; *Elements / Cards → Cards in the app* y
  *Pages / Parts / Scheduling → Request Cards* actualizados.

## Listas largas: filas y "Show more" con scroll (2026-10-12)

- La propuesta de dos variantes del Dashboard se cerró: queda el layout de siempre y, para toda la app, la regla de
  Julián para muchas cards o mucha información: **se ven unos pocos y "Show N more" abre el resto con scroll adentro**.
  La página temporal *Proposals / Dashboard with volume* y el selector de la app se borraron.
- **Elements / Show more** (`ui/show-more.tsx`, nuevo): `ShowMore` dibuja los primeros `limit` ítems (función hija);
  abierta, alto máximo `max(alto cerrado, min(70vh, 640px))` con scroll, degradé abajo que avisa que hay más (color del
  fondo: `fade`) y "Show less". Sin pasar el tope, no hay botón. La zona con scroll es una región con nombre, alcanzable
  con Tab.
- **Elements / List group** (`ui/list-group.tsx`, nuevo): filas en una caja de línea fina con rótulo opcional, y el tope
  de `ShowMore` por dentro.
- **Components / Dashboard / Dashboard rows** (`dashboard/DashboardRows.tsx`, nuevo): `AppointmentRow` y `TaskRow`, con
  el mismo contenido que `AppointmentCard` y `PendingTaskCard`. Se adaptan al ancho de su lista con `@container`
  (columnas desde 768px el turno y 1024px la tarea). La acción del pie de la card de turno pasó a `accionTurno` y la de
  la tarea a `completarTarea`, para que card y fila hagan lo mismo.
- Dónde: Dashboard (turnos, sala de espera, salas, tareas), Patient Dashboard (Pending Task con `TaskRow`, Appointments,
  Pending documents) y Treatments. *Pages / Dashboard Busy Day* muestra el Dashboard con 35 turnos (`?day=busy`).
- **Documents Manager** con el encabezado de las tablas por defecto: `SettingsPageHeader` (la bajada pasa a ser
  opcional) y `SettingsSearch`. *SettingsPageHeader → States* suma *Without subtitle*.
- Regla que dejó la corrección de Julián sobre la propuesta: **rediseñar no es cambiar el contenido** (mismos datos,
  textos y acciones que la pantalla original). Ver `figma/modulos/dashboard.md`.

## Filas del Dashboard: caja de hora y tareas agrupadas (2026-10-13)

- `AppointmentRow`: la hora va en la caja gris de la card (reloj y hora) del alto de la fila; ancha, en una línea.
  `TaskRow`: el tipo con Requested, el paciente con el documento y Expired date, las fechas, y el aire antes del botón.
  *Components / Dashboard / Dashboard rows → Parts* lo explica. Ver `figma/modulos/dashboard.md`.

## Casillas en una página con grilla de dos (2026-10-13)

- En una página (no un drawer) con campos de a dos, las casillas siguen la misma grilla: una por columna, del ancho del
  campo de arriba (Edit Carrier › *Information*, pedido de Julián). En los drawers siguen una debajo de la otra
  (*Components / UI / Drawer → Specs → Fields*).

## Patients: barra lateral con Show more (2026-10-13)

- Today Appointments (4 filas) y Recent Patients (3) usan `ui/show-more`: filas enteras y "Show N more" con scroll
  adentro. Están en la tabla *Limits in the app* de *Elements / Show more*, y la pantalla completa en *Pages / Patients*.
- `BotonVerTodos` se va de `pages/Patients.tsx` y de *Pages / Parts / Patients* (queda `CountBubble`). La muestra *With
  link* de *Components / Dashboard / Panel* (antes *With View all*) toma el link de *All treatment* en Treatment plans.
- Decisiones y motivos en `figma/modulos/patients.md` (2026-10-13).

## Navigation: el menú en blanco (2026-10-13)

- El rail de la app pasa de `surface-subtle` (`#fafafa`) a **blanco**; el bloque del logo sigue azul. *Elements /
  Navigation → Specs → Colors* lo muestra con el token `white`, y Playground, Parts y States ya lo dibujan así porque
  montan el `Sidebar` real. La interfaz de Storybook mantiene su riel `#fafafa` (ver *Interfaz de Storybook*).
  Decisiones en `figma/modulos/header-sidebar.md` (2026-10-13).

## Confibot flotante abajo a la derecha (2026-10-13)

- Vuelve el botón flotante de Confibot (el último que había, antes de pasar al menú): `ConfibotLanzador` en
  `help/Confibot.tsx`. Círculo de 48px con degradé, se estira a "Confibot" con hover o foco; flechita para recogerlo y
  pestaña al pie para traerlo (se recuerda entre visitas). Lo monta `AppShell`; no se dibuja con el chat o un CoachMark
  abiertos.
- **Botones flotantes que conviven:** una pantalla con su propio flotante en esa esquina llama a `useFabDePagina()`
  (`help/HelpProvider.tsx`) y Confibot se apila 12px arriba. Hoy sólo Scheduling (Appointment requests).
- `AppShell` vuelve a reservar el alto del botón al pie del `main` (`pb-24 sm:pb-28`).
- Token nuevo `dash-blue-glow` (`#2f74f5`), el celeste del medio del degradé.
- *Components / Help / Confibot* pasa a la estructura de Buttons: Playground (vista de arranque y *overPageFab*), Parts,
  States (reposo, hover, recogido, sobre el FAB de Scheduling, oculto, chat vacío, con respuesta y sin resultados) y
  Specs. *Navigation → Parts* aclara que el ítem del menú abre la misma hoja. Ver `figma/modulos/help.md`.

## Notifications sin Pending ni Archived; banner de punta a punta (2026-10-13)

- *Pages / Parts / Notifications*: sin los estados ni variantes de *Pending* y *Archived*; *Row actions* muestra el
  ojo (*Mark as read* / *Mark as unread*); *Empty states* con *Inbox* y *Unread* (con y sin fechas); colores y reglas al
  día. *Elements / Date filter → Specs* muestra las dos pestañas que quedan.
- *Components / Layout / NotificationBanner*: de punta a punta del contenido, con la X sola a la derecha; las stories
  usan las tareas que el banner muestra de verdad (`delBanner`), así el paginador dice "1 of 4" y no "1 of 16".
  Decisiones en `figma/modulos/notifications.md` y `header-sidebar.md` (2026-10-13).

## Billing: bento y botones del paciente dentro del panel (2026-10-13)

- *Pages › Parts › Billing*: Parts suma *Bento* y *Patient actions*; States cambia *Header* por **Patient actions**
  (con paciente y angosto) y suma **Numbers › In a row** (los cinco números a 880px, alineados); Specs › Shared rules
  suma el bento (columna derecha del alto de la izquierda, 15 filas por página, mínimo 780px) y la fila de números.
- `Stat` suma `enFila`: en una fila de cards usa `grid-rows-subgrid` y tres filas, así etiqueta, número y bajada quedan
  alineados entre cards aunque una etiqueta use dos líneas. La etiqueta y la bajada ya no se cortan con "…".
- `AccionesPaciente` reemplaza a `EncabezadoBilling`: los botones del paciente con `ui/button` md, en el `top` del Panel
  de la actividad. *Components / Dashboard / Panel and StatusPill* actualiza la descripción de `top`.
- Decisiones en `figma/modulos/billing.md` (2026-10-13).

## Icono 3D en el saludo (2026-10-18)

- El calendario del saludo (`Saludo`, arriba a la izquierda) es el emoji 📅, 3D como la manito 👋; el texto baja de 19 a 16px.
  El campo de fecha y *Today* del Dashboard siguen con el icono lineal. *Components / Layout / Saludo → Parts* lo muestra.
  Ver `figma/modulos/dashboard.md`.

## New Appointment: visita linkeada y pregunta de mover (2026-10-17)

- *Components / Scheduling / TreatmentPlanPicker* pasa a la estructura de *Elements / Buttons* (Playground con controles
  para *seleccionada*, *vinculada* y el estado del turno; Parts; States; Specs) y suma dos piezas: `TurnoVinculadoInfo`
  (el bloque *Linked appointment* dentro de la fila, con `Pill` e `InfoTip`) y `MoverVisitaDialog` (la pregunta).
  `VisitRow` toma `visita.vinculada` y la muestra aunque la fila no esté elegida.
- *Components / Scheduling / NewAppointmentModal* también: Playground, Parts (los dos pasos), States (default, edit,
  validación, visita linkeada, pregunta, movida) y Specs; las stories `Linked Visit` y `Move Visit Question` llegan hasta
  ahí con un `play`.
- *Elements / ConfirmDialog*: **al cerrarse devuelve el foco al botón que la abrió** (antes quedaba en `body`) y suma
  la pregunta de mover a *Where*. Aplica a todas las confirmaciones.
- Decisión y alternativas en `figma/modulos/scheduling.md` (2026-10-17). e2e: `tests/scheduling-linked-visit.e2e.ts`.

## Patient Overview en dos columnas (2026-10-17)
- Página nueva *Pages / Parts / Patient Overview* (Playground, Parts, States, Specs). `PatientDetail` acepta `turnos`
  (sólo para el Storybook) y exporta `TOPE`. `PendingDocuments` tiene la historia *Narrow column*.
- Regla: una fila con nombre + vencimiento + botón le reserva 14rem al nombre y deja que el resto baje a otro renglón.
  Decisiones en `figma/modulos/patient-dashboard.md`.


## Navigation: Billing sin menú (2026-10-13)

- *Elements / Navigation*: Billing es un ítem más del rail (link directo, tooltip colapsado); Fee Schedules, Carriers y
  Coverage Table están sólo en el menú de Settings. *States* cambia *Billing menu* por *Billing* y suma *Settings menu ·
  Billing tables* (Settings en azul y Billing desplegado en `/settings/finance/carriers`). Sin `BillingItem` ni
  `billingMenu`. Ver `figma/modulos/header-sidebar.md`.

## Breadcrumb: dónde va, y el del paciente (2026-10-13)

- **Elements / Breadcrumb** reemplaza a *Components / UI / Breadcrumb* (que eran dos historias sueltas): Playground,
  Parts, States (hover, foco, Overview, rastro largo en angosto, pantalla de primer nivel) y Specs con la tabla *Where
  it goes*. Regla: las pantallas de primer nivel (menú lateral o de la cuenta) no llevan rastro; las que se abren desde
  otra, sí, armado desde la ruta (layout de Settings o `PatientBreadcrumb`), nunca a mano. El link suma foco azul y el
  último tramo `aria-current="page"`.
- **Components / Patients / PatientBreadcrumb**: `Patients › paciente › sección` en las siete pantallas del paciente.
- **Elements / Patient menu → States → Next to the screen**: el menú baja hasta el final de la pantalla (expandido y
  colapsado). *Page header → Headers in the app* reconoce `PatientBreadcrumb`. Ver `figma/modulos/patient-dashboard.md`.

## Breadcrumb con "/" (2026-10-17)

- `Breadcrumb` separa los tramos con "/" (`ink-faint`, `aria-hidden`, 6px de aire) en lugar del chevron. *Elements /
  Breadcrumb → Parts* y *Specs* lo muestran; cambia en todos los rastros (Settings y paciente). Ver
  `figma/modulos/patient-dashboard.md`.

## List group: cada fila en su card (2026-10-13)

- `ListGroup` deja la caja con divisores: cada fila va en su `TARJETA_INTERNA` con 12px entre cards, como las salas y los
  turnos del paciente (Julián: "debe ser estilo card", por continuidad). Las filas de `DashboardRows` pasan a 10px de
  margen interno parejo. *Elements / List group*, *Elements / Show more* y *Components / Dashboard / Dashboard rows*
  muestran las cards. Ver `figma/modulos/dashboard.md`.


## Dashboard reorganizado: tira de salas, Button success y saludo (2026-10-13)

- **Button `success`** (*Elements / Buttons*): verde `dash-ok-fg`, hover `green-deep`, foco del mismo verde. Para lo que
  arranca o llega (Check In del turno). En los turnos, el color dice la acción (`ACCION_TURNO`): Check In `success`,
  Check Out `primary`, Cancel `destructive`.
- **Components / Dashboard / Operatory strip** (nuevo, `OperatoryStrip`): las salas en una fila arriba del Dashboard,
  tantas como entran de 232px; el resto en "Show N more". `OperatoryCard` suma `enPagina` (card de página, sin borde) y
  su página pasa a Playground, Parts, States y Specs.
- **Components / Layout / Greeting** (nuevo, `Saludo`): el saludo del Topbar que se escribe y deja la fecha del día;
  una vez por sesión y sin animación con reducir movimiento.
- *Pages / Parts / Dashboard*: la fila de fecha suma el link a las preguntas frecuentes y pierde la línea de alcance.
- `ShowMore`: sin degradé cuando la lista abierta no scrollea. Las filas de turno pasan a columnas desde 896px.
  Ver `figma/modulos/dashboard.md`.

## OperatoryCard: color por estado y selección (2026-10-17)

- Sobre la página (`enPagina`), la card de sala toma el color de su estado: borde de 1px y fondo con los tokens de su
  pill (`OPERATORY_SURFACES`). Con `onClick` es un botón (`aria-pressed`): `seleccionada` lleva el anillo `dash-ring`
  (2px a 2px) y `atenuada` la baja al 60% hasta el hover o el foco. `OperatoryStrip` suma `elegida` y `onElegir`.
- *Components / Dashboard / OperatoryCard* y *Operatory strip* muestran colores, elegida, apagada, hover y foco.
  Ver `figma/modulos/dashboard.md`.

## Lista de detalle y detalle del procedimiento (2026-10-13)

- *Components / UI / DetailList* (nuevo, `ui/detail-list.tsx`): la lista que se despliega debajo de una fila de tabla
  (`ListaDetalle`, `FilaDetalle`, `Entrada`, `EnlaceRegistro`, `MasItems`, `Vacio`, `NotaDetalle`, `VerRegistroCompleto`).
  Salen de `RecordDetail`. Playground, Parts, States, More open y Specs.
- *Components / Clinical / RecordDetail*: el orden nuevo de las filas y lo del cobro del procedimiento (Clinic location,
  Financial details, Applied transactions: `ContenidoSede`, `ContenidoFinanzas`, `Metrica`, `ContenidoAplicadas`). States
  suma *Charged and partly paid* y *Paid by insurance*; Parts, Contents y Specs, las piezas nuevas. Decisiones en
  `figma/modulos/clinical-mode.md` (2026-10-13).

## El detalle de la Problem List en los exámenes y en Treatment Plan (2026-10-13)

- *Components / Clinical / Dental / FindingActionsMenu*: rehecha con Playground, Parts, States y Specs; suma *View full
  record* (`onVer`), primero junto a Edit. *Components / Clinical / ExamLayout* suma *Finding record open* y Specs →
  *Finding record*.
- *Components / Clinical / TreatmentPlanSection table* (nueva): `TablaProcedimientos` con el detalle de fila
  (`detalle`, `abiertas`, `onAlternar`): chevron, clic en la fila, Collapse all / Expand all, Procedure cortado con
  tooltip. Playground, Parts, States, *Linked finding open* y Specs. Las stories sueltas de la tabla salen de
  *TreatmentPlanSection parts*; *TreatmentPlanSection* suma *Row open*.
- *Components / Clinical / RecordDetail*: `registroDePlan`, `registroDeHallazgo` y `useVerRegistro` en Parts; States suma
  *From Treatment Plan* y *Unassigned procedure*; *Full record · exam finding* nueva. Decisiones en
  `figma/modulos/clinical-mode.md` (2026-10-13).

## Pills de una sola forma y el cobro en Ledger y Billing (2026-10-14)

- **Pills:** una por dato, en minúscula inicial como en toda la app; las de Clinical Mode que iban en mayúsculas
  (Problem List, rail y card de Treatment Plan, detalle) se alinean. *Components / Clinical / RecordDetail → Specs →
  Rules* lo dice.
- *Components / Ledger / LedgerRowDetail* rehecha con Playground, Parts, States, *Related record* y Specs: el detalle de
  la fila según el tipo (Procedure, Charge Adjustment, Patient Payment, Credit Adjustment; Insurance Payment con los
  datos de siempre), con los datos del prototipo de Julián (`FilasTransaccion`, `TratamientoDelCargo`, `MetodosDePago`,
  `Motivo`, `Metrica`, `DetalleMovimiento`). *Pages / Parts / Billing* suma *Row detail* en Parts y dos filas abiertas en
  States.
- *Components / Clinical / RecordDetail*: sin lo del cobro (sale `ContenidoSede`, `ContenidoFinanzas`,
  `ContenidoAplicadas`, `Metrica` y `cargoDe`). Decisiones en `figma/modulos/ledger.md`, `billing.md` y
  `clinical-mode.md` (2026-10-14).

## Scheduling: View rediseñado (2026-10-17)

- *Components / Scheduling / ViewFiltersPanel* con **Playground** (ancho, selección, búsqueda, nombres largos), **In the toolbar**
  (el botón real abierto), **Parts**, **States** (opción: default, hover, foco, elegida, nombre largo; panel: default, todo
  elegido, búsqueda con y sin resultados, provider elegido escondido, poca altura, nombres largos), **Widths** (976, 744 y 351) y
  **Specs** (medidas, tokens y reglas).
- Piezas nuevas: `OpcionFiltro`, `GrupoFiltro` (radiogroup con flechas), `SeccionFiltro` y `ViewMenu`. Se va `Group`. Reusa
  `Radio`, `EmptyState`, `Button`, `Popover` e `ICONO_SUELTO`. Decisiones en `figma/modulos/scheduling.md`.

## Consent required: ConfirmDialog con ícono y tres salidas, y toast con título (2026-10-17)

- **`ConfirmDialog`** suma tres props opcionales: `icon="warning"` (círculo ámbar de 36px a la izquierda del título: la
  acción pedida quedó frenada por algo que falta), `otherAction` (una tercera salida secondary entre Cancel y la
  principal; el diálogo pasa de 420 a 480px y en el celular los tres botones se reparten el ancho) y `loading` (spinner en
  la principal y el resto deshabilitado; la X y Esc no cierran mientras dura). Sin props nuevas se ve igual que antes.
  *Elements / ConfirmDialog* suma las historias *ThreeActions* y *Loading*.
- **Toast con título** (`aviso.ok / error / warn / info` aceptan `string` o `{ titulo, texto }`): el título va en 13px
  Semibold y el texto en 12.5px; la acción baja debajo del texto en vez de ir a la derecha. *Components / UI / Toast*
  suma el control *title* y *with title and action*.
- **`ConsentRequiredDialog`** y **`ResumenConsentimiento`** (*Components / Clinical / ConsentRequiredDialog*): Playground
  (variante, cuántos procedimientos, enviando), Parts (partes, qué hace cada botón, cuándo aparece, dónde se usa),
  States (cada caso en su iframe, más la caja de resumen sola) y Specs (medidas, colores y la lógica).
  Decisiones en `figma/modulos/clinical-mode.md` (2026-10-17).

## Elements / Avatars: un solo avatar de persona (2026-10-18)

- **`ui/avatar`** cambia de API: `<Avatar initials="NJ" size={44} photo={url} />`. Se van `AvatarFallback` y los tonos;
  forma (`rounded-avatar`, token `--radius-avatar: 27%`) y color (`dash-blue` + blanco) son siempre los mismos. Exporta
  `AVATAR_SIZES` (24 a 72, con su letra), `AVATAR_BASE` e `inicialesDe(nombre)`.
- Reemplaza los ~30 avatares escritos a mano (círculos y cuadrados, azul y celeste) en tablas, cards, drawers, paneles,
  topbar, Clinical Mode, el Builder (bloque *Person* y su código) y las demos de Help.
- **`PersonCell`** pierde `tone`: pacientes y equipo, igual. **`EditableAvatar`** recibe `size` (y `className` sólo
  para el logo de la cuenta) en vez de `avatarClassName`.
- La página pasa de *Components / UI / Avatar* a **Elements / Avatars**, con la estructura de Buttons: Playground
  (iniciales, tamaño, foto), Parts (partes y persona vs cosa), States (iniciales, una letra, nombre largo, foto,
  editable en reposo, hover y foco, y en una tabla) y Specs (la escala medida, con radio y dónde va cada tamaño, y los
  tokens). *Components / UI / EditableAvatar* suma Parts, States y Specs. *Foundations / Radius and shadows* muestra
  `rounded-avatar`.
- Decisiones en `figma/README.md`, *Regla: un solo avatar de persona*.

## La flecha de las filas que se despliegan, igual en todas las tablas (2026-10-18)

- Pedido de Julián: unas tablas tenían flecha para desplegar la fila y otras no. Regla: **toda fila que despliega un
  detalle lleva la flecha al inicio**, en todas las tablas; una fila que navega o abre un drawer no.
- **`RowChevron`** (nuevo, `ui/data-table.tsx`): la flecha de 16px `ink-faint` que gira 90° al abrir. La usan
  `DataTable` (`rowDetail`), `TablaProcedimientos` (Treatment Plan) y ahora también el **Ledger** y **Ledger
  Transactions** (`LedgerAllocationTable`: Patient Payment, Credit Adjustment, Post Payment), que se desplegaban sin
  flecha. El detalle arranca en la primera columna, como en DataTable (`LedgerRowDetail` suma `sangria`).
- *Elements / Tables*: Specs suma *Row chevron* (closed / open) en Parts, la regla y *Row that unfolds* en *Pattern for
  every table*. *Components / Ledger / LedgerAllocationTable* rehecha con Playground, Parts, States, *Row open* y Specs.
  *Audit / Tables in the app* marca **Expandable rows without chevron** si alguna tabla se despliega sin flecha.
  Decisiones en `figma/modulos/ledger.md` (2026-10-18).

## Pending Task con el diseño de Pending documents y salas con color (2026-10-19, madrugada)

- *Components / Dashboard / Pending task list* (nueva): las tareas agrupadas por tipo, en una caja con divisores finos, como Pending documents. `TaskRow` se rehízo con ese diseño (*DashboardRows → Task row*). *OperatoryCard* vuelve a tomar el color de su estado (`OPERATORY_SURFACES`, tabla *Colors* en Specs). Ver `figma/modulos/dashboard.md`.

## Dashboard: salas como acordeón y fila de tres que entra en la pantalla (2026-10-19, noche)

- *Components / Dashboard / Operatory list* (nueva) y *OperatoryCard* (rehecha): acordeón con la línea del día de la sala
  (`LineaDelDia`); *Playground*, *Parts*, *States* y *Specs*. Se retira *Operatory strip* (la tira horizontal).
- `Panel` suma `scroll`: el cuerpo scrollea adentro, el panel toma el alto que le dan y un degradé abajo avisa que hay más
  (estado *Scrolling body* en *Panel and StatusPill*). Hook nuevo `useAltoRestante` (`lib/altoRestante.ts`): el alto desde
  el elemento hasta el pie de la ventana.
- *DashboardRows* suma el estado *Column (290px)*: TR y CC bajan junto a Check In en una columna angosta. `TaskRow` lleva
  el estado (Requested) en una pill, debajo del tipo en la fila ancha. Pending Task va abajo, a todo el ancho. Ver
  `figma/modulos/dashboard.md`.

## Show more: enCaja (2026-10-19)

- `ShowMore` suma `enCaja`: abierta mide lo mismo que cerrada y scrollea adentro, sin agrandar el panel. Lo usan Today
  Appointments y Recent Patients de Patients. *Elements / Show more* suma el control y el estado *Open, in a box*. Ver
  `figma/modulos/patients.md`.

## Operatory strip con scroll horizontal (2026-10-19)

- `OperatoryStrip` es una sola fila con scroll horizontal (cards de 232px como mínimo, snap al borde) en lugar de la
  grilla con "Show N more". La selección es opcional: `onElegir(nombre | null)`, tocar la elegida la suelta y filtra sólo
  la Waiting Room. *Components / Dashboard / Operatory strip* y *OperatoryCard* lo describen. `ui/show-more` ya no lista
  las salas. Ver `figma/modulos/dashboard.md`.

## Clinical Mode: el chart del Overview es el de DentAssmt (2026-10-18)

- *Components / Clinical / Overview chart* nueva (`OdontogramaOverview` y `OdontogramaLectura`): **Playground** en iframe
  (condición: la del frame, una recién cargada, sin pieza, nombre largo; ampliado), **Parts** (qué hace cada parte y de
  dónde sale la última condición), **States** (cada uno en su iframe: Default, Charted now, Without a tooth, Long name,
  Expanded, Chart only, porque la librería del odontograma es una sola por página) y **Specs** (medidas, tokens y reglas).
- *Components / Clinical / TreatmentPlanList* suma el control *llena*, **Fill the column** (la card al alto de la
  columna de al lado) y **Specs**.
- `Odontogram` (el odontograma propio) deja de usarse en la app; sigue en el Builder y en su página. Decisiones en
  `figma/modulos/clinical-mode.md` (2026-10-18).

## Confirm Procedure y Clinical Note pasan a ConfirmDialog (2026-10-19)

- `ConfirmProcedureDialog` y `ClinicalNoteDialog` (clinical mode) rearmaban `Dialog` a mano, con botones propios y
  colores sin token, en vez de usar `ConfirmDialog` como el resto de la app. Pasan a `ConfirmDialog`: el checklist de
  condiciones vinculadas de `ConfirmProcedureDialog` entra como children (igual que `ResumenConsentimiento`); en
  `ClinicalNoteDialog`, `cancelLabel="Remind me later"`. No es un patrón nuevo, es la corrección de dos piezas que no
  seguían el sistema. *Elements / ConfirmDialog* suma una fila en *Specs* › *Where*. Decisiones en
  `figma/modulos/clinical-mode.md` (2026-10-19).

## Today Appointments: el nombre es link (2026-10-19)

*Elements / Appointment cards*: la fila *Patients list* dice ahora que el nombre lleva a la ficha del paciente (antes
sólo el kebab hacía algo). Sin página nueva: `AppointmentCardCompacta` reusa el mismo estilo de link que `PersonCell`
y `PatientCard`. Decisiones en `figma/modulos/patients.md`.

## Billing sin saldos de la cuenta (2026-10-19)

- *Pages / Parts / Billing*: sin *Guarantor numbers*, sin la columna Balance y sin los saldos en States y Specs; la tabla
  y el detalle de la fila no muestran el saldo de la cuenta (es de todas las locations y la pantalla filtra por una).
  Decisión en `figma/modulos/billing.md` (2026-10-19).

## LedgerRowDetail más corto (2026-10-19)

- *Components / Ledger / LedgerRowDetail*: sin Adjustment reason, sin Payment methods y sin las frases explicativas; el
  pie de los cuatro tipos es **View full record** (`VerRegistroCompleto`). Playground, Parts, States y Specs al día.
  Decisiones en `figma/modulos/ledger.md` (2026-10-19).

## Billing: todo a la vista (2026-10-19)

- *Pages / Parts / Billing*: Find Patient con tres y *Show N more* (story *Show more open*), Today en cards bajas
  (`Stat compacta`, en *Numbers → Inside a panel*), los cinco números con 12px de padding y la tabla de a 8 filas. Parts,
  States y la regla de Bento al día. Decisión en `figma/modulos/billing.md` (2026-10-19).


## Drawer: sombra en el pie cuando sigue con scroll (2026-10-19)

- *Components / UI / Drawer*: un paso con muchos campos y poco alto de ventana (New Appointment, paso 1) quedaba
  cortado contra el pie sin ningún aviso de que seguía con scroll. El drawer mide con `ResizeObserver` si falta
  contenido por ver y le agrega una sombra elevada al pie mientras eso sea cierto; al llegar al final se va sola.
  *Parts* suma **Footer shadow**; la descripción del componente lo explica. Decisiones en `figma/modulos/dashboard.md`
  (2026-10-19), que es donde apareció el caso (New Appointment).

## Drawer: la sombra del pie nunca se disparaba (2026-10-20)

- *Components / UI / Drawer*: la sombra del 2026-10-19 (arriba) no llegaba a aparecer con ningún alto de ventana —
  el `ResizeObserver` se armaba en un `useEffect` que leía la ref todavía en `null` (el contenido del `Dialog` de
  Radix se monta un tick después) y, como el efecto no volvía a correr, el `ResizeObserver` y el listener de
  `resize` nunca llegaban a conectarse. `scroll`/`contenido` pasan de `useRef` a `useState` (ref por callback): el
  efecto depende del nodo real y corre de nuevo en cuanto aparece. Decisiones en `figma/modulos/scheduling.md`
  (2026-10-20), que es donde volvió a aparecer el caso (New Appointment).

## Dashboard: sala de espera filtrada, sin repetir la sala y sin el hueco blanco (2026-10-19)

- *Components / Dashboard / Operatory strip*: el anillo de la primera sala ya no se corta contra el borde del scroll
  (`scroll-p-1.5`); *Parts → Selection ring* y *States → First room selected* lo muestran.
- *Components / Dashboard / Dashboard rows*: `AppointmentRow` suma `ocultarOperatorio`, para cuando la fila ya está en
  una lista filtrada por sala (la sala va en el chip del título, no hace falta repetirla). *States → Operatory hidden*.
- El panel de Waiting Room, filtrado, abraza sus filas en vez de estirarse a la altura de sus vecinas (`self-start`):
  sin eso, dos turnos en un panel estirado a 671px dejaban un bloque blanco vacío enorme. Sin filtro sigue parejo con
  Appointments y Pending Task, como siempre.
- "Patients today" vuelve a variar por sala (12 / 10 / 4, mock) en vez del número fijo que traían las seis.
  Decisiones en `figma/modulos/dashboard.md` (2026-10-19).

## Paneles con buscador: título pegado (2026-10-19)

- *Pages / Parts / Billing* (Find Patient, Today) y Patients: encabezado de 40px y cuerpo sin padding arriba; las filas
  de Today con la medida de las cards compactas de Patients. Decisión en `figma/modulos/billing.md` (2026-10-19).

## Show more: `llenarAlto`, para el último panel de una barra al lado de una tabla (2026-10-19)

- *Elements / Show more* suma **States → Fills the height**: la nueva prop `llenarAlto` (sólo junto con `enCaja`, y
  sólo en el panel que de verdad tiene `flex-1` en una columna ya estirada a la altura de otra cosa) mide cuántas
  filas enteras entran en el alto disponible en vez de un `limit` fijo. Reemplaza los números adivinados a mano de
  Recent Patients (Patients) y Find Patient (Billing), que se desajustaban cada vez que cambiaba el contenido de al
  lado. Decisiones en `figma/modulos/patients.md` y `billing.md` (2026-10-19).

## AppShell: margen reservado para la pestaña "Currently being seen" (2026-10-20)

- Auditoría UX en tablet (pedido de Julián): de 640 a ~1500px el contenido llegaba hasta el borde derecho de la
  ventana, el mismo borde donde vive la pestaña fija de `PatientInSessionPopup` (54px, centrada verticalmente, sin
  moverse con el scroll). Quedaba encima de kebabs, badges y filas reales en ocho pantallas (Dashboard, Patients,
  Patient Dashboard, Insurance, Ledger, Settings → Locations, Notifications, Help).
- Mismo mecanismo que ya reserva el alto de Confibot (`pb-24 sm:pb-28`, ver *Confibot flotante abajo a la derecha*):
  `AppShell` suma `sm:pr-16` al `main`, así ningún panel o tabla llega nunca hasta donde flota la pestaña. No se tocó
  `PatientInSessionPopup`. Decisión y verificación en `figma/README.md` → *Responsive* (2026-10-20).

## `PersonSearchField`: buscar una persona se ve igual en toda la app (2026-10-20)

- Julián: "cuando busco un patient el parte de appointment o en cualquier buscador de la app el diseño debe ser el
  mismo que tenemos en add relationship cuando pongo: select person". Nuevo campo en `patients/form.tsx`, al lado de
  `SearchField`: mismo input, pero las sugerencias y la elegida son cards con avatar y hasta dos líneas de datos
  (`lineas`, por ejemplo "DOB: …" / "Email: …") en vez de un menú flotante con una sola línea de texto; la elegida
  queda con borde azul y un visto. Es el diseño que ya tenía *Components / Patients / AddRelationshipDrawer → Select
  person*, ahora compartido.
- *Elements / Fields* suma **States → Person search** (Empty, Typing, Selected, Disabled) y una descripción nueva.
  Aplicado en New Appointment (Patient, Primary/Additional Provider), New Patient (Select Person) y los dos
  buscadores de persona de Insurance (Select Subscriber, Dependent Patient); de paso corrige dos bugs de Select
  Subscriber (el rótulo decía "Plan name" y la card de la elegida se mostraba siempre, aunque no se hubiera elegido a
  nadie). Decisiones en `figma/modulos/relationships.md` (el porqué completo), `scheduling.md`, `patients.md` e
  `insurance.md` (2026-10-20).

## New Procedure: vincular pide un procedimiento ya cargado (2026-10-20)

- Julián: para vincular un finding o un diagnóstico, el procedimiento tiene que existir primero, y antes no era así:
  el drawer juntaba Procedure, Surfaces, Link to finding y Link to diagnosis en un único Save al final, así que nada
  quedaba cargado hasta terminar los cuatro pasos.
- Ahora el paso de **Procedure** (y **Surfaces**, si el procedimiento va en superficie) termina en **Save**, que
  guarda el procedimiento ahí mismo, sin vínculos todavía. Recién con eso guardado **aparecen** Link to finding y
  Link to diagnosis, para vincular hallazgos y diagnósticos al procedimiento que ya existe; su Save guarda esos
  vínculos y cierra. Existing sin superficie sigue igual: un solo paso, sin indicador, con Save (no tiene vínculos).
- Decisión y verificación en `figma/modulos/clinical-mode.md` (2026-10-20).

## Pestañas en el drawer, aviso de sección y buscador de persona en desplegable (2026-10-21 y 22)

- *Elements / Section notice* (nuevo, `ui/section-notice`; se borró el 2026-11-18, ver *Un solo aviso*): la franja cálida con barra a la izquierda que explica una sección de formulario ("Optional section. Use this section
  when a guardian…", Figma `5277:125202`). No es un Alert: sin ícono ni título, no avisa de nada que haya pasado.
- *Elements / Tabs → States → Needs attention*: `alerta` en una pestaña = punto rojo (y "has errors" para el lector de pantalla). Lo usa Edit Patient para señalar la sección que
  falla al guardar.
- *Components / UI / Drawer → Parts → Tabs*: el drawer suma `tabs`, en el lugar del indicador de pasos. Regla: **al editar algo que ya existe, pestañas y un solo "Save Changes"; al
  crear, pasos.** Cambiar de pestaña no guarda; si falla algo en otra, se marca y se lleva al campo (patients.md, 2026-10-22).
- *Elements / Fields*: `DateField` suma `valorInicial` (abre con la fecha cargada); **`PersonSearchField`** pasa a un **desplegable** para las sugerencias (no empujan lo de abajo) y la
  elegida lleva una **✕** para quitarla (relationships.md, 2026-10-21). *States → Person search* muestra el desplegable abierto, la elegida y la deshabilitada.
- *Pages / Parts / Patient modals* y *Pages / Parts / Relationships*: New Patient (un paso por story, con sus errores), Edit Patient (pestañas, sin portal, error en otra sección), los campos
  sueltos y los pop ups de archivar, quitar Guardian y reactivar.

## `DescriptorFields`: la guía visual de descriptores de una condition (2026-10-22)

- Julián pasó el Figma *Platform Design* (5294:107675, "Edit Finding") pidiendo mejorar esa guía: trece filas -Borders,
  Attachment, Color, Depth, Shape, Size, Color (de nuevo), Surface, Consistency, Mobility, Pain, Bleeding, Exudate-,
  cada una con sus opciones como píldoras de una sola elección. `Finding.descriptor` era un texto libre que ni New
  Condition ni Edit Finding tocaban.
- **`DescriptorFields`** (nuevo, *Components / Clinical / Dental / DescriptorFields*): `FieldLabel` arriba de cada fila
  -como Provider y Notes del mismo drawer- y las píldoras envolviendo debajo, en vez de la grilla fija de 5 columnas
  del frame (ocho de las trece filas tienen menos de 5 opciones). Ninguna fila es obligatoria; tocar la ya elegida la
  deselecciona.
- La usan **New Condition** -paso nuevo *Descriptors*, opcional, sólo desde Add Condition- y **Edit Finding** -misma
  sección, sólo si `finding.kind === 'condition'`-. Un procedure no la lleva.
- **No se construyó** el flujo real de Add Condition de Extraoral (red.dev): el entorno de esta sesión no tiene acceso
  a `red.dev.confidentally.com`. Queda pendiente con acceso real o capturas; no se inventó el diagrama de regiones.
- Decisión completa, las cuatro erratas del frame copiadas tal cual (Peculate, Ulcerate, Smoothr, la fila "Color"
  repetida) y por qué no se filtran las trece filas por tipo de condition, en `figma/modulos/clinical-mode.md`
  (2026-10-22).

## `DescriptorFields`: las doce filas reales, no las del Figma (2026-10-24)

- Julián consiguió acceso a red.dev y mandó grabaciones de pantalla de Extraoral e Intraoral: la guía de descriptores
  de la vuelta anterior copiaba el Figma, pero la app real usa otro catálogo -igual en los dos exámenes-, sin ninguna
  de las erratas que se habían documentado como anomalía.
- `DESCRIPTOR_ROWS` pasa a **Quantity, Symmetry, Size, Shape, Borders, Colors, Surface, Consistency, Mobility, Pain,
  Bleeding, Exudate** (doce filas), con las opciones de la app real.
- Extraoral e Intraoral siguen sin construirse -el gráfico de regiones clickeables necesita sus límites exactos, que
  no se pueden sacar con precisión de una grabación-, pero quedan documentados el catálogo de condición (propio, no
  el de procedimientos), el flujo de dos pasos y el formato de la card ("Location:" con varias regiones).
- De paso se ve que **Edit Procedure en la app real es un modal centrado** (General Information + pestañas
  Findings/Diagnostics), no el drawer con pasos de acá. No se tocó: ese drawer fue un pedido explícito de Julián como
  excepción a la regla de no usar drawers (2026-10-03); cambiarlo queda pendiente de que lo confirme.
- Decisión completa, con las regiones y la card vistas en las grabaciones, en `figma/modulos/clinical-mode.md`
  (2026-10-24).

## Extraoral: el gráfico de regiones, nuevo (2026-10-24)

- Nuevas: *Components / Clinical / Dental / ExtraOralDiagram* y *RegionConditionDrawer*, *Components / Clinical /
  ExtraOralExam*. Extraoral deja el `EmptyState` genérico.
- El gráfico (cuatro vistas de cabeza, siete regiones clickeables) es **SVG propio, no la imagen del Figma** -se
  probó sacarle con inpainting la región de ejemplo que trae pintada y no salió limpio-: mismo criterio que el
  `Odontogram` ("no una foto"). Los límites de cada región son una aproximación, sin fuente vectorial.
- **Add Condition abre un drawer propio** (por región, no por diente): dos pasos, catálogo de condición aparte del de
  procedimientos (Atrophy, Blister, Abscess vistas en las grabaciones), y la misma guía de `DescriptorFields` como
  paso 2. `ExamLayout` suma `onCondicion` para que un examen reemplace el `NewProcedureDrawer` genérico por el suyo;
  Add Procedure sigue sin cambios.
- Decisión completa -por qué no se usó la imagen del Figma, qué vieron las grabaciones y qué queda pendiente
  (catálogo de condición completo, límites de las regiones, si la card debería mostrar la condition en negrita como
  la app real)- en `figma/modulos/clinical-mode.md` (2026-10-24).

## Desplegables de tablas sin View full record (2026-10-25)

- *Components / Clinical / RecordDetail*, *Ledger / LedgerRowDetail*, *Pages / Parts / Billing* y *UI / DetailList*: el pie del
  detalle de una fila ya no lleva View full record (sale `VerRegistroCompleto`); en el Ledger queda Apply credit. Decisión en `figma/modulos/ledger.md` (2026-10-25).

## Puesta al día: lo implementado del 2026-10-25 al 2026-11-13 y las historias de Jira (2026-11-15)

Entre esas fechas se publicaron unas 35 tandas con "Storybook sin actualizar". `ds:check` daba 74 funciones de React sin
story y 6 estados sin mostrar; quedó en verde (570 de 570 funciones, 113 de 113 componentes con todos sus estados). Cada
story nueva se abrió en el Storybook compilado para confirmar que renderiza.

**Jira en cada página.** `DocsPage` suma una cuarta tarjeta, **Jira**, al lado de Component / Usage / Design: lista las
historias de la pieza con link a `confidetally.atlassian.net`. Salen de `parameters.docs.jira` del story y de las
`CON-…` que citan el código del componente, sus stories o su descripción, así que una pieza que ya nombraba su historia
en un comentario la muestra sin tocar nada. Las páginas de pantalla (*Pages / Parts*) declaran las de su módulo, tomadas
de `jira.md`. Sin historia, la tarjeta dice *No story linked*.

**Specs medidos.** `kit.tsx` suma `SpecsMedidas`: recibe las piezas, las dibuja y arma la tabla de Specs con el tamaño,
el padding, el radio, el texto y el borde leídos del elemento. Nada se escribe a mano.

**Páginas nuevas** (Playground, Parts, States y Specs salvo donde se aclara):

| Página | Qué documenta | Jira | Tanda |
|---|---|---|---|
| *Components / Settings / BillingProfile* | Billing Profile de Location y de provider: estado, contactos, credenciales, Contracted With, barra de guardado y los tres drawers | CON-4019, CON-4021, CON-4026 a CON-4028, CON-4033, CON-4003 a CON-4007 | 2026-11-04 |
| *Components / Settings / LocationInsuranceDefaults* | Insurance Defaults: opciones, card de selección, drawers de perfil y de provider, y el aviso de bloqueo | CON-1173, CON-4029, CON-3894, CON-3896, CON-4030, CON-3898, CON-3899, CON-4031, CON-4032 | 2026-11-06 |
| *Components / Clinical / ConsentDetail* | El consentimiento de un procedimiento: los seis estados, la hoja, las firmas del paciente y del provider | CON-4119, CON-2905, CON-2910, CON-2911, CON-2913, CON-2860, CON-2862, CON-2866, CON-2927, CON-2928 | 2026-11-02 y 2026-11-11 |
| *Components / Clinical / EstimateDetails* | Estimate details desde el Total amount: cada situación de la estimación y Prototype controls (Playground, Parts, States) | CON-3695, CON-1598 | 2026-10-29 |
| *Components / Clinical / Procedure actions* | El ⋮ de un procedimiento según su estado y el de su caso, y los diálogos Edit, Refer, Discard, Discontinue y Delete (Playground, Parts, States) | CON-2833, CON-2834, CON-2939, CON-2835, CON-4052 | 2026-11-11 |
| *Components / Clinical / RegionExam* e *IntraOralExam* | El examen por región que comparten Extraoral e Intraoral | CON-881, CON-882, CON-810, CON-2083 | 2026-10-24 y 2026-10-28 |
| *Components / Clinical / Dental / IntraOralDiagram* y *RegionDiagram* | El gráfico de regiones y el de Intraoral, con pending y active | CON-881, CON-882 | 2026-10-24 |
| *Components / Clinical / ProblemListFlotante* | View Problem List y la tabla flotante; abre en Procedures desde el Ledger | CON-3114, CON-2832, CON-2833 | 2026-10-29 |
| *Components / Clinical / Dental / EditConditionDrawer* y *EditProcedureDrawer* | Los dos Edit de un finding | CON-2770, CON-2083, CON-1751, CON-3900 | 2026-10-27 |
| *Components / Clinical / Dental / DatosHallazgo* y *OpcionesVinculo* | Las filas de datos de un finding y las cards de los buscadores de New Procedure | CON-3700, CON-1961, CON-2083 | 2026-10-27 y 2026-10-28 |
| *Components / Layout / DockFlotantes* | La columna de flotantes del borde derecho y su panel | — (pantalla del clon) | 2026-10-27 |
| *Components / UI / SearchPicker* | El buscador con resultados en cards (Playground, Parts, States) | CON-3259 | 2026-11-10 y 2026-11-11 |
| *Components / UI / CountryFlag* | La bandera del Country Code | — | 2026-11-04 |
| *Pages / Parts / Ledger* | Household y el ⋮ de una fila del Ledger | CON-3732, CON-3753, CON-3755, CON-4076 | 2026-11-12 |

**Páginas que se completaron:**

- *Components / Billing / PostPaymentDialog*: reescrita con la estructura completa. Un drawer por botón, como red.dev
  (CON-4147): New Patient Payment (-), Credit Adjustment (-) y Enter Charge (+) Adjustment; varios métodos de pago y las
  listas de `data/billing.ts`. *Pages / Parts / Billing*, *UI / Drawer* y *Dashboard / primitives* dejan de nombrar
  "Post payment" y los filtros viejos (Pt Payment, Charge Adj, Credit Adj).
- *Clinical / ClinicalTopBar parts*: las opciones del encuentro en curso y en pausa (CON-1612).
- *Clinical / TreatmentPlanSection parts*: el botón Total amount y el aviso de estimación (CON-2529).
- *Clinical / Dental / ScopeIcon*: el ícono de cada tipo de área (CON-3700). *EditFindingDrawer*: la vista de una
  condition fuera de un diente.
- *Patients / Form layout*: Country Code, los grupos plegables de Guardian (CON-2858), la fila de persona y el buscador
  sin resultados. *Pages / Parts / Patient modals*: el buscador de "link a person" (CON-2107).
- *Patients / PatientSidePanel parts*: Pending Signature, entero y sólo ícono (CON-1611).
- *Settings / ConsentDocument*: la línea de firma (vacía, adoptada, escrita) y la hoja firmada por el paciente con las
  afirmaciones marcadas (CON-2913).
- *Scheduling / AppointmentDetailsDrawer*: Delete habilitado y deshabilitado. *Insurance modals*: Plan Name apagado
  hasta elegir carrier (CON-3259). *Settings / NewRoomModal*: sala inactiva. *UI / DatePicker*: el año editable.

**Para que fueran documentables**, se exportaron piezas internas (sin cambiar su comportamiento): `Firmado` y
`VentanaFirma` (ConsentDetail), `RegionExamInterno`, `BotonTotal` y `AvisoEstimacion` (TreatmentPlanSection),
`EditFindingView`, `BuscarPersona`, `LineaFirma`, `IdentidadLocacion`, `ContactosProvider`, las de
`LocationInsuranceDefaults` (`Encabezado`, `Opciones`, `Casilla`, `Seleccion`, `ResumenPerfil`, `ResumenProvider`,
`OpcionDrawer`, `ElegirPerfilDrawer`, `ElegirProviderDrawer`), `AnioEditable`, y `AccionesFila` y `Household` del Ledger.

**Exenciones de estado nuevas** (`state-waivers.json`): *ConsentDetail · loading* ("Preparing document..." dura medio
segundo al abrir: se ve en el Playground) y *CountryFlag · loading* (el detector lee `loading="lazy"`).

**Figma.** Desde esta fecha, documentar es Storybook y Figma: ver `figma-docs.md`.

## ConfirmDialog con ícono en línea, Set working hours y turnos afectados (2026-11-16, CON-1546, CON-2890)

Documenta lo publicado en el PR #147. Además del Storybook, el pop-up quedó en el Figma del design system
([Confidentally UI · Design System](https://www.figma.com/design/iJvnuV8TLStMXpNjdwsuDe), página *💬 Feedback &
Overlays*, sección *Confirm dialog*), listo para conectarlo con el código (Code Connect).

1. **Elements / ConfirmDialog**: el control `warningIcon` pasa a **icon** (`auto` · `warning` · `delete`), igual que la
   prop. Stories nuevas por combinación: *Neutral (info)*, *Warning (review first)*, *Danger (discard, deactivate)*,
   *Danger + warning* y *Delete (trash)*. *States* es la tabla tone × icon → ícono y token; *Parts* y *Specs* cambian el
   círculo de 36 px por el ícono de 16 px en línea; *Where* suma los pop-ups de Locations, Rooms y los de borrar.
2. **Components / Settings / LocationHoursModal**: ahora con la estructura completa. Playground (Sunday cerrado),
   *Edit Hours*, *Other Days Selected* (origen fijo), *With Validation Errors* y *Replace Question* (play que llega a
   *Replace working hours?*), más Parts, States y Specs. Recibe `horario` con la semana de `HORARIO_SEMANAL`.
3. **Components / Settings / HoursAppointmentsDialog** (nuevo): Playground, *Partly Managed* (No Show a un turno) y
   *All Managed*, con Parts, States (qué dice cada fila) y Specs.
4. **Figma, Confirm dialog**: el component set (19:123) se actualizó en el lugar, sin crear otro.
   - Propiedades: `Tone` (Default = primary, Destructive = danger) e `Icon` (Auto, Warning, Delete), en las 5
     combinaciones que usa la app (Default + Delete no existe).
   - Ícono de 16 px en un *Icon slot* de 16 × 22, con el color enlazado a `dash-blue`, `warn-fg` o `dash-bad-fg`; gap
     `spacing/2`; botones MD como en el código.
   - Debajo, *Confirm dialog / Examples* con cuatro instancias de la app: Replace working hours?, These hours affect
     scheduled appointments, Discard unsaved changes? y Delete Relationship.
   - La sección *Drawer* bajó para dejar lugar.

Para conectar con Code Connect: `tone` → `Tone` y `icon` → `Icon` (`undefined` = Auto), `title` → `Title` y `children`
→ `Body`.

## Working Hours: borrar, cerrar, citas afectadas (HU 8) y advertencias en azul (2026-11-16, CON-4165, CON-4166, CON-4167)

Documenta lo publicado en los PR #149 y #151.

1. **Pages / Parts / Location detail** suma:
   - *Working Hours · Delete working hours?*, *Close working hours?* y *Unable to change*, con play que llega a cada
     pregunta.
   - *Working Hours · States*: qué hace cada acción de la tabla (✕, switch, Save, citas afectadas, bloqueo, "+N").
   - *Day Hours Fit* y *Day Hours Overflow* (`FranjasDia`: "+N" sólo cuando no entra).
2. **Components / Settings / HoursAppointmentsDialog** se rehízo con CON-4167:
   - La demo guarda las citas afuera, como la pantalla. *Partly Managed* muestra que la resuelta sale de la lista
     (*Appointments (1)*) y *All Managed*, que sin citas se vuelve al origen.
   - *Blocked* muestra `HoursBlockedDialog` y *Appointment Row* la fila suelta (`FilaTurno`).
   - Parts, States y Specs al día; sale la línea por fila y el contador del pie.
3. **Elements / ConfirmDialog**: `icon="warning"` va en `dash-blue` (en `danger` sigue rojo); la tabla *States* y la
   descripción lo dicen. *Where* suma Delete working hours?, Close working hours? y Unable to change working hours.
4. `design-system/play.ts`: `pulsarRol` acepta `switch`.
5. **Figma del design system**: la variante *Tone=Default, Icon=Warning* del *Confirm dialog* pasa a `dash-blue`, y los
   ejemplos suman *Delete working hours?* y *Close working hours?*. Hay que **republicar la library** (*Assets → Publish
   library*) para que lo tomen las pantallas de *Screens & Flows*.

## Un solo aviso: Alert, y sale Section notice (2026-11-18)

Documenta lo publicado en el PR #156 (devolución de diseño de Abril; sin historia de Jira). Decisión en
`modulos/patients.md` (2026-11-18).

1. **Elements / Alert** pasa a la estructura de *Elements / Buttons*:
   - Descripción con la regla: es el único aviso de la app; no se arman franjas con barra a la izquierda. Las tarjetas
     con barra de color (turnos, findings) no son avisos.
   - *Parts* (caja, ícono, título, texto) y *States*: los cuatro tonos, título y texto, sólo título, angosto (la card
     del turno, 300px), contenido largo y la tabla *In the app* con dónde va cada tono.
   - *Specs* con medidas leídas y colores; el borde es el color del título al 25%.
   - Sale la story *Tones* (queda dentro de *States*).
2. **Elements / Section notice** se borra con `ui/section-notice`: la app ya no lo usa. La entrada de 2026-10 que lo
   presentaba queda como historia.
3. **Figma del design system**: sale el componente *Section notice* de *Feedback & Overlays*; *Alert* sigue igual.

## New Patient como 2.0, Edit Patient como la ficha de un empleado y menús de tabla (2026-11-18, CON-1328, CON-1329)

Documenta lo publicado en el PR #160 (documentación en el PR #164). Decisiones en `modulos/patients.md`, `employees.md`, `locations.md` y
`settings-accounts.md` (2026-11-18).

1. **Pages / Parts / Patient modals** pasa a la estructura de *Elements / Buttons*: descripción con las reglas y
   **Probalo**, *Playground* (New Patient), *Parts* (los pasos de New y las cards de Edit), *States* y *Specs*.
   - States nuevos: *New Patient — Duplicate* (Alert danger), *Edit Patient* (la pantalla, con datos) y *Edit Patient —
     Missing data* (Save Changes marca teléfono, dirección y Gender). Fields suma *Contact* y *Address*
     (`CamposContacto`, `CamposDireccion`); *Demography* muestra Interpreter Required al lado de Language.
   - Salen las stories del drawer viejo de Edit Patient (pestañas, Guardian, error en otra pestaña) y la del formulario
     fijo del Figma 3640:72713: se borraron `EditPatientModal` y `EditPatientForm`, que la app ya no usaba.
   - Tarjeta Jira: suma CON-1328 y CON-1329.
2. **Fields**: regla y story *States → Checkbox beside a field*: una opción que va con un select va en su misma fila, a
   36px de alto y abajo de la celda. `OptionCheckbox` acepta `className`.
3. **Tables (DataTable) → Pattern for every table**: *Link* aclara que en Settings el nombre es texto (`PersonCell` sin
   `to` dibuja texto) y suma la fila *Row actions*: ícono a la izquierda, nombre corto, *Edit* primero.
4. **Drawer** y **Tabs**: dejan de citar el drawer de Edit Patient con pestañas.

## Auditoría de consistencia y estructura como Atlassian (2026-11-28)

Pedido de Julián: revisar toda la app (diseño, colores, estados, tablas), documentar lo que faltaba desde el 2026-11-18 y
ordenar el Storybook "como Atlassian Design System". Sin historia de Jira para la auditoría ni la estructura (es diseño);
las piezas documentadas citan las suyas.

**Estructura** (`.storybook/preview.tsx`, `Sitio.tsx` › `SECCIONES`, `buscar.ts` › `Seccion`): siete secciones arriba
—Foundations, Components, Patterns, Content, Modules, Screens, Resources— y Builder. Los títulos de 236 stories cambiaron
(`Elements/X` y `Components/UI/X` → `Components/<Categoría>/X`; `Components/<Módulo>/X` → `Modules/<Módulo>/X`; `Pages` →
`Screens`; `Audit/X` → `Resources/Audit/X`) y los ids que los citaban se reescribieron (Tables, stories clínicas,
CLAUDE.md). Las portadas nuevas (`portadas/*.mdx`) salen solas del índice.

**Páginas nuevas de guía** (`src/design-system/guias/`, con `guia.tsx`: `Reglas`, `SiNo` —el par Do / Don't—, `Valores` y
`Vivo`, todo con piezas reales):

| Página | Qué dice |
|---|---|
| *Foundations / Spacing and sizing* | 28 / 32 / 36 por nivel (card, página, formulario), campos de 36, padding de página y cards, las dos densidades de tabla |
| *Foundations / Interaction states* | hover `surface-muted`, presionado `line`, foco `outline-2 offset-2 dash-blue`, deshabilitado `opacity-40`, `SELECCIONADO` / `TARJETA_SELECCIONADA`, error en el campo, loading en el botón |
| *Patterns / Tables* | DataTable, Name, alineación, pill md en celdas, ⋮ al final, pie único, sin reflow |
| *Patterns / Forms and drawers* | cuándo drawer con pasos, pestañas o ConfirmDialog; campos de a dos; error en el campo |
| *Patterns / Empty, loading and error* | EmptyState, Alert, Toast, loading, Show more |
| *Patterns / Confirm and delete* | Undo en el toast, ConfirmDialog con la pregunta y el verbo, tacho rojo |
| *Patterns / Page structure* | rastro = H1, cards, contadores, listas largas |
| *Content / Writing guidelines* | voz, sentence case, cada tipo de texto |
| *Resources / Changelog* | lee `CAMBIOS.md` con `?raw`, por mes |

**Páginas de piezas nuevas** (lo que estaba en `exentos.json` "hasta documentar la tanda" y las 53 funciones sin story):
*Modules / Clinical / Lab order, Prescription and Referral* (RegistrosPanel, las tres fichas, FichaClinica, Teeth &
surface, Adjuntos, Credenciales, New laboratory, New provider), *Patient summary* (tabla, nota, firma y addendum, la hoja de
una tarea), *Periodontal and conditions* (PeriodontalExam, NewConditionDrawer, ProcedureEstimate), *End encounter*;
*Modules / Dashboard / Waiting room and task menu* (WaitingRoomList, MenuTarea, Cancel y No show); *Modules / Ledger /
Ledger drawers parts* (AccionesLedger, ShellLedger, SeccionLedger, CampoFecha, ApplyToSelect, PillTipo); *Modules /
Settings / List and editor* (ListaEditor, BillingHeader, AssignmentsTab, RoleCard, PermissionsPicker, RoleDrawer);
*Components / Forms and input / DateNav* y *SearchInput*; *Components / Text and data display / StatCard*; *Components /
Overlays / DocumentViewer* (con DocumentSheet y DocumentHtml). Suman historias: *Tabs → TabLinks*, *Chips → ChipMas*,
*Tables → PieTabla*, *SearchPicker → Disabled*, *Settings primitives → Disabled*, *LedgerAllocationTable → Loading*.
*Screens* suma Clinical note, Roles, New role, Role detail y Preferences (las cuatro rutas que faltaban). *LabOrderPanel*
deja de describir la barra vieja (View history, New prescription).

`ds:check` en verde: 637 de 637 funciones, 120 de 120 componentes con sus estados, 51 de 51 rutas. Las piezas internas que
no se exportan quedan en `exentos.json` con la página donde se ven.

**Auditoría** (código y medición con Playwright de 29 pantallas a 1512 px). Se corrigió, sin cambiar el tono de ninguna
pieza (regla de *Todo sale del design system*):

1. **Deshabilitado:** convivían `opacity-30/35/40/50/70`; queda `opacity-40` (el de `Button`) en controles, menús,
   switch, filtros, fecha, tablas inactivas y tareas.
2. **Foco:** sale `outline-dash-ring`, `ring-2` y `ring-ring` (Billing, New condition); todo `outline-2 offset-2 dash-blue`.
3. **Sombra:** `shadow-[0_1px_2px_0_rgb(0_0_0/0.05)]` escrita 28 veces en 27 archivos pasa a `shadow-xs` (mismo valor).
4. **Alturas:** los controles de 40 px (URL de radiografías, Load more de New procedure, Clinical Mode del menú del
   paciente) pasan a 36.
5. **Tablas chicas:** encabezados de 28, 32 y 36 px → `TABLA_MINI_ENCABEZADO` / `TABLA_MINI_FILA` (36, px-3, 12px) en Apply
   credit, el detalle de visitas, el popover del paciente y el resumen del diente. El Ledger usa el encabezado de 44 y el
   px-4 de DataTable.
6. **Pills en tablas:** md en las celdas (Ledger, Billing, Problem list, historial de Account); sm en cards y listas.
7. **Casillas:** las tres nativas (Apply credit, Account) pasan a `ui/checkbox`; `OptionCheckbox` marca lo elegido con
   `TARJETA_SELECCIONADA` (antes borde azul, que la regla de *Seleccionado* ya había retirado).
8. **Botón tonal (nuevo, a aprobar):** `Button variant="tonal"` (`info-bg`, texto azul, hover `info-strong-bg`) reemplaza
   cinco botones celestes armados a mano (Clinical Mode del menú del paciente, Apply credit del Ledger y su detalle,
   Generate narrative).
9. **Hex con el mismo valor que un token** pasan al token (barras de consentimientos, planes y signos vitales): se ven
   igual en claro y siguen el modo oscuro.
10. **Código muerto:** se borran `clinical/panels.tsx` (cinco paneles viejos) y `RecordRow`, que seguían con los tokens de
    shadcn y el Storybook mostraba como vigentes.

**Propuestas, no aplicadas (cambian el color de una pieza):** la barra de progreso de Treatments (`#ef4444` / `#28c563`
→ `dash-bad-fg` / `green`), el rojo de *Discarded* en radiografías (`#d20319` → `dash-bad-fg`), los dos colores de
empresa del horario de un empleado (no hay token; habría que sumar dos), el celeste del rango y los días de otro mes del
date picker (`accent` / `muted-foreground` de shadcn → `dash-count-bg` / `ink-faint`), las flechas del date picker al
50 % hasta el hover, y el fondo de las cards de Settings (`accent` → `brand-tint`).

## Storybook al día: Do and don't en todas las guías, piezas sin uso y textos viejos (2026-11-29)

Julián: "hay cosas desactualizadas … fijate que el do y don't en algunos está y en otros no". Sin historia de Jira.

1. **Do and don't, como la pestaña Usage de atlassian.design.** Las 50 páginas de *Components* lo muestran en
   *Guidelines* (primera sección, y un atajo en Overview): `src/design-system/guias/usos.tsx` (`USOS`, clave = título de
   la página) con piezas reales. *Foundations* lo suma en Colors, Typography (más la escala: 20/600, 15/700, 14/700, 13,
   12, 11) y Radius and shadows; *Patterns* y *Content* ya lo tenían. Las piezas de *Modules* y *Screens* siguen las reglas
   de su componente y de los patrones (Atlassian tampoco lo pone en piezas de producto). Welcome suma *Usalo bien*.
2. **Piezas sin uso marcadas.** DocsPage muestra *Not used in the app* cuando la pieza (o todo lo que exporta su archivo)
   está en `coverage.json › sinUso`, la misma lista de `ds:check`. Se borró `settings/RoleDrawer` (los roles se editan
   en su página desde el #206) y *Assignments* aclara que la columna vieja pasó a la pestaña del editor (#213).
3. **Textos y ejemplos viejos corregidos:** nombres de secciones (121 menciones de *Elements / …*, *Components / UI / …*,
   *Pages / Parts …* en descripciones y comentarios), FilterMenu md = 32 px, Cards (hover gris, elegida
   `TARJETA_SELECCIONADA`, sin anillo azul; suma *Card with a color bar* y la lista *Cards in the app* deja StatCard viejo
   y PendingTaskCard por StatCard de `ui/` y TaskRow), filas sin leer de Notifications sin celeste, foco `dash-blue` en
   InfoTip, Billing y Confibot, la selección del Dashboard y de Location hours, ViewFiltersPanel, Add relationship y
   Treatment plan picker. *Appointment popover* no abría (dos routers).
4. **Código alineado a la regla de Seleccionado** (lo que la auditoría del 28 no vio): Add relationship (persona elegida y
   dirección), Roles por locación, New hours (días en azul pleno, alcance con `TARJETA_SELECCIONADA`) y la opción elegida de
   Treatment plan dejan el borde azul. Foco `outline-dash-ring` → `dash-blue` en InfoTip, Patient in session y Confibot.
5. **Verificación:** las 264 páginas de docs abiertas en el Storybook compilado con Playwright: ninguna con error (la de
   EstimateDetails muestra a propósito el texto de su estado de error).

## Regla corregida de breadcrumb y título (2026-11-30)

Lo publicado en #252, en el Storybook:

- **Modules / Settings / List and editor:** la descripción y *Parts* dicen que `PanelLista` no lleva título visible
  (`titulo` queda como nombre accesible). Suma **Specs** (`SpecsMedidas`: panel, ítem y encabezado del editor), que le
  faltaba para tener la estructura de Buttons.
- **Patterns / Page structure:** las reglas del encabezado suman la pantalla de configuración única (Account), lista y
  editor (rastro y H1 en la sección, el ítem en el editor, panel sin título) y la primera pestaña *Information*.
- **Screens / Settings employee detail** ya muestra la pestaña *Information* (lee la pantalla real).

## Vitals: página nueva en Modules / Clinical (2026-11-30, CON-2806, CON-3188, CON-1576)

Documenta lo publicado en #248, #249 y #251 (clinical-mode.md, Vitals). Una sola página, *Modules / Clinical / Vitals*
(`VitalsPanel.stories.tsx`), reemplaza a *VitalsPanel* y *VitalsPanel parts*, que mostraban el Save atado a la nota y el
stepper viejo.

- **Playground**: el examen vacío como red.dev. **Filled**, **BMI calculated** (180 lb, 5'9" → 26.58 Overweight), **With
  validation errors** (Heart rate 300, letras en Temperature), **Vital measures open** y **from the button** (la tabla con
  `Showing 1 to 10 of 14 results`).
- **Parts**: card (`TarjetaVital`), pill, switches de Anthropometry, medidor (`Medidor`), lectura (`Lectura`), campo
  (`CampoVitalInput`), pie del rango y Vital measures (`VitalMeasuresFlotante`).
- **States**: medidor vacío / ok / warn / bad, dos arcos y BMI de sólo lectura; campo vacío, con valor, en el mínimo (−
  apagado), con error y con rótulo; card con y sin categoría; el valor de la tabla (`Valor`) con triángulo o raya.
- **Specs** (leídos de lo dibujado): campo 36 px, botones de paso 28 px, card con padding 16 y radio 8, pie con línea
  `line`, switch `ui/tabs` sm.
- `Lectura`, `TarjetaVital` y `Valor` pasan a exportarse para documentarlos; la app no cambia.

## Icons: el cuadrado celeste como regla (2026-11-30)

Julián: los íconos sueltos de los bloques clínicos del Patient Dashboard no seguían ninguna regla; se aplicó la de "cuando
tenemos íconos" (PR #256) y se pidió documentarlo. Sin historia de Jira (regla visual).

- **Página nueva *Foundations / Icons*** (`guias/Icons.stories.tsx`): los dos tipos de ícono —el que nombra, en
  `CAJA_ICONO` (36 / 32 / 20 px), y el que hace, `ICONO_SUELTO` / `ICONO_TACHO`—, cuatro reglas, dos Do / Don't (ícono
  suelto en negro; cuadrado del color del estado) y *En la app* con las cards clínicas y los contadores de Clinical Mode
  (uno elegido) con el mismo marcado que la app.
- ***Screens / Parts / Patient Overview***: *Parts* nombra el cuadrado en *Clinical cards*; *Specs* suma la medida de la
  card (48 px, `CAJA_ICONO size-8`, `px-4 py-2`) y `ICONO_CATEGORIA`.
- Regla transversal en `design-reference/figma/README.md` (ficha del turno, punto 6); detalle en `patient-dashboard.md` y
  `clinical-mode.md` (2026-11-30).

## Saludo en dos renglones y colapsar desde el logo (2026-11-30, CON-2933)

Lo publicado en el PR #264 (dashboard.md y header-sidebar.md, 2026-11-30), documentado junto con el arreglo de
alineación del Topbar en pantallas anchas.

- ***Modules / Layout / Greeting*** rehecha: sin la animación ni los emoji. *Playground* elige el día; *Parts* con el
  cuadrado (`CAJA_ICONO` + `Calendar`), el saludo y la fecha; *States* con el de siempre y la fecha más larga; *Specs*
  mide el cuadrado (32 × 32, ícono de 16) y los dos textos (14 Medium `ink`, 13 Regular `ink-muted`) del saludo dibujado.
- ***Components / Navigation / Navigation***: el logo es el botón de colapsar. *Parts* deja la fila *Toggle* (era el
  botón del Topbar) y la explica en *Logo*; *States* suma *Hover on the logo* expandido y colapsado; *Specs* mide el
  botón del logo y suma su hover (blanco 15%) a *Colors*. La descripción explica la alineación del logo con los ítems.
- ***Foundations / Icons***: el saludo del Topbar suma al uso de 32 px. ***Modules / Layout / Sidebar*** pasa `onToggle`, como la app. ***Date picker***: el ícono del modo *toolbar* es el
  `Calendar` lineal (decía emoji).
- **Alineación del Topbar:** el `<header>` lleva el mismo `sm:pr-6` que `<main>` y su contenido `md:px-6`, como la página.
  Antes, desde ~1480px (cuando entra el ancho máximo) el saludo quedaba 12px a la derecha del título; ahora el cuadrado
  y el título caen en el mismo borde, y el perfil en el borde derecho del contenido, en todos los anchos.

## Recent patients: página propia en Modules / Patients (2026-11-30)

Julián pidió documentar la card de Recent Patients (después de #269, 4 cards fijas). Sin historia de Jira propia: el
módulo sólo tiene CON-2858 (Add Guardian) y los epics generales.

- **El panel pasa a componente**, `patients/RecentPatientsPanel` (antes estaba escrito dentro de `pages/Patients.tsx`):
  el mismo marcado, su buscador y `LIMITE_RECIENTES` (4). Así la página del Storybook dibuja el de la app, no una copia.
- ***Modules / Patients / Recent patients*** con la estructura de Buttons: *Playground* (cuántos pacientes, el tope,
  con o sin inactivos); *Parts* (Panel y Globo, Search, Card, Name, Status, Actions, Show more); *States* del panel
  (Default, Show more abierto, pocos pacientes, vacío) y de la card (Active, Inactive, hover en el nombre, nombre y mail
  largos, ⋮ abierto); *Specs* leídos de la pieza dibujada (panel 336 px; card 312 × 59, padding 10, radio 8; nombre
  13 Semibold `dash-blue`; mail 11 Regular `ink-muted`) y colores.
- Se borra `PatientCard.stories.tsx` (dos stories sueltas, Active e Inactive): la card vive en esta página.
  `PatientCard` suma `menuAbierto`, sólo para la story del ⋮ abierto (como `RowActionsMenu.abierto`).
- *Components / Cards* dibuja `PatientCard` directo y apunta a la página nueva; *Show more* corrige el límite de Recent
  patients (4 fijas, `alPie`; decía "medido, llenarAlto").

## Storybook al día con #256 a #306 (2026-12-01)

Julián: "subí todo lo nuevo a storybook y actualizá todo en figma". Se documentó lo publicado desde la última tanda (#255,
Vitals) hasta #306. `ds:check` estaba en rojo en `main` (15 funciones sin story, 6 componentes con estados sin mostrar):
queda en verde (659 de 659 funciones, 121 de 121 componentes con estados).

- **Páginas nuevas, con la estructura de Buttons** (Playground, Parts, States, Specs):
  - *Foundations / Motion* (`guias/Motion.stories.tsx`): los cinco tokens de duración y `ease-fluido` (cada barra corre al
    tocarla), las piezas de `lib/movimiento` e `index.css` (`Deslizador`, `CapaActiva`, `ResalteDeMenu`, `NumeroAnimado`,
    `useSalida`, `useEntrantes`, `revelar`, `anillo`, `degradado-ia`), feedback de estado vivo (casilla, switch, stepper,
    chispas), reglas (qué no se anima, reducir movimiento) y Do / Don't. Suma *Motion* al orden de Foundations.
  - *Components / Text and data display / Date* (`ui/fecha`, #284).
  - *Modules / Clinical / Encounter button* (`BotonEncuentro` + `MotivoSinEncuentro`, #277): los cuatro estados de red.dev,
    los menús, el ancho completo de la ficha y el tooltip del control apagado sin encuentro.
  - *Modules / Clinical / Radiographic*: reemplaza a *RadiographyViewer* y *RadiographyViewer parts* (se borra
    `RadiographyViewer.parts.stories.tsx`). Visor en iframe con el estado del encuentro como control; partes (card del estudio,
    `ListaEstudios`, `EscenaPlaca`, `PinRx`, `TiraPlacas`, `FilaHallazgo`, `AreaRadiografia`) y sus estados.
- **Rehechas con la estructura de Buttons:** *RowActionsMenu* (las botoneras por entidad y estado de #303: Playground por
  entidad, bloques, ítem bloqueado, vacío, grupos y la tabla de `bloqueDe` leída del código), *ExamPanelHeader* (No finding y
  Review Exam con los motivos de red.dev, #280), *ScopeIcon* (iconografía dental de #284, exporta `Cuadrante`),
  *LinkExistingPerson* (`PersonSearchField`, #288) y *PendingDocuments* (pestañas por urgencia, `CAJA_ICONO`, fechas en
  columna, `enCaja`; #254, #258, #294).
- **Actualizadas:** *Dashboard rows* (hora en `CAJA_ICONO`, `ClinicalBadge`, ⋮ que no pisa el botón, tercer renglón debajo de
  320 px; #297, #298, #300, #305), *Tables* (⋮ fijo cuando la tabla no entra, `hideOnTablet`; #305) y *Patterns / Tables*
  (el Filter a la izquierda con el buscador, con Do / Don't; #306), *Foundations / Icons* (un dato con ícono:
  `ICONO_DATO` / `ROTULO_DATO`, #289, #292), *Alert* (aparece quieto, #304; con acción, #295), *Counts* (`Globo punto`,
  #257), *Patient menu* (Encounter de red.dev, hover de Clinical Mode con `degradado-ia`), *Confibot* (fuera del menú
  lateral, #291), *ClinicalBadge* (también en los turnos), *ProcedureRow*, *DatosHallazgo* (`CuadradoArea`, `FilaDato`),
  *SearchPicker* (`TARJETA_SELECCIONADA`), *Patterns / Forms and drawers* (cards adentro de un drawer y su cierre animado),
  *TreatmentPlanSection parts* (el ⋮ del caso con `ItemsCaso`, ahora exportado).
- **Estados que faltaban:** *ClinicalTopBar* (Completed, apagado), *RadiographyPanel* (Add Exam apagado sin encuentro),
  *AppointmentCard* (sin acciones, sin ⋮). `ConMotivo` (ExamPanelHeader) y `Cuadrante` (ScopeIcons) pasan a exportarse sólo
  para documentarlos.
- **Verificación:** las 26 páginas tocadas abiertas en el Storybook con Playwright: ninguna con error.

## El Filter, siempre a la izquierda (2026-12-01)

Julián: "documentá en Storybook" la regla de #306 (el Filter a la izquierda con el buscador; ver
`design-reference/figma/README.md`). *Patterns / Tables* ya la tenía con su Do / Don't (#308); faltaba en las piezas:

- *Components / Forms and input / Filter*: la descripción suma **Dónde va** y el Playground el control `align`
  (start / end, para qué lado abre el menú). *Specs* suma **Placement** con las tres barras de la app armadas con las piezas
  reales: con buscador (Settings: campo, Search y Filter; la acción en la otra punta), sin buscador (Records, `toolbarStart`)
  y con fecha (Scheduling: Filter y después `DateNav`; Day / Week / Month en la otra punta), más las excepciones (encabezado
  de card con `align="end"`, buscador de ancho completo de un drawer).
- *Modules / Scheduling / ViewFiltersPanel*: la descripción decía "botón *View*, alineado a su borde derecho" y *In the
  toolbar* mostraba Day / Week / Month con el botón a la derecha. Ahora es la barra de `pages/Scheduling.tsx` (Filter y
  `DateNav` a la izquierda, `Tabs` y `StatusLegend` en la otra punta), el panel se alinea al borde izquierdo y el `play`
  busca *Filter calendar* (buscaba *View*, que ya no existe). *Specs › Behavior* suma la regla.
- Figma: *Screens & Flows* ya se recapturó con `3b900b3` (el merge de #306) en #308; nada que cambiar.

## Celular de #307 (2026-12-02)

Julián: "documentá #307 en Storybook y Figma". De #307 quedan dos cambios: la parte de las tablas como lista la revirtió
#311.

- *Modules / Clinical / DentalAssessmentExam* pasa a la estructura de Buttons (Playground, Parts, States y Specs, cada
  estado en su iframe). *States* muestra la cabecera del Dental chart en Phone / Tablet / Desktop con `Dispositivos`: debajo
  de 640 px va en dos renglones (título y ayuda arriba, los íconos de vista abajo); *Specs* trae la regla.
- *Screens / Parts / Login* pasa a cubrir Login y Forgot password con la misma estructura: el panel de color sólo desde
  1024 px (Forgot password lo tenía siempre). Playground con la pantalla en *Controls*, States con las dos en cada
  dispositivo y Specs con anchos y tokens. Los tres widgets del panel siguen como historias.
- *Tables*: en celular la tabla scrollea de costado con el ⋮ fijo; no se arma como lista (#307 → #311).
- Figma: nada que cambiar. *Screens & Flows* documenta escritorio (1512 px) y los dos cambios son de celular y tablet; en el
  Design System no hay componente afectado.

## Switches en dos formas y tablas en el celular (2026-12-02)

Julián: "documentá en Storybook" lo de #310 (switches; regla en `design-reference/figma/README.md`, "Switches") y #311
(las tablas vuelven al scroll de costado en el celular).

- *Components / Forms and input / Switch*: pasa a la estructura de Buttons. La descripción suma **Dónde va** (formulario:
  rótulo arriba y Yes / No; el resto: rótulo a la izquierda o switch al borde de la fila, sin Yes / No; tabla: columna al
  final). Playground con el control `forma` (form / inline / row); Parts, States (Off, On, Disabled, Invalid) y Specs con
  **Placement** (las tres formas con `Toggle`), el Don't de "[switch] Yes Is clinical practitioner" y las medidas leídas.
  Se van las stories sueltas Default e Invalid (Invalid queda en States).
- *Modules / Settings / Card and Toggle*: Playground con `inline`; Parts, States (forma de formulario e inline) y Specs con
  Placement y `SpecsMedidas`.
- *Patterns / Tables*: la regla del celular decía "la primera columna queda fija"; lo fijo es el ⋮. Suma la regla del
  switch en tablas, la sección **En el celular** (la tabla estándar a 340 px, en vivo) y un Do / Don't (scroll de costado
  vs. lista de #307).

## Botoneras ⋮: las stories que quedaban con los menús viejos (2026-12-02, #303)

*RowActionsMenu* y *Dashboard rows* ya se rehicieron en #308. Quedaban páginas que mostraban o probaban los menús de antes
de la guía de botoneras (README de figma, *botoneras por entidad y estado*):

- *Modules / Clinical / Dental / FindingActionsMenu*: rehecha con la botonera de Condition (`accionesCondicion`):
  Playground con estado, *Completed procedure* y *Without encounter*; Parts por bloque; States y una story por cada uno
  (Open, Monitoring, In treatment, Treated blocked con el tooltip, Closed, Disabled without encounter); Specs con los bloques y el
  rojo sólo en Delete. Se fueron *View full record*, "Mark As" y *Start Treatment*.
- *Modules / Clinical / ExamLayout*: sale *Finding record open* (abría *View full record* desde el ⋮, que ya no existe) y
  su bloque de Specs; entra *Finding menu open*. La descripción dice que el registro completo se abre desde View Problem
  List.
- *Modules / Settings / HoursAppointmentsDialog*: *Edit │ No-show · Cancel*; los `play` buscaban *Mark as No Show* y
  *Cancel appointment*.
- *Modules / Clinical / LabOrderPanel*: el ⋮ es la botonera de Lab order (Edit │ Request… │ Reject · Cancel │ Delete);
  *Row menu* y *Canceled* buscaban *Cancel order* en una fila de James Cartes, que ya no existen: abren la primera orden
  de Olivos Laboratory (Pending) y *Canceled* confirma antes del aviso. Sale *No results* (el panel ya no tiene buscador)
  y *Filter* busca *Filter lab orders*; el pie filtrado dice "Showing 1 to 2 of 2 results" (sin "filtered from").
- *Problem list* (`RowMenu` esperaba *Start monitoring*), *End encounter* (el ⋮ sin encabezados), *TreatmentPlanSection*
  (sin *Generate consent*) y *Waiting room* (el ⋮ de tarea empieza en *Edit*, ya no *Options*): textos y `play` al día.
- `play` rotos de antes, encontrados al recorrer estas páginas: *ExamLayout* (*View Problem List* con mayúsculas; la fila
  abierta ya no dice *View full record*, se espera *Source exam*), *TreatmentPlanSection* (*Rows selected*: la casilla es
  `role="checkbox"`), *TreatmentPlanSection parts* (*Case view collapsed*: "Total amount" sin dos puntos) y *RecordDetail*
  (*More open*: la fecha va como 05/04/2026). Queda uno: *TreatmentPlanSection › Move dialog with error* (New alternative
  case ahora crea el caso directo y pide filas marcadas y encuentro en curso; el diálogo de mover ya no muestra el error).
- **Ítem gris con tooltip (`ItemBloqueado`), corregido en la app:** con el mouse encima el ícono se pintaba negro (el
  `focus:**:` del ítem le daba color a los trazos, que usan `currentColor`), el resalte animado (`ResalteDeMenu`) se
  posaba sobre él y, como el `TooltipTrigger` le cambia el `data-slot`, perdía el espaciado y la letra de los demás ítems.
  Ahora queda gris entero, sin fondo al pasar y alineado (*FindingActionsMenu › Treated blocked*).

## Permisos: Patterns / Permissions y los estados con motivo (2026-12-09, CON-4218, CON-4131, #366)

- **Patterns / Permissions** (`guias/PatternPermissions.stories.tsx`): la regla de `README.md`, "Regla: permisos", como
  página de guía. Reglas (sin dato se permite, apagado y nunca escondido, el motivo es la frase del backend, aviso
  arriba en una ficha o pantalla, nada de avisos mientras carga, el ⋮ pide al abrirse, el contexto también apaga), las
  seis variantes de la guía con dónde están y con qué pieza, ejemplos vivos (New referral, Export CSV, Add Procedure,
  los dos switches de Settings › Ledger, el ⋮ que carga, los tres avisos y Save apagado), la tabla de Locations del
  mock para probarlo y dos Do / Don't.
- *Components / Actions / Buttons*: `motivo` en Controls y la columna *Disabled with reason* en States.
- *Components / Forms and input / Switch*: fila *Disabled with reason* en States (sin permiso y tipo del sistema).
- *Components / Actions / RowActionsMenu*: entidad *Referral (no permission)*, la muestra *Without permission* en States,
  la parte *Loading permissions* y la story *Loading permissions* (`cargar` que no resuelve y un `play` que toca el ⋮,
  para ver el spinner). Con esto `ds:check` deja de marcar `row-actions-menu.tsx: loading`.
- *Components / Overlays / Tooltip*: story *Disabled with reason* con `ConMotivo`, la pieza que comparten Button, Switch
  y Save.
- Lo mismo en cada módulo y pantalla que tocó el #366, para que el estado sin permiso se vea donde se usa (2026-12-09):
  `src/design-system/sede.tsx` (`EnSede`) monta una story en otra Location y vuelve a Abril al salir; como los permisos son
  globales, esas stories van en su propio iframe (`inline: false`). *Modules / Clinical / Lab order, Prescription and Referral*:
  story *Without permission* (Riverside Care: New apagado, ⋮ que carga y apaga, New referral con *Access denied*, Pending con
  *Update permission denied*) y los dos avisos nuevos en States. *Modules / Clinical / ExamLayout*: *Without permission*
  (Add Procedure apagado). *Modules / Dashboard / Waiting room and task menu*: *Task menu · without permission*. *Modules /
  Patients / Form layout*: *Footer · Save disabled with reason*. *Components / Text and data display / Tables*: bloque
  *Loading row permissions* en States (`rowActionsLoad`) y la fila *Row actions* de Specs. *Modules / Ledger / Ledger drawers
  parts*: *Title actions · without permission*. *Screens / Parts / Billing*: *Export CSV · without permission*. *Modules /
  Layout / LocationSelector*: descripción (cambiar de Location vuelve a pedir los permisos). *Screens*: `pantallaEn(ruta, sede)`
  y las variantes *PatientLedgerWithoutPermission*, *PatientLedgerPermissionsError* (fail closed), *BillingWithoutExport*,
  *SettingsMyAccountReadOnly* y *SettingsLedgerOptionsWithoutPermission*.

## View en vez de Edit cuando ya no se puede modificar (2026-12-26)

La regla está en `figma/README.md` (2026-12-26): en Lab order, Prescription y Referral, fuera de *Pending*, *View* (ojo) ocupa
el lugar de *Edit*; abre la misma ficha en sólo lectura, titulada *View …*, con *Back* solo al pie.

- *Components / Actions / RowActionsMenu*: la entidad *Lab order* se separa en *Pending* (Edit) y *Requested* (View y View PDF);
  muestras *Editable record* y *Read-only record* en States; *View* y *View PDF* en *Blocks by label*.
- *Modules / Clinical / Lab order, Prescription and Referral*: story nueva *Edit or View by state*, con los ⋮ abiertos y la tabla
  de todos los estados leída de `accionesDe` y `tituloFicha`; las tres fichas y Parts, con los títulos y el pie nuevos.
- *Modules / Patients / Form layout*: *Footer · Read only* (`FormFooter` sin `onSave`).
- *Foundations / Interaction states*: regla *Lo que ya no se puede modificar dice View*; sale el ejemplo "Edit apagado fuera de
  Pending". *Patterns / Permissions*, *LabOrderPanel* y *Waiting room and task menu*: textos al día.

## La guía de botoneras en Storybook (2026-12-26)

Julián pidió trasladar al sistema el HTML de Abril (*Botoneras de acciones por entidad y estado*).

- **Patterns / Action menus** (`guias/PatternActionMenus.stories.tsx`): reglas, una tabla por entidad (State, Access, Move forward,
  Close, Remove) con su ⋮ real, cómo se nombran y Do / Don't. Los estados seguidos con el mismo menú van en una sola fila. Conserva la
  numeración de la guía.
- **Leído del código:** Procedure (`accionesDe`), Case y Treatment (`accionesCaso`, `accionesTratamiento`, ahora exportadas), Condition
  (`accionesCondicion`), Lab order, Prescription y Referral (`accionesDe` de tareas y `conPdf`, ahora exportada). Appointment, Patient
  overview y Settings se escriben ahí: si cambia su menú en la pantalla, se cambia también en la página.
- *Components / Actions / RowActionsMenu*: el ejemplo *Procedure (Planned)* tenía *Start* y *Fee schedule*, *Duplicate*: no existen en la app.
