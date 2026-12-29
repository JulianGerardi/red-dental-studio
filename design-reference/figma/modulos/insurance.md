<!-- Índice general: design-reference/figma/README.md -->

# Insurance — hallazgos del Figma

**Jira** (funcionamiento de la app; índice en [jira.md](../../jira.md)):

- Epics: CON-1252 [Patient] Patient Insurance Information · CON-1063 [Insurance Plan] Coverage Table · CON-1096
  [Insurance Plan] Predeterminations · CON-1100 [Insurance Plan] Deductibles and Benefits · CON-1109 [Insurance Plan]
  Coordination of Benefits · CON-1130 [Insurance Plan] Payment Table · CON-1113 [Organization] Carrier & Plan ·
  CON-1598 Insurance Estimate · CON-2687 Insurance Continuacion · CON-3283 Seguros 2 · CON-3259 Plan & Subscriptions ·
  CON-57 [Organization] Fee schedule
  ([historias](https://confidetally.atlassian.net/issues?jql=parent%20in%20%28CON-1252%2CCON-1063%2CCON-1096%2CCON-1100%2CCON-1109%2CCON-1130%2CCON-1113%2CCON-1598%2CCON-2687%2CCON-3283%2CCON-3259%2CCON-57%29%20AND%20issuetype%20%21%3D%20Bug%20AND%20status%20%21%3D%20Cancelled%20AND%20%28labels%20is%20EMPTY%20OR%20labels%20%21%3D%20%22design-system%22%29%20ORDER%20BY%20created%20DESC))
- Historias de abril: CON-2941
  ([Jira](https://confidetally.atlassian.net/issues?jql=key%20in%20%28CON-2941%29%20ORDER%20BY%20key%20ASC))

Sección `3817:865128`, 9 frames. **Los nueve se llaman igual**:
"Patiens Plans — Documents (Default)". Las capas de modal, además, se llaman
todas "New Patient Form (With Guardian)", que no tiene nada que ver.

| Nodo | Pantalla | Estado |
|---|---|---|
| `3817:865704` | Insurance (4 planes) | ✅ hecho |
| `3831:897436` | Insurance (Priority a dos renglones, uno Inactive) | ✅ hecho |
| `3847:61696` | New Subscription — Use current patient details | ✅ hecho |
| `3847:78489` | New Subscription — Use a person that already exists | ✅ hecho |
| `3847:69663` | New Subscription — Add a new subscriber | ✅ hecho |
| `3847:82831` | Manage Suscription | ✅ hecho |
| `3847:91274` | Manage Suscription (otro estado) | ✅ hecho |
| `3847:95515` | New Depender | ✅ hecho |
| `3847:87067` | Edit Relationship (reusado de Relationships) | ya existía |

Se llega desde el ítem **Insurance** del panel lateral
(`/patients/:id/insurance`).

## Breadcrumb y título iguales (2026-11-27)

Sin historia de Jira. Regla transversal en `../README.md` (*Regla: breadcrumb y título van de la mano*). El título pasa de *Insurance plans* a **Insurance**, como el menú del paciente y el rastro.

## La pantalla

Breadcrumb **Patients › Search Patients › Documents ›**, título
**"Patients Plans"** y a la derecha el switch **"Show plan history"**.

Tabla con grip de arrastre y columnas Order · Carrier · Plan · Subscriber ·
Relation · Coverage Period · Priority Period · Status. Order, Relation y Status
son pills outline: azul, gris y verde/rojo (*Inactive*, gris en la app desde el 2026-12-29). En el segundo frame la celda de
Priority Period trae dos renglones (Primary … / Secondary …).

Debajo, dos cards:

- **Subscription Information** — buscador "Search for an existing
  subscription\*", el link **Add New Subscription**, la suscripción elegida
  como lista de pares icono/etiqueta/valor, y el botón **Manage Subscription**.
- **Patient Information** — Relationship to Subscriber\*, una caja de sólo
  lectura, Cordination Order\*, dos checkboxes, Coverage Start\* | Coverage
  End, Eligibility\* | Verification Date, Notes y Cancel/Save.

## Anomalías 60 a 66

60. **Nueve frames con el mismo nombre**, "Patiens Plans — Documents
    (Default)", con "Patiens" mal escrito. Las capas de modal se llaman todas
    "New Patient Form (With Guardian)".
61. **El breadcrumb termina en "Documents"**, en azul, en una pantalla de
    Insurance.
62. **"Cordination Order" sin la segunda o**, dos veces en la card de Patient
    Information. En el modal New Depender el mismo campo está bien escrito,
    "Coordination Order".
63. **La caja de sólo lectura repite el rótulo del select que tiene abajo**:
    "Cordination Order / Primary" y, pegado, el select "Cordination Order\*".
64. **"Manage Suscription"** sin la b en el título del modal, mientras el botón
    que lo abre dice "Manage Subscription".
65. **"New Depender" y "Dependers"** en vez de Dependent/Dependents, y
    **"Subcriber ID"** sin la s en los tres modales.
66. **"Showing 8 of 8 insurances"** con cuatro filas a la vista, y el
    placeholder **"Loremp"** en los tres campos de nombre del nuevo suscriptor.

Todo se replica tal cual.

## Colores, muestreados del frame

Las pills llevan **fondo tintado**, como el resto del sistema:

| Pill | Fondo | Texto |
|---|---|---|
| Primary · Self | `#f0f5ff` | `#174596` |
| Child · Active | `#f0fcf5` | `#1a804d` |
| Spouse | `#f5f5f5` | `#595959` |
| Inactive | `#fff2f2` | `#b22626` |

La caja de sólo lectura de Cordination Order va en `#eff4ff`, no en el
`#e8ecf7` de los chips de conteo.

## Decisiones propias

- **El switch "Show plan history" suma los planes vencidos**, no filtra por
  estado: el segundo frame muestra una fila `Inactive` con el switch apagado,
  así que esconder los inactivos contradecía el diseño. Sin historial se ven
  los 4 planes de los frames; con historial se agregan 2 vencidos.
- **El grip de las filas reordena de verdad** arrastrando, con toast. El frame
  lo dibuja pero no dice qué hace.
- **La columna Priority Period siempre nombra el orden.** En el primer frame
  las filas de Lucas Johnson traen el rango pelado ("01/12/2025 - Present") y
  las de Robert el desglose "Primary … / Secondary …". Con las dos formas
  conviviendo no se entiende a qué corresponde la fecha, así que todas las
  filas dicen el orden. Los planes del historial cierran el rango con fecha
  real, sin "Present".
- **New Depender se abre desde "Add New" de Manage Suscription** y al cerrarse
  vuelve a ese modal. El frame lo muestra suelto sobre la página, sin indicar
  desde dónde se entra.

## New Subscription y New Depender: campos de a dos (2026-10-10)

Regla de Julián (2026-10-10, sobre una captura de Post payment con campos de anchos distintos): en los drawers los
campos van de a dos y del mismo ancho, y vale para todo. Está en *Components / UI / Drawer → Specs → Fields* y se
controla con `npm run ds:campos`.

1. New Subscriber: Name | Middle Name, Last Name | Birthday y Email (antes tres nombres por fila).
2. Subscription Information: Plan name entra en la grilla al lado de Subscriber ID y Carrier name.
3. New Depender: Coordination Order al lado de Carrier name y las cuatro fechas en una sola grilla.

## Select Subscriber y Dependent Patient pasan a `PersonSearchField` (2026-10-20)

Mismo pedido que `relationships.md` (2026-10-20): buscar una persona, igual en toda la app. Estos dos ya mostraban la
card de `PersonaSeleccionada` (avatar, DOB, email, borde azul) debajo del buscador, pero armada a mano con dos piezas
sueltas y dos bugs de paso: **Select Subscriber** (New Subscription) tenía el `SearchField` con el rótulo "Plan name"
pegado -copiado de otro campo- y la card de `PersonaSeleccionada` se mostraba siempre con `DIRECTORIO[0]` (Michael
Miller) aunque no se hubiera elegido a nadie todavía. Con `PersonSearchField` las dos cosas quedan resueltas de taquito:
el rótulo pasa a "Select person" y la card sólo aparece cuando `d.persona` matchea un nombre de verdad.

`ManageSubscriptionModal` no cambia: su `PersonaSeleccionada` con `DIRECTORIO[0]` es un display fijo (el suscriptor y
los dependientes ya cargados de esa suscripción, con lápiz para editar, no un buscador), y su propio bug de mostrar
siempre el mismo nombre hardcodeado es otro tema, no el de esta tanda.

## El alto queda igual al de Treatments, Ledger y Documents (2026-10-30)

Julián, con una grabación de pantalla: Insurance había quedado desactualizada respecto del alto que ya tienen las
otras pantallas del paciente -scrolleaba la página entera, con el menú del paciente yéndose junto con el contenido-,
a diferencia de Treatments, Ledger y Documents, que desde el 2026-10-25 llenan el alto que deja el menú y scrollean
adentro (ver patient-dashboard.md, misma fecha).

- La tabla de planes (`Patients Plans`) y los dos paneles de abajo (Subscription Information, Patient Information)
  pasan a compartir un mismo bloque que llena el alto que deja el menú y scrollea adentro, con el mismo truco de
  Treatments: `lg:relative lg:flex-1` por fuera, `lg:absolute lg:inset-0 overflow-y-auto` por dentro -así el bloque
  no entra en el cálculo del alto de la fila, que lo manda el menú-, y el degradé de abajo avisando que sigue.
- El wrapper del contenido (`<div className="min-w-0 flex-1">`) no tenía `flex flex-col`: sin eso los hijos no podían
  participar del `flex-1`. Era la pieza que faltaba para que Insurance se comportara como el resto.
- Verificado con Playwright a 1519×829: `document.documentElement.scrollHeight` da exactamente lo mismo en Insurance
  que en Treatments, Ledger y Documents (1101px); antes era mayor porque el bloque entero empujaba la página.
- `tests/patient-dashboard.e2e.ts` suma un test: la región de scroll existe y, al scrollear adentro, el menú del
  paciente (el link "Treatments") sigue visible.

Julián, de paso: **"Manage Subscription" baja al piso de su card** (`mt-auto` en vez de `mt-5`) para quedar a la misma
altura que Cancel/Save de Patient Information -la card de Subscription Information es más corta y el grid las estira
igual, así que sin eso el botón quedaba más arriba-. Verificado con Playwright: los dos botones comparten la misma
coordenada `y`.

## CON-3282 · CON-3284 — Buscar, borrar y crear suscripciones como red.dev (2026-11-06)

Julián, con una grabación de red.dev (`/patients/:id/insurance`): a la card de Subscription Information le faltaba
comportarse como allá. Reglas de Jira: CON-3282 (Delete Suscription) y CON-3284 (New Suscription).

- **Buscador de suscripciones** (Julián, mismo día: "como los otros que tenemos en la aplicación, con más data"): es
  `PersonSearchField`, el buscador de personas de toda la app. Cada resultado es una card con avatar, el suscriptor y
  tres líneas —Subscription (número), Carrier y Plan— y se busca en los cuatro datos. La elegida queda en la card azul
  con su ✕. Para eso `PersonSearchField` suma dos props opcionales: `nombre` (qué nombre mostrar cuando la clave es
  "Nombre - ID", porque un suscriptor puede tener varias suscripciones) y `texto` (dónde buscar). Placeholder "Search by
  name or ID" y "Subscription not found." sin coincidencias. Mock `SUSCRIPCIONES` en `data/insurance.ts`.
- `SearchField` suma `emptyText` y `clearable`, que usan Carrier Name y Plan Name en New Subscription.
- **Card sin elegir**: "Select a subscription" y guiones en cada dato; **Manage Subscription deshabilitado** y sin
  tacho. Elegida: el nombre del plan con su pill de estado, los datos y un instante de carga (skeleton en Carrier, Plan
  y Dependents) como red.dev. Manage Subscription ahora muestra la suscripción elegida.
- **Borrar** (tacho rojo al lado de Manage): con patient insurances que la usan (`enUso`), toast de error "Failed to
  delete subscription / This subscription cannot be deleted because it has dependent patient insurance records." Si
  está libre, `ConfirmDialog` danger con los textos de red.dev y Confirm.
  **Diferencia con red.dev, a propósito:** red.dev pregunta primero y falla después; CON-3282 (paso 3 del flujo) dice
  que la confirmación sólo aparece si se puede borrar. Seguimos a Jira: no se pregunta algo que va a fallar.
- **Coordination Order se calcula**: el primer orden (Primary, Secondary, Tertiary) que ningún plan activo del
  paciente ocupa; con los tres ocupados, el último. Se fue el select duplicado (anomalías 62 y 63) y el rótulo pasa a
  "Coordination Order", bien escrito, como red.dev.
- **Assignment of Benefits y Release of Information** de a dos y destildados al abrir (antes arrancaban tildados).
- **Save de Patient Information** pide además la suscripción, suma el plan a la tabla con el orden calculado y limpia
  el formulario. Cancel también limpia la suscripción elegida.
- **New Subscription, paso Subscription** (CON-3284): Carrier Name\*, Plan Name\* (deshabilitado hasta elegir carrier,
  con los planes de ese carrier, "Carrier not found." / "Plan not found."), Subscriber ID\*, Coverage Start\* y
  Coverage End. Se fue Notes (no está en Jira ni en red.dev) y "Approx Start/End Date" pasa a Coverage Start/End.
  Validaciones: aviso "Uncompleted fields" arriba en el paso que falta (Alert, como Carriers), inicio no futuro, fin no
  antes del inicio, y no se puede duplicar suscriptor + plan ("Duplicate subscription" con el texto de Jira). En el paso
  Subscriber, "Use a person that already exists" pide elegir a alguien. Al guardar, toast "The subscription has been
  successfully created." y la nueva queda elegida en la card.

Anomalías de red.dev que **no** se copian:

67. Los errores de campo dicen "String must contain at least 1 character(s)" (el mensaje crudo del validador). Acá:
    "This field is required.", como el resto de la app.
68. El toast de Jira dice "The suscription has been successfully created." Acá, "subscription".

Propuesta para validar: la card de la elegida ya muestra suscriptor, número, carrier y plan, y la lista de datos de
abajo los repite (la lista viene del Figma y de red.dev). Se podría dejar en la lista sólo Coverage Period, Dependents
y el estado. No se tocó: espera su ok.

Para validar con Julián: CON-3284 también dice que **Coverage End no puede ser futura**, pero un plan suele terminar
más adelante (12/31 del año), así que no se aplicó hasta confirmarlo. La fila de la tabla en red.dev trae un menú ⋮ que
el video no abre: queda fuera de esta tanda.

## CON-3284 — Los resultados del buscador de suscripciones, en filas (2026-11-10)

Julián, con una grabación: los resultados quedaban "todo muy junto" y con mucho espacio libre al costado. Cada card
apilaba cuatro renglones (nombre, Subscription, Carrier, Plan) en una columna angosta a la izquierda: alta, con el
ancho sin usar y difícil de comparar de una fila a otra.

- Cada resultado pasa a ser una **fila de tabla**: avatar, nombre e **ID** a la izquierda, y **Carrier** y **Plan**
  en columnas (rótulo chico arriba, valor abajo) alineadas entre todas las filas. De cuatro renglones baja a dos.
- La card de la suscripción elegida usa el mismo formato.
- La grilla depende del **ancho de la card** (container query `@sm`), no del de la pantalla: en el celular Carrier y
  Plan bajan debajo del nombre, con el avatar arriba. Un valor largo ("Dental Dental Of California") usa hasta dos
  renglones en vez de cortarse.
- "Subscription:" pasa a "**ID:**", la misma palabra del placeholder ("Search by name or ID"). Con "Subscription:" el
  número no entraba en la columna y se partía.
- `PersonSearchField` suma `columnas` (opcional). Sin esa prop se ve como siempre (New Patient, New Appointment,
  Relationships).

## CON-3284 — El buscador de suscripciones con chips (2026-11-10, tercera vuelta)

Dos intentos el mismo día que Julián no aprobó: (1) Carrier y Plan en columnas con rótulo arriba, ID debajo del
nombre; (2) todo en una línea con encabezado de columnas y el desplegable ensanchado sobre Patient Information (en
media pantalla no entraba y se cortaba casi todo). Se le mostraron tres variantes armadas en la app real —A dos
líneas, B una línea corrida, C chips— y **eligió C**.

- Cada resultado: avatar, **nombre · ID** (el ID en gris al lado del nombre) y abajo **Carrier y Plan como chips**:
  carrier neutro (gris), plan celeste, así el plan —lo que más distingue dos suscripciones del mismo suscriptor— se
  destaca. La card elegida, igual.
- Entra en el ancho del campo: sin encabezado ni desplegable ensanchado. En el celular los chips bajan solos.
- Los chips llevan el rótulo para lector de pantalla ("Carrier: …") y tooltip con el texto completo.
- `ui/chip` suma `tone` (`blue` de siempre, `neutral`) y `title`. `PersonSearchField` cambia `columnas`/
  `columnaNombre` por `subtitulo` (texto al lado del nombre) y `chips` (`{ label, value, tone }[]`).

## CON-4138 · "Insurance Plans" y ayuda en Coverage Period y Priority Period (2026-11-12)

Al comparar Insurance con red.dev para CON-4138, dos cosas de red.dev están bien y se suman acá:

- **Título "Insurance Plans".** El frame decía "Patients Plans" (se había copiado tal cual); red.dev dice "Insurance
  Plans".
- **ⓘ en Coverage Period y Priority Period**, con el mismo texto que red.dev: "The dates during which this insurance
  coverage is active for the patient." y "The dates during which this plan has held its current coordination
  priority.". Es el `InfoTip` del sistema (card con título y texto, abre con mouse, dedo o teclado). Para ponerlo,
  `DataTableColumn` (`ui/data-table`) suma `headerInfo`: el texto de la explicación; sin él la columna queda igual.

## El Subscriber de la tabla es un link (2026-11-20)

Julián: en la app real el nombre del subscriber es un hipervínculo, así que va con el diseño de links de tabla
(`TABLA_LINK`: semibold azul, subrayado al pasar). Lleva a Relationships del paciente, donde están las personas
vinculadas; si el destino real es otro (la ficha del subscriber), se cambia el `to`.

## Tablas estandarizadas v2 (2026-11-24)

Pie, alineación, fechas y avatar con las reglas comunes de todas las tablas: ver `design-reference/figma/README.md`
(*Tablas estandarizadas v2*, 2026-11-24).

## Show plan history: el rótulo primero (2026-12-01)

El switch de la fila del título pasa a *Show plan history* y después el switch, como toda opción suelta (README, *Los
switches, en dos formas*). Sigue en la fila del título: la pantalla no tiene acción principal y es una opción de vista.

## Tablet: el orden de los planes se cambia desde el ⋮ (2026-12-11)

Recorrido de tablet con Julián ("pensá siempre que esto está pensado para la tablet"). La manija de la tabla usa el
arrastre nativo del navegador y las flechas del teclado: con el dedo no hay flechas y, probado con toque emulado a 820,
el arrastre no mueve la fila; además la manija mide 20 × 16 px. Sin esto, en tablet no se podía cambiar la coordinación.

- Con puntero táctil (`pointer: coarse`) `DataTable reorder` no dibuja la manija: suma la columna *Actions* con el ⋮
  estándar (`RowActionsMenu`) y dos ítems, **Move up** y **Move down**. El que no corresponde queda deshabilitado (la
  primera fila no sube; la última vigente no baja). Si la tabla ya tiene `rowActions`, los dos ítems van al final, tras
  una línea.
- Los planes del historial (*Show plan history*) siguen fijos: su fila no lleva ⋮.
- Con mouse nada cambia: manija, arrastre y ↑ ↓.
- Piezas: las del menú ⋮ de toda la app; nada nuevo. El aviso *Plan order updated.* es el mismo.

**No se pudo probar en un iPad real** (esta Mac no tiene Xcode completo para el simulador): queda verificado con toque
emulado en Chromium. **A validar:** si recepción busca el orden en el ⋮ o espera arrastrar.

## La tabla, alineada como las demás (2026-12-11)

Sin historia de Jira: pedido de Julián ("alineá la tabla de Insurance a como tenemos por default las tablas; el pie no
está alineado"). Es alineación, así que manda el design system y no lleva comparativo de red.dev. Tres diferencias con
el resto de las tablas (medidas contra Patients, Documents y Claims):

1. **Pie.** "Showing 1 to 4 of 4 results" arrancaba en el padding de la caja y la primera columna 32 px más adentro,
   por la manija de reordenar. En `DataTable`, con `reorder` el pie suma ese hueco (`pl-12`): encabezado, celdas y pie
   arrancan en la misma línea, como en toda tabla. Insurance es la única con `reorder`.
2. **Filas parejas.** *Coverage period* y cada renglón de *Priority period* no se parten (`whitespace-nowrap`): antes
   "Primary 01/12/2025 - Present" bajaba a dos líneas y las filas con dos prioridades medían 83 px contra 56 del resto.
   Los anchos mínimos pasan a ser los del contenido (la tabla pedía 1066 px y a 1440 se pasaba 4 px de su caja; ahora
   pide 1008 y entra desde ~1380).
3. **Caja.** En escritorio la tabla y las dos cards quedaban 4 px adentro del título y del switch (el `p-1` del bloque
   con scroll, que deja lugar al foco). El bloque ahora sale 4 px (`lg:-inset-1`) y todo comparte borde.

4. **Paginador siempre a la vista.** Julián: el pie tiene que llevar las flechas y la página en azul, como las tablas
   con más de una página. Con 4 planes hay una sola y el paginador se escondía. Pasa a todas las tablas (Julián,
   "pasalo a todas"): ver README, *Paginador siempre a la vista* (2026-12-11).

Pendiente de decidir: entre 1024 y ~1380 px la tabla sigue scrolleando de costado dentro de su caja (como Claims) y
*Status* queda a la derecha del scroll. Si molesta en iPad horizontal, la salida es subir el corte de `hideOnTablet`.
