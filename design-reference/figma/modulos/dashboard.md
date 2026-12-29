<!-- Generado partiendo dashboard-findings.md por módulo.
     Índice general: design-reference/figma/README.md -->

# Dashboard — hallazgos del Figma

# Dashboard — hallazgos del Figma (Platform Design, 9fYLxX9hlTj5unFthG4bBg)

**Jira** (funcionamiento de la app; índice en [jira.md](../../jira.md)):

- Epics: CON-2639 Dashboard – Pending Tasks · CON-3116 [Post Demo] Dashboard
- Epic CON-4175 *Dashboard 2*: CON-4176 a CON-4180 (Appointments, Waiting Room y Rooms; ver 2026-11-19, tercera tanda)
  ([historias](https://confidetally.atlassian.net/issues?jql=parent%20in%20%28CON-2639%2CCON-3116%29%20AND%20issuetype%20%21%3D%20Bug%20AND%20status%20%21%3D%20Cancelled%20AND%20%28labels%20is%20EMPTY%20OR%20labels%20%21%3D%20%22design-system%22%29%20ORDER%20BY%20created%20DESC))

Relevado 2026-08-25. Nodos:
- Provider: sección `3749:72259` → frame `3605:56445` (Default)
- Secretary: sección `3751:72342` → frames `3636:57488` (Populated) y `3632:58557` (Empty State)

## Estructura

Frame 1200×1224. Sidebar 58 · Header 64 · Page Content 1142×1165 (x=58, y=64).
Dentro: padding lateral 27 → contenido útil 1088.

| Fila | y | alto |
|---|---|---|
| Page Title | 24 | 19 |
| View Toggle Row | 59 | 35 (toggle 200×35, alineado a la derecha) |
| Stat Cards Row | 110 | 137 |
| Panels Row | 263 | 671 |
| Panel full-width | 950 | 191 |

**Orden de paneles según rol:**
- Provider: Appointments · Pending Task · Rooms→"Coming soon"
- Secretary: Pending Task · Appointments · Rooms (7 operatorios)

## Especificaciones confirmadas

**Stat Card** — `p-24`, `radius 8`, `shadow 0 4px 4px rgba(0,0,0,.05)`, `gap 8`.
Header: título 15px Inter Medium; icon slot 28px con glifo 18.05px; gap 41.
Valor 26px Bold; delta 13px `#b8b8b8`. Gap 2 entre ambos.

**Panel** — `radius 8`, `shadow 0 4px 14px rgba(100,100,100,.25)`.
Header 46px alto, `px-16 py-12`, título 13.5px Inter Bold.
Body `p-16`, `gap 12`.

**Appointment Card** — `radius 5`, `px-6.01 py-7.35`, `gap 6.68`,
`drop-shadow 0 4px 2px rgba(0,0,0,.05)`. Avatar 37.43 (`radius 10.69`).
Chips TR/CC alto 24.06 `radius 6.68`. Caja de hora 41.17×53.61 `radius 9.77`.
CTA azul `#1d56bc` `radius 6` `py-8`, texto 10px Medium.

Paleta encontrada: `#1d56bc` (azul), `#1a804d`/`#f0fcf5` (success),
`#fbe5e5` (danger light), `#f6f6f6` (campo), `#4a5565` (texto secundario),
`#1a1a1a` (nombre), `#b8b8b8` (delta), `#0f172a`, `#e4e4e7` (borde).

Tipografía: **Inter** en todo el archivo.

## Anomalías detectadas EN EL FIGMA

1. **Las dos filas no comparten grilla.** Stat cards: 352.343 de ancho, gap 15.485.
   Panels: 351.333, gap 17. Las columnas quedan desfasadas ~1px entre filas.
   El intent limpio sería 352 / 16 (3×352 + 2×16 = 1088 exacto).
2. **`30-02-2026`** en el date picker de Appointments — el 30 de febrero no existe.
3. **Dos paneles titulados "Rooms"** en la vista Provider: el tercero de la fila
   (que muestra "Coming soon") y el full-width de abajo (vacío).
4. **Nombres de capa que no coinciden con el contenido:** `Panel — Rooms` renderiza
   Appointments; `Panel — New (Coming Soon)` renderiza un header "Rooms";
   `Panel — Pending Task (Full Width)` también renderiza "Rooms".
5. **Idioma mezclado en el toggle:** "Recepcionista" (ES) junto a "Provider" (EN).
6. **Sidebar corto en Secretary (Populated):** 1067px de alto en un frame de 1234 —
   le faltan 167px. En Provider sí llega (1224).
7. **Page Content arranca distinto entre frames de Secretary:** y=64 en Populated
   (pegado al header) vs y=74 en Empty State (10px de aire). Mismo header de 64.
8. **La escala tipográfica se derrumba dentro de los cards.** El chrome exterior usa
   15/26/13px, pero los appointment cards usan 11/9/8 y el badge "Check In" queda en
   **5.87px** — ilegible. Parece un componente pegado y escalado ~0.75×.
9. **Título de panel en 13.5px** (medio píxel) contra 15px del stat card.

---

## Qué se aplicó en la réplica (2026-08-25)

Decisión del usuario: **proporciones fieles con tamaños cómodos** +
**arreglar solo lo visual, el contenido va tal cual**.

### Corregido (visual)
- **Punto 1 — grilla unificada.** Ambas filas usan ahora `gap: 16px` y comparten
  columnas. Verificado por medición, no a ojo: las tres columnas de stat cards y
  las tres de paneles arrancan en la misma `x` (81 / 451 / 822 a 1200px).
- **Puntos 6 y 7** no existían en la implementación: el sidebar ya se estira a
  toda la altura por flex, y el contenido ya arranca pegado al header.
- **Alturas de panel:** el Figma fija los tres en 671. La grilla los estira a la
  columna más alta en lugar de que cada uno abrace su contenido.

### Escala tipográfica
El chrome exterior se mantiene igual al Figma (15 / 26 / 13px). Los internos de
los cards suben ~1.3× y con piso de 11px:

| Elemento | Figma | Réplica |
|---|---|---|
| Título de panel | 13.5 | 15 |
| Nombre de paciente | 11 | 13 |
| Badge "Check In" | **5.87** | 11 (piso de legibilidad) |
| Chips TR/CC | 9 | 11 |
| Texto de campo | 9 | 12 |
| Hora | 8 | 11 |
| CTA | 10 | 13 |
| Badge de operatorio | 8 | 11 |

Al subir la escala, el bloque del paciente dejaba de entrar a lo ancho y truncaba
"Noah James Smith". Se recuperaron 6px achicando gaps (avatar 10→8, toolbar 6→4)
en vez de bajar la tipografía. Margen actual: 0px — un nombre más largo va a
truncar con elipsis.

### Dejado tal cual (contenido)
- `30-02-2026` en el date picker.
- "Recepcionista" junto a "Provider" en el toggle.
- Los dos paneles titulados "Rooms" (el de "Coming soon" y el full-width vacío).

### No replicado
La foto real del paciente (`Noah James Smith`) se reemplazó por un avatar de
iniciales, en línea con el resto de la réplica, que usa mock data propia.

### Pendiente
El **Header y el Sidebar del Figma difieren** de los de la app: el Figma tiene
"Hi! Dentist Sarah", selector "Abril - Los Angeles", atajo ⌘ en el search, avatar
con foto y un ítem de ayuda en el sidebar. Fuera del alcance de esta pasada
(el pedido era la pantalla del dashboard).

---

## Filtro por fecha y popover de detalle (Dashboard)

### El date picker ahora filtra
El chip de Appointments era estático. Ahora abre un calendario y filtra la lista
del panel. El componente sigue el `Calendar` de la librería **shadcn/ui kit for
Figma** que usa el archivo (encontrado con `search_design_system`), pintado con
los tokens de la app: día seleccionado en `--color-dash-blue`, bordes `#e4e4e7`,
tipografía 11–12px.

Extras sobre el diseño, marcados como propios:
- Los días **con turnos llevan un punto** debajo del número.
- Fecha sin turnos → estado vacío ("There are no appointments scheduled for this
  day"), en línea con el que ya usaba el sistema original.

**Conflicto resuelto:** el Figma muestra `30-02-2026`, una fecha que no existe.
Mientras el chip era decorativo se replicó tal cual (anomalía 4), pero al volverse
un filtro real no puede ser el valor seleccionado — no se puede elegir el 30 de
febrero. El default pasó a **28-02-2026**. Es la primera vez que la regla
"contenido tal cual" choca con "que funcione"; ganó que funcione.

### El detalle del paciente es un popover anclado, no un modal
El nodo `3632:58405` se llama "Patient Details Modal", pero **dentro del frame
está en `x=207`**, o sea flotando pegado al panel de Appointments — no centrado.
Estaba implementado como modal con overlay oscuro; ahora:

- se ancla a la card que se clickeó, 10px a su derecha
- **voltea a la izquierda** si no hay lugar en el viewport
- sin overlay oscuro; cierra con click afuera o Escape

Archivo renombrado a `PatientDetailsPopover.tsx` para que el nombre no mienta,
igual que mienten varias capas del Figma.

### Ajustes sobre el date picker y el popover

- **El borde azul es sólo estado activo.** El Figma trae el trigger con borde
  azul permanente; se cambió a `#e4e4e7` en reposo y azul al abrir, igual que el
  search y el selector de locación. Es una desviación deliberada del diseño.
- **El trigger se ve como los demás inputs**: `h-8`, radio 6, borde `#e4e4e7`,
  sombra `0 1px 2px rgb(0 0 0/.05)`, 13px. Medido contra el input de búsqueda del
  header: mismos cuatro valores.
- **El popover acompaña el scroll.** Estaba en `position: fixed` con coordenadas
  de viewport, así que al scrollear la card se iba y el popover quedaba clavado.
  Ahora usa `position: absolute` con coordenadas de documento
  (`rect.top + scrollY`) y se monta por portal en `body` para que no lo recorte
  el `overflow-hidden` del panel. Verificado: la separación card↔popover se
  mantiene en −4px antes y después de scrollear 300px.


## Rediseño del 2026-08-28 (`4430:57451`)

Ver el resumen en el README. Anomalías nuevas de este frame:

54. **El dashboard se titula "Patients".** Es la home del sidebar y muestra
    turnos, sala de espera y salas, pero el H1 dice lo mismo que la lista de
    pacientes. **Confirmado como error**: en el prototipo dice "Dashboard".
    Es la única de este frame que no se replica.
55. **El popup del paciente** (`4430:57474`) dice **"Start Enconter"** sin la u,
    abrevia "Reason for Visit" a **"Rsn for Visit"**, y repite **"Height"** en
    las dos medias filas, con el mismo valor. Además el icono ↑A
    (`AArrowUp`, "tamaño de texto") se usa tanto para Rsn for Visit como para
    Height.
58. **Mezcla de idiomas** en ese mismo popup: "17 Marzo, 2024" en una interfaz
    íntegramente en inglés. Ya pasaba en la versión anterior con "15 Marzo".

El resto se replica tal cual, con **una excepción**: el bloque del motivo de
la visita, que Julián pidió mejorar. En el frame el motivo es texto gris de
11px, truncado y apretado contra el label en la misma línea; siendo el dato
que explica la visita, pasó a renglón propio, completo y legible, con el label
arriba en el estilo de etiqueta en versalitas que ya usa la tira de stats.
De paso ahí se escribe **"Reason for Visit"** en vez de "Rsn", y el icono deja
de ser el de tamaño de texto (`AArrowUp`) para pasar a uno de historia clínica.
Los otros textos de la anomalía 55 —"Start Enconter", "Height" repetido— siguen
tal cual.


## Filtros del dashboard (2026-08-28)

Los dos embudos del frame están dibujados pero sin menú. En el prototipo
despliegan una lista de checkboxes y filtran de verdad; sin nada tildado se
muestra todo, y el botón lleva un contador cuando hay filtro activo.

- **Pending Task** filtra por Clinical Note / Lab Orders / Prescriptions /
  Referrals. Son las mismas categorías que estaban como tabs, así que **los
  tabs se sacaron por redundantes**.
- **Appointments** filtra por operatorio. El diseño no dice por qué debería
  filtrar; se eligió el único campo con variación en la card.

Efecto lateral: como el filtro funciona, cada tarea lleva su categoría real.
El frame rotula las cuatro cards "Referrals" bajo el tab "Clinical Note"
(anomalía 20) — eso sólo se sostiene en un mockup estático.


## Botón "Start Enconter" del popup (`4430:57478`)

Medido sobre el nodo: **142×32, radio 8, verde `#1e9850`**, texto 13 semibold
con el play a la izquierda y el chevron a la derecha. Es el mismo botón que la
ficha del paciente, y estaba mal replicado: iba como pastilla de 44 de alto,
estirada a todo el ancho y en otro verde (`#28c563`). De paso el de la ficha
usaba `#1a7f4b`; los dos quedaron en `#1e9850`, que además es el verde
"Check-in" del calendario.

## El bloque del motivo de visita: tres intentos

1. **Label arriba, valor abajo.** Resolvió el truncado del frame pero el motivo
   seguía a 13px, el mismo cuerpo que el plan.
2. **Motivo como titular** del panel celeste, a 15px semibold con una línea de
   separación. Tampoco convenció.
3. **Aplanado** (el actual). El problema no era el tamaño del texto sino el
   anidado: card `#fafbfe` → panel `#eef5ff` → card blanca, tres capas en un
   popup de 360. Ahora el motivo es **una fila igual a las de abajo** —es un
   dato del paciente como Height o Mobile Number— y el plan de tratamiento
   queda como la única pieza destacada, con la barra de acento azul del
   sistema. El panel celeste desapareció.

El chip **"+5"** de los procedimientos ahora despliega los ocho y vuelve a
plegar con "Show less". Ver la regla general en el README.

El botón "Start Enconter" mantiene el verde y el radio del nodo `4430:57478`
pero va en el escalón **md** (36 de alto): los 32 del nodo quedaban chicos al
lado del avatar.


## El filtro de fecha manda sobre todo el dashboard (2026-08-28)

Antes cada bloque tenía su mock fijo y sólo Appointments filtraba, así que el
día del encabezado no tenía nada que ver con lo que se mostraba. Ahora **todo
cuelga del filtro de fecha** del panel de Appointments: encabezado, tira de
stats, sala de espera, salas y tareas. Los datos por día viven en
`src/components/dashboard/dashboard-data.ts`.

- El encabezado dice **"Today"** sólo si la fecha elegida es realmente hoy; si
  no, el día de la semana que corresponda.
- **Los números de la tira se calculan de las listas**, no son un mock aparte.
  El frame dice 6 / 3 / 2 mientras el panel muestra tres turnos; el día por
  defecto se armó con seis turnos, dos ya completados, para que el número del
  Figma sea cierto en vez de una etiqueta suelta.
- Hay tres días cargados (28-02, 03-03 y 10-03 de 2026), marcados con punto en
  el calendario. Cualquier otro día muestra los estados vacíos de cada panel.

Verificado: al pasar del 28-02 al 03-03, el encabezado cambia de
"Saturday • February 28, 2026" a "Tuesday • March 3, 2026", los stats de
6/3/2 a 3/1/1, los turnos de 9 a 4, las salas ocupadas de 4 a 2 y las tareas
de 8 a 4.

## "Edit appointment" en el kebab de la card

El kebab del frame está dibujado sin menú. Despliega **"Edit appointment"**,
que abre **el mismo modal de New Appointment** con los datos de la card ya
cargados: paciente, provider, operatorio, la fecha del dashboard, la franja
horaria derivada de la hora de la card y el estado. El título pasa a
"Edit Appointment" y el toast final dice "updated" en vez de "booked".


## Actualización del popup del 2026-08-28 (`4430:57474`)

El frame se rehizo y quedó muy cerca de la propuesta aplanada: **se fue el
panel celeste** y el plan pasó a una card blanca con barra de acento azul de
3px (`#1d56bc`). Dos cambios más:

1. **El motivo de la visita vive adentro de esa card**, como primera fila,
   separado del resto por un hairline `#f2f2f2`.
2. **Los procedimientos dejaron de ser chips**: ahora son una tabla
   CODE / PROCEDURE con la cabecera `#f9f9f9` de Insurance y Documents, y el
   total abajo a la derecha.

Lo que no se replica:

- Se mantiene **"Reason for Visit"** escrito completo y el icono de historia
  clínica, que Julián pidió al mejorar este bloque. El frame volvió a
  "Rsn for Visit" con el icono de tamaño de texto (`AArrowUp`). Con el label
  largo el motivo no entra en una línea, así que **envuelve** en vez de
  truncarse.
- El frame lista dos procedimientos y **cruza los códigos**: pone D0120 en
  "Bitewings – four radiographic images" y D1110 en "Periodic oral evaluation",
  al revés de como aparecen en el resto del archivo (anomalía 59). Se usa el
  mapeo correcto, y la tabla muestra los ocho del plan con scroll — el mismo
  Visit 1 del New Appointment.
- El botón queda en el escalón **md** (36) y no en los 32 del nodo, como pidió
  Julián.


## Reprogramar un turno (2026-08-28)

Editar un turno y cambiarle la fecha **lo mueve de día de verdad**: sale de la
lista del día viejo y entra en la del nuevo.

El dashboard **no salta solo** a la fecha nueva: eso hacía perder de vista el
día en curso. El toast informa el cambio y **ofrece ir**:
*"Mara Otero rescheduled to 03-03-2026."* con un botón **"Go to Mar 3"**.
Decide el usuario. Los toasts con acción duran 9 segundos en vez de 3,2, para
dar tiempo a decidir.

Verificado: Mara Otero pasa del 28-02 al 03-03; el 28-02 queda con 5 turnos en
vez de 6 y ella aparece en el 03-03, con los stats de los dos días recalculados.

Para eso el campo **Date del modal dejó de ser un select** con tres fechas
fijas de 2025 (`12-03-2025`, `13-03-2025`, `14-03-2025`, el placeholder del
frame) y pasó a ser el calendario: sin eso no había forma de reprogramar a un
día cualquiera. Los dos campos de hora sí conservan ese placeholder raro del
Figma.

## El calendario, estilo shadcn

El popover del date picker sigue ahora el componente `Calendar` de shadcn, con
los tokens de la app:

| | |
|---|---|
| Celdas | 36×36, `text-sm` peso normal, `rounded-md` |
| Hover | `bg-accent` / `text-accent-foreground` |
| Elegido | `bg-primary` / `text-primary-foreground` |
| Hoy | `bg-accent` |
| Días de otro mes | `text-muted-foreground opacity-50` |
| Cabecera | mes centrado en `text-sm font-medium`, navegación en los extremos |
| Navegación | botones fantasma de 28 con borde `border-input`, al 50% de opacidad hasta el hover |
| Popover | `bg-popover` con borde y `shadow-md` |

Se conservan los dos agregados propios: los saltos de año y el punto azul en
los días con turnos.


## El filtro de fecha sube al nivel de la pantalla (2026-08-31)

Vivia adentro del panel de Appointments, y desde ahi mandaba sobre las tres
columnas: metido en una de ellas parecia filtrar solo esa. Ahora esta arriba,
al lado del titulo, con una linea que dice explicitamente su alcance
-"Appointments, waiting room and tasks follow this date."-.

Al lado, un boton **Today** para volver al dia sin abrir el calendario y buscar
la fecha. Desaparece cuando ya estas en hoy: no tendria nada que hacer.

**Bug que aparecio con la mudanza**: el desplegable del calendario iba con
`right-0`, o sea que se abria hacia la izquierda. Colgado del panel de
Appointments, que estaba a la derecha, funcionaba; arriba a la izquierda del
dashboard quedaba en x=-136, fuera de pantalla. Ahora alinea por la izquierda y
tiene tope de ancho.

## Stat strip: una linea para el numero (2026-08-31)

El rotulo iba arriba y el numero abajo, en 26px, lo que partia cada metrica en
dos lineas y dejaba el numero lejos de lo que nombra. Ahora **rotulo y numero
van en la misma linea** -el numero baja a 18px para entrar- y el detalle
-"2 completed"- abajo. La tira paso de 88 a 72 de alto.

Las tres metricas comparten el celeste y el azul de Appointments. El frame le
daba un color distinto a cada una -naranja y violeta-, y eso leia como si el
color dijera algo: son el mismo tipo de dato del mismo dia, asi que el color no
las distingue, solo las agrupa. Queda como **desviacion deliberada**.

## Pending Task sin hueco al final (2026-10-06)

Las 8 tareas del día en tres columnas dejaban la última fila con dos y un hueco blanco a la derecha. Desde 1360px van
cuatro columnas (4 × 2); más angosto siguen tres, porque con cuatro se cortaba el nombre del paciente.

## Una sola superficie para las cards (2026-10-06)

Appointments, Waiting Room, Rooms y Pending Task usan `InnerCard` con la sombra nueva `shadow-inner-card`
(0 1px 3px, 8%) y un borde fino `line`: la de antes (0 4px 2px) se veía dura. Es la misma de los turnos del Patient
Dashboard y de las cards chicas de Patients y Scheduling. Ver *Elements / Cards → Card inside a panel*.

## Stroke más tenue y más fino en las cards de adentro (2026-10-06)

Julián: "el stroke de las cards lo haría un gris más tenue y la línea más finita". `shadow-inner-card` lleva ahora la
línea: 0 0 0 0.5px negro al 10% (en retina medio pixel; en una pantalla común 1px en #f0f0f0, antes #e4e4e7), más la
sombra suave. Un `border-[0.5px]` no sirve: Chrome lo redondea a 1px. Igual en el Patient Dashboard (turnos, tareas y
las listas de Pending documents, con `shadow-hairline`).

## El stroke va por dentro de la card (2026-10-06)

En Today Appointments (Patients) el stroke se veía raro: la lista tiene scroll y recortaba la línea, que iba por fuera
de la card, arriba y a los costados; sólo quedaba la sombra de abajo. Ahora la línea es `inset` (por dentro, negro al
12%) y la sombra de afuera casi no se nota (0 1px 2px, 4%): el borde es igual en los cuatro lados en todas las cards de
adentro.

## Today, a la altura del selector de fecha (2026-10-09)

Julián: "los inputs de date y today no tienen la misma medida". El selector mide 32px (`h-8`, como el resto de los
inputs) y Today estaba armado a mano en 36px (`h-9`), así que quedaba más alto y desalineado. Ahora Today es
`Button` secondary **md** (32px) y conserva la misma sombra sutil que el selector, para que se lean como par.

La fila se mudó a `FiltroFecha` (exportado de `Dashboard.tsx`) para documentarla: *Pages / Parts / Dashboard* pasa a
Playground, Parts, States (otro día, hoy, hover, calendario abierto, y el botón de filtro sin y con filtro) y Specs (las
dos alturas leídas del render).

## Sombra de las cards más suave (2026-10-10)

Julián: "los shadows de las cards madre están muy duros". De tres propuestas, las cards madre van con la A:
`shadow-panel` pasa a `0 1px 2px rgb(16 24 40 / 6%), 0 1px 3px rgb(16 24 40 / 8%)` (antes la del Figma, `0 4px 14px`
gris al 25%). Los números (`StatCard`, `StatStrip`) dejan su sombra propia del Figma (`0 4px 4px`, 5%) y usan la misma
que los paneles. La B queda para los pop ups flotantes, empezando por el detalle del paciente que abre la card de turno
(`PatientDetailsPopover`, antes `0 8px 28px` al 22%): `shadow-floating`. Las *Especificaciones confirmadas* de arriba quedan como estaban en el Figma;
esto es una desviación deliberada (ver `figma/README.md`). El detalle de las variantes, en `design-system.md`.

## El selector de fecha, alineado con el filtro de Notifications (2026-10-12)

Julián preguntó si el input de fecha del Dashboard estaba alineado con el filtro de fecha nuevo de Notifications. Tenían
la misma base (32px, borde, radio, sombra, ícono, días de 36px, puntos) pero se separaban en el texto (regular y un
color escrito a mano), el formato, el hover, el foco de teclado, el popover y cómo se marcaba hoy. Con su ok:

1. **Un solo calendario**: `MonthCalendar` (en `ui/date-picker.tsx`) lo usan el `DatePicker` y el `DateFilter`. Hoy va
   en azul y negrita en los dos (antes, en el `DatePicker`, con fondo celeste; el celeste ahora es el medio de un rango).
2. **Popover de Radix** también en el `DatePicker` (antes una caja propia): Escape lo cierra, el foco vuelve al campo y se
   da vuelta si no entra (en New appointment ahora abre hacia arriba en vez de cortarse). Mismo radio y anillo que el
   del filtro.
3. **Dos looks del campo**, con las clases compartidas (`fechaTriggerClasses`):
   - `field` (formularios y drawers): dd-mm-aaaa como el Figma, texto regular y foco con borde azul, como los demás
     campos (`control()`).
   - `toolbar` (Dashboard): **"Feb 28, 2026"**, medium, hover gris y anillo de foco: el mismo campo que el filtro de
     Notifications.
4. **Formato "Feb 28, 2026" en el Dashboard** (decisión de Julián): `28-02-2026` venía del Figma, pero en EE. UU.
   `03-04-2026` se lee 4 de marzo o 3 de abril. En los formularios queda dd-mm-aaaa (anomalía del Figma conservada).
5. El texto del campo pasa a `text-ink` (antes `text-[#0f172a]`, sin token). Al abrir, el calendario muestra el mes del
   día elegido (antes quedaba en el mes en que se abrió la primera vez, aunque Today cambiara el día).

La ilustración de ayuda (`help/demos.tsx`) muestra el chip como "Feb 28, 2026". Verificado: elegir un día cierra y
cambia el campo; Today y reabrir muestran el mes de hoy; Escape devuelve el foco; `ds:campos` sin problemas en los
siete drawers con fecha; e2e en `tests/dashboard.e2e.ts`.

**Para validar con usuarios:** si en recepción "Feb 28, 2026" se lee más rápido que 28-02-2026 (y si conviene llevarlo
también a los formularios), y si alguien extraña el fondo celeste de hoy.

## Propuesta: el Dashboard con volumen, dos variantes (2026-10-12)

Julián: "la app maneja volúmenes de información importantes, ¿qué se te ocurre para cuando tenemos muchas cards?". Con un
día real de una clínica de cinco sillones (35 turnos, 8 en la sala de espera, 28 tareas; `DIA_CARGADO` en
`dashboard-data.ts`, `?day=busy`) el Dashboard mide **10.614px** en escritorio y **16.882px** en el celular, y Pending
Task arranca a los 8.630px. Las causas: cada turno y cada tarea es una card de 190px, las listas crecen sin tope y
empujan lo de abajo, no hay orden (los turnos vienen 10:00, 10:30, 11:00, 11:30, 08:30, 09:00) y las tres columnas
crecen cada una por su lado.

Pidió dos variantes para elegir. Están las dos andando en la app, con un selector arriba del Dashboard (`BarraPropuesta`,
`?variant=a|b`), y en *Proposals / Dashboard with volume*. La versión actual no cambia. El día cargado tiene **los mismos
campos que el día de la demo**, sólo más cantidad.

**Lo común a las dos**:
- **Filas en lugar de cards** (`DashboardRows.tsx`), con **el mismo contenido de cada card**. Turno (`AppointmentRow`):
  hora, iniciales, nombre (abre la ficha rápida), Check In, provider, operatorio, los chips **TR** y **CC**, **Check Out**
  o **Cancel** (el mismo aviso que la card, `accionTurno`) y el kebab con Edit appointment (`MenuCard`). Tarea
  (`TaskRow`): paciente, Requested, el documento, Expired date, Register, Expiration date y **Complete this Task**
  (`completarTarea`). Salas: la misma `OperatoryCard`. La fila se adapta al ancho de su lista con `@container`: en
  renglones en angosto (el botón baja a su renglón si no entra, para no cortar provider y operatorio), en columnas desde
  768px.
- **Grupos con lo que ya dicen los datos** (`ui/list-group`, *Elements / List group*): los turnos en Scheduled (por hora)
  y Completed (plegado; es el dato de "2 completed"), las tareas por tipo (las cuatro categorías del filtro). La Waiting
  Room, sin grupos y en el orden de siempre.
- La tira de números, los filtros, los vacíos y la edición son los de siempre.

**A · Board (todo a la vista).** Appointments, Waiting Room y Pending Task a la par desde 1200px, cada panel con **alto
máximo** (la pantalla menos el encabezado, mínimo 520px) y su scroll, con los rótulos de grupo pegados arriba; las salas,
abajo, en grilla (tres por fila, seis desde 1536px: más angosto el nombre se cortaba). Debajo de 1200px, una lista por vez
con tabs. Con el día cargado: 1.214px de alto y Pending Task a la vista.

**B · Focus (la clínica primero).** Arriba, Waiting Room (con tope de 5) y Rooms a la par; abajo, Appointments y Pending
Task en una sola lista a lo ancho con tabs, en columnas como una tabla y con tope por grupo. Con el día cargado: 1.517px.

### Corrección: el contenido de las cards no se toca (2026-10-12)

Julián, sobre la primera versión: "hay datos que no debes cambiar o no agregues cosas que no están en la pantalla
original: en las cards faltan TR y CC, que son los botones rojos y verdes, y los botones de Check Out y Cancel". La
primera versión había inventado contenido, contra la regla de este módulo ("arreglar sólo lo visual, el contenido va tal
cual"). Se sacó todo lo que no estaba en las cards:

- El flujo Check In → Seat → Check Out que movía pacientes entre listas (vuelven Check Out y Cancel, con su aviso).
- Los minutos de espera con umbrales de color, el "en el sillón" y la columna *In the clinic* (vuelve *Waiting Room*).
- Los vencimientos inventados ("Overdue 3 days", grupos Overdue / Due today / Later) y "Complete" en lugar de "Complete
  this Task".
- La card "Next" con el único botón azul, la pill "New", "Open Scheduling", "Go to appointment" en el kebab y la barra
  de color por estado (decía estados que la card no tiene: todas dicen Check In).
- Los cambios en la tira de números ("longest 27 min", encuentros contados del sillón) y el paciente de cada sala.

Quedan el diseño de filas, los grupos, el scroll por panel, los tabs y los anchos.

**Anomalía que se mantiene, para decidir aparte:** los turnos completados siguen mostrando **Check Out**, como en la card.

**Qué validar con usuarios:** si recepción deja el dashboard abierto todo el día en un monitor (favorece A); si los
odontólogos quieren ver sólo sus turnos por defecto (el viejo toggle Provider / Recepcionista, como filtro por rol).

## Cierre de la propuesta: el layout de siempre, filas y "Show more" (2026-10-12)

Julián, después de ver A y B: "me quedo con la opción que tenemos", y para toda la app, cuando hay muchas cards o mucha
información, **como en la A: un scroll y un "Show more" que lo activa**, con **las cards que se diseñaron para la A**,
que ocupan menos. Las variantes, el selector de propuesta y la página *Proposals / Dashboard with volume* se borraron.

- **Layout:** el del Figma, sin cambios (Appointments · Waiting Room · Rooms y Pending Task a lo ancho).
- **Filas:** turnos y sala de espera con `AppointmentRow`, tareas con `TaskRow` (`DashboardRows.tsx`), con el mismo
  contenido que las cards. `TaskRow` vuelve a mostrar el tipo (en la A iba en el rótulo del grupo) y pasa a columnas
  recién desde 1024px de lista. Las salas siguen con `OperatoryCard`.
- **Tope y scroll** (`ui/show-more`, *Elements / Show more*): se ven 5 turnos, 5 en espera, 6 salas y 5 tareas; "Show N
  more" abre el resto adentro de un scroll (alto máximo `min(70vh, 640px)`, nunca menos que cerrado) sin estirar la
  página, con un degradé abajo que avisa que hay más; "Show less" vuelve. El orden de las listas es el de los datos.
- **Día cargado:** `?day=busy` sigue cargando 35 turnos, 8 en espera y 28 tareas en la fecha de la demo para ver el
  Dashboard con volumen (*Pages / Dashboard Busy Day*): 1.381px de alto contra 10.614px con cards.
- Las acciones de las cards pasaron a funciones compartidas (`accionTurno`, `completarTarea`): la card y la fila hacen
  lo mismo.

## Filas: la hora en su caja y las tareas agrupadas (2026-10-13)

Julián: "veo medio descolgado el horario" y en Pending Task "quedó muy separado el nombre, el request, los iconos".

- **La hora vuelve a la caja de la card** (`bg-dash-field`, reloj y hora, la "caja de hora" del Figma): en la fila
  angosta va a la izquierda y ocupa el alto de toda la fila, así la ancla; antes era texto suelto arriba y quedaba
  colgando sobre el hueco de los renglones de abajo. En la fila ancha, la misma caja en una línea (72×32).
- **Tareas agrupadas:** cada parte va pegada a la que acompaña, como en la card: el tipo con Requested, el paciente con
  el documento y Expired date, y las fechas a continuación. El aire libre queda antes de Complete this Task, no entre los
  datos. Antes los anchos fijos y un espacio flexible en el medio las repartían por toda la fila.

## Saludo en dos renglones, sin emoji (2026-11-30)

Julián pidió normalizar el icono de la fecha y el otro que aparece en el header (el 👋 y el 📅), o propuestas. De tres
(A: iconos en cuadrado; B: dos renglones; C: sólo la fecha) eligió la **B**.

- **Calendario** Lucide de 16 en `CAJA_ICONO` de 32 (ícono que nombra, como la campana; *Foundations / Icons*): el mismo
  `Calendar` del campo de fecha. Se van los emoji, que se dibujaban distinto en cada sistema y el 📅 tenía fecha fija.
- **Dos renglones fijos:** el saludo del Figma ("Hi! Dentist Sarah", 14px medium, `ink`) y abajo la fecha ("Monday,
  November 30, 2026", 13px, `ink-muted`). Sin la animación de escritura de 2026-10-13: el saludo y la fecha se leen a la
  vez y ya no hace falta la mano.
- Reemplaza la sección de abajo (icono 3D, 2026-10-18) y la animación de "Nueva organización" (2026-10-13).

## Icono 3D en el saludo (2026-10-18)

Julián marcó el calendario del saludo ("Sunday - October 18, 2026"): ahí va el icono 3D, con la estética de la manito.

- Es el **emoji nativo** 📅 (el mismo recurso que 👋). Cambia **sólo ese icono**; el campo de fecha y *Today* de la fila
  de abajo, la tira de números y los formularios siguen con el icono lineal (una versión anterior los había cambiado).
- El saludo pasa de 19 a **16px**: a 19 se veía enorme al lado de los controles.
- **A validar:** el emoji se dibuja distinto según el sistema; el 📅 muestra una fecha fija ("17").

## Cada fila, su card (2026-10-13)

Julián: "debe ser estilo card, no debe estar todo unido; si no, no tiene continuidad el diseño" (Appointments, Waiting
Room y Pending Task). Las filas estaban todas en una caja de línea fina con divisores; ahora **cada fila va en su card
interna** (`TARJETA_INTERNA`: blanca, línea de medio pixel y sombra suave), con 12px entre una y otra, igual que las
salas de la columna de al lado y los turnos del Patient Dashboard. Adentro no cambia nada; el margen interno pasa a
10px parejo en los cuatro lados (antes 12 a la izquierda y 8 arriba y a la derecha). Lo hace `ListGroup`, así que el
Pending Task del Patient Dashboard toma lo mismo.

## Nueva organización: salas arriba, turnos a lo ancho y colores por acción (2026-10-13)

Julián pasó una imagen con la pantalla reorganizada y estos pedidos: Appointments y Waiting Room llenando el ancho, los
operatorios arriba "para que no ocupen espacio" (abierto a otra propuesta), un color por botón "para no confundir al
usuario", un botón al lado de Today para las preguntas frecuentes, que las filas ocupen toda la card blanca sin
cortarse, y en el Topbar el "Hi! Dentist" escribiéndose y después la fecha del día con otro ícono que no sea la mano.

- **Salas en una tira arriba** (`dashboard/OperatoryStrip.tsx`, *Components / Dashboard / Operatory strip*): una fila
  de `OperatoryCard` sobre la página (`enPagina`: card de página, sin borde) que llena el ancho. Cuántas entran sale del
  ancho: cada card mide al menos 232px, lo justo para "Operatory name" con la pill más larga (Unavailable); con 200px el
  nombre se cortaba. Las que no entran van a "Show N more" (la regla de listas largas), así que la tira nunca empuja los
  turnos para abajo: a 1440 se ven 5 (como en la imagen) y la sexta queda en "Show 1 more"; a 1920, las 6; en el celular,
  una. Sin título visible, como en la imagen; para el lector de pantalla la región se llama "Rooms".
- **Appointments y Waiting Room a la par** desde 1024px (`lg:grid-cols-2`), cada uno con la mitad del ancho; abajo de
  1024, uno debajo del otro a lo ancho. Las dos cards quedan del mismo alto.
- **Que no se corte:** con la mitad del ancho, la fila del turno queda en dos renglones y el botón al lado de "Dr. Elena
  Martinez · Operatory 2", que se lee entero (como en la imagen, pero sin el "Operator…"). La versión en una línea pasó
  de 768 a 896px de lista: a 1920 cada panel mide unos 840px y en una línea el provider se cortaba en "Dr. Elena …".
- **Un color por acción** (`ACCION_TURNO` en `AppointmentCard.tsx`, variantes de `ui/button`): Check In verde (variante
  nueva `success`: `dash-ok-fg`, el verde de la pill Check In, 4,9:1 con blanco; hover `green-deep`), Check Out azul
  (`primary`) y Cancel rojo (`destructive`). La imagen dibujaba Check In con borde negro; Julián pidió buscarle otro
  color del design system, y el verde es el de "llegó / arranca" en la app (pill Check In, Start Enconter). Lo usan la
  fila y la card de turno. `accionTurno` avisa "X checked in." para Check In.
- **Check In en los datos:** el turno de las 10:30 del día de la demo trae Check In, como en la imagen.
- **Preguntas frecuentes:** al lado de Today, un link con el look de `Button` secondary md de sólo ícono
  (`ShieldQuestionMark`, el escudo con el signo de la imagen) que lleva a Help, donde el Dashboard arranca abierto.
  Siempre visible; nombre accesible y tooltip "Frequently asked questions".
- **Fuera de la pantalla, como en la imagen:** la línea azul con la fecha arriba del título (la fecha del día pasó al
  Topbar y la elegida la dice el selector) y la línea "Appointments, waiting room and tasks follow this date.".
- **Saludo del Topbar** (`layout/Saludo.tsx`, *Components / Layout / Greeting*): "Hi! Dentist Sarah" se escribe letra
  por letra (60ms), queda 1,6s, se borra y se escribe la fecha del día ("Tuesday - October 13, 2026", el formato de la
  imagen) con el calendario azul en lugar de la mano; unos 5s en total. Una vez por sesión del navegador (sessionStorage):
  al recargar o volver va la fecha directo, para que no salude cada vez. Con reducir movimiento, la fecha directo. El
  lector de pantalla lee saludo y fecha juntos. Una copia invisible del texto más largo reserva el ancho, así el
  buscador no se corre mientras se escribe. La fecha es la de hoy, no la de la demo (el Dashboard sigue en Feb 28, 2026).
- `ShowMore`: si abierta entra entera (la sexta sala), no lleva el degradé de "hay más abajo".

**Para validar con usuarios:** si recepción lee los colores sin confundir Check In (verde, botón) con la pill Check In
(verde, estado) en la misma fila: la pill dice "Check In" aunque el paciente todavía no haya llegado. Convendría que la
pill diga el estado real (por ejemplo "Scheduled" antes de llegar); no se tocó porque cambia contenido y espera el ok de
Julián. También si la tira de salas arriba se consulta lo suficiente o conviene plegarla.

## Salas con color y filtro de la sala de espera (2026-10-17)

Julián: "si toco en una room debería aparecer en Waiting Room los pacientes que están en esa room, pero debería tener
un cambio visual para situar al usuario". Y en la imagen nueva, las salas con colores; aclaró después: "solo aplicá los
colores a las rooms" (las cards de turno quedan blancas).

- **Color por estado en la tira de arriba** (`OPERATORY_SURFACES` en `OperatoryCard.tsx`): borde de 1px y fondo con el
  mismo par de tokens de su pill: Available `dash-ok-fg`/`dash-ok-bg`, Busy `dash-busy-fg`/`dash-busy-bg`,
  Unavailable `dash-bad-fg`/`dash-bad-bg`. Adentro de un panel la card sigue blanca.
- **Tocar una sala filtra la Waiting Room** por esa sala; tocarla de nuevo la suelta. La card es un botón con
  `aria-pressed`. **Elegida:** el anillo azul de selección de la app (`dash-ring`, 2px a 2px, como la card de turno
  activa) y sombra; **las demás se apagan al 60%** hasta el hover o el foco. Así se ve de qué sala sale la lista sin
  perder el estado de las otras.
- **En la Waiting Room**, el filtro se lee como *Chip* pegado al título ("Waiting Room · Operatory 2 ×"); la ✕ ("Show all
  rooms") lo saca. A la derecha lo tapaba la pestaña del paciente que flota en el borde. Si la sala no tiene a nadie
  esperando: "No one is waiting for Operatory 1" con el botón *Show all rooms*. El filtro sigue al cambiar de día, como
  el de Appointments.
- **En el celular** la sala de espera queda abajo de todo: al elegir una sala, la pantalla baja hasta ella (sin
  animación con reducir movimiento).
- **Las salas se llaman como en los turnos** ("Operatory 1" … "Operatory 6"): el Figma decía "Operatory name" en todas,
  un texto de relleno; con ese nombre no se podía saber qué sala filtraba ni cruzarla con "Dr. Elena Martinez ·
  Operatory 2" de las filas.
- Arreglo de paso: editar un turno de la sala de espera filtrada guardaba sobre el índice de la lista filtrada; ahora
  usa el del día (`dia.waiting.indexOf`).

**Pendiente de Julián** (aparece en la imagen pero no en el pedido, no se tocó): Pending Task en una tercera columna,
la fecha azul arriba del título, y estados nuevos en la pill de cada turno (Confirmed, Waiting, In Progress,
Cancelled). **Para validar con usuarios:** si apagar las otras salas se entiende como "filtro activo" y no como "salas
deshabilitadas".

## Pending Task, tercera columna (2026-10-18)

Julián, con la imagen: "aplicá la Pending Task en tres columnas". Appointments · Waiting Room · Pending Task se reparten
el ancho **desde 1280px** (`xl:grid-cols-3`). Entre 1024 y 1280 siguen Appointments y Waiting Room a la par y Pending
Task abajo, a lo ancho (`lg:col-span-2`): con tres columnas a 1024px cada una mediría ~320px y los turnos se cortarían.
Más angosto, todo en una columna. Las filas toman su forma angosta (`@container`): a 1440px las de turno bajan el botón
a su renglón, como las tareas. Pending Task sigue con su filtro, Show more y vacío de siempre.

## Botón por panel, íconos de Pending Task a la derecha y más gente en la agenda (2026-10-18)

Julián: "en Appointments siempre va a decir Check In y en Waiting Room Check Out", "en Pending Task los íconos van a la
derecha, alineados al botón azul" y "agregá más cards, así queda prolijo y vemos opciones cuando la agenda está llena".

- **La acción la dice el panel, no el turno**: Appointments (el paciente todavía no llegó) siempre *Check In*, verde;
  Waiting Room (ya está adentro) siempre *Check Out*, azul. Lo pasa `pages/Dashboard.tsx` (`accion`), y los datos del
  día ya no traen `accion`. **Cancel** deja de aparecer en el Dashboard (era una card suelta del frame); el componente
  lo sigue soportando (`AccionTurno`, *Dashboard rows → States*). Pendiente de Julián: si Cancel va como opción del
  kebab de cada turno.
- **Pending Task angosto**: el documento y *Expired date* van contra el borde derecho (`ml-auto`), alineados con el
  botón azul de abajo, como en la imagen.
- **Día de la demo con más gente**: la sala de espera pasa de 3 a 6 y se reparte entre Operatory 1 a 4 (antes todos en la
  2), así el filtro por sala tiene a quién mostrar (Operatory 1 y 2, dos cada una; Operatory 5 y 6, vacías). La tira de
  números lo refleja (Waiting 6). Con el día cargado (`?day=busy`) se ven los topes y "Show N more".

## Topbar: el saludo más separado del menú (2026-10-18)

- Entre el botón de expandir el menú y el saludo: 14px (antes 8). El saludo sigue igual: se escribe "Hi! Dentist Sarah" y
  después la fecha, **una vez por sesión**; en las visitas siguientes de la misma pestaña se ve la fecha directo.
- Inputs del header medidos: locación 32, buscador 32, botón de perfil 40 (avatar de 32 + 4 de aire), campana 28. Los
  de 32 son el tamaño `md` de los botones; no se tocaron.

## Un solo avatar de persona (2026-10-18)

El avatar de la card de Appointments (44px, esquina 12) es la referencia que se toma para toda la app: `ui/avatar`.
Pending Task y las filas pasan del celeste al azul; el popover del paciente, del círculo al cuadrado redondeado (sin el
borde blanco). Regla en `../README.md`.

## Topbar: inputs del header más chicos (2026-10-18)

Julián: "achicá un poco esos inputs del header" (locación, buscador y perfil).

- Locación y buscador: 32 → **28px** (tamaño `sm` de los botones); texto 13px y 12px, íconos de 14px. Perfil: avatar de 28
  y botón de 32px (antes 40); nombre y rol a 11px. La campana ya era de 28.
- **A validar:** que 12px en el buscador siga leyéndose bien en monitores chicos y para quien tiene baja visión; el área
  de toque de 28px queda justo para el mouse, pero es el mínimo para pantallas táctiles.

## Sala siempre elegida, número que coincide y tira con scroll horizontal (2026-10-19)

Julián: "los Patients today, cuando clickeo, no coinciden con las cards que muestra"; "siempre debería estar marcada una
room por defecto"; y "las rooms en scroll horizontal, así queda más intuitivo y ganamos espacio".

- **El número coincide.** Era un 12 fijo en todas las salas. Ahora "Patients today" es la cantidad de turnos de esa sala
  en el día (`dia.appointments` filtrado por operatorio, calculado en `pages/Dashboard.tsx`). Elegir la sala 2 dice 3 y
  Appointments muestra 3 cards. Tocar una sala filtra **los dos paneles**, no sólo Waiting Room: si el número cuenta
  turnos y sólo cambiaba la sala de espera, no podía coincidir con nada de lo que se veía.
- **Siempre una sala elegida**, la primera por defecto; tocar otra la cambia y no se puede soltar (como las tabs: sin
  "todas"). Si el día no trae la sala elegida, la primera. El chip junto al título de Appointments y de Waiting Room dice
  la sala, sin ✕ (siempre hay una). Vacío propio: "No appointments in Operatory 5" / "No one is waiting for Operatory 5".
  Se fue el estado "Show all rooms".
- **Filter de Appointments sale**: filtraba por operatorio, que ahora decide la tira de arriba; con una sala siempre
  elegida los dos se pisaban (elegir otro operatorio en el filtro dejaba la lista vacía). Pending Task conserva el suyo.
  Pendiente de Julián: si Appointments necesita otro filtro (por provider, por estado).
- **Salas en scroll horizontal** (`OperatoryStrip`): una sola fila, cada card de 232px como mínimo, con snap al borde. A
  1440px se ven cinco y la sexta asoma, que avisa que se desliza; con pocas salas se reparten el ancho. Se fue "Show N
  more" de las salas: una fila sola ocupa el mismo alto con 6 que con 20, y sin botón de más.
- Dato: Operatory 6 pasa a Available (figuraba Busy con 0 pacientes) y se suma un turno de Sofia Chen en Operatory 4, que
  ya estaba en la sala de espera sin turno. El día de la demo queda en 7 turnos. Con `?day=busy`, 7 por sala ("Show 2
  more").

**Para validar con usuarios:** si recepción encuentra la agenda del día entera sin la vista de "todas las salas" (hoy
sólo se ve una sala por vez), y si la sexta card asomando alcanza para entender que la tira se desliza.

> **Reemplazado el 2026-10-19 (noche):** las salas dejaron de ser una tira; ver *Salas como acordeón…* más arriba.

## Colores en las salas y Pending Task con el diseño de Pending documents (2026-10-19, madrugada)

Julián: "acordate que las rooms tenían colores"; "que los pending task tengan el mismo diseño que Pending documents del Patient Dashboard, y ya que estás ahí cambiá también el de Pending Task, así queda amoldado; poné primero Pending documents y abajo Pending Task".

- **Las salas vuelven con el color de su estado** (borde y fondo, los de su pill: verde, azul, rojo; `OPERATORY_SURFACES`), ahora sobre el acordeón. Desplegada, la línea del día va sobre blanco dentro de la misma caja.
- **Pending Task con el diseño de Pending documents** (`PendingTaskList` + `TaskRow`): grupos por tipo con el rótulo en versalitas y la cuenta (Clinical Note · 2…), las filas en una caja con divisores finos, y cada fila con el ícono del tipo en un cuadrado celeste, el tipo con las pills *Requested* y *Expired date*, "paciente · Register fecha" en gris, el vencimiento a la derecha (fecha en rojo y *Expiration date* debajo), el botón del documento y *Complete this Task*. Es el mismo diseño en el Dashboard y en el Patient Dashboard. Mismas partes que la card; se fue el avatar con las iniciales del paciente (queda el nombre).
- **Patient Dashboard:** Pending documents va primero y Pending Task abajo.
- **A validar:** que agrupar por tipo sirva a quien atiende (hoy el filtro del panel hace lo mismo) y que el avatar del paciente no se extrañe.

## Salas como acordeón, Waiting Room independiente y cuatro columnas que entran en la pantalla (2026-10-19, noche)

Julián, con un artifact de referencia (Dashboard con el panel *Rooms*): "cuando aprieto una room se despliega el detalle de
la línea en esa room y que no aparezca en la waiting room"; "que la waiting room sea independiente, y ahí podés filtrar
como en Today Appointments, manteniendo la estética y la organización"; y "hay que evitar el scroll en general: se debe
ver la información a simple vista".

- **Rooms es un panel de acordeones** (`OperatoryList` + `OperatoryCard`), la tercera de las tres columnas de arriba. Cada sala
  muestra nombre, estado, *Patients today* y profesional; al tocarla se despliega **la línea del día de esa sala**: hora y
  punto (tilde verde = Complete, aro azul = Upcoming) unidos por una línea, y el turno con paciente, motivo, profesional y
  estado; los que vienen, resaltados en azul. Varias salas pueden estar abiertas; ninguna al empezar. Tocar un turno de la
  línea abre la ficha del paciente. Se va la tira horizontal (`OperatoryStrip`, `OperatoryCard` suelta con colores de
  estado): las salas ya no filtran nada.
- **"Patients today" = turnos de la sala** (se calcula de la lista del día): coincide con las filas de su línea. Se
  resuelve así, por segunda vez, la queja de que el número no coincidía con las cards. Dato nuevo en el mock: `motivo` del
  turno (Check-up, Cleaning, Consultation, Filling); el artifact lo muestra y el Figma original no lo traía.
- **Waiting Room independiente**: se va el filtro por sala y el chip ✕; tiene su propio *Filter* por operatorio, como
  Appointments, con el mismo `FilterMenu`. Vacío: "No one is waiting there".
- **Fila de tres que entra en la pantalla.** Desde 1280px las tres columnas (Appointments · Waiting Room · Rooms) toman
  el alto que queda hasta el pie de la ventana (`useAltoRestante`) y **scrollean adentro** (`Panel scroll`, con degradé
  abajo); ya no hay "Show N more" ahí: están todas las filas. Para ganar alto, título, fecha y números van en una sola
  fila. Debajo de 1280px sigue lo de antes (dos columnas, tope por panel y "Show N more") y la página scrollea, lo
  esperable en una tablet o un celular.
- **Pending Task, abajo y a todo el ancho** (Julián, "pasá pending task abajo así queda la fila de a tres"): vuelve la
  fila ancha de la tarea, con "Show N more". Es lo único que queda debajo del primer pantallazo, así que la página
  scrollea para llegar a las tareas. Alternativa si se quiere todo sin scroll: partir el alto 60/40 entre la fila de
  tres y Pending Task (cada una con scroll adentro); deja ~1,5 filas de tarea visibles a 1440×780.
- **Tipo y estado de la tarea.** "Clinical Note • Requested" era el tipo con un punto azul y texto suelto al lado; ahora el
  estado es una **pill** (la de Check In de los turnos, en azul) y, en la fila ancha, va **debajo del tipo**, como el
  nombre y el Check In del turno; en angosto va al lado.
- **Fila de turno en columna angosta** (`AppointmentRow`): a 250–320px el nombre quedaba en "No…"; ahora TR y CC bajan
  junto a Check In y el provider·operatorio va en su renglón (container query `@sm`, 384px).
- **Medido:** la fila de tres ocupa justo el alto de la ventana en 1280×720, 1366×768, 1440×780/900, 1536×800 y 1920×950;
  Pending Task queda debajo.
- **A validar con usuarios:** si recepción prefiere una sola sala abierta a la vez (hoy, varias) y si 3–4 filas por
  columna a la vista alcanzan en 1280×720 o conviene un modo más denso.

## Tocar el turno abre la ficha flotante (2026-10-19, tarde)

Julián: "cuando aprieto un appointment debería desplegarse en modo flotante al lado de la card la siguiente información"
(Figma `4430:57474`, Patient Info Content). La ficha ya existía (`PatientDetailsPopover`, hecha de ese mismo nodo): lo
que faltaba era el gesto. Con las filas, sólo el **nombre** la abría; la card entera sí.

- **La fila entera abre la ficha**, anclada al costado (con volteo si no entra), igual que la card. El botón de acción
  (Check In / Check Out), el kebab y los links de adentro no la abren. Hover gris en la fila y celeste mientras está abierta.
- El nombre sigue siendo un botón (`aria-expanded`): es el camino con teclado, porque la fila no puede ser un botón con
  otros adentro. Aplica a Appointments y Waiting Room.
- La ficha es la del Figma: avatar, *Start Enconter* (sic), nombre y *Planned*, motivo, visita con la tabla CODE /
  PROCEDURE y el total, y las filas de datos. Datos de ejemplo iguales para todos los turnos (no hay backend).
- **A validar:** si recepción espera encontrar ahí el estado real del turno y sus datos propios, hoy fijos.

## Vuelve la sala opcional; queda sólo el scroll horizontal (2026-10-19, más tarde)

Julián: "yo si quisiera puedo ver todos los appointments de todas las room, entonces lo anterior estaba bien; sólo dejá de
lo nuevo el scroll de las room". Se deshace lo anterior de este mismo día, salvo la tira.

- **Sala opcional otra vez**: sin ninguna elegida al empezar; tocar una la elige y filtra **sólo la Waiting Room**, tocarla
  de nuevo la suelta, y el chip ✕ "Show all rooms" junto al título también. Vacío: "No one is waiting for Operatory 5".
- **Appointments muestra todas las salas** y vuelve su botón Filter (por operatorio).
- **"Patients today" vuelve al 12 fijo** del dato. Ojo: no coincide con los turnos que se ven; si se calcula, tampoco
  coincidiría con el filtro de la Waiting Room. Queda a decisión de Julián.
- **Se conserva** `OperatoryStrip` en una fila con scroll horizontal (232px mínimo, snap) sin "Show N more", y los datos
  nuevos (Operatory 6 Available, turno de Sofia Chen).

## Cuatro ajustes sobre la tira de salas y la sala de espera filtrada (2026-10-19)

Julián: 1) "cuando selecciono operatory 1 aparece cortado el stroke azul"; 2) el número de "Patients today" no coincide
con la sala de espera, pedido de volver a variarlo (12, 10, 4...); 3) no le gusta cómo se ve la sala de espera al
filtrar por un operatorio; 4) recordar que las cards van hasta el final del contenedor blanco.

1. **El anillo de la primera sala se cortaba contra el borde del scroll.** `OperatoryStrip` reserva aire con
   `-m-1.5 p-1.5` para que el anillo y la sombra de la elegida no se corten, pero `snap-start` alineaba la primera card
   justo contra el borde del scrollport, pisando ese aire (`scrollLeft` quedaba en 6px, el mismo valor del padding, en
   vez de 0). `scroll-p-1.5` le pide al snap que respete ese margen al elegir dónde parar. Ver *Components / Dashboard /
   Operatory strip → Parts → Selection ring* y *States → First room selected*.
2. **"Patients today" vuelve a variar por sala.** Había quedado en un número fijo igual para las seis salas (12, o 7, o
   4 según el día), sin relación con nada. Julián pidió que vuelva a variar, no necesariamente que coincida con la sala
   de espera (eso se probó el mismo 19 y se descartó por pisarse con el filtro). `salas()` en `dashboard-data.ts` turna
   ahora 12 / 10 / 4 entre las salas de cada día, mock, no calculado.
3. **Elegir una sala ya no repite la sala en cada fila de abajo.** El chip del título de Waiting Room ya dice qué sala
   está filtrada ("Waiting Room · Operatory 1 ×"); que cada fila debajo volviera a decir "Dr. Salgado · Operatory 1" era
   ruido redundante. `AppointmentRow` suma `ocultarOperatorio`: con el filtro activo, la fila muestra sólo el provider.
   Sin filtro (Appointments, o Waiting Room completa) sigue mostrando la sala, como siempre. Ver *Components / Dashboard
   / Dashboard rows → States → Operatory hidden*.
4. **La card blanca ya no quedaba con un hueco enorme al filtrar.** La grilla estira Appointments, Waiting Room y
   Pending Task a la altura del más alto (decisión de siempre, ver más arriba, 2026-08-25); con la sala de espera
   filtrada a dos turnos eso dejaba un bloque blanco vacío de cientos de píxeles debajo, nada armonioso. Filtrada, el
   contenedor de Waiting Room pasa a `self-start`: abraza sus propias filas en vez de estirarse parejo con sus vecinas.
   Sin filtro, las tres siguen parejas como siempre.

**Para validar con usuarios:** el punto 3 es una lectura de "no me gusta cómo se muestra" (sacar la sala repetida); si
lo que buscaba era otra cosa —por ejemplo, un vínculo visual más fuerte entre la sala tocada arriba y la lista
filtrada abajo—, decime y lo ajusto.

## Aire en la línea del día (2026-10-20)

Julián marcó que al desplegar una sala la primera card quedaba pegada a la línea que separa el encabezado de la línea del día. `LineaDelDia` pasa de 4px a 12px de aire arriba.

## La fila del turno al expandir el menú lateral (2026-10-25)

Julián, con una grabación de pantalla: "cuando descolapso el menú se rompe la estructura de la card de los appointments". Medido a 1519px: con el menú
colapsado la lista de Appointments mide 408px y la fila 86px (dos renglones); al expandirlo mide 381px, **3px por debajo del corte de 384px** (`@sm`), y la fila
salta a **139px** (+62%): el provider tomaba el renglón del medio (`basis-full`) y el botón, último en el orden, quedaba solo en un cuarto renglón a la derecha, con la
hora estirada en una columna gris alta.

Arreglo en `AppointmentRow` (sólo el layout angosto, `< @sm`): el provider pasa a `order-last`, así **el botón sube al renglón de Check In y los chips** y el provider
queda último, en el suyo. Son tres renglones parejos (109px expandido, −22%); el colapsado no cambia (86px). Si ni Check In + chips + botón entran (celular, 326px de
lista, 2px de margen), el botón baja solo como antes: no es parte de este cambio.

Storybook: *Components / Dashboard / Dashboard rows → States* suma **Menu expanded (381px)** y **Menu collapsed (408px)** para ver los dos juntos.

**Para validar con usuarios:** si conviene que la fila mantenga dos renglones también expandida (hoy no entra: Check In + provider + botón piden ~306px y hay 303), por
ejemplo con el provider más corto o el botón sólo con ícono en angosto.

## Pending Task vuelve a tabs, ya no Filter (2026-10-29)

Revierte la decisión de "Filtros del dashboard" (2026-08-28, más arriba): en ese momento el embudo reemplazó a los tabs
del Figma por redundantes. Julián, después de llevar el mismo Filter al Patient Dashboard (CON-2643, patient-dashboard.md
2026-10-28), pidió el camino inverso para las dos pantallas: tabs en vez de Filter, con el mismo criterio -una sola
categoría a la vez en vez de combinarlas- para Pending Task del Dashboard y del Patient Dashboard.

- `BotonFiltro` (el `FilterMenu` con checkboxes) sale del `controls` del Panel de Pending Task; en su lugar va `ui/tabs`,
  con **All** y los cuatro tipos (`TASK_KINDS`), cada uno con su cuenta entre paréntesis -mismo criterio que ya usaban
  los tabs All/Patient/Office de Pending documents-. Selección única: tocar un tipo lo deja solo, tocar **All** vuelve
  a mostrarlos todos.
  - **Appointments** y **Waiting Room**, en la fila de arriba, siguen con su `BotonFiltro` por operatorio -eso no
    cambió, sólo Pending Task-.
- La agrupación por tipo adentro de `PendingTaskList` (rótulo "Tipo · cuenta") no se tocó: con un tab elegido queda un
  solo grupo (el mismo tipo que dice el tab), igual que antes pasaba al tildar un solo tipo en el Filter.
- `tests/dashboard.e2e.ts` suma un test para las tabs de Pending Task. `tests/patient-overview.e2e.ts`, el equivalente
  del lado del paciente (ver patient-dashboard.md, misma fecha).

**A validar con usuarios:** al perder el multi-select del Filter, ya no se puede ver "Lab Orders + Referrals" juntos sin
el resto; si hace falta esa combinación, el camino sería volver a un Filter pero sólo para Pending Task (dejando las
tabs en el resto) o sumar un modo "varios" a `ui/tabs`.

## Weight en la ficha del turno (2026-11-06)

La ficha flotante del turno (`PatientDetailsPopover`) repetía **"Height"** en las dos medias filas, con el mismo valor:
la anomalía 55 del Figma (`4430:57474`), que se había dejado tal cual. Al comparar con red.dev para CON-4072 se vio que
allá esa fila es **Weight** y la otra Height, que es lo que tiene sentido para un paciente. Con el ok de Julián:

- La primera media fila pasa a **Weight**, con el ícono de pesa (`Weight` de lucide) y "154 lb" de ejemplo; la segunda
  queda **Height**, "5 ft 8 in". Mismas unidades imperiales para los dos.
- De la anomalía 55 queda sólo "Start Enconter" sin la u.

## Los controles van debajo del título (2026-11-19)

Pedido de Julián, para que quede normalizado con el resto de la app: *Dashboard* queda solo en su fila y la fecha,
*Today* y el ⓘ de ayuda bajan a la fila de abajo, con la tira de números a la derecha. Regla: las acciones principales
(New Patient, New appointment, los pagos del Ledger y de Billing) van a la altura del título; los controles de fecha y
filtro, debajo.

## Cada columna, su momento de la visita (2026-11-19)

**Jira:** CON-1670 (Waiting Room: qué encounters entran y cuándo se puede Check Out o Cancel), CON-1613 (Check In),
CON-1682 (Check Out). Diseño: comparativa antes/después de Julián, Figma *Screens & Flows* `476:66770`.

Las tres columnas se quedan, pero cada una cuenta un momento: **Appointments** a quién falta registrar, **Waiting Room**
en qué etapa está cada visita después de llegar y **Rooms** qué pasa en cada sala. Las tres salen de la misma agenda del
día (`dashboard-data.ts`): cada turno sabe si se completó (`completado`) o está en el sillón (`enCurso`), y los que
llegaron están además en `waiting` con su `etapa` y `minutos`.

**Appointments**
- Sale el badge *Check In* (se confundía la acción pendiente con un estado ya registrado) y salen TR y CC (no es lo que
  recepción necesita para registrar la llegada). Queda el botón verde.
- Sólo los que todavía no llegaron (`pendientesDeLlegar`), en orden de hora.
- Total en el título (`Globo`, el mismo de Patients, pasó a `dashboard/primitives`) y tope de 6 con "Show N more", en
  todos los anchos. Antes, desde 1280px, las columnas tomaban el alto de la ventana y scrolleaban sin tope: se sacó
  (`useAltoRestante` ya no se usa en el Dashboard).
- **Check In** pasa la cita a Checked in de la Waiting Room (`minutos: 0`, cuenta como *new*). No sale de Scheduling: sólo
  cambia de bloque. Si ya llegaron todos, el vacío dice *Everyone has checked in* (texto nuevo, para validar).

**Waiting Room** (`WaitingRoomList`)
- Tres grupos con su cuenta: **Checked in** (encounter Planned), **On hold** (On Hold) y **Ready to check out**
  (Completed o Fulfilled), según CON-1670.
- Checked in: TR y CC y *Waiting · N min* desde el check-in; primero quien más espera. On hold: *Paused · N min*, la
  pausa actual, sin botón. Ready to check out: el Check Out azul, por hora. *Waiting* y *Paused* van en `ui/pill`
  warning, en el lugar del botón (`estado` de `AppointmentRow`).
- **Regla de la cuenta:** el rótulo de cada grupo dice su total, no las filas visibles. Con el tope (5), cada grupo
  muestra al menos una fila y el resto se reparte en orden (`repartir`): ninguna etapa queda escondida detrás de "Show
  N more" y la cuenta dice dónde están las que faltan.
- **Check Out** la saca de la sala y la deja completada en la agenda.
- Start Encounter sigue en la ficha que abre el turno, no en la fila.

**Rooms** (`OperatoryCard` con `resumen`, calculado en `resumenSala`)
- Contador compacto de turnos junto al nombre (cuenta turnos, no personas: el lector dice "N appointments today"); el
  del título de Rooms cuenta salas. Sale *Patients today* y el provider fijo.
- **Available** (verde): sin nadie en el sillón; *Next* con hora, paciente y provider. **Busy** (azul): *Now* con la
  visita en curso y *Next* si hay. **No bookings** (gris, `StatusPill` neutral): sin turnos hoy, sin Now ni Next.
  Reemplaza al Unavailable rojo en ese caso: no tener turnos no es estar fuera de servicio. `Unavailable` queda para una
  sala dada de baja (no hay ninguna en la demo).
- *Next* es el primero, por hora, que todavía no pasó por la sala: reservado o Checked in. Es la hora agendada, no una
  estimación de cuándo se libera.
- La línea desplegada suma *In progress* para el que está en el sillón.

**Datos de la demo:** el 28-02-2026 se rearmó con los nombres del Figma (22 turnos: 2 completados, 3 en el sillón, 8 en
la sala de espera -1 / 2 / 5- y 9 por llegar) y las salas pasan a Emergency + Operatory 1-5. `?day=busy` tiene 12
completados, 3 en el sillón, 8 en espera y 12 por llegar. `TURNOS_PATIENTS` (Today Appointments de Patients) quedó fijo
con su lista de antes: Patients no cambia. *Patient in session* (`PatientInSessionPopup`) lista sólo los turnos en curso.

**Anomalías**
- En el Figma la tira de números sigue en 7 / 6 / 2; acá se calcula: 22 turnos del día, 8 en espera, 5 encounters
  abiertos (3 en curso + 2 en pausa). Quedan dos "Appointments" con números distintos (22 del día en la tira, 9 por
  llegar en el panel).
- En el Figma *Ready to check out · 2* tiene escondidas las 3 de "Show 3 more": contradice la regla de la cuenta. Se
  siguió la regla.
- En el Figma *Matthew Jenkins* es paciente en la sala de espera y provider en Operatory 1: se le dio a cada sala un
  provider de la clínica.
- En el celular, provider y sala se cortan con "…" cuando no entran junto al botón (el texto completo va en el title).

**A validar con usuarios:** si "Appointments" en la tira (todo el día) y en el panel (por llegar) se confunden; si
recepción quiere Cancel en el kebab de Checked in (CON-1670 lo permite sólo con el encounter Planned y el diseño no lo
muestra); y si el orden de Ready to check out (por hora) sirve más que por quién terminó primero.

## Filtros y menú ⋮ según el estado de la cita (2026-11-19, segunda tanda)

**Jira:** CON-1827 (Cancel: Booked o Checked-in, motivo obligatorio), CON-1828 (No Show: sólo Booked, con confirmación,
el lugar no se libera), CON-1995 (lo Booked sin acción pasa solo a No Show al cierre del día), CON-2801 (motivos de
cancelación), CON-1670 (Waiting Room). Pedido de Julián con dos tablas (filtros y menú por grupo).

**Appointments**
- **Filter** con dos grupos de selección múltiple, **Provider** y **Room**, que se combinan (Dr. Elena Martinez +
  Operatory 2 deja sólo las de esa profesional en esa sala). Sin elegir nada, todos. Las opciones salen de las citas por
  llegar, con su cuenta. Sin filtro de estado: la columna ya es sólo Booked. *Unassigned* no aparece: en la demo toda
  cita tiene sala.
- **La cuenta del título pasa a ser la filtrada** (antes, el total; en Patients sigue siendo el total).
- **Menú ⋮ de una cita Booked:** Edit appointment · Edit patient (va a `/patients/:id/edit`; el id sale de
  `slug(nombre)`, como en la card compacta) · Mark as no-show · separador · Cancel appointment en rojo. Check In no está:
  tiene su botón.
- **Mark as no-show** sólo cuando la hora de la cita ya pasó (`puedeNoShow`): no para una futura. "Ahora" en el día de la
  demo es 10:42 (`HORA_DEMO`, cuadra con Zoe Phillips esperando 12 min desde las 10:30); hoy, la hora real; un día pasado
  ya terminó. Pregunta con `NoShowDialog` y avisa *The appointment status has been updated to No Show.*
- **Cancel appointment** con `CancelAppointmentDialog`: el motivo (lista de CON-2801) es obligatorio y sin él el botón
  queda deshabilitado (`ConfirmDialog` suma `confirmDisabled`). Avisa *…updated to Canceled.* con el motivo.
- Las dos sacan la cita de la columna (`cerrado` en la agenda). Cancelled libera la sala: no cuenta en Rooms ni en la
  tira; No Show sigue contando (el lugar no se libera) pero no es Next.
- **Anomalía de texto:** Jira dice *Cancel | Confirm*; con una pregunta de cancelar, dos "Cancel" se confunden: los
  botones dicen *Keep appointment* y *Cancel appointment*. Lo mismo en No Show: *Mark as No Show* en lugar de *Confirm*.

**Waiting Room**
- **Filter** con un solo grupo, **Visit stage** (Checked in, On hold, Ready to check out), de selección múltiple y con
  la cuenta de cada etapa. Reemplaza al filtro por sala. Las cuentas del título y de cada grupo incluyen lo que está
  detrás de "Show N more".
- **Menú ⋮ por etapa** (Check Out tiene su botón y no se repite):

| Etapa | Menú | Qué deja editar Edit appointment |
|---|---|---|
| Checked in | Edit appointment · Cancel appointment | Todo menos paciente, status, fecha y hora |
| On hold | Edit appointment | Sólo la sala (abre en *Schedule*); el encounter sigue en pausa |
| Ready to check out | Edit appointment | Sólo las notas (abre en *Additional*) |

- `NewAppointmentModal` suma `bloqueados` (campos, `flags` de Additional y `plan`) y `nota`: lo bloqueado se ve en
  sólo lectura (un `fieldset` deshabilitado) y arriba un `ui/alert` info dice por qué. Con la fecha bloqueada no se abre
  el calendario del costado.

**A validar con usuarios:** si 10–15 minutos de tolerancia antes de ofrecer No Show sirve más que "ya pasó la hora" (hoy
no hay regla de la clínica en Jira; convendría una configuración); si en Checked in hace falta cambiar la hora
(se dejó bloqueada: el paciente ya está y el encounter, creado); y si *Edit patient* debería depender de un permiso (hoy
no hay permisos en la app).

## Las historias de Dashboard 2 contra lo publicado (2026-11-19, tercera tanda)

**Jira:** CON-4176, CON-4177, CON-4178, CON-4179 y CON-4180 (epic CON-4175 *Dashboard 2*). Julián las escribió con
detalle después de las dos tandas anteriores; se compararon criterio por criterio con lo publicado en
[JulianGerardi/red-dental-studio#166](https://github.com/JulianGerardi/red-dental-studio/pull/166). Lo que ya estaba
quedó igual; esto es lo que cambió:

- **CON-4177, menú ⋮ de Appointments:** la historia lista Edit appointment, Mark as no-show y Cancel appointment. Sale
  *Edit patient* (lo había pedido la tabla anterior; la historia no lo incluye). Al paciente se sigue llegando por la
  ficha rápida que abre el nombre.
- **CON-4176 y CON-4178, vacíos:** *No appointments scheduled for today* cuando el día no tiene citas; *No results match
  your filters* cuando hay pero el filtro no deja ninguna (en las dos columnas); *Waiting room is empty* sin visitas.
  Se mantiene *Everyone has checked in* para un día con citas que ya llegaron todas: la historia no cubre ese caso y
  decir "no hay citas agendadas" sería falso.
- **CON-4178, Waiting y Paused:** ya no son minutos fijos del mock. Cada visita guarda `desde` (la hora del check-in en
  Checked in, el inicio de la pausa actual en On hold) y los minutos se calculan contra la hora actual, que se actualiza
  cada minuto. Check In guarda la hora en que se hizo. En un día pasado o futuro no hay cuenta: la pill dice sólo
  *Waiting* o *Paused*. El orden de esos grupos es por `desde`: primero quien más espera.
- **CON-4178 y CON-4180, contador de sala:** el `title` nativo pasa a `ui/tooltip` (*N appointments today*, en singular
  con 1). El número sigue diciendo lo mismo al lector de pantalla.
- **CON-4179, Start Encounter:** la ficha rápida lo muestra sólo con el encounter **Planned** (Checked in). En una cita
  Booked (todavía sin encounter), On hold, Ready to check out o desde Rooms, no. El pill de la ficha decía siempre
  *Planned*; ahora dice el estado real: Planned, On Hold, Completed, In Progress o Fulfilled, y ninguno en una Booked.
  `PatientDetailsPopover` suma `encounter` e `iniciar` (por defecto, como antes, para las otras pantallas).

**Propuesta para el backend (CON-4178 pide "posibles soluciones" para obtener los tiempos):**
1. **Guardar la hora de cada cambio de estado, no los minutos.** En el Appointment, `checked_in_at` al confirmar el
   check-in. En el Encounter, un historial de estados (`encounter_status_history`: estado, `started_at`, `ended_at`,
   usuario) o, como mínimo, `on_hold_since` que se llena al pausar y se limpia al reanudar.
2. **La API manda la hora, el front cuenta.** `Waiting = ahora − checked_in_at`; `Paused = ahora − on_hold_since` (la
   pausa actual: si se pausó dos veces, cuenta la última). Con la hora del servidor en la respuesta para no depender del
   reloj de la PC de recepción, y un tick por minuto en la pantalla, como en la réplica.
3. El historial sirve además para reportes (espera promedio, tiempo en pausa por provider) y para la auditoría que ya
   piden CON-1670, CON-1827 y CON-1828.

**Siguen como estaban y cumplen la historia:** una tarjeta por cita Booked y por hora; Check In la pasa a Checked in
sin duplicarla; filtros Provider + Room combinados con el total y "Show N more" al día; Visit stage con las cuentas
por grupo que incluyen lo escondido; Cancel sólo en Checked in y al final; Check Out sólo como botón; Edit appointment
por etapa; Rooms con Available / Busy / No bookings, Now sólo para la visita en curso y la sala libre cuando el
encounter pasa a Completed o Fulfilled.

**A validar:** la regla de elegibilidad de No Show. CON-4177 la muestra "sólo si ya existe una regla"; la réplica usa
"ya pasó la hora de la cita". Falta que el negocio la defina (¿tolerancia de minutos?, ¿configurable por clínica?).

## El título con el tamaño de las demás pantallas (2026-11-19)

Sin historia de Jira (pedido de Julián). *Dashboard* era el único título con `PageTitle size="lg"` (24px bold); pasa al
tamaño por defecto (20px semibold), el de Patients, Scheduling y Billing.

## Métricas: el bloque compacto, sin bajadas (2026-11-20)

Sin historia de Jira; pedido de Julián con la propuesta de consistencia. La tira de arriba a la derecha vuelve a ser un
bloque compacto: un solo bloque blanco, ancho al contenido, divisores verticales, ícono de 40, **rótulo y número en la
misma línea** y nada debajo. Las bajadas ("2 completed", "1 new", "18 min avg.") se fueron de la vista y pasaron al ⓘ
de cada métrica, que además dice qué cuenta: *Appointments for this day, without cancellations. N completed* · *Patients
who checked in and have not checked out yet* · *Encounters started and not closed yet. 18 min avg.* "Waiting" pasa a
**Waiting room**, el nombre del panel. En celular el bloque va debajo de la fecha, en columnas iguales y sin ícono.
Es la variante compacta del Metric; la estándar (monto con contexto) es la de Ledger y Billing. Para validar: si alguien
extraña ver "N completed" sin abrir el ⓘ.

## "Show N more" al pie del panel, alineado entre columnas (2026-11-20)

Sin historia de Jira; pedido de Julián con el Figma *Screens & Flows* `509:81656`. Las tres columnas se estiran a la
misma altura, pero "Show N more" quedaba pegado a la última fila de cada lista: en Waiting room caía 45 px más arriba
que en Appointments. Ahora va al pie del panel (`ShowMore alPie`, también en `ListGroup`): los dos botones quedan a la
misma altura, a 16 px del borde de abajo, aunque cada lista mida distinto. Abierto ("Show less") sigue igual. En tablet
y celular, con los paneles uno debajo del otro, no cambia nada. Para validar: si el hueco entre la última fila de
Waiting room y su botón se lee como "hay más", o si conviene llenar ese alto con filas (`llenarAlto`).
## CON-2641 · CON-2643 · Pending Task con funcionalidad (2026-11-20)

**Jira:** CON-2641 (Pending Tasks de la secretaria, Dashboard) y CON-2643 (Pending Tasks del paciente), epic CON-2639.
Julián mandó cuatro videos de red.dev con cómo reacciona cada botón y pidió **seguir sólo lo que muestran**. La misma
pieza (`PendingTaskList` → `TaskRow`) sirve al Dashboard y al Patient Dashboard; la lógica vive en
`dashboard/tareas.tsx` y el documento (vista y PDF) en `dashboard/documentoTarea.ts`.

| Botón | Qué pasa (como red.dev) |
|---|---|
| **Complete this Task** · Lab Order, Prescription, Referral | Abre Clinical Mode del paciente en la pestaña del tipo (`?tab=Lab%20Order&task=<id>`); la Lab Order entra a su detalle (clinical-mode.md, 2026-11-20). |
| **Complete this Task** · Clinical Note | Abre la pantalla de la nota (`/patients/:id/clinical-note/:noteId`): *Back to History* (va a Patient Summary de Clinical Mode), *Clinical Note - <paciente>*, *View PDF*, "Preparing document..." un momento, el documento y *Sign Clinical Note*. |
| **Sign Clinical Note** | *Login to Sign Document*: email y contraseña otra vez (*Sign* se habilita con los dos), Cancel y Sign. |
| **⋮ Lab Order** | *Options*: Edit, Request, Cancel, Delete. |
| **⋮ Prescription** | *Options*: Activate, Cancel. |
| **⋮ Clinical Note / Referral** | La Clinical Note no lleva. Referral, desde el 2026-11-25: Request, Cancel y Delete en Pending, Cancel en Requested (clinical-mode.md). |
| **PDF** (fila y *View PDF*) | Pestaña nueva con *Preparing document, please wait...* y después el PDF, con el formato de red.dev: encabezado de la clínica (logo, Red Dental Studio, Abril, dirección y contacto), *Dental Clinical Note* (Patient name, Date of birth con la edad, Date of visit, Attending dentist, Contact), *Medical History*, *Additional Notes* y la firma (*Provider*, nombre, *Date:*). Título de la pestaña: *Dental Clinical Note — <paciente>*. En la fila, sólo si ya hay documento (Requested, Fulfilled; no las Pending). |

- **Sin encuentro abierto con el paciente** las opciones del ⋮ se ven apagadas y cada una muestra un tooltip con el
  texto de red.dev (*You do not have permission to perform this action because there is no open encounter for the
  selected patient.*). Las opciones no van `disabled` sino `aria-disabled`: así el tooltip abre también con el foco del
  teclado. El detalle de la Lab Order se ve en *Read-only mode*.
- **Encuentro abierto** = In progress u On hold. En el Dashboard sale del día: el paciente en el sillón (`enCurso`) o en
  pausa en la Waiting Room. En el Patient Dashboard es el encuentro de la ficha (`lib/encuentro`).
- **Colores:** Pending naranja, Requested azul, Fulfilled verde (en red.dev es rojo; cambió el 2026-12-03, ver abajo). Sin
  pill *Expired date*: debajo de la fecha dice *Expired* o *Expires*; la fecha de vencimiento va siempre en rojo. La Clinical Note dice *Completed* en lugar de
  *Register*.
- **Datos:** cada tarea tiene id, paciente, provider y estado de su tipo. En el día de la demo hay tareas de Olivia
  Brooks y Charlotte Reed (en el sillón), Henry Richardson (en pausa), Sophia Collins y James Foster (no llegaron): se ven
  los dos estados del ⋮. Dentro de cada tipo, por vencimiento.
- **El PDF se arma a mano** (`pdfDeDocumento`: Helvetica, una página, sin dependencias). `jspdf` está en
  `node_modules` porque lo trae el odontograma, pero sumarlo como dependencia directa quedó pendiente del ok de Julián.

**Fuera de los videos, mínimo para que el botón haga algo:** con encuentro abierto, Request pasa la orden a Requested
(aparece su PDF), Activate saca la receta de la lista, Cancel y Delete preguntan antes y la sacan; Edit abre el detalle.
Firmar la Clinical Note la saca de Pending Task y completa *Date:* en la firma. Los datos del paciente que la tarea no
trae (nacimiento, teléfono, horario de la visita) son de ejemplo, salvo los de John Smith, que salen de su ficha. El PDF
de Lab Order, Prescription y Referral usa el mismo formato con los datos de la tarea (los videos sólo muestran el de la
Clinical Note).

**Límites del mock:** la barra de Clinical Mode muestra siempre al paciente de prueba (Julio Perez); Patient Summary,
Prescription y Referral siguen "en construcción"; los cambios se pierden al recargar.

**A validar:** qué hace cada opción del ⋮ con el encuentro abierto (los videos sólo muestran el estado deshabilitado),
el ⋮ de Referral y el PDF de Lab Order.

**Textos:** los de la app van en sentence case, como fijó #176 (*Complete this task*, *Back to history*, *Sign clinical
note*, *Login to sign document*); el contenido del documento (vista y PDF) queda como el de red.dev (*Dental Clinical
Note*, *Medical History*…), igual que los demás nombres de documentos.

`tests/pending-tasks.e2e.ts`.

## Métricas v3: la variante compacta (2026-11-24)

Pedido de Julián con la propuesta `metricas_unificadas_v3.html`. `StatStrip` sigue siendo el bloque compacto (rótulo,
número y ⓘ en una línea, divisores verticales) con la estructura de la v3 y el estilo de la app (sombra `shadow-panel`,
sin borde, divisores `line-hair`): ícono de 18px en caja celeste de 36, rótulo de 13px Medium en sentence case
(`ink-muted`) y número de 17px Bold. En celular las tres métricas se apilan, una por fila a todo el ancho, con el ⓘ a la
derecha (antes iban en columnas sin ícono); desde 768px, en fila. Los textos del ⓘ
son los de la v3, con lo que dejaba "a confirmar" resuelto en Jira:

- **Appointments** (CON-3912: citas del día, no canceladas): *Appointments scheduled for the selected date, without
  cancellations.* Sale "N completed" del ⓘ.
- **Waiting room** (CON-4178: Checked in, On hold y Ready to check out): *Visits checked in, on hold, or ready to check
  out.*
- **Open encounters** (CON-2813: Planned, In Progress, On Hold, Completed y Discharged, sin Fulfilled, de cualquier día y
  de la locación elegida): *Encounters at this location that are not fulfilled yet, from any date.* La v3 decía *Exact
  included statuses must be confirmed*. **Anomalía:** el mock todavía da un número por día (`dia.encuentros.abiertos`); el
  real no depende de la fecha elegida.

## Pending task: pestañas debajo del título (2026-11-20)

Pedido de Julián. Las pestañas de Pending task salen del encabezado del panel (estaban a la derecha del título) y van
debajo, a la izquierda, con el cuerpo del panel sin padding arriba (`bodyClassName="pt-0"`), como Billing.

## Pending task: vuelven las pestañas al encabezado y suma Filter por provider (2026-11-24)

Pedido de Julián. Deshace lo del 2026-11-20: en el Dashboard las pestañas vuelven a la derecha del título, para que el
panel quede a la par de Appointments y Waiting room (título a la izquierda, controles a la derecha). En el Patient
Dashboard siguen debajo del título.

Suma un **Filter por provider** al lado de las pestañas (`FilterMenu` sm, varias opciones, cada provider con su
cantidad): cada provider ve sus tareas. Se aplica primero el provider y después el tipo, así que las cantidades de las
pestañas son las del provider elegido. Si el filtro deja todo afuera: "No results match your filters" / "Try other
providers.", como los otros dos paneles. Las opciones salen de las tareas del día (`PendingTask.provider`). Es el camino
que dejaba abierto la nota del 2026-10-29 (volver a un Filter sólo para Pending task), ahora junto a las pestañas.

## Navegación de fecha compartida: ‹ Today › + calendario (2026-11-24)

Pedido de Julián con el prototipo `dashboard_scheduling_fecha_unificada.html` ("Date navigation"). De ahí se copia la
distribución; el diseño de la fecha se adapta a la app. Nuevo `ui/date-nav` (`DateNav`), el mismo bloque en Dashboard y
Scheduling:

1. **Un solo bloque** de 32px (borde `line`, sombra sutil): flecha anterior, *Today*, flecha siguiente y, separado por una
   línea, el período con el ícono de calendario y un ⌄. Al tocarlo se abre el calendario del DatePicker
   (`MonthCalendar`, con año). En la vista semanal marca los siete días que se ven.
2. **Qué mueve y qué dice, según la pantalla:** el Dashboard usa un día ("Feb 28, 2026"). Scheduling usa el período de su
   vista: Day ("May 31, 2022"), Week ("May 29 – Jun 4, 2022") y Month ("May 2022"); las flechas mueven un día, una
   semana o un mes (el mes conserva el día).
3. **Today ya no desaparece:** en hoy queda apagado, así el bloque no cambia de ancho. Scheduling vuelve al día de su
   demo (`FECHA_ANCLA`).
4. **Distribución:** Dashboard, la fecha a la izquierda (con el ícono de preguntas frecuentes) y las métricas a la
   derecha. Scheduling, la fecha a la izquierda y en la otra punta *Day / Week / Month*, *Status legend* y *Filter*
   (corrige el 2026-11-20: pestañas a la izquierda y la fecha a la derecha).
5. Sale el botón *Today* aparte con ícono (`CalendarClock`). El demo de Help ("The date drives every panel") muestra el
   bloque nuevo.

## La Clinical note en el visor de documentos (2026-11-24)

Propuesta A (regla en `figma/README.md` › *Visor de documentos*). La Clinical note de Pending tasks usa `ui/document-viewer`:
*Back to history*, el título, *View PDF* arriba a la derecha y *Sign clinical note* en la barra de abajo, a la derecha
(antes centrado). Firmada, la barra desaparece. La hoja (`VistaDocumento`) no cambia.

## La hoja unificada de la Clinical note (2026-11-24)

Propuesta B (regla en `figma/README.md` › *Hoja de documentos*). `VistaDocumento` usa `ui/document-sheet`: la primera
sección de datos va al resumen y el resto, numerado; la firma del provider al final. El PDF de *View PDF*
(`pdfDeDocumento`) se dibuja igual: membrete con *RD*, tipo en azul, resumen en tabla, secciones numeradas, firma y pie.
`CLINICA` se mudó a `data/clinica.ts` (documentoTarea la reexporta).

## Pending task: fechas alineadas aunque no haya ⋮ (2026-11-24)

Pedido de Julián (CON-2643). La Clinical note no tiene acciones en el ⋮ (`MenuTarea` devuelve `null`), así que su fila
quedaba 28px más corta a la derecha y el vencimiento, el PDF y *Complete this task* se corrían respecto de Lab orders y
Prescriptions. `TaskRow` ahora reserva siempre el lugar del ⋮ (`size-7`), igual que ya hacía con el PDF: las cuatro
columnas de la derecha (fecha, PDF, botón, ⋮) quedan en la misma vertical en todas las filas. Vale para el Dashboard y el
Patient Dashboard, que comparten `PendingTaskList`.

## CON-2643 · El PDF de la Lab Order con los datos de red.dev (2026-11-25)

Pedido de Julián con un video del PDF de la Lab Order en red.dev (el ícono del documento en Pending task). Nuestro PDF
traía lo mismo que cualquier tarea (paciente, nacimiento, provider, contacto, fechas, estado). Ahora trae lo de red.dev,
con el diseño de la hoja unificada (2026-11-24):

1. **Resumen:** Provider, Lab Order ID (UUID), Patient Phone, Email (del provider) y Expiration Date: el encabezado
   derecho de red.dev.
2. **Secciones:** Patient Information (Name, Phone, Email, Address), Receiving Laboratory (Name, Phone, Email, Address),
   Provider Information (Name, Email), Dental Work Request y Teeth & Surface Specifications.
3. **Teeth & Surface:** el diagrama de la boca como red.dev (pedido de Julián al publicar): las dos arcadas en herradura
   sobre un panel gris, la encía rosa (`--color-encia`), cada diente con su número o letra afuera y los de la orden en
   azul; a la derecha *Tooth A: O* (sin superficies, sólo *Tooth T*). Lo arma `diagramaBoca` (en `documentoTarea.ts`) y
   lo dibujan igual el PDF y la hoja en pantalla (`DiagramaBoca`, SVG). Es un dibujo propio, no el odontograma de
   red.dev; el detalle de la Lab Order sigue con los dientes como botones (clinical-mode.md, 2026-11-20).
4. **Sin firma:** red.dev no la tiene (`Documento.sinFirma`). La Clinical note la sigue llevando.
5. **Datos mock:** los laboratorios pasan a `data/laboratorios.ts` (nombre, teléfono, mail y dirección; el select del
   detalle usa los mismos) con `ARCADAS`. El pedido, los dientes y el laboratorio salen fijos por id de la tarea; el mail
   del provider, como red.dev (inicial + apellido @confidentally.com).

**Anomalías (red.dev):** el resumen no tiene rótulo para el nombre del provider (acá dice *Provider*); no muestra ASAP,
Case Procedure, Special Instructions ni Attachments, que CON-2215 pide al crear la orden. No se suman: quedan para
decidir.

**Pendiente:** el detalle de la Lab Order (Complete this task) arranca vacío y no muestra estos mismos datos.

## Today activo en la navegación de fecha (2026-11-26, corrige el punto 3 del 2026-11-24)

Pedido de Julián: *Today* se veía negro en el Dashboard y gris en Scheduling. Era el mismo `ui/date-nav`, pero el
Dashboard no le pasaba su día de la demo y comparaba con la fecha real: nunca estaba "en hoy".

1. El Dashboard pasa `hoy={HOY_DEMO}` (Feb 28, 2026), como Scheduling pasa `FECHA_ANCLA`. Today vuelve al día de la demo.
2. **En hoy, todo el bloque queda activo** (pedido de Julián: el componente entero, no sólo Today): el estado de un
   filtro aplicado de `ui/filter-menu` y `ui/date-filter`, borde y texto azules (`dash-blue`) sobre celeste (`info-bg`).
   Antes Today quedaba gris apagado, que se leía como deshabilitado. Today lleva `aria-pressed`. En Scheduling cuenta el
   período: activo si la semana o el mes que se ve incluye hoy. Fuera de hoy, el bloque blanco de siempre.
3. Sin historia de Jira: es un ajuste visual del componente.

## CON-2641 · CON-2643 · Pending Task ya no pide un encuentro abierto (2026-11-27)

Pedido de Julián ("unificalo, que pending task tampoco pida encuentro"), después de sacar la misma regla de Lab order,
Prescription y Referral en Clinical Mode (clinical-mode.md, 2026-11-27). **Reemplaza** los dos primeros puntos de la
sección del 2026-11-20.

1. **El ⋮ de cada tarea funciona siempre**, en el Dashboard y en el Patient Dashboard: Edit, Request, Activate, Cancel,
   Delete… según el estado del registro (`MAQUINA`), con sus preguntas de siempre. Se van el estado apagado, el tooltip
   *You do not have permission to perform this action because there is no open encounter for the selected patient.* y la
   constante `SIN_ENCUENTRO`.
2. **Para el dev:** `ItemsTarea` y `MenuTarea` pierden `abierto`; `TaskRow` y `PendingTaskList` pierden
   `encuentroAbierto`. El Dashboard sigue pasándole a Clinical Mode el encuentro del paciente (`alAbrir`): sólo decide
   qué muestra el botón de encuentro de la barra, no habilita nada.
3. **Diferencia con red.dev, a propósito:** red.dev apaga esas opciones sin encuentro (videos del 2026-11-20). Ni
   CON-2641 ni CON-2643 piden un encuentro para las acciones; la regla salía sólo de los videos. **A confirmar con el
   equipo** si el backend la mantiene: si la API rechaza la acción sin encuentro, la app tiene que mostrar ese error.
4. **Sin cambios:** lo que no está en Pending sigue en sólo lectura (CON-2218, CON-2354, CON-2323), y el botón de
   encuentro de la ficha y de Clinical Mode (Start, Complete, Pause) funciona igual que antes.

## Waiting room alineada con Appointments (2026-11-27)

Sin historia de Jira; pedido de Julián: quedaba un hueco entre la última card de Waiting room y "Show N more", y las cards
no coincidían con las de Appointments. Resuelve lo que quedó "para validar" el 2026-11-20.

1. **Causa:** los rótulos de etapa (*Checked in · 1*, *On hold · 2*, *Ready to check out · 5*) ocupaban una línea cada uno
   y las filas con pill (*Waiting · 12 min*) medían 7 px menos que las que llevan botón. Con eso entraban cinco cards y
   sobraba alto.
2. **El rótulo sigue aparte, arriba de la primera card de su grupo**, como en el resto de la app, pero más chico (10 px,
   en versalitas) y del alto exacto de la separación entre cards: no suma alto. El del primer grupo usa el aire que ya
   había debajo del título del panel. **Descartado** (Julián, mismo día): montarlo sobre el borde de la card como la
   leyenda de un fieldset; se confundía con la card y no es como se rotulan los grupos en la app.
3. **16 px entre cards en las dos columnas** (antes 12): es lo mínimo para que el rótulo entre con aire. Appointments
   lo toma con `ListGroup amplio`; el resto de las listas de la app sigue en 12.
4. **Todas las filas miden lo mismo:** el final de la fila (`AppointmentRow`) reserva el alto del botón aunque lleve una
   pill. **Seis cards en cada columna** (`TOPE.espera` pasa de 5 a 6): Appointments y Waiting room coinciden card por
   card y los dos "Show N more" quedan a la misma altura, sin hueco.
5. **Sin cambios:** el orden, la cuenta de cada grupo, que cada etapa muestre al menos una (`repartir`), el filtro por
   *Visit stage*, y celular y tablet (los paneles van uno debajo del otro).

**Celular (2026-11-28, recorrido de QA):** a 390 px las pestañas de Pending task (514 px) se cortaban dentro de la card y
*Referrals* quedaba fuera de alcance: el contenedor no tenía tope de ancho y la card recorta. Ahora scrollean dentro de la
card (`max-w-full min-w-0`), como en el Patient Dashboard.

**A validar:** si el rótulo de 10 px se lee bien en la pantalla de recepción, que suele estar lejos, y si los 16 px
entre cards no hacen que entren menos turnos de los que recepción necesita ver de un vistazo.

## Contadores: un solo globo, el de la campana (2026-11-28)

Julián: el globo azul de *Appointments*, *Waiting room* y *Rooms* (y el de las cards clínicas de la ficha) es el de la
campana, pero "que tengo 6 rooms no lo veo como una notificación". Pidió primero ver cómo lo resuelven otras apps. Una
primera vuelta (etiqueta celeste para todos los contadores, 2026-11-27) se descartó: lo que avisa tiene que verse
**igual que la campana**.

**Investigación:** ninguna de las guías leídas usa el mismo estilo para notificación y total. Atlassian: un badge, pero el
relleno fuerte "for unread notification counts", y "use bold badges sparingly"; los totales, neutros. ServiceTitan
(Anvil): el badge es "something requires a user's attention" y prohíbe usarlo para "the count of items within (a Tab or
folder)". Primer: el número siempre al lado de un texto que diga qué se cuenta. Ant y Anvil: se esconde en cero, tope 99+,
y `aria-label` con el contexto ("Cases with 6 items to review"). Slack: número cuando la cantidad decide la acción.

1. **Primera vuelta (descartada el mismo día):** globo sólo en lo que hay que atender y número gris para los totales
   (Rooms, Recent patients, cada sala). Julián: "confunde; dejemos todo círculos azules con número en blanco".
2. **Queda un solo contador, el globo de la campana** (`Globo`, `dashboard/primitives`): *Appointments*, *Waiting room* y
   *Rooms* (Dashboard), cada sala de *Rooms*, *Today appointments* y *Recent patients* (Patients) y las cuatro cards
   clínicas de la ficha. Se aparta de lo que recomiendan Atlassian y Anvil (ver arriba) a favor de una sola forma.
3. **Reglas del globo:** en cero no se muestra; arriba de 99, "99+"; tooltip y texto para el lector que dicen qué se cuenta
   ("9 appointments to check in", "8 patients in the waiting room", "6 rooms", "6 appointments today" en cada sala). En
   la sala vacía (Emergency) no hay globo: ya dice *No bookings*. En las cards clínicas (son
   botones) va sólo el texto para el lector ("4 items on record"), sin tooltip. Sobre la card clínica abierta, azul el
   número sobre `info-bg`.
4. Quedan con `ui/count` (celeste) las cuentas de `FilaDetalle` y `PermissionsPicker`: no se tocaron en esta tanda.
5. e2e: los títulos se leen con el texto nuevo (`Appointments 9 appointments to check in`); el Dashboard vacío ya no
   muestra "Appointments 0".
6. Sin historia de Jira: es una regla visual del design system.

**A validar con usuarios:** si recepción entiende el globo de *Appointments* como "turnos que faltan llegar" (cuenta los
que no hicieron check in, no los del día); y si con tantos globos azules juntos la campana sigue llamando la atención.

**Actualización (2026-11-28, globos y hovers):** `Globo` se movió a `ui/globo` y ahora lo usan también la campana, Filter
y Columns (tamaño sm, 16 px) y lo que quedaba con `ui/count` (FilaDetalle, PermissionsPicker), que se borró. Ver la regla
en el [README](../README.md).

**Actualización (2026-11-28, contadores y seleccionado):** los contadores de los paneles y las salas son punto y número azul (*Appointments · 9*), y la card de turno o la sala abierta se marcan con el `dash-count-bg` de Find patient. Ver [README](../README.md).

**Waiting room (2026-11-28):** las etapas (*Checked in*, *On hold*, *Ready to check out*) se separan 16 px entre sí y el rótulo 8 px de sus cards; antes iban pegados.

**Ficha rápida (2026-11-28):** la que se abre desde un turno o una sala es la misma card que el detalle de Scheduling (`ui/ficha-turno`); ver el README.

## CON-2643 · El botón del PDF en Pending task (2026-11-30)

Pedido de Julián: el cuadrado rojo del documento estaba hecho a mano (en `TaskRow` y en `PendingTaskCard`) y se leía
como una alerta al lado del vencimiento en rojo.

1. Pasa a `Button variant="secondary" size="sm" iconOnly` (28 px, como antes): mismo alto que *Complete this task*, y la
   fila no se corre. Suma hover, presionado y foco con teclado (la card no tenía).
2. Lo pendiente lo marca el punto rojo de la campana sin número: `Globo` con `punto` (prop nueva, `dash-bad-fg`, 8 px),
   arriba a la derecha del botón. El lector de pantalla lee el `aria-label` del botón.
3. Anomalía: en red.dev el ícono va en rojo; acá el rojo queda en el punto y el vencimiento.

**A validar con usuarios:** si el punto se entiende como "hay un documento para revisar" y no como "algo salió mal".

## Los PDF de Pending task no abrían (2026-12-02)

Pedido de Julián: los documentos de Pending task no abrían. El renombrado de *Pages* a *Screens* del Storybook
(f1729b17f) cambió también el árbol de páginas del PDF que arma `pdfDeDocumento` (`/Type /Pages` pasó a `/Type /Screens`),
y el visor no encontraba ninguna página. Vuelve a `/Pages`. De paso, el mismo renombrado había cambiado el rótulo
*Pages* del control de paginación del Builder y la story `ManyPages` de *Pagination*: vuelven a su nombre.

**Contraste con red.dev (2026-12-02, Claude in Chrome):**
1. *Lab Order*: el botón *View Lab Order document* abre una pestaña *Exporting document...* y después un PDF de dos
   páginas: membrete con provider, Lab Order ID, Patient Phone, Email y Expiration Date a la derecha; Patient
   Information, Receiving Laboratory, Provider Information, Dental Work Request, Teeth & Surface Specifications y
   Special Instructions. La hoja nuestra (`src/pdfs`) tiene las mismas secciones (Special Instructions sólo si hay).
   Diferencia que queda: la nuestra es la hoja HTML, no un PDF. El título de la pestaña decía *<paciente> — <paciente>*;
   ahora es *<tipo> — <paciente>* (`armarHoja`).
2. *Clinical Note*: en red.dev el ícono rojo de la tarjeta es un `<span>` decorativo (no abre nada); el PDF sale de
   *Complete this Task → View PDF*. Acá es un botón que abre el PDF (decisión del 2026-11-30): anomalía.
3. *Prescription* y *Referral*: en red.dev ninguna tarjeta muestra documento (las recetas están todas en Pending y las
   tres Referrals en Requested no tienen botón). Acá sale el PDF con la receta Active y la Referral Requested, según el
   código de red.dev (`documentId` sólo en Requested). A validar con el dev si la tarjeta de red.dev debería mostrarlo.

## CC y TR del turno con la pill de Clinical mode (2026-12-01)

Pedido de Julián: en la Waiting room, CC y TR no se veían como en el header de Clinical mode. Eran chips a mano
(cuadrados, fondo suave e ícono de color, en orden TR · CC). Ahora `ChipsTurno` (filas de la Waiting room) y
`AppointmentCard` usan `ClinicalBadge`, en el orden del header (CC · TR): hecho, verde lleno con tilde; pendiente, rojo
suave con cruz. `sm` (22 px) en las filas y `md` (28 px) en la card grande. Los datos de ejemplo no cambian (TR hecho, CC
pendiente).

## Fila del turno sin el hueco entre el nombre y los datos (2026-12-01)

Pedido de Julián con captura (Appointments y Waiting room): entre el nombre y "Dr. … · Operatory" quedaba un hueco de
16 px, porque cada renglón reservaba el alto del botón (28 px) y centraba su texto. Ahora los datos van arriba de su
renglón, pegados al nombre (7 px), y el bloque se centra contra la caja de la hora. Cada renglón conserva su ancho
(nombre con CC/TR y el menú; datos con la acción): se probó una columna a la derecha con el menú y la acción, pero
tomaba el ancho de lo más ancho y cortaba el nombre en celular y el operatorio en escritorio. En anchos chicos los
datos se siguen cortando como antes (medido contra lo publicado en 820 y 390).

### Fila del turno: hora en el cuadrado celeste (2026-12-01, segunda vuelta)

Julián, sobre lo anterior: seguía con más aire abajo que arriba (el nombre a 4 px del borde de la caja de la hora, los
datos a 10 px) y "no queda en caja con el horario". Pidió alinearlo con una pieza de la app y el azul de los íconos.
Se mostraron tres propuestas sobre la misma base: **A** hora en `CAJA_ICONO` (el cuadrado celeste de Pending tasks y
los bloques clínicos), **B** card con barra del color de la acción y la hora sin caja, **C** hora en gris junto al
nombre (como `ui/fecha`). Eligió **A**.

- **Base**: cada renglón mide lo que su texto (20 y 18 px); el avatar, el menú y el botón sobresalen dentro del padding
  de la card (`-my-*`), así el nombre y los datos van juntos y el bloque queda centrado contra la hora, con el mismo aire
  arriba y abajo. Cada renglón conserva su ancho. Una sola línea con todas las acciones se descartó: en columnas de
  ~375 px las acciones bajaban a un tercer renglón.
- La hora de la versión ancha (`@4xl`, una línea) pasa también a `CAJA_ICONO` (era `bg-dash-field` gris).
- **Arreglo (2026-12-01, Julián):** con el mouse sobre el ⋮, su fondo (28 px) pisaba 1 px el botón de la acción, que
  también sobresale. Entre renglones va `gap-3` (antes `gap-2`) y el bloque `py-0.5`: quedan 3 px entre el ⋮ y el botón
  y el bloque sigue centrado contra la hora.

## Ficha del paciente: sin ✕, nombre centrado y los accesos del Patient dashboard (2026-12-02)

- La ficha de turno pierde la ✕ (también en Scheduling): se cierra con Escape o tocando afuera (`FichaCabecera`).
- Con sólo el nombre (sin encuentro ni edad), la cabecera centra el nombre con el avatar; antes quedaba arriba.
- Los accesos eran dos íconos sueltos (ficha y estetoscopio) en la esquina. Pasan a los del Patient dashboard
  (`PatientSidePanel`): una fila de dos botones del mismo ancho debajo de la cabecera, *Patient file* (secundario) y
  *Clinical Mode* (tonal con el degradado de IA y el ojo), para que el usuario los reconozca.

## Feedback de Abril: rótulos en vez de tooltips (2026-12-03)

- La columna de turnos por llegar pasa a llamarse **To check in · N** (antes "Appointments · 9"). Arriba sigue
  *Appointments 22*, el total del día: con dos rótulos iguales y dos números distintos parecía un error (Julián eligió
  renombrar la columna).
- Los contadores ya no tienen tooltip (ver `figma/README.md`, "Feedback de Abril", 2026-12-03).
- Se sacó el ⓘ de *Appointments* en la tira de arriba: se entiende solo. Quedan los de *Waiting room* y *Open encounters*.
- El mismo rótulo en el Dashboard de fondo del Login.

## Pending task: sin la pill Expired date, Expired / Expires y Fulfilled en verde (2026-12-03)

Propuesta de Julián, con una maqueta HTML para el funcionamiento (los filtros, las pestañas y la estética quedan como estaban).

- **Sin la pill *Expired date*** en la línea del título (`TaskRow`) ni en `PendingTaskCard`: repetía lo que dice la fecha en
  rojo, y no es un estado como Pending o Fulfilled.
- **Debajo de la fecha**, que sigue en rojo: *Expired* si ya venció, *Expires* si no (antes *Expiration date*). Se mide por
  la fecha para todos los tipos, la Clinical Note incluida (`diasParaVencer`, contra el día del Dashboard).
- **Tooltip** al pasar el mouse o llegar con el teclado: *Expired 256 days ago*, *Expires today*, *Expires in 17 days*.
  Siempre en días. Es el `ui/tooltip` de la app.
- **Fulfilled en verde** (`TONO_ESTADO`): el rojo queda para estados negativos (Rejected, Cancelled). Es el mismo verde que
  Fulfilled en los turnos.
- El hueco del documento y el del ⋮ ya estaban reservados en todas las filas (2026-11-24).

## Sin "Show N more": columnas y Pending task con scroll interno (2026-12-03)

Julián: "el show more no se muestra como está ahí", "no sé si sirve" y al final "volaría el show more de todos lados".
Regla en figma/README.md, "Listas largas con scroll interno".

- **Appointments y Waiting room:** 6 filas de base (`TOPE`), la caja se estira hasta el pie de la columna (`alPie`) y el
  resto scrollea adentro con el degradé. Las dos columnas terminan parejas.
- **Pending task:** caja de 400px con scroll adentro, carga de a tandas al scrollear (`llenarAlto` + `cargarAlScroll`),
  igual que el Pending task del Patient Dashboard.
- `WaitingRoomList` ya no reparte el tope entre etapas (`repartir`): con scroll, todas las filas están dibujadas.

## Carga máxima (2026-12-04)

La carga máxima (con la que arranca la app; cambiar de clínica la apaga) reemplaza el día de la demo por `DIA_MAXIMO` (`dashboard-data.ts`): 160 turnos en 10 sillones, 40 en espera,
100 tareas, Emergency + Operatory 1-10. Appointments, Waiting room y Pending task aguantan con el scroll adentro. Lo que
no aguanta: **Rooms** no tiene tope y con 11 salas estira la fila (~1.080px). Tabla completa en el README, *Carga máxima*.

## Rooms con scroll interno: abrir salas no estira la página (2026-12-07)

Julián: *"en la parte de las operatory acordate de aplicar el scroll interno como tenemos en toda la app, así no cambia
el largo de la pantalla"*. Las salas eran la única columna de la fila sin tope: con las 11 de Abril, abrir dos llevaba la
página de 1866 a 3240 px, y To check in y Waiting room (`alPie`) se estiraban con ella.

- `OperatoryList` va en `ui/show-more` como las otras dos columnas: caja de **6 salas cerradas** (`TOPE.salas`), el resto
  con scroll adentro y degradé, y `alPie` para terminar pareja con la fila.
- `ShowMore` suma **`acordeon`**: la caja guarda el alto medido con todas cerradas y lo que se despliega se recorre
  adentro; se vuelve a medir sólo si cambia el ancho. El grupo *Rooms* (rol y nombre) pasa al contenedor.
- Tablet (salas de a dos): la caja son tres filas de salas. Celular: igual, apiladas.

- **Collapse all / Expand all** (Julián: *"le agregaría los íconos para colapsar y descolapsar todo como tenemos en otros
  lados"*): `BotonExpandirTodo`, la misma pieza del Ledger, Treatment plan, Permissions y las tablas, en el encabezado del
  panel (`controls`). Igual que allá, aparece desde que hay una sala abierta y *Expand all* se va con todas abiertas. Las
  salas abiertas pasan a vivir en `Dashboard` (`OperatoryList` suma `abiertas` / `onAbiertas`).

e2e en `tests/dashboard.e2e.ts` (con la carga máxima, que tiene 11 salas).

## Rooms: Filter por sala en vez de Collapse all / Expand all (2026-12-07)

Julián, después de ver Collapse all / Expand all publicado: *"mejor ponele filtro así puedo filtrar por las room que
quiero ver"*. En el encabezado no entran el Filter y los dos botones a la vez, así que el Filter los reemplaza.

- `FilterMenu` como To check in y Waiting room: grupo *Room* con cada sala y cuántos turnos tiene en el día. Rooms muestra
  sólo las elegidas (sin elegir, todas) y el número del título cuenta las que se ven.
- La caja con scroll interno (`ShowMore` `acordeon`) queda igual; con pocas salas elegidas no hay scroll (corregido abajo).

### Scroll interno también con el filtro puesto (2026-12-07)

Julián: *"recorda que el scrol cuando filtro debe ser como tenemos en toda la app"*. Con 6 salas o menos (el filtro, o la
agenda normal) `ShowMore` no armaba la caja, y abrir una sala estiraba la página (1443 → 3741 px con dos abiertas).

- Con `acordeon` la caja siempre recorta: alto de las salas cerradas, y lo abierto crece adentro hasta el tope (6 salas
  cerradas + lo que asoma); de ahí en más, scroll con degradé.
- El tope se mide con la cabecera de cada sala (el primer hijo de la fila), no con lo abierto, y con filtro vale el que
  se midió con la lista entera.
- Escritorio: la página no cambia de largo al filtrar ni al abrir. Tablet y celular: filtrar achica la caja y abrir la
  devuelve, como mucho, al alto que tenía sin filtro.
- `OperatoryList` vuelve a manejar sola sus salas abiertas (se van `abiertas` / `onAbiertas`).

## Rooms: el punto del turno en curso con halo (2026-12-09)

Julián: *"los appointments activos se muestren con alguna animación los puntos"*. En la línea del día de cada sala, el
punto del turno *In progress* (`enCurso`) suma un halo azul (`dash-blue`) que sale del aro y se apaga, cada 1,8 s
(`@keyframes en-curso` en `index.css`).

- Uno por sala abierta, no por fila: el antecedente es *Currently being seen*, donde un `animate-ping` en cada avatar
  mareaba y se cambió por una respiración suave (`session-live`). Este va en la misma línea.
- Hechos (tilde verde) y los que vienen (aro azul) quedan quietos. Con *reduce motion* no se anima.

## CON-3602 · La ficha del paciente muestra la visita linkeada del turno (2026-12-09)

Relevado en red (Dashboard → tocar el nombre de un turno en Rooms, 1 y 2/12/2026) y en la historia (diseño y captura de
staging). En red las cards de Appointments y Rooms no muestran la visita; la muestra el popover del paciente:

- Fila *Reason for Visit* con el motivo del turno.
- Con visita: *Visit N* y *N Procedures*, el nombre del caso, la tabla Code / Procedure y *Total*. Sólo lectura.
- Sin visita: una fila *No linked visit* con un ícono de calendario.

Hasta hoy nuestra `PatientDetailsPopover` mostraba lo mismo para todos (Visit 1, 8 procedures, 1,270.00). Ahora:

- `Appointment.visita` guarda el id de la visita (las `VISITAS` de Scheduling, como `CalendarEvent.visita` en CON-3698),
  y el Dashboard pasa el motivo y la visita del turno de la agenda (`motivoYVisita`), también al abrirlo desde la sala
  de espera.
- Sólo lectura como red, sin el botón al Edit que tiene el detalle de Scheduling: para editar está *Edit appointment*
  en el ⋮ de la card (decisión de Julián, 2026-12-09).
- El total va con "$", como en la pestaña Treatment plan del Edit (red dice "Total: 0.00").
- Mock: en el día de la demo, Noah James (v1), Henry Richardson (v3), Olivia Brooks (v4) y Gabriel Griffin (v5); en las
  agendas generadas, uno de cada cuatro (`visitaCarga`). v2 no se usa: ya está linkeada a otro turno.
- Pendiente: la story de `PatientDetailsPopover` sigue sin visita (muestra *No linked visit*) hasta documentar.

## Tablet: Rooms arriba como tablero y las listas en pestañas (2026-12-09)

Sin historia de Jira: es de layout (pedido de Julián con el video del iPad, propuesta aprobada, opción A). Mismos datos,
textos y acciones; sólo cambia el lugar. Regla general de tablet en `figma/README.md` (Responsive · Tablet táctil).

- **Hasta 1279px, Rooms va arriba de todo** (`dashboard/TableroSalas`): es lo que cambia minuto a minuto y en el iPad
  quedaba debajo de 80 turnos. Cada sala es un botón compacto con nombre, cantidad de turnos (`Globo`), estado
  (`StatusPill`, colores de `OPERATORY_SURFACES`) y una línea: *Now: …*, si no *Next: hora · …*, si no *No appointments
  today*. Grilla por `@container`: 2 columnas, 3 desde 28rem, 4 desde 48rem (iPad horizontal).
- **Tocar una sala abre su día en un drawer** (`ui/drawer` con `LineaDelDia`); elegir un turno lo cierra y abre el
  turno como desde las listas. Reemplaza al acordeón, que en tablet empujaba todo para abajo.
- **El título del tablero cuenta las salas por estado** (*10 Busy · 1 No bookings*, sólo los estados presentes), al
  lado del Filter de salas de siempre.
- **Debajo de 1024, To check in y Waiting room van en pestañas** a lo ancho (`ui/tabs` con contador); el Filter es el de
  la pestaña elegida. De 1024 a 1279, de a dos debajo del tablero.
- **Desde 1280, sin cambios:** tres columnas con el acordeón de `OperatoryList`.
- Celular: el mismo tablero de a dos y las pestañas.

## Tablet: los números coinciden con el panel de Rooms (2026-12-10)

Pedido de Julián: "el contenedor de los appointment, waiting room y open encounter lo haría coincidir con el contenedor de
las rooms". Hasta 1279 px, con el tablero de Rooms arriba, la tira de números (`StatStrip`, prop `llena`) ocupa todo el
ancho, igual que el panel de Rooms, con las tres métricas repartiendo el ancho; antes medía lo que su contenido y quedaba
más corta que el panel de abajo. Desde 1280, sin cambios (a la derecha de la fecha, al ancho de su contenido). Celular,
sin cambios (apilada).

## Accesibilidad en tablet y celular (2026-12-12)

Auditoría de toda la app (`accesibilidad.md`, 21 a 24). El nombre del paciente de cada fila medía 20 px de alto:
con el dedo su área es de 36 px (`TOQUE_LINEA`). La ficha rápida recibe el foco al abrir y lo devuelve al nombre al
cerrar; su lista de procedimientos, que tiene scroll, se alcanza con Tab.

## Celular: la ficha rápida sube como hoja (2026-12-12)

Pedido de Julián ("las cards en el mobile que salgan como drawer"). `PatientDetailsPopover` ya no cuelga de la fila en
celular: sube desde abajo con la manija y la barra del color del encuentro arriba (`BARRA_ARRIBA`), igual que el detalle
del turno en Scheduling. Mismo contenido. Las filas de Pending task quedan en dos renglones (`patient-dashboard.md`).


## El calendario del campo de fecha deja el azul (2026-12-19)

Julián, sobre Settings › Account › Owner: "el ícono de birthday en azul en toda la app no va… tiene que ser alineado a
la app". Reemplaza lo del 2026-12-02 (calendario azul en `PartesFecha` y `DateNav`).

- **Campos de fecha** (`PartesFecha`: `DatePicker`, el `DateField` vacío de los formularios y el turno de cada visita de
  Treatment plan): el calendario va en `ink-faint`, como el ícono de los demás campos (la lupa del buscador, el sobre y
  el candado del login).
- **Selector de fecha de una barra** (`DateNav`: Dashboard, Scheduling, Notifications, Claims, Patient summary): el
  calendario toma el color del botón (`ink`), como sus flechas y como el *Date filter* y *Filters*; en "hoy" sigue blanco.
- El azul queda para lo que es estado o acción: el borde del campo abierto, el día elegido y "hoy" en el calendario.

## Pending documents y Pending task: una sola fila, por urgencia (2026-12-22)

CON-2641, CON-2643, CON-2383, CON-2248, CON-1700, CON-3127, CON-4119, CON-2866, CON-2927, CON-2928, CON-2727. Pedido y
especificación de Julián; relevamiento en `design-reference/red-dev/pending-tasks/`. Reemplaza las pestañas por tipo
(2026-10-29), los rótulos de grupo, *Complete this task* y *Expired / Expires*.

**Reglas comunes** (`filaPendiente.ts`, `TaskRow`, `usePendientes`)

- Fila: ícono, título con la pill de su estado y el aviso (ASAP, Controlled), chips, meta, tiempo, documento, botón y ⋮.
- Pestañas Overdue / Due this week (hoy a 6 días) / Later (el resto y lo que no vence), lo más atrasado primero. Abre en la
  primera con algo y no salta sola al resolver la última. El tipo va en `Filter`, junto al provider en el Dashboard.
- Tiempo en dos líneas; rojo si venció o vence en 3 días o menos. Sin fecha límite, "Pending N days" y "Since".
- El botón es el primer paso que avanza en la máquina de estados (`accionPrincipal`). Con una
  sola acción no hay ⋮. El registro se abre desde *Edit*.
- **Sin huecos** (Julián, 2026-12-22, al ver la primera versión): si falta el botón, el documento o el ⋮, no se guarda su
  lugar y todas las filas terminan en el mismo borde derecho. Reemplaza el hueco reservado del 2026-11-24 y 2026-11-30.
  Los botones de una lista miden todos lo del más ancho.
- Chips con el nombre completo: dos y "+N" en un popover. Sin procedimientos, no hay línea.
- El paciente se nombra en el Dashboard y no en su ficha.

**Aprobado por Julián** (las seis recomendaciones del comparativo)

1. La nota de un encuentro *Fulfilled* sin firmar sigue en la lista (Later), con `Sign`: red la muestra y sin eso nadie la firma.
2. Los borradores (Pending) no van en el Dashboard, salvo Prescription, que sólo está pendiente en Pending.
3. Consentimientos: sólo Requested, con "Missing: …" y sin Accept ni Reject (salen de la firma del paciente).
4. Requested es violeta en toda la app (era azul en tareas y ámbar en consentimientos).
5. Pending documents también en el Dashboard, arriba de Pending task. En red no existe.
6. Prescription: medicamento en el título, Controlled, vencimiento y `Activate`; las demás medicaciones, en chips.

**Decisiones de implementación**

- Clinical note: vence a los dos días de cerrado el encuentro ("Auto-fulfills"). Pasado ese plazo se muestra Fulfilled: nunca
  Overdue. `Fulfill` pregunta y avisa con los textos de CON-2248.
- *Edit* de un consentimiento abre el documento (no tiene campos) con las firmas que faltan; `Sign` abre directo la del provider.
- Los datos mock se fechan contra el día de la pantalla (`lib/fechasRelativas`), para que haya filas en las tres pestañas.

**Anomalías y pendientes**

- El consentimiento de un procedimiento lo firma sólo el paciente (red.dev, 2026-11-29): nunca muestra `Sign`.
- La cuenta de la Clinical note es de 48 h y el rojo empieza a los 3 días: siempre sale en rojo. Umbral por confirmar.
- Encounter Completed era azul acá y violeta en Patient Summary: desde el 2026-12-29, verde en los dos (README).
- Las firmas de Pending documents no se reflejan en Treatment plan de Clinical Mode: son datos mock separados.

## El mismo ícono de documento que las tablas (2026-12-22)

Pedido de Julián: el documento de una tarea se veía distinto al de la tabla de Lab order (botón con borde y un punto
rojo, contra el ícono suelto de la tabla). Ahora es el mismo, `FileText` suelto (`ICONO_SUELTO`), en Pending task y Pending
documents (`DashboardRows` › `TaskRow`). El punto salía en todas las filas con documento: no distinguía nada. red.dev
también usa dos (rojo enmarcado en Pending Tasks, gris en la tabla): se unifica con el de las tablas
(`red-dev/clinical-records/`, capturas 01 y 11).

**Corrección de Abril (2026-12-22):** el punto rojo vuelve, pero sólo donde falta una firma: los consentimientos de Pending
documents y la Clinical note ya Fulfilled. Lab order, Referral y Prescription no lo llevan porque su documento no pide una
acción. Sale del mismo dato que la línea "Missing: … signature" (`filaPendiente` › `faltaFirma`).

## Pending tasks: una pestaña por tipo y filtro de tiempo (2026-12-28)

CON-4323, CON-1682. Correcciones de Abril (Teams, 2026-12-28) con su maqueta `pending_documents_y_tasks.html`; de la maqueta se toma el
funcionamiento, no la estética. Pending documents (CON-4321) comparte la fila y está en `patient-dashboard.md` (2026-12-28).

**Reemplaza del 2026-12-22**

| Antes | Ahora |
|---|---|
| Pestañas Overdue / Due this week / Later y `Filter` por tipo y provider | Una pestaña por tipo, con su cuenta, y el tiempo en chips |
| Pending documents también en el Dashboard | Sólo en la ficha del paciente |
| "Sin huecos": sin botón o sin documento, la fila se corría | El lugar del documento y el del botón quedan reservados: la columna no baila |
| Con una sola acción no hay ⋮ | ⋮ en todas, menos en Clinical note |
| Prescription en el Dashboard | Sólo en la ficha |
| La nota vencida se mostraba Fulfilled siempre | Sólo Completed pasa sola a Fulfilled, a las 48 h; Discharged espera |

**Reglas** (`filaPendiente.ts`, `usePendientes`, `TaskRow`)

- Pestañas: Clinical note, Lab order, Prescription y Referral; en el Dashboard, sin Prescription ni borradores (Pending). Abre la primera
  que tiene algo.
- Chips de tiempo, ninguno elegido al abrir; el elegido se saca tocándolo otra vez y se borra al cambiar de pestaña. Lab order y Prescription:
  *Overdue*, *Due this week*, *Later*. Clinical note y Referral no vencen: *Pending since* con *Up to 2 days*, *3–7 days*, *Over 7 days*.
- Orden: las ASAP primero, después lo que vence antes; lo que no vence, lo más antiguo primero.
- Rojo si venció, vence hoy o en 3 días o menos. Lo que no tiene fecha límite nunca va en rojo.
- Chips de procedimientos o medicaciones: dos y "+N", que abre *Procedures · N* o *Medications · N*. En Prescription el título es
  *Prescription* y todas las medicaciones van en chips.
- **Sin permiso, la acción no se muestra** (`accionesPermitidas`): sin ninguna queda *View*. Es sólo para estas dos listas; el resto de la
  app sigue en gris con el motivo.
- El documento dice *View document* y, si falta una firma, *View document · Signature missing* con el punto rojo.
- Vacío: *There are no pending tasks.* Error: título y *Try again* (`SinPendientes`).

**Check out con el encuentro On hold** (CON-1682): en gris, con *Check out is not available while the encounter is on hold.* Con el encuentro
Completed o Discharged, habilitado.

**Decisiones**

- El contador en cero no se escribe en los chips (regla de la app).
- *There is no open encounter for the selected patient.* no se aplica: sigue la decisión del 2026-11-27.

**A confirmar con Abril:** la tabla de visibilidad de CON-4321 lista un consentimiento *Accepted* con la firma del profesional pendiente, y
los criterios 3 y 9 dicen que mientras falte una firma sigue en Requested. Se siguieron los criterios.
