# Settings → Accounts

**Jira** (funcionamiento de la app; índice en [jira.md](../../jira.md)):

- Epics: CON-895 Accounts
  ([historias](https://confidetally.atlassian.net/issues?jql=parent%20in%20%28CON-895%29%20AND%20issuetype%20%21%3D%20Bug%20AND%20status%20%21%3D%20Cancelled%20AND%20%28labels%20is%20EMPTY%20OR%20labels%20%21%3D%20%22design-system%22%29%20ORDER%20BY%20created%20DESC))

Pantalla nueva (2026-09-09), armada desde una captura que pasó Julián de la
plataforma real. No hay frame de Figma para esta.

## Breadcrumb y título iguales (2026-11-27)

Sin historia de Jira. Regla transversal en `../README.md` (*Regla: breadcrumb y título van de la mano*). El título pasa de *Edit account* (el del sitio real) a **Account**, como el menú y el rastro.

## Header normalizado

Pedido explícito: *"normalicemos el header de arriba que contiene el título,
el search y el botón; el diseño que está hoy está bien, sólo cambiar la
disposición — por ejemplo el botón está alineado al título"*.

Antes cada pantalla de Settings armaba su encabezado a mano y el botón
principal caía **en la fila del buscador**, empujado con `ml-auto`. Ahora hay
un `SettingsPageHeader` compartido:

```
[Título + bajada]                         [Acción principal]
[Buscador · filtros]
```

Aplicado a las tres que lo tienen: **Accounts**, **Locations** y
**Employees**. El "N selected" de Employees se queda en la fila de abajo -es
un estado del listado, no una acción de la pantalla-.

## La tabla

Once columnas: Name · Plan · Subscription · Expires on · Subscription Status
· Locations · Employees · Licenses · Owners · Status · Actions. Status usa
tres pastillas -Active verde, Draft gris, Pending ámbar-, con los mismos
tonos que ya usa el resto de la app.

Al pie, "Showing 1 to 10 of 46 results", el selector de filas y la paginación
-el mismo componente `Pagination` del Ledger, no uno nuevo-.

## Anomalías de la captura

1. **"Mostrar:"** en castellano en una pantalla íntegramente en inglés. Se
   replica tal cual.
2. **Botón "Search"** al lado del campo, aunque el filtrado ya corre mientras
   se tipea. Se replica; sirve para volver a la primera página.
3. **Datos con guion largo** en Plan, Owners y Licenses -cuentas sin plan ni
   dueño-. Se replican así en vez de inventarles un valor.
4. Nombres de cuenta de prueba ("aasdasda", "bla bla bla", "testing betsy").
   Van tal cual: es contenido, no diseño.

## Por qué no se veían las pantallas nuevas (2026-09-09)

Julián reportó "no veo aplicado los cambios" con el código ya publicado.
Dos causas, las dos reales:

1. **Settings no tiene sidebar propio**: su landing (`/settings/general`)
   dibuja una grilla de tarjetas que sale de `SETTINGS_SECTIONS`
   (`data/mock.ts`), **no** de `SETTINGS_NAV` -ese alimenta el menú flotante
   del rail-. Agregar la ruta y el `SETTINGS_NAV` no alcanzaba: sin tarjeta,
   desde la pantalla de Settings no había forma de llegar. Son dos listas
   distintas y hay que tocar las dos.
2. **Había dos ítems casi iguales**, "Account" (placeholder viejo, vacío) y
   "Accounts" (el nuevo). Entrar al que no era daba una pantalla en blanco.
   Queda uno solo, "Accounts", que es como lo llama el Figma; se sacó
   `account` de `SETTINGS_PLACEHOLDERS` y se apuntaron ahí el menú de cuenta
   del header y la tarjeta.

## La estructura de Accounts se lleva a las demás listas (2026-09-09)

Pedido de Julián: *"la estructura que le diste a Accounts overview debe ser
igual para todo lo que tenga esta estructura"*. La estructura es:

- contenedor `w-full overflow-x-auto rounded-lg border` con `min-w-[Npx]`
- cabecera `bg-[#f9f9f9] px-3 py-3 text-[11px] font-semibold` -sin alto fijo
  ni borde inferior-
- filas `border-t px-3 py-3 text-[13px]` -el borde va arriba, así el pie se
  separa solo y no hace falta `last:border-0`-
- pie **adentro** del borde: contador a la izquierda, `Pagination` a la derecha

Aplicada a **Locations**, **Employees**, **Insurance** y **Documents**, que
tenían cabecera `h-12 ... border-b ... px-4 text-xs`, filas con `border-b` +
`last:border-0`, y pies de `h-[52px] px-4` sin borde.

Dos cosas que aparecieron al hacerlo:

1. **Insurance y Documents tenían la paginación dibujada**: botones con los
   glifos `‹ 1 2 3 ›` **sin `onClick`**, puramente decorativos. Documents
   pasa a paginar de verdad con el componente compartido (8 por página);
   Insurance muestra todas sus filas, así que ahí `Pagination` no dibuja nada
   -mejor eso que un control muerto-.
2. Los contadores decían cosas que no eran: "Showing 3 of 15 referrals" en la
   tabla de documentos y "8 of 8 insurances" con cuatro filas. Se dejan
   anotados como anomalía del Figma pero el número ahora cuenta lo que hay en
   pantalla.

## El botón "Search" se saca (2026-09-09)

Estaba replicado del diseño pero Julián lo marcó como redundante: el filtrado
ya corre mientras se tipea, así que el botón no hacía nada que el campo no
hiciera solo. Queda el campo.

## El botón "Search" vuelve, y a más pantallas (2026-09-12)

Julián pidió que el botón volviera "al lado del search para los inputs de
search que están al inicio de las tablas", nombrando **Patient, Accounts,
Locations, Employee, Ledger**. Vuelve como `SearchButton`
(`src/components/ui/search-button.tsx`), compartido entre las cinco: en
Accounts y en el buscador de Transactions del Ledger de paciente repite el
`onClick={() => setPagina(1)}` original; en Locations, Employees y Patients
-que no paginan- hace foco en el campo en vez de no hacer nada.

## New Account y Manage licenses, como drawers (2026-10-06)

- **New Account** (antes un toast "coming soon"): `NewAccountDrawer`, lg, con los pasos de las pestañas de Edit
  Account: **Information** (General y Contact), **Address** y **Owner** (con "Copy contact / address from account",
  tildadas por defecto). La cuenta nueva entra primera, en **Draft**, sin plan ni licencias.
- **Manage licenses** (antes un toast): `ManageLicensesDrawer`, md, un paso: plan, suscripción, vencimiento y en uso;
  el total no puede bajar de las licencias en uso; sin plan avisa y Save queda deshabilitado.
- **Edit account** lleva a la cuenta (`/settings/accounts/:id`), como en Confidentally 2.0.
- Títulos: Settings usa `PageTitle` (20px Semibold) y la bajada de 12px, como el resto de las pantallas.

## Cards con sombra, sin borde (2026-10-06)

Julián pidió que en toda la app las cards generales lleven la sombra de los paneles del Dashboard en vez de stroke.
En Settings: las cards de la home (con el mouse encima, un anillo azul en vez del borde), las secciones de las fichas (Account, Location, Employee) con la Card de Settings y las páginas en construcción. Las cards de adentro siguen con borde fino y sombra suave (`InnerCard`). Ver *Elements / Cards*.

## New Account: campos de a dos (2026-10-10)

Regla de Julián (2026-10-10, sobre una captura de Post payment con campos de anchos distintos): en los drawers los
campos van de a dos y del mismo ancho, y vale para todo. Está en *Components / UI / Drawer → Specs → Fields* y se
controla con `npm run ds:campos`. Name, Website, Time Zone y el Email del dueño entran en la grilla de su sección
(antes iban de ancho entero
entre campos de media columna).

## Tablas de Settings: a la ficha sólo por el ⋮, menús con ícono y *Edit* (2026-11-18)

Sin historia de Jira: devolución de diseño de Julián sobre Locations, Employees y Accounts.

1. **Una sola forma de entrar a la ficha**: el ⋮ → *Edit*. El nombre de la fila deja de ser link (Locations y Accounts:
   `TextCell`; Employees: `PersonCell` sin `to`, que ahora dibuja texto y no un botón vacío). Antes había dos caminos al
   mismo lugar.
2. **Menús alineados** con el de Patients (*Overview* / *Edit*): todos los ítems llevan ícono a la izquierda y nombre
   corto, sin repetir la entidad de la fila.
   - Locations: *Edit* (lápiz), *Delete* (tacho).
   - Employees: *Edit* (lápiz), *Delete* (tacho, antes el ícono de prohibido), *Suspend*, *Terminate*, *Disable*
     (prohibido) y *Remove Provider Role* (persona con menos, antes otro tacho).
   - Accounts: *Edit* (lápiz), *Manage Licenses* (llave), *Suspend* (prohibido). Antes no tenían íconos.

**A validar:** que recepción y administración no extrañen el clic en el nombre (es el patrón de Patients, que sí lo
conserva). Si lo extrañan, la salida es la fila entera clickeable, no volver al link.

## Subscription Summary con la card de métricas de la app (2026-11-19)

Pedido de Julián al alinear el Ledger (ledger.md, CON-4142): las métricas tienen un solo diseño. Las cuatro de Edit
Account › Subscription (Current Plan, Licenses, Expired on, Status) estaban armadas a mano, con borde y el ícono de
tarjeta sólo en la primera; pasan a `ui/stat-card` (`StatCard`), la de Billing y el Ledger: card sin borde, rótulo en mayúsculas,
valor en negro y bajada. Mismos textos y datos; 2 + 2 en angosto, cuatro en fila desde `lg`.

## Overview de Settings y títulos sin bajada (2026-11-19)

1. El overview de Settings queda con las cards de red.dev (captura de Julián): Account, Locations, Employees, Roles,
   Consents, Billing, Ledger y Preferences. Salen Parameters, Libraries, Patient Portal y Security, y entra Consents. La
   primera dice **Account**, como la captura, y sigue llevando a la lista de cuentas. El menú de Settings del rail no se
   tocó: todavía lista las cuatro que salieron (a definir).
2. **Ninguna pantalla lleva bajada debajo del título.** `SettingsPageHeader` deja de aceptar `bajada` (Accounts,
   Locations, Employees, Consents, Ledger options, Fee Schedules, Carriers, Coverage Table, Insurance Plan, Documents) y
   salen las escritas a mano en Settings, Edit Account, Location y Employee, Help y Notifications. Quedan los textos de
   Login y de las páginas vacías (son tarjetas, no títulos de pantalla) y la página de mails para el backend.
3. El menú de Settings del rail también saca Parameters, Libraries, Patient Portal y Security, y sus rutas
   (Julián, mismo día). Quedan como "Coming soon" Roles y Preferences.

## Subscription con los tamaños del Ledger y Billing (2026-11-20)

Julián: la pestaña Subscription de Edit Account no estaba alineada en tamaños con el Ledger y Billing. Medido a 1440px:

- **Las cards ya eran iguales** (`ui/stat-card`): rótulo de 11px en mayúsculas, valor de 20px en azul, padding de 12px y
  12px entre cards. Se ven más grandes porque son cuatro a todo el ancho (315px), sin la columna de Find Patient ni la
  ficha del paciente al lado; en Billing y el Ledger miden 252–259px.
- **Los títulos de sección eran los distintos:** *Subscription Summary* y *Subscription History* estaban en 16px. Pasan a
  15px bold, como *Recent Billing Activity* de Billing.
- **Pestañas y pie, en todo Settings** (Julián: "hacelo"):
  - Las pestañas de las pantallas de edición pasan a `Tabs size="sm"` (28px), como el Ledger y Billing: Account,
    Location, Employee, Carriers e Insurance Plan (Ledger options ya no tiene pestañas: pasaron al Filter, settings-ledger.md).
  - `FormFooter` (Cancel / Save) pasa a 32px en una pantalla, como los botones de acción del Ledger. Vale también para
    Edit Patient e Insurance del paciente, que lo comparten.
  - Adentro de un drawer el pie sigue en 36px, como `DrawerActions`: lo fija `ModalShell`.

## Un solo diseño de filtro, el de Accounts (2026-11-20)

Sin historia en Jira: es un pedido de diseño de Julián (*"que los filtros de accounts tengan el mismo diseño para todos
los filtros"*). Accounts es la referencia: **buscador → Search → Filter** (`ui/filter-menu`, md de 36 px).

1. **Buscador único:** Accounts, Locations, Employees, Ledger Options y Patients escribían el campo a mano (Accounts en
   300 px, Patients en 32 px de alto); ahora usan `settings/SettingsSearch` (36 px, hasta 320 px, con su Search), el de
   Carriers, Fee Schedules y Documents. `SettingsSearch` suma `tour` para el ancla del tour de Patients.
2. **Sin pestañas ni selects para filtrar:** Ledger Options (select de lista + pestañas de tipo), Billing (pestañas All
   / Payments / Adjustments / Today) y Consents (pestañas Active / Inactive / System / All) pasan al menú Filter. Mismas
   opciones y textos; cada una con su cantidad. Ver el `.md` de cada módulo.
3. **Sin puntos de color en ningún filtro** (Julián, mismo día): el estado se lee por el nombre, y el color queda para la
   pill de la fila. `FilterOption` ya no acepta `tone`; salen de Accounts, Consents, Fee Schedules, Problem List y Lab
   Orders. Las categorías de Workflows siguen con su ícono.
4. **Quedan como están, a propósito:** las pestañas que cambian de vista y no filtran (Inbox / Unread en Notifications,
   Problem List / Procedures, Patient / Guarantor View), el `DateFilter` de fechas (Notifications, Dashboard) y el Filter
   chico (`sm`, 28 px) en los encabezados de cards y paneles (Dashboard, Workflows, Billing), que es el mismo menú.

**A validar con usuarios:** que en Ledger Options se note qué lista se está viendo con la elección adentro del Filter
(la pista es el encabezado de la tabla); y que en Billing nadie extrañe ver los cuatro tipos a la vista.

## Una clínica ve sólo su cuenta: Account abre Edit Account (2026-11-20)

Julián, con un video de la app real: *"Lo de accounts overview está mal: sólo se puede ver la info de una sola"* cuenta.
En la app real Settings › Account abre directo **Edit Account** (Information / Subscription / Owner) con el rastro
Settings › Account. Cambios: el ítem del menú y la card del overview dicen **Account** y van a `/settings/account`; esa
pantalla tiene breadcrumb; `/settings/accounts` y `/settings/accounts/:id` redirigen a `/settings/account`.
`SettingsAccounts` (la lista) queda sin ruta en `Accounts.tsx`, que sigue exportando los datos y lo que usan
NewAccountDrawer y ManageLicensesDrawer. El flujo de Figma `scripts/figma/flujos/settings-accounts.mjs` todavía captura
la lista: actualizarlo al documentar.

## Subscription summary con las métricas v3 (2026-11-24)

Las cuatro cards pasan a la estructura v3 con el estilo de la app (`ui/stat-card`, detalle en billing.md, 2026-11-24):
ícono por métrica y las bajadas pasan al ⓘ. Copy de la v3: *Expired on* → **Expires on** y Licenses en
**"3 / 170 used"** (en uso = empleados de la cuenta, sobre el total); el ⓘ dice cuántas quedan. Una cuenta sin plan
muestra "—". La tabla Subscription history sigue con *Expired on* y "3 Used / 167 Total", como el Figma. Una por fila en
celular, de a dos desde 640px y cuatro desde 1280px.

## Tablas estandarizadas v2 (2026-11-24)

Pie, alineación, fechas y avatar con las reglas comunes de todas las tablas: ver `design-reference/figma/README.md`
(*Tablas estandarizadas v2*, 2026-11-24).

## Subscription history sin el hueco de Plan (2026-11-25)

Sin historia en Jira: pedido de Julián ("la tabla quedó muy larga, la parte de Plan con mucho espacio"). La tabla estaba
armada a mano con *Plan* en `flex-1` y las otras cuatro columnas fijas y angostas: a 1440 px Plan se llevaba ~800 px y el
resto quedaba amontonado a la derecha. Pasa a `ui/data-table` sin anchos fijos, así las cinco columnas (Plan, Status,
Expired on, License, Created at) se reparten el ancho, con el encabezado y el pie de todas las tablas. Mismos datos y
textos; la cuenta sin historial usa el vacío de la tabla (*No billing history*).

### Sin Cancel / Save en Subscription (2026-11-25)

Julián: el pie debajo de la tabla no estaba alineado con el resto. Subscription es de lectura: el *Cancel / Save* que
quedaba suelto debajo de la tabla se va en esa pestaña, como en la pestaña Billing de un empleado. Sigue en Information y
Owner.

## Account de sólo lectura sin permiso (2026-12-09)

**CON-4218.** Regla en README, "Regla: permisos" (variante E2). Sin `update.account` (Bayside Dental y Riverside Care):
aviso *Read-only access* arriba, Information y Owner apagados en un `fieldset` y Save con el motivo. Subscription no cambia.
