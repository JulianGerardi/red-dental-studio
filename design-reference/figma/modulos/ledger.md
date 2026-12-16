# Ledger

**Jira** (funcionamiento de la app; índice en [jira.md](../../jira.md)):

- Epics: CON-3732 Ledger 2
  ([historias](https://confidetally.atlassian.net/issues?jql=parent%20in%20%28CON-3732%29%20AND%20issuetype%20%21%3D%20Bug%20AND%20status%20%21%3D%20Cancelled%20AND%20%28labels%20is%20EMPTY%20OR%20labels%20%21%3D%20%22design-system%22%29%20ORDER%20BY%20created%20DESC))
- Historias de abril: CON-2863
  ([Jira](https://confidetally.atlassian.net/issues?jql=key%20in%20%28CON-2863%29%20ORDER%20BY%20key%20ASC))

Figma 4582:28487 "Ledger — Screens": Empty State, Overview (Patient View),
Overview (Guarantor View), y tres modales de acción -Credit (+) Adjustment,
Credit (-) Adjustment, Enter Payment (-), este último en variante Single y
Multiple Methods-.

Hasta el 2026-09-04 esta pantalla no tenía frame propio: se armaba con el
vocabulario del resto del sistema (tabla de Insurance/Documents, pills de
estado, tira de métricas del dashboard) porque el Figma no la traía. Ese
layout base se mantiene -es lo que pidió Julián al pedir esto: "respetando
la estetica actual que armaste de ledger"-; lo que se agrega es lo que el
frame sí define y antes no existía: las tres acciones y el toggle de vista.

## Patient View / Guarantor View

El toggle vive en la misma fila que los tres botones -alineados entre sí,
no apilados- y usa el mismo tab-bar (`bg-[#f1f5f9]` + pill azul) que ya
usan Employees y Location Detail, en vez de inventar un componente de
segmented-control nuevo.

Sin un segundo paciente en los datos, las dos vistas mostrarían la misma
tabla y el toggle no demostraría nada. `Movimiento` suma un campo
`paciente`; John Smith (guarantor) tiene sus 8 movimientos de siempre, y se
agrega Emma Smith (dependiente) con 2 más. Patient View filtra a uno solo;
Guarantor View muestra los dos. El saldo corre sobre la cuenta completa en
los dos casos -no se reinicia por paciente-, así que una fila de Emma Smith
en Guarantor View sigue la cuenta corriente de John Smith, no una propia.

La tabla suma una columna **Patient** que antes no existía -sin ella, la
distinción entre vistas no se leería en ningún lado-.

## Anomalía: el botón dice Charge, el modal dice Credit

"Charge Adjustment (+)" abre un modal titulado **"New Credit (+)
Adjustment"** -así en el frame, no se corrige-. El campo que de verdad
decide Charge vs Credit es "Type" adentro del modal, no el título: mismo
tipo de desajuste botón/título ya documentado en Locations ("Edit hours"
abre "New Availability").

## Simplificaciones deliberadas

- **"Amount" del modal Credit (-)** es texto libre. En el frame trae un
  desplegable -elegís entre créditos sin aplicar existentes-, pero el resto
  de la app no modela "créditos disponibles" como catálogo propio; inventar
  una lista sólo para ese campo era más ficción que la que pide el resto del
  sistema. Se documenta acá en vez de fingir el desplegable.
- **La tabla "Ledger Transactions"** (compartida por Payment y Credit (-),
  componente `LedgerAllocationTable`) usa las columnas que `Movimiento` ya
  tiene -fecha, paciente, provider, código, descripción, monto- en vez de
  las del frame que no existen en ningún otro lado de la app (Tooth,
  Surface, Guar Estimate).
- **"Amount not applied" / "Amount applied"** salen de lo que se tipea en el
  input "Applied" de cada fila, no de un número fijo: en el frame esos dos
  totales no coinciden con las filas que muestran ("Applied" en 0.00 en las
  ocho filas pero "Amount applied" en $430.00), así que tomarlos como mock
  literal habría sido replicar un dato inconsistente en vez de un
  comportamiento real.
- **Check / Bank-Branch** en "New Patient Payment (-)" sólo se muestran
  cuando el método es "Check payment" -el frame los deja siempre visibles y
  vacíos con cualquier método-.
- **Guardar sí escribe en la tabla**: cada modal agrega una fila real a
  `MOVIMIENTOS` -no sólo cierra con un toast-, con el mismo patrón de
  "toda acción visible produce un efecto visible" que ya rige el resto de
  la app.

## La tabla quedaba cortada en el modal (2026-09-04)

Las columnas fijas de `LedgerAllocationTable` (Date, Patient, Provider,
Code, Charge, Applied, Balance) no tenían `shrink-0`: en flexbox, sin eso,
un contenedor más angosto que la suma de columnas las achica a todas por
igual en vez de desbordar. El resultado eran "Balance" y "Applied"
recortados sin ningún indicio de que había más tabla para el costado.

Se corrige en dos pasos: `shrink-0` en cada columna fija -ahora sí
desbordan y `overflow-x-auto` puede hacer su trabajo-, y el modal
(`NewPatientPaymentModal`, `NewCreditAdjustmentModal`) pasa de
`max-w-[820px]` a `max-w-[1080px]` para que la tabla completa entre sin
depender de ese scroll en el ancho de escritorio habitual.

## La tabla principal se ajusta a su propio componente (2026-09-07)

Figma aisló la tabla de la pantalla de Ledger como componente propio -nodo
`4588:84886`, "Ledger Transactions Table"- con siete columnas en un orden
puntual: **Date, Patient, Type, Description, Provider, Amount, Balance**.
La tabla de `Ledger.tsx` traía dos columnas de más que ese componente no
tiene -Code y Status-, y el orden de Type estaba corrido -iba después de
Provider, no después de Patient-.

Se ajusta a las siete columnas y ese orden exacto. `codigo` y `estado`
siguen en `Movimiento` -la búsqueda sigue filtrando por código, y "Insurance
paid" en la tira de métricas sigue contando `estado === 'Denied'`-, sólo
dejan de tener columna propia en la tabla: son datos que otras partes de la
pantalla usan, no filas visibles de más.

## Los tres botones pasan a ser tabs (2026-09-07)

Pedido de Julián: "Patient Payment (-)", "Credit Adjustment (-)" y "Charge
Adjustment (+)" dejan de ser botones que abren un modal y pasan a ser tabs,
junto con un cuarto tab nuevo, "Transactions", que es la vista que ya
existía (tira de métricas, buscador, tabla). Mismo tab-bar
(`bg-[#f1f5f9]` + pill azul) que ya usan Employees y Location Detail, y la
misma conversión modal→pantalla que ya tuvieron "New Location" y "New
Employee": `NewPatientPaymentModal.tsx`, `NewCreditAdjustmentModal.tsx` y
`NewChargeAdjustmentModal.tsx` se renombran a `PatientPaymentPanel.tsx`,
`CreditAdjustmentPanel.tsx` y `ChargeAdjustmentPanel.tsx` -sin `ModalShell`,
con `FormFooter` al pie de la página en vez de en el `footer` del modal-.

- El **título de la página** (el `<h1>`) cambia según el tab activo, igual
  que ya hace `Employees.tsx` con `{tab === 'Employee' ? 'Employee
  Information' : tab}`: en "Transactions" dice "Ledger"; en los otros tres
  dice el título real del modal de Figma -"New Patient Payment (-)", "New
  Credit (-) Adjustment", "New Credit (+) Adjustment"-, preservando el
  desajuste botón/título de este último (ver más arriba) aunque el tab en
  sí se llame "Charge Adjustment (+)".
- **Guardar o cancelar vuelve al tab de Transactions** -antes el modal se
  cerraba sobre la tabla que ya estaba ahí atrás; ahora no hay "atrás", así
  que el cambio de tab hace ese mismo trabajo-.
- El toggle **Patient View / Guarantor View** y **Export statement** se
  mudan a la fila de búsqueda/filtro, y sólo se muestran en el tab
  Transactions -no tienen nada que hacer en un formulario de alta-.
- Las tablas de aplicación (`LedgerAllocationTable`) traían sólo 4 cargos
  por paciente en los datos de prueba, bastante menos que las capturas del
  Figma. Se suman 4 cargos más a John Smith y 2 a Emma Smith en
  `data/ledger.ts` para que las tablas de Payment y Credit Adjustment se
  vean tan pobladas como el frame.

## Las 12 columnas de la tabla de aplicación, completas (2026-09-07)

La primera versión de `LedgerAllocationTable` recortaba el frame -Figma
4582:29618 y 4582:30251- a 8 columnas, sacando Tooth, Surface, Other Credit
y Guar Estimate por no existir en ningún otro lado de la app. Julián pidió
explícitamente no recortarla: van las 12.

- **Tooth / Surface**: nuevos campos opcionales en `Movimiento`
  (`diente`/`superficie`). Sólo los tiene un cargo restaurativo de pieza
  puntual -la corona (D2740) y la resina de dos superficies (D2392)-; una
  limpieza o una radiografía no van sobre un diente, así que quedan en
  `undefined` y la tabla muestra "-".
- **Other Credit / Guar Estimate**: no son datos guardados, se calculan por
  código en el momento (`coberturaSeguro` en `LedgerAllocationTable.tsx`).
  Diagnóstico y preventivo (D0/D1) los cubre el seguro al 100% -Other Credit
  = el cargo entero, Guar Estimate = $0-; el resto, a mitad. Es el criterio
  real de cobertura dental -preventivo cubierto, restaurativo con
  coseguro-, no un número copiado de una fila.
- Las 8 filas del frame repiten literalmente la misma persona y el mismo
  código -Brent Crosby, D7450, "Remove Ben. O..."- ocho veces: es una fila
  de prueba pegada en loop, el mismo tipo de anomalía que ya se documentó
  con los placeholders de Radiography y de Rooms. Se listan los cargos
  reales de la cuenta en su lugar, no el loop.
- La tabla pasó a necesitar más ancho (`min-w-[1280px]`) para las 12
  columnas; como ya no vive dentro de un modal con ancho fijo sino en la
  página de Ledger, el `overflow-x-auto` de siempre alcanza sin tener que
  ensanchar nada más.

## `LedgerAllocationTable` no tenía el look de las otras tablas (2026-09-07)

La cabecera y las filas se habían armado con valores propios -`h-9`, texto
`11px`, fondo blanco, tres bordes grises distintos entre cabecera/filas
(`#e4e4e7`, `#f1f1f4`)- en vez de los que ya usa toda tabla del sistema
-Ledger, Employees, Locations-: cabecera `h-12` con fondo `#f9f9f9` y texto
`text-xs`, filas `py-3` con texto `13px`, un solo gris de borde (`#e7e7e7`)
para las dos. Se empareja a esos valores.

De paso, **Credit Adjustment** y **Charge Adjustment** ganan la misma
cabecera con ícono que ya tenía Payment -"Credit Information" y "Adjustment
Information"-, que el Figma no trae para estos dos pero permite el paralelo
visual entre las tres cards, pedido explícito de Julián. El ícono
(`CreditCard`) es el mismo que ya usa "Ledger Transactions" -Figma reusa un
único glifo genérico para estos encabezados de card, no uno por tema-.

## Columnas elegibles, para no depender del scroll (2026-09-07)

Con las 12 columnas siempre puestas, `LedgerAllocationTable` pedía scroll
horizontal en cualquier ancho razonable -mismo problema en Payment y en
Credit Adjustment, comparten el componente-. Se agrega un botón "Columns"
junto al título de la card, con un desplegable de checkboxes -mismo patrón
visual que `FilterMenu`- para elegir qué columnas mostrar.

Por defecto quedan visibles Transaction Date, Patient, Code, Description,
Charge, Applied y Balance -entran sin scroll en cualquier ancho de
escritorio-; Provider, Tooth, Surface, Other Credit y Guar Estimate quedan
ocultas hasta que se piden. El ancho mínimo de la tabla ya no es un número
fijo: se calcula sumando el ancho de las columnas visibles, así el
`overflow-x-auto` sólo entra en juego si el usuario reactiva suficientes
columnas como para necesitarlo.

Transaction Date, Applied y Balance no se pueden ocultar -aparecen
deshabilitadas en el desplegable-: son las tres columnas sin las que la tabla
deja de tener sentido.

## Tope en "Applied" (2026-09-07)

El input de "Applied" no tenía techo: se podía tipear cualquier número, más
alto que el propio cargo. `Balance` ya lo mostraba bien igual -tiene su
propio `Math.max(...,0)`- pero el estado guardado quedaba mal (ej: $500
aplicados a un cargo de $85). Se agrega un tope por fila: si lo tipeado supera
`monto`, se guarda `monto` en su lugar; por debajo del tope se guarda tal cual
se tipeó, para no interrumpir un decimal a medio escribir (".5" antes de
completar "0.50").

## El picker de columnas pasa a shadcn/ui real (2026-09-07)

Julián pidió que el componente de columnas sea shadcn de verdad, no una
imitación con `<div>`+estado propio -y que todo lo nuevo de acá en más se
construya con esa librería-. Se instaló shadcn/ui (Radix + `components.json`,
antes el proyecto sólo tenía el CSS con la convención de tokens de shadcn
pero ningún componente corría sobre Radix) y `ColumnPicker` se reescribió
sobre `DropdownMenu`/`DropdownMenuCheckboxItem` reales
(`src/components/ui/dropdown-menu.tsx`). Mismos ids, mismo default
visible/oculto; el manejo de apertura, click-afuera y Escape ya no es código
propio, lo da Radix.

## `FilterMenu` se empareja con `ColumnPicker`, y gana "clean all" (2026-09-08)

Julián notó que los filtros de Ledger "no tienen el mismo diseño": el embudo
de "Filter entries" (`src/components/dashboard/FilterMenu.tsx`, compartido
con el Dashboard) seguía siendo el dropdown a mano de antes de la migración a
shadcn -`useState`/`useRef`/`useEffect` propios para abrir/cerrar y click-
afuera, checkbox dibujado con un SVG a medida-, mientras que el "Columns" de
al lado (`LedgerAllocationTable`) ya corría sobre `DropdownMenu` real desde
el fix anterior. Dos componentes visualmente distintos para el mismo tipo de
control. Se reescribe `FilterMenu` sobre los mismos primitivos
(`DropdownMenu`/`DropdownMenuCheckboxItem`/`DropdownMenuSeparator`), mismo
`onSelect={(e) => e.preventDefault()}` para que tildar varias opciones
seguidas no cierre el menú -API externa intacta, los dos call sites
(`Dashboard.tsx`, `Ledger.tsx`) no cambian-.

`FilterMenu` ya tenía su "Clear filter" cuando hay algo tildado; lo que le
faltaba a `ColumnPicker` era el equivalente para columnas. Se agrega "Show
all columns" -mismo lugar, mismo estilo de link, debajo de un
`DropdownMenuSeparator`-, visible sólo si `ocultas.length > 0`, y que limpia
todas las columnas ocultas de un saque (no reaparecen Transaction Date/
Applied/Balance porque nunca se ocultan, son las bloqueadas). Con esto el
"clean all" pedido existe en los dos pickers, con el mismo aspecto.

## La tabla de Transactions se achicaba mal en la última columna (2026-09-08)

El otro reclamo -"al final de la última columna la tabla queda rara"- era un
bug real en la tabla principal de Transactions (`src/pages/patients/
Ledger.tsx`), no en `LedgerAllocationTable`. Sus columnas fijas (`COLS.fecha`,
`.paciente`, `.tipo`, `.provider`, `.monto`, `.saldo`) tenían `w-[Npx]` pero
nunca `shrink-0`; dentro del `flex` de la fila, cuando el panel del paciente
deja menos ancho del que la tabla necesita, el navegador las achica a todas
un par de píxeles para que la fila entre en el `min-w-[960px]` del
contenedor -y ese `960px` ya estaba mal calculado: la suma real de columnas
(870) + gaps (`gap-3` × 6 = 72) + el padding de la fila (`px-4` × 2 = 32) da
974, no 960-. El resultado visible: "Balance" recortada a "Balanc", "$85.00"
a "$85.0", en cualquier ancho de pantalla donde el panel lateral del
paciente está presente (o sea, siempre que se mira una ficha).

Se agrega `shrink-0` a las seis columnas fijas -sólo `desc` sigue con
`flex-1`, para que sea la que absorbe el espacio sobra o falta- y se corrige
el mínimo a `min-w-[974px]`. Mismo patrón que ya usa `LedgerAllocationTable`
(sus columnas fijas también llevan `shrink-0`, sólo `desc` es `flex-1`): si
entra, entra completa; si no entra, se ve completa scrolleando -nunca
recortada a la mitad de un carácter-.

## `LedgerAllocationTable`: header que envuelve mal y demasiado gris (2026-09-08)

Julián reportó tres cosas sobre Patient Payment y Credit Adjustment -las dos
pestañas que usan `LedgerAllocationTable`, comparten el componente-:

1. **"Transaction Date" se parte en dos líneas.** Esa columna medía
   `w-[90px]`, pero el label completo necesita ~98px a `12px/600` -medido con
   `canvas.measureText`, no a ojo-. Se sube a `w-[105px]` (y su `px: 105` en
   el array de columnas, para que `anchoMinimo` seguía sumando bien).
2. **La tabla "queda cortada".** Era el mismo síntoma que el bug anterior de
   arriba pero acá no hay squish -esta tabla ya tenía `shrink-0`-: es que el
   header partido a dos líneas hace parecer rota toda la fila. Arreglado el
   punto 1, se resuelve solo.
3. **"La columna principal tiene mucho padding gris."** `desc` es
   `min-w-[160px] flex-1` sin techo: cuando la tarjeta tiene de sobra (7
   columnas por defecto, bastante angostas), todo ese sobrante iba a parar a
   `Description` -llegaba a 317px reales para mostrar textos de ~230px como
   máximo (medido sobre las descripciones más largas de `data/ledger.ts`,
   "Bitewings – four radiographic images")-, y como el header tiene fondo
   gris de fila completa, ese sobrante se veía como una franja gris vacía
   pegada al label. Se le pone techo -`max-w-[240px]`, con margen sobre el
   máximo medido- vía un `pxMax` nuevo en `Columna` (default: el mismo `px`),
   que ahora también arma un `anchoMaximo` para el wrapper de la fila
   (`style={{ minWidth: anchoMinimo, maxWidth: anchoMaximo }}`): la fila deja
   de estirarse más allá de lo que sus columnas realmente usan, así que el
   sobrante de la tarjeta queda como fondo blanco liso *fuera* de la fila, no
   como gris *adentro* del header.

## La tabla de Transactions tenía el mismo bug de `desc`, sin que se notara (2026-09-08)

Julián pidió que esta tabla -la de arriba- tenga "el mismo diseño y la misma
lógica" que la de Transactions. Antes de tocar nada se midió cómo se
comporta hoy Transactions con la ventana más ancha (1536px): su columna
`desc` (`min-w-[220px] flex-1`, sin techo) llegaba a **358px** -peor que los
317px que tenía `LedgerAllocationTable` antes del fix de arriba-. Es el
mismo bug, sólo que a 1280px (el ancho en el que se venía mirando) el propio
`min-w-[974px]` del contenedor ya fuerza scroll y no deja lugar para que
`desc` se estire, así que nunca se notó ahí.

Con eso confirmado, iguales las dos: `COLS.desc` pasa a `min-w-[220px]
max-w-[240px] flex-1` -mismo techo de 240px que ya tiene la de allocation,
tiene sentido: las descripciones salen del mismo `MOVIMIENTOS`- y el
contenedor gana `max-w-[994px]` junto al `min-w-[974px]` que ya tenía (974
+ los 20px extra que el techo de 240 -vs. el mínimo de 220- le agrega). Acá
no hace falta un `anchoMaximo` calculado por JS como en la tabla de
allocation -esta no tiene columnas para ocultar, el número es fijo- así que
alcanza con la clase de Tailwind directamente.

## Vuelta atrás del techo: el contenedor debe abrazar la tabla, no estirarse (2026-09-08)

El fix anterior arregló el gris pero abrió otro: con `max-w-[994px]`/
`anchoMaximo` puestos, el **contenedor** (`rounded-lg border`) seguía siendo
`w-full` -sin clase de ancho, así que ocupa todo el `min-w-0 flex-1` de la
página- mientras el contenido de adentro ya no. Resultado: un borde
redondeado mucho más ancho que la tabla que envuelve, con blanco de sobra
adentro del borde. Julián lo resumió así: *"la clave esta en el rounder de
la tabla"* -el borde redondeado tiene que quedar pegado al contenido, no
estirarse aparte-.

Para resolverlo de raíz se miró el componente real de `dashboard-figma`
(`src/components/ledger/LedgerTransactions.tsx` y `LedgerSection.tsx`, el
mismo Figma pero con sus propios anchos) que Julián señaló como la
referencia -*"en ese diseño las tablas entran mejor"*-. Ahí no hay ningún
techo de `max-width`: `Description` es `min-w-[160px] flex-1` sin tope, y
sus columnas fijas son bastante más angostas que las nuestras (`Date`/
`Patient`/`Provider` en ~112px, `Amount`/`Balance` en 80-96px). El motivo por
el que a ellos no se les nota el gris de sobra es doble: columnas más
angostas de entrada, y el layout alrededor deja menos aire.

Se adoptan las dos partes de esa lógica:

1. **Se sacan los techos** (`max-w-[240px]`/`max-w-[994px]`/`anchoMaximo`/
   `pxMax`) de las dos tablas -vuelven a ser un simple `min-w-[…px] flex-1`
   en `desc`, sin cap, como en la referencia-.
2. **El contenedor (`rounded-lg border`) pasa a `w-fit max-w-full`** en vez
   de ancho completo. `w-fit` lo encoge a lo que su contenido realmente
   necesita -sin nada empujándolo a estirarse, `desc` tampoco tiene motivo
   para crecer más allá de su propio mínimo, ver el punto 3-; `max-w-full`
   evita que se salga del layout cuando la página es angosta, y ahí
   `overflow-x-auto` sigue entrando en juego igual que siempre. Aplicado a
   ambas tablas: el `<div className="... rounded-lg border ...">` de
   Transactions y el `<div className="mt-3 overflow-x-auto">` de
   `LedgerAllocationTable` (éste último por dentro de la card, que sigue
   siendo ancho completo -tiene el título y el botón de Columns, no sólo la
   tabla-).
3. **Anchos de columna medidos de nuevo con `canvas.measureText`** sobre el
   contenido real de `data/ledger.ts` -no copiados literales de
   `dashboard-figma`, que tiene sus propios datos-: `paciente` 110→90,
   `tipo`/`provider`/`monto`/`saldo` bajan proporcionalmente en las dos
   tablas (detalle exacto en el diff, no repetido acá). Con columnas más
   angostas *y* el contenedor abrazando el contenido, `Description` ya no
   tiene ni espacio de sobra para estirarse ni gris para mostrar de más.

## Pasada grande contra las capturas de Confidentally 2.0 (2026-09-08)

Julián pasó tres capturas puntuales -Transactions, y la de allocation dos
veces (Patient Payment y Credit Adjustment, mismo componente)- más una
lista corta de pendientes. Cambios, todos verificados contra esas capturas:

**Columna "Type" de Transactions, con más matiz.** Antes era un lookup fijo
por `tipo` (Charge/Payment/Adjustment/Insurance, un color cada uno). La
referencia distingue paciente de seguro, y cargo de crédito dentro de
Adjustment, y para Charge muestra el código en vez de una etiqueta. Mismo
dato (`tipo` + signo de `monto`), función nueva `detalleTipo()` que deriva
el texto/color -no hace falta tocar `Movimiento` ni `TIPOS`, que siguen
filtrando por las 4 categorías anchas-.

**Paginación en las dos tablas**, componente nuevo `Pagination.tsx` (mismo
patrón que trae `dashboard-figma`, retipeado con nuestros tokens): 8 por
página en Transactions, 5 en la de allocation -mismo tamaño que se veía en
la captura-. El pie "Showing X of Y" ahora cuenta la página, no el total
filtrado.

**Caja de totales de la tabla de allocation**, de la pastilla
`bg-dash-count-bg` a una `<dl>` con borde propio -dos filas, etiqueta con
fondo gris a la izquierda, valor en negrita a la derecha-, calcada de la
`dl` real de `dashboard-figma`.

**Tooth/Surface** pasan de `-` a `—` (em dash) cuando no aplican, para que
lea igual que la referencia.

**Tooltips en las columnas que truncan** (`title` en Patient/Provider/
Description de las dos tablas): con texto más largo que el ancho de la
columna, el navegador ya muestra el texto completo al pasar el mouse.
Probado inyectando una descripción larga a mano en vivo -no hay dato de
prueba tan largo en `data/ledger.ts` todavía-.

**Panel lateral del paciente, colapsable** (`PatientSidePanel.tsx`): botón
nuevo arriba del avatar, sólo visible en desktop -en angosto el panel ya es
compacto por su cuenta-. Colapsado baja a una tira de 56px con nav
icon-only (`title` por accesibilidad) y esconde Start Encounter/Clinical
Mode/General/Contact; son secundarios frente al objetivo real, que es
liberar ancho para las tablas del Ledger. Estado local, no persiste al
cambiar de pestaña del paciente -no pareció necesario agregar un segundo
mecanismo de estado global sólo para esto-.

**Formularios de Payment/Credit/Charge**: "Transaction date" y "Apply to"
pasaban por `grid-cols-2`, que en una card ancha los estira a la mitad del
ancho aunque el contenido sea corto. Pasan a `flex flex-wrap` con un ancho
fijo por campo (200px los selects/fecha, 160 Amount, 320 Visit date, que sí
necesita espacio real). En Patient Payment y Credit Adjustment, Notes sale
de la card de arriba y pasa a su propia card -mismo estilo, debajo de la
tabla de allocation, arriba del footer-. Charge Adjustment no tiene tabla
de allocation ni pidió el split; sólo los anchos de campo.

## Las tablas, esta vez copiando los anchos reales de la referencia (2026-09-08)

Julián marcó que las tablas seguían mal: *"no es como las tablas que te pase
que entran bien sin que tengas que reducir columnas, aparte la tabla en sí
debe ocupar fill container"*. Tenía razón y el error era mío: había leído
`LedgerTransactions.tsx`/`LedgerSection.tsx` del proyecto de referencia pero
no había copiado **lo que más importaba**, sus anchos de columna.

Dos datos concretos que me faltaban:

1. **`useColumns` arranca con `new Set()`** — o sea, **todas** las columnas
   visibles. Nosotros arrancábamos ocultando cinco. El picker de columnas
   ahí es para achicar si querés, no para tapar un default que no entraba.
2. **Sus columnas son mucho más angostas.** En la tabla de allocation:
   `Date`/`Patient` 76, `Provider` 44, `Tooth` 40, `Surface` 48, `Code` 52,
   `Description` `min-w-[88px] flex-1`, `Charge` 56, `Other Credit` 68,
   `Guar Estimate` 76, `Applied` 72, `Balance` 60 — con `gap-1.5` (6px) y
   `px-3`, no `gap-3`/`px-4`. Y el texto es 11px en la cabecera / 12px en
   las filas, no 12/13.

Con esos números las 12 columnas entran en ~890px, que es lo que la card
tiene disponible a 1280 de viewport. Por eso allá no necesitan ocultar nada.

También usan **fecha numérica** (`04/20/2026`) en la tabla de allocation
—por eso les entra en 76px—, mientras que en Transactions va larga
(`May 20, 2026`, columna `w-28`). Se agrega `fechaCorta()` en `data/ledger.ts`
y la tabla de allocation la usa; Transactions sigue con el formato largo.

Cambios aplicados a las dos tablas:

- **`w-full` en el contenedor** (fill container), y `Description` con
  `flex-1` sin techo: cuando sobra ancho lo absorbe la descripción, que es
  justo lo que hace la referencia. Se revierte el `w-fit` de la vuelta
  anterior —era un parche a un problema que en realidad venían causando las
  columnas anchas—.
- **Anchos de la referencia**, adaptados sólo donde nuestro contenido lo
  exige: `Provider` va 72 en vez de 44 (ellos muestran "3 Hyg", nosotros
  "Dr. Elena Martinez"), `Charge`/`Balance` 64 en vez de 56/60 (nuestros
  montos llegan a `$1,270.00`). El resto es literal.
- **Todas las columnas visibles por defecto** en la tabla de allocation.
  El botón "Columns" gana el badge `visibles/total` y el rótulo "Show
  columns", como la referencia.
- Cabecera `text-[11px] py-2.5`, filas `text-[12px] py-2.5` con `border-t`
  (no `border-b` + `last:border-0`), `px-3`, `gap-1.5`. Transactions queda
  en `gap-3`/13px porque tiene 7 columnas y ese es su valor de referencia.

## Panel del paciente colapsado, prolijo y con tooltips (2026-09-08)

La primera versión del colapso quedaba desprolija: se hacía a fuerza de
`lg:hidden` sueltos sobre el layout expandido, sin achicar el padding ni
alinear nada. Se rehízo:

- `lg:w-[60px] lg:p-2`, con el botón de toggle, el avatar (`lg:size-9`), el
  ícono de Clinical Mode y los seis ítems de nav todos en 36×36 y centrados
  (`centerOffset: 0` medido en vivo para los cuatro grupos).
- **Clinical Mode sobrevive al colapso** como ícono: es la acción principal
  del panel, no un dato secundario.
- **Tooltips reales** (`components/ui/tooltip.tsx`, shadcn/Radix recién
  instalado) en cada ítem y en Clinical Mode, sólo cuando está colapsado
  —expandido el ítem ya dice qué es—.
- **`aria-label` cuando está colapsado**: el label va oculto por CSS, así
  que sin eso los links quedaban sin nombre accesible y el tooltip, que es
  puramente visual, no alcanzaba. Detectado leyendo el árbol de
  accesibilidad, que mostraba `link [ref_19]` sin texto.

Colapsar libera 160px reales para la tabla (892 → 1052 a 1280 de viewport).

## Columnas redimensionables y detalle de fila (2026-09-08)

Pedido de Julián: poder achicar/agrandar cada columna a mano para leer datos
largos, y algún modo de ver la fila completa. Eligió "las dos": fila
expandible inline **y** modal.

**Resize** (`useAnchoColumnas.tsx`, compartido por las dos tablas — dos call
sites reales, no una abstracción especulativa). Manija en el borde derecho de
cada cabecera; arrastre con pointer events, y flechas ←/→ mueven de a 16px
para que no quede sólo al alcance del mouse. Los anchos arrancan en los del
diseño y aparece un link "Reset column widths" en el pie apenas se toca algo.
La columna elástica (`Description`) crece con la tabla hasta que se la
arrastra; ahí pasa a ancho fijo (`flexGrow: 0`), que es lo que uno espera al
fijarla a mano.

Dos bugs encontrados armando esto, los dos por la misma causa —la manija vive
dentro de la celda de cabecera—:
1. La celda llevaba `truncate`, y su `overflow:hidden` **recortaba la manija**
   dejándola inclickeable. Se pasa el `truncate` a un span interno y la celda
   queda `relative flex items-center`, sin overflow.
2. `h-full` en la manija daba **17px** (la altura de la caja de línea del
   texto, no la de la fila). Pasa a alto fijo de 28px centrado, y 10px de
   ancho, para tener área de agarre real.

**Detalle de fila** (`LedgerRowDetail.tsx`): click en cualquier lugar de la
fila la despliega abajo con todos los campos (Description arriba, después
Transaction date/Patient/Type/Code/Provider/Status/Tooth/Surface/Amount/
Balance en tres columnas). Adentro, "View full record" abre el mismo
contenido en un `ModalShell`. El click se ignora si cae en el input de
"Applied" o en una manija de resize —si no, tipear un monto abría el
detalle—. Con teclado, Enter/Espacio sobre la fila hace lo mismo.

El modal es de **sólo lectura**: lleva un único botón "Close", no el par
Cancel/Save —que implicaría que hay algo para guardar—. Es la excepción
razonable a la regla de "Cancel y Save siempre juntos", que aplica a
formularios.

## El rail colapsado perdía datos del paciente (2026-09-08)

Julián marcó que al colapsar faltaban "el de information y si el paciente
está activo". Los dos vuelven, adaptados al ancho del rail:

- **Estado**: el pill "Active" no entra en 60px, así que pasa a un punto
  verde sobre el avatar, con `Nombre · Active · 50 years` en el tooltip y en
  el `aria-label`.
- **General/Contact**: botón nuevo con ícono que abre un `Popover`
  (shadcn/Radix, recién instalado) con los dos bloques completos, incluidos
  sus lápices de edición, que siguen funcionando igual que expandidos.

## Manijas de resize: diseño, aviso y límites (2026-09-08)

Julián pidió que la manija se vea mejor y que el sistema avise que la tabla
se puede ajustar; después sumó dos requisitos que resultaron los más
importantes: poder volver una columna a su estado normal, y que ajustar una
columna no empuje a las últimas fuera de la tabla.

**Diseño de la manija.** Antes era una línea de 1px. Ahora es una cápsula de
3px redondeada, gris en reposo, que crece de 16 a 22px y se pinta de azul al
pasar el mouse; arrastrando queda azul de 26px. Mientras se arrastra baja una
**guía vertical** por toda la tabla (`h-[1200px]` recortada por el
`overflow` del contenedor) para ver dónde va a quedar el corte. Una columna
ya tocada a mano deja la manija visible y semiazul, así se distingue de las
que siguen con el ancho de diseño.

**Aviso inicial.** Al montar la primera tabla de la sesión, las manijas se
muestran solas en cascada de izquierda a derecha (`col-hint`, 60ms de
retardo por columna) y en el pie aparece "Drag column edges to resize ·
double-click to reset". Dura 2.4s y corre **una sola vez por sesión**
(bandera a nivel de módulo, no por componente: si no, cada tabla del Ledger
lo repetía). Respeta `prefers-reduced-motion`.

Trampa encontrada acá: la animación estaba con `fill: both`, y eso **deja
fijada la opacidad final (0)** pisando al `group-hover`; las manijas
quedaban invisibles para siempre después del aviso. Se corrió sin `fill`.

**Doble click para volver atrás.** Doble click en una manija devuelve esa
columna sola a su ancho de diseño (`soltarUna`); el link "Reset column
widths" del pie sigue estando para volver todas juntas. Con teclado,
Enter o Backspace sobre la manija hace lo mismo.

**Techo del arrastre.** Es el requisito que más cambia el comportamiento:
ensanchar una columna ya no puede empujar a Balance fuera de la vista
-si hay que scrollear para encontrarlo, se pierde más de lo que se gana-.
El máximo se mide sobre el DOM en el momento de agarrar (así las columnas
ocultas por el picker no entran en la cuenta): espacio libre del contenedor
más lo que la columna elástica pueda ceder hasta su mínimo. Verificado: con
la tabla llena, arrastrar Patient 344px la agranda sólo 70 -hasta que
Description toca su mínimo- y ahí frena, con `scrollWidth === clientWidth` y
Balance entero adentro de la tabla.

## El popover de información abre con el mouse encima (2026-09-08)

En el rail colapsado, el botón de información abría sólo con click. Pasa a
abrir también al pasar el mouse: es información de consulta, no una acción.
El cierre lleva 160ms de retardo para poder cruzar el hueco entre el botón y
el panel sin que se escape, y el panel mismo mantiene abierto mientras el
mouse está encima. Se le sacó el tooltip: con el panel abriéndose solo, el
tooltip se le encimaba y decía menos que el propio panel.

## Datos de estrés y repaso responsive (2026-09-08)

Julián pidió datos más exigentes -descripciones y nombres largos, diente y
superficie cargados, montos hasta USD 10.000- y recordó que todo tiene que
quedar responsive sin cambiar cómo se ve en escritorio.

**Datos.** `data/ledger.ts` suma 10 movimientos (m17-m26) con descripciones
reales de códigos ADA largos ("Implant/abutment supported fixed denture for
edentulous arch – maxillary"), un provider largo ("Dr. Konstantinos
Papadopoulos"), un dependiente nuevo de nombre largo ("Maximiliano
Fernández-Ugarte"), diente/superficie en casi todos -incluida una superficie
de cinco letras (MODBL)- y montos de 1.180 a 9.850. Medido: con estos datos
Description trunca 116-141px y Provider/Patient 31-77px, que es justo lo que
hacía falta para ver el truncado, los tooltips y el ajuste de columnas
trabajando. Las columnas de plata no necesitaron tocarse: `-$9,850.00` mide
71px contra los 80 de Amount, y `$13,123.00` de saldo corrido mide 70 contra
96 de Balance.

**Responsive.** Tres cosas que estaban mal por debajo de `lg`:

1. **Las manijas de resize seguían montadas** en mobile/tablet. Ahí no hay
   hover que las revele, así que eran invisibles, y peor: su `touch-none`
   se comía el gesto de scroll horizontal de la tabla si el dedo caía
   encima. Pasan a `hidden lg:flex`. El aviso de texto y el link "Reset
   column widths" siguen la misma regla, y el aviso ni se gasta abajo de
   `lg` -si no, entrar una vez desde el celular dejaba sin aviso al
   escritorio-.
2. **El detalle de fila nacía del ancho de la tabla** (864px), no del
   visible: en mobile había que scrollear para leerlo, o sea lo contrario de
   para qué está. Ahora va `sticky left-0` con el ancho tomado de
   `--tabla-visible`, una variable que el contenedor publica desde
   `useAnchoVisible`. Verificado: 341 de 341 en mobile, 660 de 660 en tablet,
   y sigue en su lugar con la tabla scrolleada 400px.
3. Un `100vw` no servía para el punto 2 -en tablet el contenedor mide 660
   contra 768 de ventana-, de ahí que la medida salga del contenedor real.

`useAnchoVisible` escucha `ResizeObserver` **y** `resize` de ventana: el
observer cubre los cambios que no vienen de la ventana (colapsar el panel del
paciente) y el evento cubre el de ventana aunque el observer venga demorado.

Escritorio quedó igual: mismos anchos de columna (112/112/96/230/112/80/96),
sin scroll y con las manijas activas.

## Las columnas ceden en vez de desbordar, y "Expand all" (2026-09-08)

Julián marcó que lo responsive era la tabla, no su contenido: con el menú
lateral y el panel del paciente abiertos, la tabla pedía scroll en vez de
entrar. Medido a 1280: el rail abierto son 234px y el panel 218, así que a
la tabla le quedan 758 contra los 864 que necesitaba -106 de más-.

**Mínimos por columna.** Antes las columnas eran `shrink-0`: o entraban o
desbordaban. Ahora cada una tiene un piso (`ANCHO_MINIMO`) y puede ceder
hasta ahí, medido contra el contenido real ("March 17, 2025" 93px, la
pastilla "Ins Payment" 86, "-$9,850.00" 71). El `minWidth` del contenedor
pasa a ser la suma de los **mínimos**, no de los anchos de diseño, así que
el scroll recién aparece cuando ni los mínimos entran.

Una columna movida a mano queda exceptuada: se queda en el ancho que le
dejaron (`flexShrink: 0`), porque si el usuario la fijó no tiene sentido que
el layout se la vuelva a achicar.

Medido en la tabla de Transactions: a **758px entra entera sin scroll**
(columnas 96/93/88/133/93/76/80), a 934 queda idéntica a antes
(112/112/96/228/112/80/96, o sea escritorio sin cambios), y recién por
debajo de ~704 cae en scroll.

**Lo que sigue sin entrar.** La tabla de allocation son 12 columnas con
montos de cinco cifras: sus mínimos suman 755 y en el peor caso (ambos
menús abiertos) el hueco es de ~716, así que ahí todavía scrollea unos
40px. Bajar más los mínimos dejaría Patient en ~44px, que muestra cinco
letras y no es "que se vea bien". Para ese caso está el picker de columnas,
que es justamente para lo que sirve: esconder Tooth/Surface/Other Credit
recupera de sobra. Queda anotado por si Julián prefiere que se auto-oculten.

**Expand all / Collapse all.** Botón nuevo (`BotonExpandirTodo`, compartido)
al lado del título de cada tabla: abre o cierra de una todas las filas de la
página. Opera sobre **la página visible**, no sobre las 26 entradas -abrir
todo un ledger paginado no le sirve a nadie-, y el rótulo alterna según si
ya están todas abiertas.

## El Confibot tapaba Cancel/Save, y tooltip por fila (2026-09-08)

**Confibot.** Vive fijo en la esquina inferior derecha (`fixed right-4
bottom-4`), justo donde caen los Cancel/Save de los formularios de Payment,
Credit y Charge Adjustment: quedaban abajo del FAB y costaba clickearlos. Se
reserva su alto una sola vez, en el `main` del `AppShell`
(`pb-24 sm:pb-28`), en vez de parchear cada pantalla: cualquier control que
termine al pie de cualquier página queda por encima. Verificado midiendo
solapamiento real entre los rects de Save/Cancel y los dos botones del
Confibot: ya no se tocan.

**Tooltip por fila.** Cada fila de las dos tablas muestra al pasar el mouse
un resumen de tres líneas -descripción, después paciente · provider ·
código · diente/superficie, y abajo monto · estado · balance- para leerla
entera sin abrirla. Sale del mismo `Movimiento`, no hay dato nuevo.

Reemplaza a los `title` que tenían las celdas que truncan: con los dos
puestos, parar el mouse sobre Description mostraba **dos tooltips
distintos** -el nativo de la celda y el de la fila-. El resumen incluye el
texto completo de esas columnas, así que no se pierde nada. Los `title` de
las manijas de resize quedan: viven en la cabecera, no en las filas.

Delay de 400ms, para que recorrer la tabla con el mouse no dispare tooltips
todo el tiempo.

## Al ocultar columnas el espacio se reparte, no se apila (2026-09-08)

Julián marcó que al usar el picker de columnas la tabla "debería ir
acomodándose al container, porque si no queda mucho espacio". Medido: con
las 12 columnas, Description está en 94px; al ocultar cuatro, los ~256px
liberados iban **todos** a Description -saltaba a 350px- mientras el resto
quedaba igual de apretado. La tabla llenaba el ancho, pero mal repartido.

Ahora Description tiene techo (`MAX_ELASTICA`) y las demás columnas también
pueden crecer:

- Description conserva un `flexGrow` altísimo (1000) contra 1 del resto, así
  que mientras haya poco excedente se lo lleva prácticamente todo -que es
  como se comporta hoy en escritorio- pero deja de crecer en su techo.
- Pasado ese techo, el sobrante se reparte entre las demás columnas.

Números medidos con las mismas 8 columnas visibles:
`76·76·72·52·350·64·72·64` → `92·92·88·68·240·80·88·80`. El total sigue
llenando el contenedor exacto (892 = 892), pero ahora crecen todas.

El techo se eligió para **no tocar el escritorio**: en Transactions es 280 y
a 934px la columna llega a 230, o sea el mismo valor de siempre
(112/112/96/230/112/80/96 verificado sin cambios). En la de allocation es
240.

## El total de Transactions no se parecía a las otras tablas (2026-09-08)

En Payment y Credit Adjustment el total cierra con una cajita con borde
(`<dl>` de dos filas, etiqueta con fondo gris a la izquierda). En
Transactions, en cambio, el "Balance due" iba como texto suelto al lado de
la paginación, adentro del contenedor de la tabla. Pasa a la misma cajita
con borde, afuera y abajo a la derecha, igual que las otras dos.

## El tooltip de fila parpadeaba (2026-09-08)

Julián: "está muy rápido, no se logra a ver". Medido: con el mouse quieto el
tooltip **no se cierra** -sigue abierto pasados 1,5s-, así que el problema
no era la duración. Lo que pasaba es que Radix trae una ventana de gracia
(`skipDelayDuration`, 300ms por defecto): al pasar de una fila a otra el
tooltip siguiente abre **al instante**, y encima alcanza a mostrar el
contenido de la fila anterior antes de actualizarse -verificado: parado
sobre "BCBS claim" el tooltip todavía decía "Crown – porcelain/ceramic"-.
Barriendo la tabla eso es un parpadeo permanente.

Se pone `skipDelayDuration={0}` -cada tooltip espera su demora completa, no
hay apertura instantánea- y la demora sube a 500ms, para que aparezca sólo
cuando uno se detiene de verdad. Además `sideOffset={8}` lo despega de la
fila: pegado, el puntero le quedaba encima y el tooltip peleaba con su
propio disparador.

## El resumen pasa adentro de la tabla (2026-09-08)

Julián: "el resumen debe estar al finalizar la tabla, no abajo del paginado
ni afuera del background general". En las tres tablas la cajita de totales
colgaba **afuera** del contenedor con borde, debajo de todo. Ahora es la
última sección **adentro** de ese contenedor, separada por su propio
`border-t`, y el paginado queda debajo de ella. De paso, en la tabla de
allocation el pie "Showing X of Y" + paginado también entra al contenedor:
antes estaba suelto afuera, distinto de Transactions.

## El tooltip de fila ya no tapa filas (2026-09-08)

Iba con `side="top"`, y como la fila ocupa todo el ancho de la tabla el
tooltip caía sí o sí sobre la fila de arriba. Pasa a `side="right"`: ahí no
hay lugar -la fila llega al borde derecho- así que Radix lo voltea al margen
izquierdo, **fuera** de la tabla. Medido: el tooltip queda en x 39-311 con la
tabla arrancando en 320, y la lista de filas tapadas da vacía.

Además, con la fila desplegada el tooltip no aparece: el detalle ya está a la
vista y repetirlo flotando encima sólo estorba (`abierta` corta el render del
`Tooltip`, no sólo lo esconde).

## "Expand all" aparece recién al abrir una fila (2026-09-08)

El botón estaba siempre, aun con todo cerrado, donde no hay nada que
colapsar. Pedido de Julián: que esté "desde cuando presiono una fila". Ahora
`BotonExpandirTodo` devuelve `null` si no hay ninguna fila abierta.

Segunda corrección, del mismo día: al principio con una sola fila abierta el
botón decía "Expand all", así que para cerrar esa fila había que abrirlas
todas primero -"si no me hacés abrir todos para que yo pueda colapsarlo"-.
Ahora **Collapse all está desde la primera fila abierta**, y "Expand all" lo
acompaña sólo mientras queden filas por abrir. `alternarTodas` se parte en
`expandirTodo` y `colapsarTodo`: un botón que alterna no sirve cuando las
dos acciones tienen que estar disponibles a la vez.

## Filter y Columns, el mismo botón (2026-10-06)

En la barra, Columns era más bajo (32px), con letra de 12px y gris, al lado de un Filter de 36px: no se veían parejos.
`ColumnPicker` usa ahora el botón del filtro (`filterTriggerClasses` de `ui/filter-menu`): mismo alto, letra y borde, y
azul con "visibles/total" cuando hay columnas ocultas. En el encabezado de la tabla de asignación va en tamaño sm.

## Payment, Credit y Charge: campos en grilla de cuatro (2026-10-10)

Regla de Julián (2026-10-10, sobre una captura de Post payment con campos de anchos distintos): en los drawers los
campos van de a dos y del mismo ancho, y vale para todo. Está en *Components / UI / Drawer → Specs → Fields* y se
controla con `npm run ds:campos`. En una card de página la misma regla lleva más columnas.

1. Los tres paneles (`PatientPaymentPanel`, `CreditAdjustmentPanel`, `ChargeAdjustmentPanel`) dejan los anchos fijos
   (200, 160, 320px) en `flex-wrap` y pasan a `grid gap-4 sm:grid-cols-2 lg:grid-cols-4`: Charge queda en 4 + 2 y Credit en
   una fila.
2. En Payment, las filas de método de pago usan la misma grilla de cuatro (antes 2 o 4 según el método), y la fila de
   arriba reserva el lugar del botón + / × para que las columnas queden alineadas.
3. Los títulos de los paneles (Payment, Credit, Adjustment Information) y el de Ledger Transactions van sin ícono.

## El detalle de cada fila, según el tipo (2026-10-14)

Julián, con una historia de usuario y el prototipo *Ledger · Transaction relationships*: al desplegar una transacción se
ve su contexto, el detalle financiero y las transacciones relacionadas, en filas compactas, sin abrir el registro
completo. Sólo lectura. (Una primera vuelta del mismo día sumaba Clinic location, Financial details y Applied
transactions debajo de los campos de siempre; la historia la reemplaza.)

1. **Arriba**, la descripción (con el código en un procedimiento) y al costado el identificador (`refDe`: TX-1013), el
   estado y la pieza / superficie. Al pie, la acción del tipo y *Read-only summary*. Las filas son las de
   `ui/detail-list` (la misma lista de Clinical Mode).
2. **Por tipo**, en el orden de la historia:
   - *Procedure*: **Treatment** (el caso del procedimiento por su vínculo `procedimiento` → Clinical Mode, nunca por
     código; el aceptado primero y después los históricos; la visita debajo; el modelo no tiene fases, así que Phase no
     se muestra), **Location**, **Financial details** y **Payments & credits applied to this charge**. Pie: **View
     procedure** (Clinical Mode, Procedures con esa fila abierta; sin vínculo, el registro).
   - *Charge Adjustment*: **Adjustment reason** (tipo y nota), Location, Financial details y Payments & credits applied
     to this charge. Pie: **View adjustment**.
   - *Patient Payment*: **Scope** (`patient · nombre` o `guarantor · Household credit`), **Payment methods** (cada
     componente con su referencia enmascarada y su monto), Location, Financial details y **Charges paid or credited by
     this transaction**. Pie: **View payment** y, con crédito disponible, **Apply credit**.
   - *Credit Adjustment*: Scope, Adjustment reason, Location, Financial details y Charges paid or credited by this
     transaction. Pie: View adjustment y Apply credit. Sin Payment methods: no es dinero recibido.
   - *Insurance Payment* queda fuera de la historia: muestra los datos de siempre y View full record.
3. **Financial details.** Un cargo: Original charge, Payments applied, Credit adjustments applied y **Outstanding
   transaction balance** (destacado, el saldo de ese cargo). Un pago o crédito: Original payment / credit (en positivo),
   Applied to charges, **Unapplied credit** (destacado) y Transaction balance en $0.00.
   - **Desvío a validar:** si un pago del seguro cubrió parte de un cargo, se suma **Insurance applied**. Sin eso los
     números no cierran (D0120: $85 cobrados, $0 de pagos y créditos, $0 pendiente). Va sólo cuando hay.
4. **Aplicaciones:** fecha de aplicación, la otra transacción (tipo · identificador, con link), Patient / Account
   (`Guarantor / Account` si es de la cuenta), referencia o motivo (en un pago, el procedimiento o el motivo del cargo) y
   el monto aplicado en positivo. Una pista arriba dice de dónde viene o a dónde va, y otra abajo qué mide el monto. La
   cuenta es la cantidad de líneas. Vacíos: "No payments or credits have been applied to this charge." / "This
   transaction has not been applied to any charges.".
5. **Links:** una transacción relacionada que está en la tabla con la búsqueda y el filtro de ahora va a su página, se
   despliega y se resalta un momento; si no está (otra vista, filtrada), abre su registro. No se tocan los filtros. El
   caso abre Treatment Plan en Clinical Mode (`?case=`); View procedure, Procedures con la fila abierta (`?procedure=`).
6. **Mensajes** cuando falta un dato: No treatment linked., Location unavailable., Adjustment reason unavailable., No
   payment method details available.
7. **Apply credit** abre el flujo de siempre con esta transacción como fuente. Suma sus aplicaciones (`onAplicar`
   devuelve cuánto va a cada cargo) y ofrece lo que falta de cada cargo, no su monto original: antes se podía volver a
   cubrir lo ya pagado.
8. **Datos** (`data/ledger.ts`): `APLICACIONES` (cierra con `creditoDisponible`), y en cada transacción `ref`, `sede`,
   `procedimiento` (D0120, D1110, D4341 y D0220; D0220 pasa a la pieza 7), `alcance` (la transferencia y el crédito por
   sobrepago son de la cuenta), `metodos`, `motivo` y `nota`. El Ledger no tiene Charge Adjustments: se ven en Billing
   (John Hayes) y en Storybook, que usa los datos del prototipo (C1, C2, P1, A1, P2).
9. El detalle descuenta el padding de su marco del ancho visible: lo alineado a la derecha se cortaba 12px.

Piezas en `LedgerRowDetail.tsx`: `tipoDetalle`, `FilasTransaccion`, `TratamientoDelCargo`, `MetodosDePago`, `Motivo`,
`Metrica` y `DetalleMovimiento` (el contenido sin el marco, que usa Billing). Storybook: *Components / Ledger /
LedgerRowDetail*.

## La flecha en las filas que se despliegan (2026-10-18)

Julián: unas tablas tenían flecha para desplegar la fila (Billing con paciente, Problem List, Treatment Plan) y otras no
(el Ledger y Ledger Transactions de los pagos, que se desplegaban igual con un clic). Tiene que ser la misma lógica en
todas.

1. **La flecha va en toda fila que se despliega**: `RowChevron` de `ui/data-table.tsx`, primera columna, gira al abrir.
   El Ledger y `LedgerAllocationTable` la suman con un hueco de 16px en el encabezado; el ancho mínimo de la tabla suma
   la flecha y su gap. A 1440 las dos siguen entrando sin scroll.
2. **El detalle arranca en la primera columna**, después de la flecha, como en Billing (DataTable): `LedgerRowDetail`
   suma `sangria` (40px en el Ledger: 12 + 16 + 12; 34px en Ledger Transactions, que usa gap de 6).
3. Una fila que **navega o abre un drawer** (Billing sin paciente, Patients, Team) no lleva flecha: no se despliega.
4. *Audit / Tables in the app* marca **Expandable rows without chevron** si alguna tabla vuelve a desplegarse sin flecha.
5. **A validar con usuarios:** si en recepción se entiende que la fila entera se abre (no sólo la flecha); la flecha es
   la pista, el clic sigue siendo en toda la fila.

## Detalle de la fila más corto y un solo link al registro (2026-10-19)

Julián, revisando el detalle con capturas:

1. **Un solo botón de pie.** View procedure, View payment y View adjustment pasan a **View full record**, el mismo
   botón (`VerRegistroCompleto`, `ui/detail-list`) que ya usan el detalle de Procedures y el menú de los findings.
   En un procedimiento sigue abriendo Clinical Mode (Procedures con esa fila abierta); en los demás, el registro.
2. **Sin Adjustment reason** (Charge y Credit Adjustment): el motivo ya es el título del bloque, así que la fila lo
   repetía ("Discount" arriba y "Adjustment reason: Discount" abajo). Se va también su nota.
3. **Sin Payment methods** en Patient Payment.
4. **Sin las frases explicativas:** *Current balance of this charge only…*, *A payment or credit has no outstanding
   balance…* y *Amounts show…* (las dos versiones). Los números y la tabla se leen solos; quedan las leyendas cortas de
   cada tabla (*Incoming / Outgoing applications*) y *Read-only summary*.

Salen `Motivo` y `MetodosDePago` de `LedgerRowDetail`. Qué validar con usuarios: si quien concilia pagos echa de menos
el método de pago (efectivo, cheque, tarjeta) en el detalle; sigue en la descripción de la fila y en el registro.

## Sin View full record en el desplegable de las tablas (2026-10-25)

- Pedido de Julián: el detalle que se despliega ya tiene toda la información, así que el botón **View full record** del
  pie sale de los desplegables de las tablas: Problem List, Procedures y las visitas de Treatment Plan (`DetalleRegistro`),
  el Ledger y la tabla de Billing con un paciente (`DetalleMovimiento`). Revierte el "un solo link al registro" del
  2026-10-19.
- En el pie del Ledger queda sólo **Apply credit** (con crédito sin aplicar) y *Read-only summary*; sin acciones, no hay pie.
- Sigue en el menú de los tres puntos de cada finding de los exámenes (ahí no hay desplegable) y en las referencias de
  *Applied transactions* (abren la transacción en el modal).
- Se pierde el atajo de un cargo de procedimiento del Ledger a Clinical Mode con el procedimiento abierto; quedan el link al
  caso de la fila Treatment y el de cada hallazgo. A validar con usuarios si se extraña.

## CON-4142 · Métricas, columnas y ⋮ de CON-3753 / CON-3755 (2026-11-12)

Comparativa con red.dev (ticket CON-4142, asignado a Abril). Lo que la app tenía distinto de Jira y de red.dev se alinea;
el diseño sigue siendo el del sistema.

1. **Métricas**: Patient balance, Patient responsibility, Unapplied credits y Open charges (en Guarantor View, Guarantor
   balance y Guarantor responsibility), cada una con un ⓘ (`InfoTip`) con el texto de red.dev. Antes: Total charges,
   Insurance paid, Patient balance y Unapplied credits, con una nota abajo. `StatStrip` suma `info` y la `nota` pasa a ser
   opcional.
   - *Responsibility* es lo que falta de cada cargo abierto. Con el reclamo todavía pendiente (`estado: 'Pending'`), se
     descuenta lo que el seguro cubriría (`coberturaSeguro`, que pasa a `data/ledger.ts`). Es un mock: a validar con la
     regla real (`summary.responsibility`).
   - En Patient View, *Unapplied credits* cuenta sólo los créditos de scope patient (CON-3753).
2. **Columnas de la historia**: Trans. Date (MM/DD/YYYY), CDT Code, Patient / Account, Type, Description, Provider,
   Amount, Trans. Bal., Ledger Bal. y el ⋮.
   - *Type* usa los nombres de Jira (Procedure, Patient Payment, Credit Adjustment, Charge Adjustment, Insurance Payment):
     antes mostraba el código.
   - Un pago o crédito de scope guarantor se lee *Guarantor / Account*.
   - *Trans. Bal.* es lo que falta del cargo; un pago o un crédito lleva "—".
   - *Unapplied Credit* (antes Credit available, siempre visible) pasa a ser opcional y arranca oculta, como dice la
     historia. Apply credit sigue en el ⋮, en el detalle de la fila y en la barra azul de la fila.
   - `ColumnPicker` suma `porDefecto`: con las columnas de entrada no se marca como cambiado y el reset dice "Reset to
     default".
3. **Orden y saldo**: de lo más nuevo a lo más viejo (CON-3753). Ledger Bal. corre sobre lo que muestra la vista. Revierte
   la decisión de 2026-09-04 (*Patient View / Guarantor View*) de correrlo sobre toda la cuenta, porque así la primera
   fila de Patient View no daba el Patient balance ($11,113 contra $10,998).
4. **⋮ de la fila**: Apply credit y *Estimation details* (el caso del procedimiento, que abre Treatment Plan en Clinical
   Mode). Sin acciones no hay ⋮: red.dev muestra "No actions available", que es un clic perdido. Mientras el menú está
   abierto se calla el tooltip de la fila (`FilaConTooltip callado`): se le ponía encima y se comía el Escape.
5. **Household** en Guarantor View (CON-4076, como red.dev): una tarjeta por persona con avatar, nombre y Guarantor o
   Dependent.
6. **Sin cambiar, a definir con Julián**:
   - Las acciones siguen como pestañas (decisión del 2026-09-07). red.dev usa botones que abren un drawer, y la regla
     del sistema dice pop ups = drawer.
   - El placeholder "Placeholder" de Notes sale del Figma y está igual en red.dev.
7. A validar con usuarios: si en recepción se extraña Unapplied Credit visible de entrada; si Responsibility se entiende
   al lado de Balance.

### Decisiones de Julián sobre CON-4142 (2026-11-12)

- **Las acciones quedan como pestañas**: no pasan a botones con drawer.
- **Notes** pasa de "Placeholder" a **"Add a note (optional)"** en Patient Payment, Credit Adjustment y Charge Adjustment,
  y también en Post payment de Billing, que es el mismo campo.
- **Título de Charge Adjustment (+)**: pasa a **"Enter Charge (+) Adjustment"**, como red.dev. Se cierra la anomalía
  *el botón dice Charge, el modal dice Credit* de arriba.

## Campo vacío: *This field is required.* (2026-11-16)

1. *Patient Payment*: Amount, Check y Bank/Branch vacíos decían *Required.*; ahora *This field is required.*, como
   Charge y Credit Adjustment (`OBLIGATORIO`, regla en [figma/README.md › Validación](../README.md)).

## CON-4142 · El Ledger se alinea con red.dev y con Billing (2026-11-19)

Pedido de Julián: mirar el Ledger del paciente y Billing de red.dev, contrastarlos con el nuestro y alinear la pantalla,
incluido qué hace cada botón y qué trae. Sin acceso a red.dev desde la sesión: la referencia es la comparativa de
CON-4142 (Ledger) y CON-4147 (Billing), revisadas en red.dev el mismo día.

1. **Los tres botones vuelven a ser botones, en la fila del título** (como red.dev y la regla de la app: botones a la
   altura del título). Cada uno abre su drawer, **el mismo `PostPaymentDialog` de Billing**: *New Patient Payment (-)*
   (Payment → Allocation), *Credit Adjustment (-)* (Adjustment → Allocation) y *Enter Charge (+) Adjustment* (una
   sección). Revierte la decisión del 2026-11-12 (*Las acciones quedan como pestañas*): con el pedido de alinear los
   botones con red.dev y Billing, dos formularios distintos para lo mismo no se sostenían, y la regla pop up = drawer ya
   lo pedía. Salen la pestaña *Transactions* y el título que cambiaba con la pestaña.
   - Con eso el Ledger toma lo que CON-4142 marcaba en los formularios: fecha de hoy cargada (16), listas de red.dev de
     Settings › Ledger: 7 métodos de pago, 13 tipos de crédito y 16 de cargo (22), *Cash Payment* de entrada (21),
     orden de campos de red.dev (20) y el título *Credit Adjustment (-)* (19).
   - `PostPaymentDialog` suma `personas`, `cargosDe`, `providers` y `hoy`; sin ellos sigue con los datos de Billing.
     *Apply to* en el Ledger: John Smith y su grupo familiar; cada persona ve sus cargos abiertos con lo que falta de
     cada uno.
   - **Monto precargado (red.dev, punto 21):** el pago arranca con el saldo abierto de quien está en *Apply to* y se
     reparte solo en *Applied*, del cargo más viejo al más nuevo (`repartir` en `LedgerAllocationTable`, prop
     `aRepartir`). Cambiar el monto lo vuelve a repartir; después se puede tocar fila por fila. Vale también en Billing.
   - `PatientPaymentPanel`, `CreditAdjustmentPanel` y `ChargeAdjustmentPanel` quedan sin uso en la app; se borran con
     sus stories al documentar.
2. **Métricas: una card por número** (`ui/stat-card`, `StatCard`), como red.dev (punto 3): rótulo, ⓘ arriba a la
   derecha y el monto, sin ícono ni divisores. Es la misma card de Billing (que se mudó de `Billing.tsx` a `ui/`) y la
   de Edit Account › Subscription, que tenía la suya a mano. Mismos cuatro datos y textos. 2 + 2 hasta 672px de
   contenedor, después cuatro en fila. El Ledger deja de usar `StatStrip apilada`.
3. **Sin *Balance due* al pie de la tabla** (punto 9): no está en red.dev y repetía el *Patient balance* de las métricas.
4. Sin cambios, porque ya estaban alineados o son decisiones del sistema: Patient / Guarantor View en la barra de la
   tabla (2), Columns en la barra (4), ⋮ sólo con acciones (10), Search / Filter / Export statement (11), Household (14).
5. **Pendiente, CON-4071:** *Apply at = Guarantor* (un pago de la cuenta que se aplica a los cargos de todo el hogar) no
   está en el drawer: *Apply to* elige una persona, como Billing. Falta definir cómo se elige el alcance.

**A validar con usuarios:** si recepción prefiere el monto precargado con todo el saldo o vacío (con el saldo a la
vista se cobra más rápido, pero un pago parcial obliga a borrar); si se entienden las tres acciones como botones al lado
del título en tablet, donde bajan a una segunda línea.

### Segunda vuelta, con el video de red.dev de Julián (2026-11-19)

Julián: "no está del todo alineado", con una grabación del Ledger de red.dev (Guarantor View, los tres drawers y el detalle
de una fila).

1. **Patient View / Guarantor View sube a la fila del título**, a la derecha de los tres botones (Tabs sm).
2. **Sin buscador, Search ni Filter** (tampoco están en CON-3753). La tabla va en su card y arriba a la derecha lleva
   *Columns* y Export statement en ícono (CON-3755 lo pide; red.dev todavía no). Expand / Collapse all sigue ahí cuando
   hay una fila abierta. El vacío pasa al texto de CON-3753: *No ledger available for this patient because no financial
   transaction has been posted yet.*
3. **Type con los rótulos cortos y los colores de red.dev** (`PillTipo`, también en Billing): Procedure naranja, Charge
   Adj rojo, Credit Adj verde, Pt Payment azul, Ins Payment violeta. Revierte el punto 7 de CON-4142 (Procedure gris).
4. **Métricas**: rótulo en mayúsculas y el monto en negro, como red.dev (`StatCard`, en las tres pantallas que la usan).
5. **Drawers:**
   - *Apply to* lista al garante como **"John Smith (Guarantor)"** en el pago y el crédito: elegirlo trae los cargos
     abiertos de todo el hogar y lo guardado queda con scope guarantor (*Guarantor / Account* en la tabla). Cierra el
     pendiente de CON-4071. En Billing, igual con el garante del paciente elegido.
   - Cada método de pago va en su caja gris, como red.dev.
   - *Adjustment type* del crédito arranca vacío ("Select credit type") y es obligatorio.
   - **Sin cambiar:** red.dev muestra datos y Ledger Transactions en una sola página; acá siguen los dos pasos (Payment →
     Allocation), por la regla de drawers con más de una sección. **A decidir con Julián.**
6. **Household:** el nombre de cada persona es un link a su ficha (pedido de Julián).

### Los drawers, tal cual red.dev (2026-11-19)

Julián: los drawers de Billing y del Ledger tienen que mostrar la información como red.dev, sin pasos. Es un solo
componente (`PostPaymentDialog`) para las dos pantallas.

1. **Una sola página, sin pasos.** Revierte los dos pasos (Payment → Allocation) del 2026-11-13: era la regla de drawers
   con más de una sección, y Julián pidió red.dev. Arriba, una card con título e ícono (*Payment Information*, *Credit
   Adjustment Information*, *Adjustment Information*); debajo, en el pago y el crédito, *Ledger Transactions*.
2. **Patient Payment:** Transaction date y Apply to; cada método en su caja gris (Amount y Payment method; con cheque,
   Check y Bank/Branch); **+ suma una fila de Check Payment en 0.00** y − la saca; Notes adentro de la card.
3. **Credit Adjustment:** Transaction date, Apply to, Adjustment type ("Select credit type") y Amount en una fila;
   Notes. **Enter Charge (+) Adjustment:** tres columnas (Transaction date, Amount, Type / Provider, Apply to, Visit
   date) y Notes, sin tabla.
4. **Ledger Transactions** (`billing/TransaccionesAbiertas`, nuevo): Txn date, Patient, Provider, Code, Description,
   Charge, Other Credit, Guar Estimate, Applied y Balance; sin Columns, sin filas que se despliegan y sin paginado;
   "Showing N open transactions" y el resumen *Amount not applied* / *Amount applied*. Salen Tooth y Surface (el
   pedido del 2026-09-07 de las 12 columnas queda reemplazado por red.dev).
   - **La lógica de red.dev:** Other Credit es lo que ya se le aplicó al cargo y Guar Estimate lo que falta. El pago
     arranca con la suma de lo que falta y *Applied* se llena solo, del cargo más viejo al más nuevo; Balance = Guar
     Estimate − Applied. *Amount not applied* es el monto menos lo aplicado.
   - **Guardar aplica de verdad:** en el Ledger el pago o el crédito queda aplicado a esos cargos (bajan su Trans. Bal.)
     y lo que sobra queda como crédito sin aplicar (CON-4073). Un pago en varios métodos es una sola transacción
     ("Cash Payment $50.00 + Check Payment #12 $20.00", como CON-3753).
5. **Lo que no se copió de red.dev, a propósito:** el selector de fecha es el de la app (red.dev usa el del navegador en
   dos de los tres); Notes dice "Add a note (optional)" (decisión del 2026-11-12, red.dev dice "Placeholder"); los
   errores se muestran al guardar con *This field is required.* en vez de apagar Save; el pie es el de los drawers de la
   app (dos botones del mismo ancho). Con un paciente sin cargos abiertos, red.dev esconde los métodos de pago y deja la
   tabla cargando; acá se ven los métodos y la tabla dice *No open transactions* (el pago queda como crédito).
6. **Household en las dos vistas** (también en Patient View), con link a la ficha de cada persona.

### Drawers sin íconos y con la lógica del video (2026-11-19)

Julián: los íconos de los títulos de sección (*Payment Information*, *Credit Adjustment Information*, *Adjustment
Information*) están en red.dev pero no van; el diseño es el nuestro y la lógica tiene que ser la del video (o la de
red.dev), sin inventar.

1. **Sin íconos** en el título de la card de datos.
2. **Sin transacciones abiertas no hay a qué aplicar** (video: Apply to con un paciente sin cargos): el pago no muestra
   los métodos de pago y Save queda apagado; en el crédito, Save también apagado. Revierte el punto 5 de la sección
   anterior (*acá se ven los métodos y el pago queda como crédito*), que era invento. La tabla dice *No open
   transactions* (red.dev deja el esqueleto de carga) y "Showing 0 open transactions"; sale la bajada *What you post
   stays as unapplied credit*.
3. **Ledger Transactions ordenada por fecha**, del cargo más viejo al más nuevo, como red.dev (antes iba agrupada por
   persona).
4. Igual que en el video: con transacciones, Save se prende aunque falten Check o Bank/Branch (se validan al guardar);
   el crédito arranca sin monto ni tipo; Enter Charge (+) Adjustment tiene Save siempre prendido y valida al guardar.
5. Siguen siendo nuestros (diseño, no lógica): el selector de fecha de la app, el placeholder *Add a note (optional)* y
   el pie de dos botones del mismo ancho.

### Lo que se publica (2026-11-19)

Julián: se publica todo menos la lógica de adentro de los drawers, que se arma en otra tanda. Salen en vivo la pantalla
del Ledger (botones y vista en la fila del título, `StatCard`, tabla en su card sin buscador ni filtro, `PillTipo`,
Household en las dos vistas con link) y Billing (métricas de borde a borde, pagos en la fila del título). Los tres
botones abren el `PostPaymentDialog` de `main`, con sus dos pasos y los datos de Billing: desde el Ledger, Apply to dice
John Smith y la fecha es la de Billing. **No se publica** lo de adentro de los drawers descripto arriba (una sola página,
sin íconos, Ledger Transactions con Other Credit / Guar Estimate / Applied, el garante con "(Guarantor)", sin
transacciones sin métodos y Save apagado): queda en el commit `2d8dfbd` de la rama `claude/exciting-brown-p9saph`.

## Patient Payment, Credit y Charge Adjustment como red.dev (2026-11-19)

**Jira:** CON-3738 *Patient Payment 2*, CON-3739 *Credit Adjustment 2*, CON-3735 *Charge adjustment 2* (epic CON-3732),
más CON-2801 (motivos) y CON-4083 (Provider no obligatorio, cancelada). Pedido de Julián con tres videos de red.dev: el
de Patient Payment "replicalo tal cual, no lo veo igual"; el de Credit Adjustment "la lógica, no el diseño"; el de
Charge Adjustment "la lógica tal cual". Todo con la **misma lógica en Billing** (`billing.md`, misma fecha).

**Un solo formulario para el Ledger y Billing.** Desde *CON-4142* (arriba) los tres botones del Ledger abren el mismo drawer
que Billing, así que `PatientPaymentPanel`, `CreditAdjustmentPanel` y `ChargeAdjustmentPanel` son drawers y las usan las dos
pantallas a través de `PostPaymentDialog` (que sólo elige cuál). La lógica pura está en `lib/ledgerAplicacion.ts`; el hook
`useAplicacion`, el contenedor `ShellLedger` y la sección `SeccionLedger`, en `ledger/formulario.tsx`.

**Lógica (CON-3738 / CON-3739)**
1. **Apply to** (`ApplyToSelect`): *Nombre (Guarantor)* = todo el hogar, *Self* y *Dependent*, con el rótulo "Apply payment
   to". Cambiar de alcance recarga los cargos (esqueleto de ~0,5 s y Save en espera, como en el video).
2. **Cargos elegibles** (`cargosAbiertos`): procedimientos y Charge Adjustments con saldo del guarantor mayor a cero, del
   paciente elegido o de toda la cuenta. El saldo es lo que falta (`pendienteDe`) menos la parte del seguro **mientras el
   reclamo está pendiente** (antes se descontaba por código en todos: un D1 preventivo quedaba en $0 para el paciente).
3. **Reparto automático** (`autoAplicar`): del cargo más viejo al más nuevo (fecha, y a igual fecha el orden de carga)
   hasta gastar el importe. Se vuelve a repartir cada vez que cambia el importe o el alcance; lo editado a mano se pisa.
4. **Patient Payment abre con el total abierto como importe**, repartido (en el video abre con 88,00 = lo que debía).
   Credit Adjustment abre vacío.
5. **Edición manual de Applied**: no se recorta en silencio; se marca la línea y se dice por qué: *The applied amount
   cannot be greater than the charge's remaining guarantor balance.* o *The total applied amount cannot be greater than
   the payment / adjustment amount.* Con el error, Save no guarda.
6. **Amount applied / Amount not applied** se recalculan al tipear. Lo que no se aplica queda en la misma transacción como
   `creditoDisponible` (crédito sin aplicar) y suma a *Unapplied credits*; lo aplicado va a `APLICACIONES`, así el cargo
   baja su *Trans. Bal.* y no vuelve a ofrecerse.
7. **Un movimiento por pago**, con un componente por método (`metodos`); antes se guardaba uno por método. El alcance
   (`patient` / `guarantor`) queda en el movimiento: un pago al guarantor se lee *Guarantor / Account*.
8. **Métodos de pago** (`METODOS_PAGO`): sólo los de tipo patient (Cash, Check, Credit Card, Electronic Transfer). Cada uno
   pide lo suyo (`CAMPOS_METODO`): Check y Bank/Branch; Authorization ID; Reference number. Con más de una fila los dos
   botones son − (todas) y + (la última); el método que suma + arranca en Check Payment, como en el video.
9. **Validaciones** (`MENSAJES`, textos de Jira): importe mayor que 0, fecha no futura, aplicado de más. Los campos
   vacíos siguen con el texto del sistema (*This field is required.*, `OBLIGATORIO`).
10. **Credit Adjustment**: sólo tipos de ajuste de crédito (antes ofrecía también *Charge Adjustment*).

**Charge Adjustment (CON-3735)**: Date, Amount, Type (los de cargo), Provider (opcional, sin valor de entrada), Apply to,
Visit date (`[None]` y las visitas del alcance elegido) y Notes; no se aplica a nada, por eso no lleva tabla. Se guarda como
`Adjustment` con monto positivo (antes, en el Ledger, como `Charge`; Billing ya lo hacía así) y queda como un cargo más
para cubrir con un pago o un crédito.

**Diseño de Patient Payment (video):** un solo paso, sin tabs. *Payment Information* en una card que se pliega con el
cuadradito, con Date y Apply to arriba, los métodos en su caja gris y **Notes adentro de la card**; debajo, *Ledger
Transactions* con sus **10 columnas** (Txn date, Patient, Provider, Code, Description, Charge, Other Credit, Guar Estimate,
Applied, Balance), el resumen y "Showing N open transactions", y el pie Cancel / Save. Se ve el efecto del importe sobre la
tabla mientras se tipea. `LedgerAllocationTable` se reescribió (es controlada) y **pierde** la flecha de fila, el detalle,
Columns, el resize y el paginado de la tabla de 12 columnas del Figma 4582:29618: red.dev no los tiene aquí. Los campos
siguen de a dos y del mismo ancho (regla de los drawers; en el video van de a cuatro). **Credit y Charge Adjustment** conservan
su diseño (Julián: "la lógica, no el diseño"): Credit en dos pasos (*Adjustment* → *Allocation*), Charge en una sola sección.

**Anomalías / diferencias con el video**
- La lista de métodos del video incluye *Insurance Payment - …* y métodos de QA; la historia pide sólo los de tipo patient.
  Se siguió la historia.
- Apply to en el video abre con "(Guarantor)" y su lista sólo muestra a la persona ("Self"); acá se listan las dos cosas.
- El video muestra "88,00" por el idioma del navegador; acá "88.00".
- El video no tiene el estado del saldo de un cargo con reclamo pendiente: Other Credit sólo se ve en esos cargos.
- La fecha de hoy y el límite de fechas futuras son los del reloj (en Billing, `HOY_BILLING`).

**A validar con usuarios:** si abrir el pago con el total y Save habilitado hace fácil cobrar de más por un clic (red.dev
lo hace igual); si recepción espera que Apply to abra en el guarantor en Patient View; y si Credit Adjustment gana con la
tabla en el mismo paso, como Patient Payment (hoy son dos pasos).

### Números de las métricas en azul (2026-11-19)

Julián: "en todas las cards de las métricas el número tiene que ser azul". `ui/stat-card` (Billing, Ledger y Edit Account →
Subscription) pasa del negro de red.dev a `text-dash-blue`, igual que las del Dashboard (`StatStrip`, `dashboard/StatCard`).
Rótulo y bajada no cambian.

## CON-3738, CON-3739, CON-3735 · Los drawers contra el video de red.dev, input por input (2026-11-20)

Julián: revisar contra el video todos los inputs de los drawers y cómo se comporta cada uno, y sacar el ícono del título.
Están todos los inputs del video; cambia cómo se comportan algunos:

1. **Sin ícono en el título de la card** (*Payment Information*, *Credit Adjustment Information*, *Adjustment
   Information*). Con el ícono se va el plegado, que era lo que hacía. Crédito y cargo no tenían el título: ahora llevan
   la misma card que el pago (`SeccionLedger`, sin la prop `caja`).
2. **Sin transacciones abiertas** (Apply to con alguien sin cargos): el pago no muestra los métodos de pago y Save se
   apaga; en el crédito también se apaga Save. Antes se podía guardar todo como crédito sin aplicar, y eso no está en
   red.dev. La tabla dice *No open transactions.*
3. **Cambiar Apply to en el pago** pone en el importe lo abierto del nuevo alcance, si hay un solo método. En el video, al
   pasar a "(Guarantor)" aparece el 88,00.
4. **El método que suma el +** arranca con Check Payment y 0.00, como el video. Antes arrancaba vacío.
5. **Credit Adjustment en una sola página**, como el pago: los datos y Ledger Transactions debajo, sin Adjustment →
   Allocation. *Adjustment type* arranca vacío ("Select credit type") y es obligatorio.
6. **Siguen siendo nuestros** (diseño, no lógica):
   - Los campos van de a dos. red.dev pone cuatro en fila en el crédito y en el cheque, y tres en el cargo.
   - Los métodos van en una sola caja gris. red.dev pone una por método.
   - El selector de fecha es el de la app.
   - Notes dice "Add a note (optional)".
   - El pie es el de todos los drawers.

**A validar:** que en recepción no se extrañe poder registrar un pago sin cargos abiertos, por ejemplo un adelanto. red.dev
no lo deja; si hace falta, es una historia aparte.

### Campos en fila y el desplegable de Apply to, como red.dev (2026-11-20)

Julián, con dos videos de red.dev: los campos van en una sola fila y le gusta más cómo se despliega *Apply to*, pero
alineado al design system.

1. **Campos en fila** (`FILA` en `ledger/formulario`, con container queries sobre la card):
   - **Crédito:** fecha, *Apply to*, *Adjustment type* y *Amount* en una fila.
   - **Charge:** tres por fila (fecha, *Amount*, *Type* / *Provider*, *Apply to*, *Visit date*).
   - **Pago:** fecha y *Apply to* ocupan las dos primeras de cuatro columnas. Cada método va en su propia caja gris, con
     todos sus campos en una fila: dos con efectivo, tres con tarjeta o transferencia y cuatro con cheque.
   - En una card de menos de 672px (576px en Charge) bajan de a dos, y de a uno en el celular.
   - Es una excepción a la regla de campos de a dos de los drawers, sólo para estos tres. `ds:campos` los saltea por
     `data-campos="fila"`.
2. **Botones − y +:** tienen un lugar fijo a la derecha, así las columnas de todos los métodos quedan alineadas aunque la
   última fila tenga los dos botones.
3. **Desplegable de Apply to** (`ApplyToSelect`): cada opción lleva un cuadradito con su ícono (edificio para la cuenta
   del guarantor, silueta para una persona), el nombre y el rol abajo. La elegida va en una caja con borde `dash-blue`,
   fondo `info-bg` y ✓. Colores, radios y letra del design system; los textos siguen siendo los nuestros (*Whole
   household*, *Self*, *Dependent*).
4. El pie de *Ledger Transactions* ya no parte "Amount not applied" en dos renglones.

### Sin Export statement en la tabla (2026-11-20)

Julián: el ícono de descargar de la barra de la tabla no va. Sale *Export statement*, que estaba por CON-3755 pero no está
en red.dev; la barra queda con Expand / Collapse all (con una fila abierta) y *Columns*. Mismo criterio que en Billing,
donde ya había salido.

## Al lado del título, sólo las acciones; los ajustes en secundario (2026-11-20)

Sin historia de Jira (pedido de Julián después del análisis de botones de acción).

1. *Patient view / Guarantor view* sale de la fila del título (no es una acción, cambia qué se ve) y va a la barra de la
   tabla, en la punta derecha, después de Columns, en `sm` como el resto de esa barra. Es la misma regla que Ledger
   options: la vista va a la altura de las herramientas de la tabla, en la otra punta.
2. Tres botones azules juntos no dejaban ver cuál es el principal. *Patient payment* queda en primario; *Credit
   adjustment* y *Charge adjustment* pasan a secundario (blanco con borde). Los textos e íconos no cambian. Lo mismo en
   Billing con un paciente elegido.

### Corrección: los tres botones en azul y las pestañas a la izquierda (2026-11-20)

Pedido de Julián: *Credit adjustment* y *Charge adjustment* vuelven a azul, como estaban (se deshace el punto 2 de
arriba). En la barra de la tabla, *Patient view / Guarantor view* va a la izquierda y Expand all / Columns en la otra punta:
en toda la app las pestañas van a la izquierda.

## Métricas v3 (2026-11-24)

Las cuatro métricas pasan a la estructura v3 con el estilo de la app (`ui/stat-card`, detalle en billing.md, 2026-11-24):
ícono por métrica (House /
UserRound para el saldo, ShieldCheck, PlusCircle, Receipt). El ancho lo decide el contenedor: una por fila hasta 448px, de
a dos hasta 896px y cuatro en fila desde ahí (con menú y ficha abiertos, a 1024 quedan 2 × 2).

## Tablas estandarizadas v2 (2026-11-24)

Pie, alineación, fechas y avatar con las reglas comunes de todas las tablas: ver `design-reference/figma/README.md`
(*Tablas estandarizadas v2*, 2026-11-24).

## Permisos de posteo y de lectura (2026-12-09)

**CON-4218, CON-3517.** Regla en README, "Regla: permisos". Sin `create.ledgerTransaction` (Riverside Care) los tres
botones quedan apagados con *You do not have permission to post transactions on this ledger.* Sin `read.ledgerTransaction`,
el aviso *Read permission denied* va arriba de la tabla, que sigue a la vista como dice la guía (pendiente de validar:
ver la tabla con el aviso de que no se puede leer es contradictorio).

## Tablet: la tabla entra entera y Applied queda a la vista (2026-12-11)

Recorrido de tablet con Julián, probado con toque a 820 × 1180 y 1180 × 820. Es de layout: sin comparativo de red.dev.

1. **La tabla desbordaba 49 px en vertical** y dejaba el ⋮ fuera de la vista. Los factores de encogido de las columnas
   sumaban menos de 1 (con cinco columnas sólo cede Description) y flex repartía sólo esa parte del sobrante. Se
   multiplican por 1000: la proporción es la misma y la tabla entra (Description cede hasta su piso).
2. **iPad horizontal:** las columnas secundarias (CDT code, Patient / account, Type, Provider) arrancan ocultas hasta
   1279, no hasta 1023: con las nueve y el menú del paciente abierto la tabla no entra en 810 px. Se prenden desde
   *Columns*.
3. **El ⋮ queda fijo a la derecha cuando la tabla desborda** (por prender columnas, o entre 1280 y ~1330), con su línea,
   como en `ui/data-table`. El pie (results, Rows per page, paginador) se ancla al ancho visible.
4. **Patient payment / Credit adjustment — Ledger transactions:** debajo de 1024 la tabla (mínimo 940 px) no entra en el
   drawer y la columna *Applied*, que es donde se escribe, arrancaba cortada. *Applied* y *Balance* quedan fijas a la
   derecha con su línea; las otras ocho columnas scrollean por detrás. Mismo contenido, nada oculto.

**A validar:** si en vertical alcanza con Charge a la vista al repartir un pago, o si conviene que *Guar Estimate* (el
tope de cada línea) también quede fija.

## Celular: una card por movimiento (2026-12-12)

README, *Celular*. La tabla propia del Ledger sigue la receta de `ui/data-table`: sin encabezado ni scroll de costado,
cada movimiento es una card con la descripción arriba y el resto de las columnas visibles como rótulo + valor de a
dos; el chevron sigue abriendo el detalle y el ⋮ queda en la card. *Columns* sigue eligiendo qué se ve; en celular no
se fuerzan las ocultas de tablet. Las cuatro acciones de arriba van en grilla de 2 × 2.

## Accesibilidad en tablet y celular (2026-12-12)

Auditoría de toda la app (`accesibilidad.md`, 14 y 24). En **Columns**, *Reset to default* es un ítem del menú (antes
un botón suelto adentro de `role="menu"`): se llega con las flechas. En **Create claim**, las filas que no se pueden
elegir van en `ink-muted` en vez de 40 % de opacidad, que no llegaba al contraste mínimo: se lee cuál es y el motivo. Los links de
paciente crecen a 36 px con el dedo. En tablet horizontal la manija para
redimensionar una columna (10 px de ancho) tiene un área de 26 × 36 px al dedo.

## Card de celular con la receta de las tablas (2026-12-14)

Pedido de Julián ("hacé lo mismo con las tablas del Ledger y Treatment plan"). Sin historia de Jira. Debajo de 768 px
cada movimiento muestra la descripción con su tipo en línea y cuatro datos: Trans. date, Amount, Trans. bal. y Ledger
bal. (`A_LA_VISTA` en `Ledger.tsx`). Los demás (CDT code, Patient / account, Provider, Unapplied credit) aparecen al
abrir la fila, arriba del detalle. Si con Columns se oculta alguno de los cuatro, su lugar lo toma el siguiente. La
flecha de abrir va a la derecha. Regla general en `figma/README.md` (Celular, 2026-12-14).
