# Figma "Platform Design" — hallazgos por módulo

Archivo: `9fYLxX9hlTj5unFthG4bBg`. Relevado durante el rediseño de `red-clone`.

| Módulo | Nodo raíz | Documento |
|---|---|---|
| Dashboard (Provider / Secretary) | `3749:72259` · `3751:72342` | [modulos/dashboard.md](modulos/dashboard.md) |
| Header y Sidebar | `3605:56447` · `3636:57489` | [modulos/header-sidebar.md](modulos/header-sidebar.md) |
| Patients (5 pantallas) | `3751:73452` | [modulos/patients.md](modulos/patients.md) |
| Patient Dashboard | `3646:58836` | [modulos/patient-dashboard.md](modulos/patient-dashboard.md) |
| Scheduling (6 pantallas) | `3847:166204` | [modulos/scheduling.md](modulos/scheduling.md) |
| Treatments | `3763:254355` | [modulos/treatments.md](modulos/treatments.md) |
| Documents (manager) | `3753:80194` | [modulos/treatments.md](modulos/treatments.md) |
| Relationships & Billing (6 pantallas) | `3751:76507` | [modulos/relationships.md](modulos/relationships.md) |
| Consents (Settings) | `4106:170620` | [modulos/consents.md](modulos/consents.md) |
| Design system (Storybook) | — | [../design-system.md](../design-system.md) |
| Documentación en Figma (Screens & Flows) | archivo `TPh6NE9d4skn0BdId26UTR` | [../figma-docs.md](../figma-docs.md) |

## Historias de Jira

La lógica de cada módulo (epics e historias de funcionamiento) está indexada en [../jira.md](../jira.md). Las historias con el label `design-system` son de diseño, para los devs, y no se usan.

## Convenciones acordadas

- **Escala:** proporciones fieles del Figma con tamaños cómodos. El chrome exterior
  se respeta (20 / 15 / 13 / 12 / 11px); los internos de card que en el Figma bajan
  a 5–10px se suben con piso de **11px**.
- **Anomalías:** se corrige lo visual (alineaciones, gaps, altura de columnas);
  el **contenido se replica tal cual** aunque esté mal, y se documenta.
- **Breakpoints:** en este archivo las grillas de 2 y 3 columnas abren en `lg`
  (1024px), nunca en `xl` — el frame mide 1200 y `xl` llega tarde.

## Anomalías detectadas (28)

Numeradas de forma continua entre módulos, para poder citarlas sin ambigüedad.

| # | Módulo | Anomalía |
|---|---|---|
| 1 | Dashboard | Stat cards y panels no comparten grilla (gap 15.485 vs 17) |
| 2 | Dashboard | `30-02-2026` en el date picker — fecha inexistente |
| 3 | Dashboard | Dos paneles titulados "Rooms" en la vista Provider |
| 4 | Dashboard | Nombres de capa que no coinciden con el contenido |
| 5 | Dashboard | Idioma mezclado: "Recepcionista" junto a "Provider" |
| 6 | Dashboard | Sidebar de 1067px en un frame de 1234 (Secretary) |
| 7 | Dashboard | Page Content en y=64 vs y=74 entre frames de Secretary |
| 8 | Dashboard | Escala tipográfica se derrumba dentro de los cards (hasta 5.87px) |
| 9 | Dashboard | Título de panel en 13.5px contra 15px del stat card |
| 10 | Header | El search difiere entre frames (263×28 vs 304×32) |
| 11 | Header | El glifo ⌘ existe sólo en el frame Provider |
| 12 | Header | El bloque de perfil difiere entre frames |
| 13 | Patients | La tabla es `table/referral-table`: dice "6 of 18 referrals" |
| 14 | Patients | Dos azules distintos: `#0056ef` y `#1d56bc` |
| 15 | Patients | Typo en el token: `--color-confindetally` |
| 16 | Patients | Copy de locación en la pantalla de pacientes |
| 17 | Patients | Formatos de fecha mezclados en la misma columna |
| 18 | Patients | Español dentro del modal en inglés ("34 años") |
| 19 | Patients | "Use this option…" repetido 3 veces en New Patient |
| 20 | Patients | Layer `Demographic Information` renderiza "General Information" |
| 21 | Scheduling | Las siete columnas del calendario dicen "THUR" |
| 22 | Scheduling | El toggle marca "Month" pero la vista es semanal |
| 23 | Scheduling | Todos los eventos dicen "10:00 AM" sin importar su franja |
| 24 | Scheduling | "No-show" es el único de la leyenda sin punto |
| 25 | Scheduling | "Reaseon for the visit" en el Details Drawer |
| 26 | Scheduling | Start/End Time muestran una fecha (`12-03-2025`) |
| 27 | Scheduling | Horas "13 PM, 14 PM…" en un frame y "01 PM, 02 PM…" en otro |
| 28 | Scheduling | Las salas repiten las especialidades de los providers |
| 29 | Treatments | El título dice "Treatments plan" y el breadcrumb "Treatment plan" (en la app, "Treatment Plan" desde el 2026-11-12) |
| 30 | Treatments | El breadcrumb termina en un chevron suelto |
| 31 | Treatments | Badge "Expired" con nota "Cancelled" en la misma card |
| 32 | Treatments | Un frame se llama "Empty State — Mislabeled Insurance Copy" |
| 33 | Documents | El frame "Documents" no contiene ningún documento: repite Overview |
| 34 | Documents | El banner dice "this patient is a minor" y el perfil dice 50 years |
| 35 | Documents | Capas muertas: "Legacy Sidebar (Hidden, Unused)" y "Action Button (Hidden)" |
| 36 | Documents | La tabla de documentos dice "Showing 3 of 15 referrals" |
| 37 | Relationships | "Adress Information" y "Adress line 1/2": falta una D |
| 38 | Relationships | "Adress line 1" y "Adress line 2" son selects, no campos de texto |
| 39 | Relationships | "Country" aparece dos veces: en General y en Adress Information |
| 40 | Relationships | Direction mezcla "is Guardian **for**" y "is Guardian **of**" |
| 41 | Relationships | El estado New Person nombra a "Michael Miller" en Direction sin haber elegido a nadie |
| 42 | Relationships | No hay botón que lleve a "Add Relationship" en ninguna pantalla |
| 43 | Relationships | ~~El texto "Use this option only to link a person…" se usa como label de las 4 opciones de Role~~ **corregido en el Figma el 2026-08-26** |
| 44 | Patient Dashboard | Dos de los cuatro modales clínicos se titulan "New Allergy" (Medication y Past Surgery) |
| 45 | Patient Dashboard | "Strenght" en vez de "Strength" |
| 46 | Patient Dashboard | Notes obligatorio sólo en Medication, con el placeholder de un form de referrals |
| 47 | Patient Dashboard | Approx End Date obligatorio sólo en Medication |
| 48 | Patient Dashboard | La fila del listado clínico usa el formato de medicación para las cuatro categorías |
| 49 | Patient Dashboard | El primer ítem del listado aparece azul, como seleccionado: es el hover |
| 50 | Scheduling | El modal de New Appointment existe en dos versiones con checkboxes distintos |
| 51 | Scheduling | Nada indica qué muestra la columna de horarios del New Appointment |
| 52 | Patients | Ninguno de los dos checkboxes de New Patient alterna la variante con guardián |
| 53 | Patients | "Lasr Name" en el Edit Patient de página completa |
| 54 | Dashboard | El dashboard rediseñado se titula "Patients" — **confirmado error, va "Dashboard"** |
| 55 | Dashboard | El popup del paciente dice "Start Enconter", "Rsn for Visit" y repite "Height" |
| 56 | Scheduling | La columna de horarios repite "19 PM" en las dos últimas filas |
| 57 | Scheduling | "Inprogress" en una palabra; en el resto del sistema es "In progress" |
| 58 | Dashboard | El popup del paciente mezcla idiomas: "17 Marzo, 2024" en una UI en inglés |
| 59 | Dashboard | La tabla del popup asigna D0120 a "Bitewings" y D1110 a "Periodic oral evaluation" |
| 60 | Insurance | Los nueve frames se llaman "Patiens Plans — Documents (Default)"; los modales, "New Patient Form (With Guardian)" |
| 61 | Insurance | El breadcrumb termina en "Documents" en una pantalla de Insurance |
| 62 | Insurance | "Cordination Order" en la página y "Coordination Order" en el modal |
| 63 | Insurance | Una caja de sólo lectura repite el rótulo del select que tiene abajo |
| 64 | Insurance | "Manage Suscription" en el modal y "Manage Subscription" en el botón |
| 65 | Insurance | "New Depender", "Dependers" y "Subcriber ID" |
| 66 | Insurance | "Showing 8 of 8 insurances" con 4 filas, y placeholder "Loremp" |

## Desviaciones deliberadas del diseño

Cambios pedidos que **no** son réplica del Figma:

- Nombre de la tabla de Patients en azul y linkeado (en el Figma es gris `#71717a`).
- **Sombras más suaves, en dos alturas** (2026-10-10): las cards madre (paneles, cards y números) casi planas
  (`0 1px 2px` + `0 1px 3px`, gris azulado al 6% y 8%) en vez de las dos del Figma (`0 4px 14px` gris al 25% y
  `0 4px 4px` al 5%); los pop ups flotantes con `0 1px 2px` + `0 4px 16px -2px` (4% y 10%). Ver `modulos/dashboard.md`
  y `design-system.md`.
- Borde del date picker azul sólo en estado activo (en el Figma es permanente).
- Default del filtro de fecha en `28-02-2026`: al volverse un filtro real no podía
  quedar el `30-02-2026` del diseño.
- Punto indicador en los días con turnos y estado vacío del calendario.
- El disparador de la variante "con guardián" de New Patient: el Figma no indica
  cuál es, y desde la actualización del 2026-08-26 los dos checkboxes de General
  Information tienen texto propio que no habla de guardianes (anomalía 52). La
  sección aparece cuando **la fecha de nacimiento da menor de 18**, que es la
  regla real detrás del guardián y no obliga a inventar un control.
- **Saltos de año en el date picker.** El Figma sólo dibuja las flechas de mes;
  sin las de año una fecha de nacimiento queda a cientos de clics. Por lo mismo
  el campo Birthdate abre en 1990 y no en el mes actual.
- El anillo del FAB de Scheduling lleva el hueco **transparente** en vez del halo
  blanco del frame (`outline` + `outline-offset`, no doble `box-shadow`).
- **La card de turno abierta lleva ese mismo anillo.** Con el popup del paciente
  al lado no había forma de saber de qué card salía; ahora la presionada se
  marca con el anillo azul de 3px a 3px de offset, igual que el FAB. Las
  inactivas llevan el anillo transparente para que nada se corra al activarse.
- Botón **"Add Relationship"** junto al título de Relationships & Billing y
  entradas **"Edit relationship"** y **"Delete relationship"** en el kebab de
  cada card: el Figma diseña esas cuatro pantallas pero no dibuja de dónde se
  entra (anomalía 42), y el borrado sólo aparece mencionado en el texto del
  modal de edición.
- Botón **"Add <categoría>"** al pie del listado clínico desplegable: los cuatro
  modales de alta tampoco tienen disparador dibujado.
- **Variante de edición de los modales clínicos** ("Edit Medication",
  "Edit Allergy", …): el Figma sólo diseña el alta. Es el mismo formulario
  precargado. A diferencia del alta, acá el título usa el nombre real de la
  categoría y no arrastra la anomalía 44.
- El **panel de solicitudes de Scheduling arranca cerrado**. Es el estado
  desplegado del FAB, y en el frame aparece abierto porque así se capturó.
- **Cards de Treatment plan y Visit rediseñadas** (pedido de Julián). El plan
  quedó como card —radio en columna, barra de acento con el color del estado,
  chips de conteo— y la visita como fila compacta que **abre la tabla completa
  de procedimientos** al elegirla, con el total en azul y negrita. Detalle y
  justificación en [modulos/scheduling.md](modulos/scheduling.md).
- **Los embudos del dashboard filtran de verdad.** El Figma los dibuja sin
  menú. El de Pending Task despliega Clinical Note / Lab Orders /
  Prescriptions / Referrals — las mismas categorías que eran tabs — y admite
  varias a la vez. El de Appointments no tiene criterio indicado en el diseño:
  se eligió **operatorio**, el único campo con variación en la card.
- Como el filtro ahora funciona, **las tareas llevan la categoría que les
  corresponde**. En el frame las cuatro dicen "Referrals" bajo el tab "Clinical
  Note" (anomalía 20), lo que con un filtro real no se sostiene.
- **Turnos arrastrables**, tanto en el calendario grande como en la columna de
  New Appointment. El Figma es un frame estático y no lo muestra, pero es lo
  que se espera de un calendario. En la grilla el turno se suelta en franjas de
  15 minutos y cambia de día y hora; el toast confirma el destino.
- La **columna de horarios de New Appointment la dispara el checkbox ASAP**.
  El Figma la dibuja siempre visible y sin control asociado; ASAP es el único
  checkbox tildado en ese frame (anomalía 51). Elegir una franja completa Date,
  Start Time y End Time.


## Alta y edición de pacientes

La lista vive en un store en memoria (`src/data/patientsStore.tsx`, contexto de
React). **New Patient agrega una fila y Edit actualiza la existente**, ambos
reflejados en la tabla al instante. El modal de edición precarga los datos de la
fila y guarda sobre el mismo `id`, sin duplicar.

No persiste entre recargas: es un prototipo de diseño y guardar en localStorage
haría que la demo arranque con datos sucios de sesiones anteriores.

## Toasts de confirmación

Cada acción devuelve un toast (`src/components/ui/toaster.tsx`, sobre `sonner`):
pastilla blanca, icono circular a la izquierda y X para cerrar. Cuatro tipos:
`aviso.ok` (verde `#1a804d`), `aviso.error` (rojo `#b22626`),
`aviso.warn` (ámbar `#99660d`) y `aviso.info` (azul).

Cubre alta y edición de pacientes, Edit Contact, Edit Patient, Check In,
Check Out, Complete this Task, guardar filtros del calendario, crear turno,
alta y edición de relaciones, vincular plan de tratamiento y descargar
documentos (que avisa si no hay ninguno seleccionado).

## Rediseño del dashboard del 2026-08-28

Frames nuevos: `4430:57451` (dashboard), `4430:57474` (popup del paciente) y
`4430:61940` (New Appointment).

**Dashboard.** Cambió entero:

- El título lleva **"Today • <fecha>"** arriba en azul y subió de 20 a 24px Bold
  (medido: 18px de tinta, 90px de ancho). El frame lo rotula "Patients", pero es
  un error del archivo: va **"Dashboard"** (anomalía 54, confirmada por Julián).
- Los tres stat cards se juntaron en **una sola tira** arriba a la derecha, con
  divisores verticales y un cuadrito de color por métrica: calendario
  `#eef2ff`/`#1d56bc`, reloj `#fff7ed`/naranja, pulso `#f5f3ff`/`#8b5cf6`.
- Las columnas son **Appointments · Waiting Room · Rooms**, fijas. **El toggle
  Provider / Recepcionista ya no está en el diseño** — se sacó del dashboard;
  `ViewToggle.tsx` queda en el repo por si vuelve.
- **Pending Task** bajó a una franja a lo ancho, con las tareas en tres
  columnas. **Los tabs se sacaron**: hacían lo mismo que el embudo del header,
  así que el filtro quedó en el embudo (pedido de Julián el 2026-08-28).
- Desapareció el cuarto panel "Rooms" vacío del pie (la vieja anomalía 5).
- La card de turno se rediseñó: sin borde, foto y badge "Check In" a la
  izquierda, chips TR/CC y kebab a la derecha, los dos campos grises con la
  caja de hora al costado, y un botón a lo ancho del pie ("Check Out", o
  "Cancel" en la primera de Waiting Room).

**Popup del paciente** (`4430:57474`, 357×488). Ya no es la tarjeta con barra
azul y avatar montado: card `#fafbfe`, avatar redondo y botón verde
`#28c563` "Start Enconter" arriba, nombre + pill "Planned", un panel `#eef5ff`
con el plan de tratamiento y, abajo, filas blancas de datos.

**New Appointment** (`4430:61940`). Las cards "Patient and Scheduling",
"Details" y "Providers" se fundieron en una sola columna izquierda; la derecha
suma el bloque **Link to treatment plan visit** arriba de "Additional".
Additional Provider perdió el asterisco. La columna de horarios ahora es
hermana del formulario dentro de un frame de 947 (757 + 190): va pegada, sin el
solape de 8px del frame anterior.

## Actualización del Figma del 2026-08-26

El equipo de diseño reemplazó el texto de relleno de los checkboxes. Los que
quedaron, por pantalla:

| Pantalla | Checkboxes |
|---|---|
| New Patient — General Information | "Use this option only to link a person that already exists in the system (e.g employee, subscriber, contact, etc)" *(sin cambios)* · "Create a new user account with this email address" |
| New Patient — Guardian Information | "Add new person" · "This person is also the guarantor" |
| New Patient / Edit Patient — Demographic | "Interpreter Required" |
| Add Relationship — Find or create person | "Add New Person" |
| Add / Edit Relationship — Role | "Guardian" · "Guarantor" |
| New Appointment — Additional | "ASAP" · "Follow-up" · "Premedicate" |
| Link to treatment plan visit — Additional | "ASAP" · "Follow-up" · "Premedicate" |

El único que sigue siendo el párrafo largo es el primero de New Patient, y ahí
sí viene a cuento. La anomalía 43 queda cerrada.

La sección **Guardian Information** también cambió: era Relationship + dos
checkboxes + Guardian, y ahora es Select Person + "Add new person" +
"This person is also the guarantor" + Relationship to Patient\*.

## Bugs propios corregidos

No son hallazgos del Figma sino errores del prototipo, anotados para no
repetirlos:

- **Checkboxes congelados.** `LinkPersonCheckbox` recibía `checked` con default
  `true` y, sin `onChange`, no había forma de destildarlo. Ahora lleva estado
  propio cuando nadie lo controla (`defaultChecked`), y sólo pasa a controlado
  si le pasan `checked`.
- **Breadcrumb muerto en Patients.** Era un `<button>` sin acción; ahora es el
  mismo `Link` que en el resto del módulo. Verificado que las siete migas
  navegan.
- **Kebabs en gris.** Los tres puntos iban en `#71717a`; en el Figma son negros.
- **Placeholder perdido en los selects.** `''` no se tomaba como vacío, así que
  un select controlado y sin valor se veía sin texto.

## Settings: menú flotante en vez de sidebar propio

Settings tenía su propio sidebar de 200px adentro de la sección, con lo que la
pantalla quedaba con dos barras de navegación una al lado de la otra. Ahora sus
pantallas cuelgan de un **panel flotante que sale al costado del ítem Settings**
del rail principal, siguiendo el ejemplo que pasó Julián.

- Se abre con **hover** en escritorio, con un respiro de 140ms antes de cerrar
  para poder cruzar el hueco entre el ítem y el panel.
- El **chevron es un botón aparte**, no un icono adentro del link: metido
  adentro, cancelar la navegación dependía de que el `preventDefault` le ganara
  la carrera al `Link`, y con dedo terminaba navegando igual.
- **En el panel mobile no hay lugar al costado**, así que ahí se despliega en el
  mismo lugar, debajo del ítem, con su propio scroll.
- Se cierra al navegar y marca el ítem activo.
- La sección quedó con el breadcrumb y el contenido a todo el ancho.

## Clinical Mode

Ver `modulos/clinical-mode.md`. Takeover con barra de catorce controles, diez
pestanas y el Overview maquetado; los nueve examenes cuelgan de sus propios
tableros. Anomalias 67 a 74.

## Billing (2026-09-12)

Nodo `4481:9881`, módulo nuevo de nivel superior (`/billing`), no el
"Relationships & Billing" del tab de un paciente. Cuatro pantallas que son
en realidad estados de una sola vista -vacía, poblada, con el modal "Post
payment" y con un paciente seleccionado. Ver `modulos/billing.md`, con el
detalle de por qué los datos de fila no replican el relleno duplicado del
Figma. Anomalías 75 a 90.

## Responsive

El Figma sólo tiene el frame de 1200. La app funciona de **320 a 1440+** sin
perder ninguna función: nada se recorta y nada desaparece, sólo cambia de
forma. Verificado en 320, 390, 768, 1024 y 1400 sobre las 16 rutas (incluidas
las de Clinical Mode y las pantallas sueltas de login), con desborde horizontal
de documento **0 en todas**.

Cómo se comporta cada pieza:

| Pieza | < 768 | ≥ 768 | ≥ 1024 |
|---|---|---|---|
| Sidebar | panel sobre el contenido, con fondo oscuro y cierre al navegar | rail de 58; expandido, flota sobre el contenido (hasta 1279) | igual; desde 1280 expandido empuja |
| Topbar | sólo buscador, campana y avatar | + locación | + saludo y nombre del perfil |
| Dashboard | Rooms arriba (tablero) y listas en pestañas | igual | hasta 1279, Rooms arriba y las listas de a dos; desde 1280, tres columnas |
| Panel del paciente | arriba del contenido, avatar al lado del nombre y nav en tira horizontal | igual | columna de 218 a la izquierda |
| Modales | una columna de campos, padding reducido | dos columnas | igual |
| Columna de horarios del turno | al pie del modal, a lo ancho | igual | pegada al costado |
| Tablas | scroll horizontal propio | igual | completas |
| Calendario de Scheduling | Day por defecto; Month con puntos | Week con scroll | las tres completas |

Decisiones que valen la pena anotar:

- **El buscador del header pierde su ancho fijo de 304** y se encoge; lo que
  cae primero es lo prescindible (saludo, locación, nombre del perfil), no la
  búsqueda.
- **La columna de horarios del New Appointment no se esconde en angosto**: se
  mueve al pie del modal a lo ancho. Esconderla hubiera sacado la única forma
  visual de elegir franja.
- **El panel del paciente apilado ocupaba una pantalla entera** antes de llegar
  al contenido. En angosto el avatar va al lado del nombre y la navegación pasa
  a una tira horizontal deslizable.
- **Las tablas no se reflowean a tarjetas**: llevan scroll horizontal con ancho
  mínimo. Reordenar columnas cambiaría la lectura de la información clínica.
- **La tira de stats del dashboard dejó de scrollear de costado.** El sentido
  del componente es ver las tres métricas de un vistazo, y con scroll había que
  arrastrar para enterarse de que existían. En angosto ocupa todo el ancho y
  reparte las tres en columnas, con el icono arriba del texto; desde `lg`
  vuelve a la fila compacta del Figma.
- ~~**Sin breadcrumb en las pantallas del paciente**~~ (revertido el
  2026-10-13, ver `modulos/patient-dashboard.md`): llevan `Patients › paciente
  › sección` (`PatientBreadcrumb`); las pantallas de primer nivel, ninguno. El
  de Insurance dice "Insurance", no el "Documents" del Figma (anomalía 61).
- **La leyenda de estados dejó de ser una franja a lo ancho** y pasó a un botón
  "Status legend" que despliega la lista. La franja obligaba a arrastrarla de
  costado en celular y se comía un renglón entero en escritorio. La muestra de
  color ahora es el bloque del calendario —barra de acento más fondo— y no el
  punto suelto, que es lo que hay que reconocer en la grilla.
- **En el mes en celular, tocar un día abre su lista de turnos** debajo de la
  grilla. Las celdas muestran puntos para que el mes entre completo, pero sin
  la lista no había forma de saber de qué turno era cada punto.
- **La card de turno mantiene su estructura de un renglón también en angosto**
  (pedido de Julián). Se probó mandando TR/CC y el kebab a una segunda línea
  para que el nombre no se recortara, pero rompía la lectura de la card: la
  fila de acciones es parte de su identidad. El nombre se recorta con elipsis.

### Revisión de celular y tablet (2026-12-01)

Pedido de Julián: recorrer pantalla por pantalla en celular y tablet y reacomodar. Relevado con Playwright a 375×812 y
768×1024 sobre 31 rutas: desborde de documento **0 en todas**, antes y después. Lo que sí estaba mal, y cómo quedó:

- **Pestañas flotantes (Patients, Confibot) en celular:** a media altura tapaban los primeros kebabs y Filter de cada
  card. Su lugar por defecto pasa a ~194px del pie, por encima de la franja de FAB y pies fijos (Cancel/Save). Si el
  usuario las arrastró, se respeta su lugar. Desde `sm` no cambia.
- **Filas de Pending task:** el ⋮ quedaba afuera de la card. En celular, vencimiento, PDF y ⋮ van en un renglón y
  *Complete this task* abajo a lo ancho (como `PendingTaskCard`).
- **Ficha del paciente en tablet:** *Clinical Mode* se salía de la card (los dos botones en fila con `w-full`); ahora
  se reparten el ancho.
- **Pending documents / Pending task del Patient Dashboard:** debajo de `lg` las dos cards se igualaban en alto (flex-1
  sin alto del que tirar) y quedaba un hueco de cientos de px. El alto fijo con scroll adentro queda sólo en columna
  (`lg`); debajo, "Show N more" como Appointments.
- **Settings → Billing (Fee schedules, Coverage tables) y Consents:** apilado, el "nada elegido" decía *from the list
  on the left* debajo de la lista: sólo se ve con dos columnas. Al elegir un ítem en celular, la página baja al editor.
- **Pie del editor (`PieEditor`) con tres botones:** en celular no entraban (*Cancel* cortado). *Save as draft* va
  arriba a lo ancho y Cancel queda junto a la principal (la regla de abajo se respeta). La tabla de New fee schedule
  angosta Code y Fee para que la descripción no quede de a una palabra por renglón.
- **Métricas (`StatCard`) en celular:** apiladas, cada card medía 100px. Usan la fila compacta que ya tenía
  `filaSiNoEntra` (ícono, rótulo, ⓘ y valor a la derecha): Billing y el Ledger.
- **Acciones del Ledger y de Billing en celular:** los tres botones quedaban con anchos dispares; van a lo ancho.
- **Portada de Settings y Roles en celular:** ícono al costado del título en vez de arriba (la portada medía ~1.700px).
- **Odontograma del Overview de Clinical Mode:** la librería muestra *Upper/Lower arch* desde 600px para abajo, pero
  acá no filtra (se ven las dos arcadas, con scroll de costado) y quedaba cortado: se oculta.

**A validar con usuarios:** si recepción encuentra las pestañas flotantes en su nuevo lugar en el celular; si el scroll
de costado del odontograma se descubre sin una pista.

**Segunda vuelta, toda la app (2026-12-01).** Un recorrido automático entró a cada ruta (también los detalles de
Locations, Employees, Roles, Fee schedules, Carriers e Insurance plans, Coverage tables y la Clinical Note), a cada
pestaña, a cada drawer y menú que abre un botón (New…, Filter, Columns, pagos del Ledger) y a cada pestaña de Clinical
Mode, a 375 y 768: 268 estados, con detección de controles fuera de su card, recortados o pisados, y revisión visual.
Lo que salió:

- **Periodontal (Clinical Mode):** las 16 columnas de dientes en `fr` quedaban de ~7px en celular y se pisaban en
  tablet. La grilla tiene un mínimo de 900px y scrollea de costado, con el rótulo de la fila fijo.
- **`ui/alert` con acción** (Create new version del fee schedule): en angosto el botón aplastaba el texto a una
  palabra por renglón. Ahora la acción baja a otro renglón cuando no entra.
- **Pie de Consents:** Preview, Cancel y Save vuelven a entrar en un renglón en celular (antes ocupaba dos).

**Tablet (2026-12-01).** Las 31 rutas a 820 (iPad vertical), 1024 y 1180 (iPad horizontal); ninguna se desborda. Lo
que no aprovechaba el ancho:

- **Dashboard:** de 768 a 1023 iba todo en una columna con cards de punta a punta, y de 1024 a 1279 Rooms quedaba sola
  en media fila. Desde `md` Appointments y Waiting room van de a dos y Rooms a lo ancho debajo, con las salas de a dos
  cuando el panel pasa de 36rem (`@container`). Desde 1280, las tres columnas de siempre.
- **Billing:** Find Patient y Today, que debajo de `lg` van bajo la tabla, se ponen de a dos en tablet.
- **Patients:** Today appointments y Recent patients, de a dos debajo de la tabla en tablet.
- **Treatments del paciente:** dos columnas de cards desde `md` (antes una por fila a todo el ancho).
- Al girar el iPad la ficha del paciente se reacomoda bien (690 → 218px el panel). Ojo al capturar: la captura de página
  completa de Playwright cambia el tamaño de la ventana y el panel queda ancho en la imagen; se capturó con ventana alta.

**Tablet, segunda vuelta (2026-12-01).** 133 pantallas a 768, 820 y 1180, midiendo el scroll de cada tabla:

- **Tablas:** scrolleaban de costado y escondían lo último (Status, Amount, el ⋮). Ahora, en `ui/data-table`, si la tabla
  no entra el ⋮ queda fijo a la derecha con una línea que lo separa (sólo cuando desborda: en escritorio, si entra, no
  cambia nada). Y cada columna puede llevar `hideOnTablet`: debajo de 1024 arranca oculta y Columns la vuelve a mostrar.
  Secundarias: Date of birth (Patients, Employees), Email (Employees), Relation y los dos períodos (Insurance), License y
  Created at (Account), Direction e Impact (Settings › Ledger). Billing y el Ledger del paciente manejan Columns desde
  afuera: ahí las secundarias (CDT code, Type, Provider, Trans. bal.; en el Ledger, Patient / account en lugar de
  Trans. bal.) arrancan ocultas en tablet desde el estado de la pantalla.
- **Fila del turno:** con la fila de menos de 320px (`@xs`), CC/TR dejaban el nombre en "Zo…". Bajan a un tercer
  renglón junto al estado o la acción; el nombre se ve completo. De 320px para arriba, como antes.
- **Contadores del Dashboard:** a 768 *Open encounters* se salía 12px; en tablet achican padding y separación.
- **Drawers del Ledger** (Patient payment, Credit / Charge adjustment): los totales quedaban dentro del mínimo de 940px de
  la tabla y se veían cortados; el pie va afuera, al ancho que se ve.

**Celular, segunda vuelta (2026-12-01).** 131 pantallas a 375 y 430:

- **Dental chart** (Clinical Mode › Dental assessment): la cabecera no envolvía; el título quedaba en una columna de 60px
  y los íconos de superficie se salían de la card. Debajo de `sm` pasa a dos renglones (`odontogram-theme.css`).
- **Forgot password:** el panel de color quedaba en celular y dejaba el formulario en dos tercios; como Login, sólo desde
  `lg`.
- ~~**Tablas en celular** como lista (#307)~~: **se vuelve atrás (2026-12-01, pedido de Julián).** Las tablas de
  `ui/data-table` vuelven a scrollear de costado en celular, con el ⋮ fijo a la derecha, como antes de #307.

### Celular (2026-12-11)

Debajo de 768 px. Julián: "un diseño pensado para celular", como el del portal del paciente. Primera pantalla hecha:
Clinical Mode (`modulos/clinical-mode.md`, misma fecha). Piezas y reglas que quedan para el resto:

- **Navegación de una pantalla, en una barra fija al pie** (3 a 5 destinos, ícono + nombre, la activa en negrita con un
  punto). Mientras está, define `--barra-inferior` y los avisos de `ui/toaster` suben por encima.
- **Lo que cuelga de un botón, como hoja desde abajo:** `HOJA_CELULAR` (`lib/estilos`) + `ui/agarre-hoja` (la manija:
  arrastrar para abajo cierra). Ya lo usan `ClinicalPopover` y los flotantes de la barra clínica.
- **Una tabla que no entra no se desliza de costado: una card por fila**, con los mismos datos (rótulo arriba, de a
  tres) y las mismas acciones. Hecho en la tabla de procedimientos de Treatment plan y, desde el 12/12, en `ui/data-table`.
- **Lo que hay que tener a mano al bajar, pegado arriba** (la tira de exámenes o registros).

**Resto de la app (2026-12-12).** Julián: "Me gusta, afiná más en detalle y seguí con el resto de la app". Lo mismo,
resuelto una vez en las piezas base; tablet y escritorio no cambian (revisado a 820, 1180 y 1440).

- **`ui/barra-inferior`** (`BarraInferior`): la barra del pie, compartida. En la app lleva Dashboard, Patients,
  Scheduling, Billing y *Menu*; en Clinical Mode, Overview / Exams / Records. Ella define `--barra-inferior`.
- ***Menu* abre el resto del sidebar como hoja** encima de la barra (Message, Contacts, Documents, Reports, Help,
  Settings); los cuatro destinos de la barra no se repiten ahí. El botón "☰ Menu" del Topbar se fue y en su lugar va
  la sede (`LocationSelector`), que en celular no se podía cambiar (`modulos/header-sidebar.md`).
- **Todo lo que se abre, sube desde abajo:** `ui/drawer`, `ui/dialog` y `ui/dropdown-menu` son hojas con manija en
  celular (alto según el contenido, tope 92svh; ítems de menú de 44 px). No hay que hacer nada en cada pantalla.
- **`ui/data-table`, una card por fila:** arriba la columna `primary` (o la primera) con el ⋮, abajo el resto como
  rótulo + valor de a dos (las de 200 px o más, a todo el ancho). Mismos datos, selección, detalle y acciones. Como no
  hay encabezado, el orden va en un botón *Sort* (sólo si la tabla tiene columnas ordenables) y *Columns* no se
  muestra. Las tablas propias siguen la misma receta (Ledger, la de procedimientos).
- **Lista + editor** (`PanelLista`): sin nada elegido la lista arranca abierta (`sinElegir`); plegada dejaba la pantalla
  vacía.
- **Flotantes:** lo que va en una esquina se apoya sobre la barra (`bottom: calc(var(--barra-inferior) + …)`).

- **Sin pestañas en el borde:** en celular las dos del borde derecho (pacientes en sesión y Confibot) tapaban las cards.
  Julián dio el ok (2026-12-12) para llevarlas a la hoja de *Menu*: la lista de *Currently being seen* arriba y Confibot
  como un ítem más. Tablet y escritorio siguen con las pestañas (header-sidebar.md).
- **Datos cortos de a dos** (2026-12-12, ok de Julián): en la card de una tabla, un dato corto (columna de menos de
  200 px) que quedaba solo en su renglón sube al lado del corto anterior, sólo si la card gana renglones. Patients
  pasa de 207 a 159 px por paciente (Date of birth y Status lado a lado, Email abajo) e Insurance de 309 a 260. Lo
  hace `emparejar` en `ui/data-table`, para todas las tablas; no hay opción por tabla.
- **Auditoría de accesibilidad (2026-12-12):** nombres y links de una línea con área de toque (`TOQUE_LINEA`),
  checkboxes de 32 px al dedo y foco que entra y vuelve en hojas y paneles. Las reglas están en `accesibilidad.md`
  (21 a 26).

**Orden visual (2026-12-12, recorrido de Julián en su iPhone).** "Los botones los veo todo muy grande", "los search se
ven enormes y con bugs", "veo como un desorden visual". Tablet y escritorio no cambian.

- **Tamaños:** en celular los controles miden lo mismo que en escritorio (botones 28/32/36, pestañas 28/32, buscadores
  y filtros igual). El escalón táctil queda para tablet y el dedo gana área sin que se vea (`accesibilidad.md`, 26).
  Los campos no suben a 16 px: el zoom de iOS se evita en el `viewport` (`accesibilidad.md`, 22).
- **Todo lo que flota, sube como hoja.** `ui/popover` es una hoja con manija en celular (calendarios, *View* de
  Scheduling, *Vital measures*, *Problem list*, procedimientos de un encuentro); `flotante` lo deja colgado del botón.
  La ficha rápida del Dashboard sube igual que el detalle del turno de Scheduling, con la barra de color arriba.
- **Buscadores con resultados: `ui/hoja-busqueda`.** Al tocar el campo sube una hoja alta con el campo arriba y los
  resultados debajo; colgando del campo, el teclado y la barra de abajo los tapaban. La usan `SearchPicker`
  (procedimientos, findings, diagnósticos), `SearchField` (medicación, laboratorio, carrier) y `PersonSearchField`.
  Con una opción ya elegida, la hoja de `SearchField` muestra todas para cambiarla.
- **Pie de tabla** (`PieTabla`): *Showing…* arriba; abajo, *Rows per page* a la izquierda y las páginas a la derecha.
- **Columnas de ícono, de a cuatro:** en la card de una tabla, una columna de hasta 80 px (un tilde o una cruz) ocupa
  un cuarto del ancho. Patient summary muestra Exams, Ref, Lab y Prescription en un renglón.
- **Pending task y Pending documents:** dos renglones. Arriba el nombre con su estado (y en las tareas, el PDF y el ⋮
  a la derecha); abajo el vencimiento a la izquierda y la acción a la derecha.
- **Sin probar en un iPhone real:** el simulador no está instalado en la Mac. Lo valida Julián en el link de prueba:
  que no haya zoom al enfocar un campo y que el teclado quede abierto al subir la hoja de búsqueda.

**Ajustes (2026-12-14, recorrido de Julián en su iPhone).** Sólo por debajo de 768 px.

- **La campana va directo a `/notifications`**, como en el portal del paciente: sin la hoja con las últimas 5
  (`modulos/notifications.md`).
- **El ⓘ de una métrica, siempre al final de la fila.** En la fila compacta de `StatCard` quedaba antes del valor y se
  corría según el largo del número (Billing, Ledger); ahora va después, en el mismo lugar que en la tira del Dashboard.
- **Hoja de *Menu*, una lista pareja:** cada destino es una fila con su ícono de siempre (sin caja), nombre y flecha,
  con Confibot y Settings como dos filas más. *Currently being seen* sale de la hoja (reemplaza lo del
  12/12): en celular esa información ya está en el Dashboard, en Rooms ("Now: …"). `modulos/header-sidebar.md`.
- **Card de una tabla** (`ui/data-table`, reemplaza "Datos cortos de a dos" del 12/12):
  - el **estado va al lado del título**, sin rótulo (la columna *Status*, o la que marque `enTitulo`);
  - los **datos van de a dos**, también los que no tienen ancho fijo (Date of birth y Email lado a lado); una columna
    de ícono ocupa un cuarto y el texto largo (`larga`: Description, Address, Note…) todo el renglón;
  - **a la vista quedan dos renglones** y el resto se abre con la flecha de la card (la misma del detalle de fila; si
    la tabla tiene detalle, abre las dos cosas). Se muestra primero lo que no se puede ocultar (`locked`) y se pliega
    primero lo secundario (`hideOnTablet`). Con hasta dos renglones y medio no se pliega nada.
- **Las tablas propias, con la misma receta** (pedido de Julián, misma fecha):
  - *Ledger:* el tipo (Pt Payment, Procedure…) va en línea con la descripción; a la vista quedan Trans. date, Amount,
    Trans. bal. y Ledger bal.; CDT code, Patient / account, Provider y Unapplied credit aparecen al abrir la fila, junto
    con su detalle. La flecha pasa a la derecha, como en las demás cards (`modulos/ledger.md`).
  - *Procedimientos de Treatment plan:* el estado (y el del consentimiento) va en línea con el nombre; los datos, en la
    grilla de cuartos: Tooth, Surface, Location y Fee en un renglón, Provider y Created date en el otro. El ⋮ sube al
    encabezado; con los atajos de ícono (encuentro en curso) siguen en su renglón (`modulos/clinical-mode.md`).

### Tablet táctil (2026-12-09)

Pedido de Julián a partir de un video del iPad Air (820×1180): botones chicos y poco claros, Rooms abajo de todo y
difícil de ver. Propuesta aprobada ("Sí, arrancá"): tanda 1 y Dashboard opción A. *Tablet* es 768–1279
(`useModoTablet`, `md:max-xl:`); *táctil* es `pointer: coarse`, que también vale para un celular o un monitor táctil.

- **Áreas de toque:** con el dedo, `ui/button` pasa a 36/40/44 (sm/md/lg) y las pestañas de `ui/tabs` a 36/40. Con
  mouse no cambia nada. Los botones de ícono del Topbar suman padding (44px de toque).
- **Tiras de pestañas que se deslizan** (`ui/tabs`, `TabLinks`, la barra de Clinical Mode, la nav del panel del
  paciente): sin barra de scroll y con un fundido de 48px del lado donde hay más (`.tira-desliza`, `lib/tiraDeslizable`).
  La pestaña elegida se centra sola. Antes las pestañas cortadas en el borde no avisaban que seguía habiendo más.
- **Patients y Confibot, al costado como en escritorio** (2026-12-11): la prueba de llevarlos al Topbar en tablet
  (2026-12-09) se deshizo a pedido de Julián ("lo dejaría al costado como todo"). Siguen siendo las pestañas del borde
  derecho, y el contenido les reserva su margen (`sm:pr-6`) para que no tapen kebabs ni botones.
- **Sidebar expandido flota** sobre el contenido con fondo oscuro, y se cierra al navegar (hasta 1279): antes empujaba
  y dejaba el Dashboard en ~560px.
- **Banner de notificaciones:** en tablet se pliega solo a los 8 s, una vez por sesión; los botones del banner, 36px
  con el dedo.
- **Dashboard:** ver `modulos/dashboard.md` (2026-12-09).
- **Selección en un gráfico** (`ui/barra-seleccion`, 2026-12-10): una bandeja arriba del gráfico, en todos los anchos,
  dice cuántos hay elegidos, cuáles (`ui/chip`) y trae Clear; sin nada elegido, la ayuda. Las acciones van una sola vez,
  en la barra de la pantalla. Reemplaza la barra fija al pie del 2026-12-09, que repetía las acciones y confundía.
- **Controles de una barra, del mismo alto con el dedo** (2026-12-10): `ui/filter-menu`, `ui/search-input` y
  `ui/date-nav` siguen a `ui/button` (36/40/44), y los chips de opción (`CHIP_OPCION`) pasan a 36 px.
- **Tabla propia que no entra:** la columna Actions queda fija a la derecha con su línea, igual que en `ui/data-table`
  (tabla de procedimientos de Treatment plan). Detalle en `modulos/clinical-mode.md` (2026-12-10).
- **Clinical Mode:** cabecera en dos filas, menús Select y View y tocar suma en el odontograma; ver
  `modulos/clinical-mode.md` (2026-12-09).

- **Lista + editor: la lista se pliega** (2026-12-11, `PanelLista` de `settings/ListaEditor`: Fee schedules, Coverage
  tables, Consents y Treatment plan). Un botón al lado del buscador la pliega en una tira de chips (nombre y estado)
  arriba del editor, que gana todo el ancho; desde la tira se pasa de un ítem a otro con un toque y *List* vuelve a la
  lista entera (buscador, filtros y ⋮). Debajo de 1024 arranca plegada; desde 1024, abierta. Una pantalla nueva con
  lista y editor usa `PanelLista` + `ItemLista` + `GRILLA_LISTA_EDITOR` y lo trae sola. Detalle en
  `modulos/settings-billing.md`. Una lista que no es un `PanelLista` (Workflows de Treatment) arma la tira con
  `TiraLista` + `ChipLista`.

- **Tablas con el dedo** (2026-12-11, recorrido de tablet con Julián: "pensá siempre que esto está pensado para la
  tablet"). Con `pointer: coarse`: la casilla de selección de `ui/data-table` se toca en 40 px (mide 16); y una tabla con `reorder` cambia la manija por *Move up* / *Move down* en el ⋮
  (`insurance.md`). El paginador (`Pagination`) con más de 7 páginas muestra la primera, la última y las vecinas de
  la actual con "…" (*1 … 4 5 6 … 30*): con la carga de Abril listaba las 30 y se salía 348 px de la tabla a 820. Vale
  en todos los anchos. **Pendiente:** el texto cortado con "…" no se puede leer entero sin mouse (no hay tooltip). Pasarlo a
  dos renglones rompe la medición de *tablas parejas* (`anchoContenido` mide el texto ya partido y angosta la columna):
  se probó y se deshizo. Lo que no se puede probar con toque emulado (un iPad real) se anota en el `.md` del módulo.

- **Formularios con el dedo** (2026-12-11, mismo recorrido). `TextField` suma `teclado` (`email` | `tel` | `numeric`):
  elige el teclado en pantalla con `inputMode`, sin validar ni cambiar nada a la vista; `email` además saca la mayúscula
  inicial y el autocorrector. Quedó puesto en los 60 campos de mail, teléfono, ZIP, NPI y Tax ID de la app; un campo con
  `numero` (importes) abre el decimal. Un campo nuevo de esos tipos lo lleva. La ✕ de `ui/drawer` se toca en 36 px
  (`AREA_TOQUE`). **Un toque fuera del drawer no lo cierra** (Julián, "Sí, aplicalo"): se perdía lo cargado
  y en tablet la franja libre mide 260 px, fácil de tocar sin querer. Con el dedo o el lápiz sólo lo cierran la ✕,
  *Cancel* y Escape; con mouse la capa lo sigue cerrando. Se decide por el toque (`pointerType`), no por el ancho. Las
  listas de adentro (select, buscador) se siguen cerrando al tocar afuera. `ui/confirm-dialog` no cambia.

- **Menús con el dedo** (2026-12-11, mismo recorrido). Los ítems de `ui/dropdown-menu` (también los de casilla, radio
  y submenú) miden 40 px con `pointer: coarse`; a 28, *Edit* y *Delete* quedaban pegados. `FICHA_ACCION` (el lápiz de
  la ficha de un turno) usa `AREA_TOQUE`. El paginador (`Pagination`) pasa a botones de 36 px y el select de *Rows
  per page* a 36 de alto; la ✕ de `ui/search-input` y la del aviso (`ui/toaster`) suman área de toque. `TextField`
  acepta también `teclado="decimal"` (importes).
- **Links con el dedo:** el nombre azul de una fila (`TABLA_LINK`) se toca en 36 px de alto, con padding y margen
  negativo (el `truncate` recorta un `::after`); las migas (`ui/breadcrumb`) y *Review* del aviso de arriba suman área
  de toque.
- **Settings, recorrido con el dedo (2026-12-11):** las 21 pantallas entran a 820 y 1180 sin scroll de costado. Sumaron
  área de toque el índice A–Z y las casillas de Billing profile e Insurance defaults, las flechas de los roles de un
  empleado, la barra del editor de Consents, el switch *All permissions* de un rol y las flechas de los campos numéricos
  de `finance/fields` (32 px); el precio editable de un fee schedule mide 36 de alto. Queda como está la ✕ de 24 px de
  los chips (horarios de una Location, procedimientos de un consentimiento). Sin probar: subir una foto y el teclado en
  pantalla sobre el pie de los drawers.
- **Nada que sólo aparezca con hover:** una acción que se muestra al pasar el mouse se oculta sólo con `pointer-fine`;
  con el dedo queda a la vista (el ojo *Mark as read* de Notifications era invisible en la tablet).
- **La capa de la pestaña activa mide por sus ítems** (`lib/movimiento`, `useCajas`): tomaba el `scrollWidth` de la
  tira, donde cuenta ella misma, y no volvía a achicarse; al acortarse una etiqueta (un contador que baja) la tira
  creía que desbordaba y velaba la última pestaña.
- **Calendario (`ui/date-picker`):** las flechas de mes y año suman área de toque (32 × 36) y el año editable mide 34.
- **Gestos de mouse que escriben datos** (arrastrar sobre el periodontograma): con el dedo no corren, porque el mismo
  gesto es el que desliza. Se filtra por `pointerType === 'mouse'` (clinical-mode.md, 2026-12-11).
- **Grillas densas de una librería** (periodontograma): con `pointer: coarse` las celdas crecen y la grilla se desliza de
  costado con el rótulo fijo; el scroll vertical es el de la página, sin caja de alto fijo.

**A validar con usuarios:** si el
banner plegado se sigue viendo; si 4 columnas de salas se leen de un vistazo en el iPad horizontal. Con un odontólogo o
asistente: cargar una condición en tres dientes sin ayuda, y si encuentra las vistas del chart en el menú View.

## Regla: Cancel y Save van siempre juntos

El par **nunca se separa ni se apila**, en ninguna pantalla ni ancho. Por eso
`FormFooter` trae su propio contenedor `flex flex-nowrap` con los dos botones
en `shrink-0` y `whitespace-nowrap`, en vez de confiar en el flex de quien lo
use: así no hay contenedor angosto, columna ni wrap que los pueda romper.

## Regla: el sistema no cambia de pantalla por su cuenta

Cuando una acción deja el resultado en otro lado —otro día, otra sección— el
toast **lo ofrece** en vez de llevar al usuario sin preguntarle: mensaje +
botón de acción, y el toast dura 9 segundos en lugar de 3,2. Reprogramar un
turno a otra fecha es el primer caso: avisa y ofrece "Go to Mar 3".

## Regla: toda eliminación se puede deshacer (2026-09-03)

El mismo mecanismo del toast con botón de acción cubre ahora **cualquier
acción de eliminar** en la app: el toast que confirma el borrado trae "Undo"
y, si se aprieta, reinserta el elemento en su posición original —no al final
de la lista—, capturando el índice antes de borrar.

Cubre las diez eliminaciones reales de la app: roles de un empleado
(`RolesLocation.tsx`), hallazgos de una radiografía (`RadiographyViewer.tsx`),
archivos en cola antes de subir (`RadiographyUpload.tsx`), items clínicos del
dashboard del paciente y del modo clínico (medicación/condición/alergia/
cirugía, en `PatientDetail.tsx` y `ClinicalTopBar.tsx`), relaciones
(`Relationships.tsx`), salas y excepciones de una locación
(`LocationDetail.tsx`), empleados (`Employees.tsx`), locaciones
(`Locations.tsx`) y solicitudes de turno canceladas (`Scheduling.tsx`).

Queda afuera **"Go to Mar 3"** de agendar una solicitud: ese toast ya tiene su
propia acción —ir al turno recién creado—, y agregar un segundo botón
"Undo" ahí no deshace un borrado, deshace haber agendado, que es una acción
distinta con su propio efecto (crea un evento en la grilla) y no es lo que
pidió Julián.

## Regla: ningún "+N" es una etiqueta muerta

Cada vez que una lista se corta con un **"+5"**, un "+N more" o cualquier
resumen equivalente, ese resumen **tiene que desplegar** lo que esconde, y
volver a plegarlo. Vale para los chips de procedimientos del popup del
paciente, para el listado de visitas del New Appointment y para cualquier
recorte que se agregue después. En los frames son etiquetas estáticas; en un
prototipo que se clickea, un contador que no lleva a ningún lado es un callejón
sin salida.

Estado al 2026-08-28: el único "+N" de la app es el de los procedimientos del
popup, y despliega los ocho. El listado de visitas de New Appointment muestra
la tabla completa, sin recorte.

## Validación: el error vive en el campo

El toast marca el **final** de una acción, no la corrige. Los errores de
formulario van pegados al campo: borde `#dc2626` y un mensaje de 11px debajo
(`FieldError` en `src/components/patients/form.tsx`). Si un formulario no pasa
la validación **no aparece ningún toast** — la pantalla se queda donde está con
los campos marcados, y el toast recién sale cuando el guardado se completa.

Los campos se marcan recién después del primer intento de guardar, no mientras
se completa el formulario.

**Campo obligatorio vacío: siempre *This field is required.*** (2026-11-16, CON-4161). Un solo texto en toda la app,
sale de `OBLIGATORIO` (`src/lib/validacion.ts`); no escribir variantes (*Required.*, *Enter the reason.*, *A billing
name is required.*). Los mensajes específicos quedan sólo para un valor cargado pero inválido (*Enter a valid email.*,
*Enter the 10-digit NPI.*, *Select a carrier from the list.*) y para grupos que no son un campo (*Choose at least one
role.*, *Add at least one time range.*). Los resúmenes de secciones plegadas (*Complete the address.*) siguen
diciendo qué falta adentro.

## Inputs funcionales con datos ficticios

Todos los controles de formulario responden, no son decorativos:

- **`SelectField`** abre un menú real con opciones por campo (Gender, Race,
  Language, Operatory, Status, etc.) definidas en `OPCIONES` dentro de
  `src/components/patients/form.tsx`. Un label sin entrada cae en genéricas.
- **`DateField`** abre el calendario y fija la fecha elegida.
- **El buscador global del header** filtra sobre un índice ficticio de pacientes
  y páginas, y navega al resultado.
- La **búsqueda de Patients** ya filtraba la tabla; el **filtro de fecha** del
  Dashboard ya filtraba los turnos.

## Regla: un solo avatar de persona (2026-10-18)

Julián marcó que los avatares no seguían un estilo: las tablas de Patients y Employees, Relationships, el panel del
paciente y varias listas los dibujaban en círculo (azul o celeste), mientras el Dashboard y Billing usaban un cuadrado
con esquinas redondeadas. Pidió homologar todo al de la card de **Appointments** del Dashboard ("NJ").

- **Toda persona** (paciente, provider, empleado, dueño de la cuenta, el usuario del topbar) va con `ui/avatar`:
  cuadrado con esquinas redondeadas, `dash-blue` con las iniciales en blanco Semibold. Se acabó el celeste para el
  equipo: la tabla ya dice quién es quién y el color distinto no agregaba información (además, no era parejo: el
  paciente del drawer de Scheduling y el de Pending Task iban en celeste).
- **Esquina proporcional:** token `--radius-avatar` = 27% (`rounded-avatar`). A 44px da los 12px de la card de turno;
  a 32px, 9px. Un radio fijo se veía casi redondo en 24px y casi recto en 72px.
- **Escala de nueve tamaños** (24, 28, 32, 36, 40, 44, 56, 62, 72), cada uno con su letra. No se cambió el tamaño de
  ninguna pantalla: se tomaron los que ya había. El de Clinical Mode (23.71 del Figma) pasa a 24.
- **Lo que no es una persona no usa el avatar:** las locaciones siguen en su cuadrado celeste, el logo vacío de la
  cuenta en celeste (misma forma que el del Owner, que era la intención) y la marca "RD" de Forgot password redonda.
- *Currently being seen* deja el verde en los avatares: el "en vivo" ya lo dice el glow del borde y el título verde.
- El popover del paciente del Dashboard pierde el borde blanco de 4px: sobre el fondo `#fafbfe` no se veía y sólo
  achicaba el color a 64px.

Elements / Avatars documenta la escala, las partes y los estados (con foto y editable).

## Foto de perfil editable (2026-09-03)

Los avatares de iniciales de un empleado y de un paciente se pueden cambiar
por una foto real, no son decorativos. `EditableAvatar`
(`src/components/ui/editable-avatar.tsx`) agrega un botón que abre el selector
de archivos del sistema; la imagen elegida reemplaza las iniciales
-object-cover, misma forma que ya tenía el avatar-. Es el mismo componente en
los dos lugares, con distinto `avatarClassName` porque la forma y el color no
son los mismos:

- **Ficha de un empleado** (`Employees.tsx`): 56px. Elena Martinez es el caso de prueba.
- **Panel del paciente** (`PatientSidePanel.tsx`, el panel izquierdo de las
  seis pantallas del dashboard): 62px.

Desde el 2026-10-18 los dos tienen la forma y el color de todos los avatares (ver *Regla: un solo avatar de persona*);
antes uno era un cuadrado celeste y el otro un círculo azul. `EditableAvatar` recibe `size` en vez de
`avatarClassName`.

La foto se guarda en `localStorage` (`usePhoto` en `src/lib/usePhoto.ts`), no
en el estado del componente: el panel del paciente se vuelve a montar en cada
tab -Overview, Treatments, Insurance...-, así que sin esto la foto
desaparecería al cambiar de pestaña. No hay backend real detrás -es una app de
datos ficticios-, así que persistir en el navegador es lo más cerca que se
puede estar de "la foto quedó guardada".

**El botón de editar sólo aparece con hover (2026-09-03).** La primera
versión era una insignia de cámara fija en la esquina inferior derecha: con
una foto real puesta, tapaba una parte de la cara todo el tiempo, no sólo al
interactuar. Ahora es un lápiz -ícono de edición, no de cámara- que cubre el
avatar completo pero sólo se ve con `hover`/foco: en reposo la foto queda
íntegra, sin nada superpuesto.


## Pantallas sin scroll de página (auditoría del 2026-10-19)

Pedido de Julián: la información tiene que verse a simple vista, sin scrollear la página, "en casi todas las pantallas
siempre hay un scroll". Se midió el alto de cada pantalla contra la ventana (1440×780 y 1920×950, un navegador real
con su barra) con el dev server:

| Pantalla | 1440×780 | 1920×950 |
|---|---|---|
| Dashboard | la fila de tres entra (2026-10-19, desde 1280px); Pending Task queda debajo | ídem |
| Patients | +306 | +136 |
| Patient Dashboard | +602 | +432 |
| Treatments / Documents / Ledger / Relationships | +450 | +280 |
| Insurance | +718 | +548 |
| Scheduling | +397 | +227 |
| Billing | +566 | +364 |
| Notifications | +3633 | +3463 |
| Settings (General · Team · Accounts · Consents) | +100 a +350 | 0 a +180 |
| Help, Locations, Ledger options | +0 a +100 | 0 |

Causas, en orden de peso: (1) el cromo fijo se come ~230px antes del contenido (barra, banner de avisos, título); (2) el
pie reservado al botón de Confibot suma 96–112px en toda pantalla; (3) listas y tablas que se muestran enteras en vez de
scrollear adentro de su card (Notifications, Insurance, Billing).

**Regla propuesta** (aplicada primero al Dashboard): en pantallas de consulta, desde 1280px, las columnas o cards toman el
alto que queda y scrollean adentro (`Panel scroll` + `useAltoRestante`), con el título y los filtros en una sola fila;
las pantallas de formulario o de lectura larga (Settings, Help, Notifications) no se fuerzan, pero sus listas largas
scrollean adentro de la card. No se persigue "cero scroll" en tablet y celular. Orden sugerido: Patient Dashboard,
Billing, Patients, Scheduling, Insurance/Ledger.

## Auditoría UX en tablet (2026-10-20)

Pedido de Julián: revisar que la app esté bien diagramada en tablet y corregir lo incoherente. Relevado con Playwright
a 834×1194 (portrait) y 1194×834 (landscape, iPad Air) sobre las 16 rutas más dos drawers (New Patient, New
Appointment): **0 desborde horizontal** en todas -el trabajo de `Responsive` de arriba sigue sosteniéndose-, pero
apareció un problema real y repetido.

**La pestaña "Currently being seen" (`PatientInSessionPopup`) tapaba contenido interactivo real.** Está fija al borde
derecho de la ventana, centrada verticalmente, sin moverse con el scroll (a propósito: ver el historial en el
componente). El contenedor de página mide `max-w-[1400px]`: en monitores de ≳1510px sobra un margen vacío ahí donde
flota, pero de 640 a ~1500px -todo el rango tablet y buena parte del desktop angosto- el contenido llega hasta ese
mismo borde, así que la pestaña (54px, opaca, con su propia sombra) quedaba encima de kebabs, badges y filas reales.
Confirmado en ocho pantallas: Dashboard (Waiting Room), Patients (Today Appointments), Patient Dashboard
(Appointments), Insurance (Cordination Order), Ledger (columnas Amount/Balance y "Export statement"), Settings →
Locations (la última fila), Notifications y Help.

De las salidas posibles -achicar la pestaña, mostrarla sólo con alguien en curso, o no tocar nada-, Julián eligió
**reservar el margen**: igual que `main` ya reserva `pb-24 sm:pb-28` para que nada quede debajo del botón de Confibot,
ahora suma `sm:pr-16` (64px, desde el mismo breakpoint que el resto del cromo) para que ningún panel o tabla llegue
nunca hasta donde vive la pestaña. No se tocó `PatientInSessionPopup` ni su comportamiento. Verificado sin desborde y
sin superposición en las ocho pantallas, a los dos anchos de tablet.

**Seguimiento (2026-10-22): esos 64px quedaban de más y se veían como un padding roto.** Julián lo marcó con un
screenshot de Patients en escritorio ancho (~1512px): a la derecha quedaba una franja vacía de punta a punta de la
pantalla, mucho más ancha que cualquier otro margen de la app -highlight en la imagen desde el header hasta el pie,
con sólo la pestaña y el FAB de Confibot adentro-. La causa: `sm:pr-16` se suma por encima del propio padding de
`CONTENEDOR_PAGINA`/`ANCHO_PAGINA` (`px-6`/`px-8`, 24-32px) en vez de reemplazarlo, así que entre el contenido real y
el borde de la ventana quedaban 88-96px en vez de los ~54-64px que la pestaña necesita. Primer intento: `sm:pr-10`
(40px) -sumados a los 24-32px ya existentes da ~64-72px, así que seguía sin superposición, pero Julián lo vio
igual como un padding aparte y mandó un mockup propio en Figma de cómo tiene que verse: el mismo padding que el
resto de la página, sin hueco raro (2026-10-24). Bajado a `sm:pr-6` (24px) -el mismo valor que ya pone
`CONTENEDOR_PAGINA`/`ANCHO_PAGINA` del otro lado del contenido-: sumado a esos 24-32px ya existentes sigue
alcanzando para que los 54px de la pestaña no lleguen a tocar kebabs ni filas reales -reverificado con Playwright en
los mismos ocho anchos de la auditoría de tablet más 1366, 1512, 1536 y 1920 de escritorio, mínimo 11px de aire en
todos-, y ahora sí deja de notarse como una franja aparte.

**Seguimiento (2026-10-25): el aire al final de la página.** Julián grabó la app de red y la nuestra scrolleadas hasta
el final: en red la última card queda a ~16px del borde de la ventana; en la nuestra quedaban ~137px. Medido en los
frames, los costados ya coincidían (24px). El hueco salía de dos sumas: el `py-6` de la página (24px) más el `pb-24
sm:pb-28` (96-112px) que `main` reserva desde 2026-09-08 para que el botón flotante de Confibot no tape Cancel/Save
(`modulos/ledger.md`, `modulos/help.md`). Desde `sm` esa reserva ya no hace falta: el botón vive en la columna derecha
(24-72px del borde) y no cae sobre el contenido, así que `main` pasa a `pb-24 sm:pb-0`. En celular, sin columna
lateral, la reserva se queda. Verificado con Playwright a 1440, 1024 y 390px en Dashboard, Patients, Patient, Ledger y
Billing: la página termina a ~24px; el botón de Confibot queda sobre el padding interno de las cards, sin tapar texto
ni controles -el caso más justo es Billing a 1024px, donde "$610" queda a ~3px del botón-. **A validar:** si en
pantallas con algo alineado a la derecha al pie (paginación, totales) conviene un respiro extra.

## Pop-ups de confirmación: ícono en línea (2026-11-16)

Julián: el ícono de 36 px con círculo de los avisos se veía demasiado grande. Se compararon cuatro variantes (ícono en
línea, franja y rótulo de tono, aviso dentro del cuerpo, encabezado y pie como el drawer) y eligió la **A, ícono en
línea**. Afecta a todos los `ui/confirm-dialog` (27 en la app).

1. Un ícono de 16 px pegado al título, sin círculo ni fondo, alineado con la primera línea. Cuerpo y pie no cambian.
2. **El ícono sale del tono**: neutro → `Info` azul; `tone="danger"` → `TriangleAlert` rojo. Ninguna pantalla tiene que
   pasar nada.
3. `icon="warning"` (hay algo que revisar antes de seguir: Consent required, turnos afectados) → `CircleAlert`, ámbar
   en neutro y rojo si además es `danger` (Rooms con turnos).
4. `icon="delete"` (nuevo) → tacho rojo, sólo para lo que borra: Delete Appointment, Delete Relationship, Delete
   procedure (las dos variantes) y borrar una suscripción. Los rojos que descartan, desactivan o deshabilitan llevan el
   triángulo: un tacho ahí diría que se borra algo que no se borra.
5. Así, que algo no tiene vuelta atrás ya no depende sólo del color del botón (accesible a quien no distingue el rojo).

Para validar: si el ícono neutro (info) en preguntas simples suma o es ruido; si conviene sacarlo y dejar ícono sólo en
rojos y avisos.

## Drawers sin bajada (2026-11-17)

Pedido de Julián: los drawers llevan el título solo. `ui/drawer` deja la `description` sólo para el lector de pantalla
(el diálogo sigue teniendo su descripción accesible) y se sacan las bajadas genéricas de las secciones (New Appointment,
Exceptions). Quedan las de sección que son un dato, no una bajada: "Selected Exception Types: …" y el aviso de "No
covered option".

Drawers cuya bajada era un dato y ahora no se ve (a revisar con Julián si se suma al título o al cuerpo): Manage
Licenses (nombre de la cuenta), Exam review (provider · fecha), AI Narrative Editor (código y versión), Record detail
("Procedure · Read-only summary"), Location Number (cómo conseguir el número) y Manage Exceptions.

Editar algo ya cargado no lleva pasos: pestañas al ancho de su texto, como la ficha de una Location, y un solo Save
Changes. Edit Patient es una pantalla (`/patients/:id/edit`); Edit Appointment, un drawer (ver patients.md y
scheduling.md).

## Normalización de UI (2026-11-20)

**Jira:** no hay historia; es una tanda de diseño sobre toda la app que pidió Julián después de la auditoría de
normalización (38 pantallas medidas en 1440, 834 y 390 px con Playwright). Cambia cómo se ve, no el contenido: títulos,
placeholders y mayúsculas que vienen del Figma o de red.dev quedan como están hasta que Julián decida.

Reglas que quedan:

1. **Tamaños con un mismo nombre.** `Button`, `FilterMenu`, `SearchInput` y `SearchButton` usan sm 28 · md 32 · lg 36.
   Antes `FilterMenu` "md" medía 36 y `Button` "md" 32. El default de `FilterMenu`, `SearchInput` y `SearchButton` es
   `md`.
2. **Nivel de página = 32 (md); dentro de una card = 28 (sm).** Pedido de Julián: a 36 los botones del Ledger y de
   Billing quedaban grandes. La acción de la fila del título (New Patient, New location, New Fee Schedule, Add
   Relationship, los pagos del Ledger y de Billing, Export CSV, Mark all as read, New appointment) y la barra de abajo
   (buscador, Search, filtro, fecha, Today, Status legend, View) van en `md`, la misma altura que las pestañas de
   pantalla. `PageTitle` mide 32 de alto (`min-h-8`): con o sin botón al lado, el título cae a la misma altura.
   Las pestañas de las pantallas de edición de Settings van en `sm` y `FormFooter` en `md` (#175, settings-accounts.md).
   Adentro de una card, todo en `sm`: el buscador de Today Appointments y Recent Patients, Find Patient de Billing, el de
   Templates en Consents, los filtros del Dashboard. Los botones dentro de un formulario (Save y Cancel del pie, Bulk
   Edit, Add Range, Deactivate template) siguen en `lg`, a la altura de los campos (36). Las pestañas siguen su regla
   (`md` en la pantalla, `sm` en una card): Patient View / Guarantor View del Ledger pasa a `md`, y Day / Week / Month de
   Scheduling deja de ser botones sueltos y usa `Tabs`.
3. **`ui/search-input`** (nuevo): lupa, tamaños de Button, 320 px por defecto, `clearable` opcional. `SettingsSearch`
   (buscador + Search) lo usa y ahora también lo usan Locations, Employees, Accounts y Ledger Options, que lo escribían a
   mano. `SearchButton` es un `Button` primario con `size`. Story pendiente para cuando se documente.
4. **Encabezado de página.** Settings y Help usan el padding de `CONTENEDOR_PAGINA` (`PADDING_PAGINA`, 24 en vez de 32), así el
   contenido arranca en el mismo borde que el resto. El breadcrumb de Settings deja 24 arriba y 16 hasta el título, como
   `PatientBreadcrumb`: los títulos con breadcrumb caen todos a la misma altura. Insurance usa `PageTitle` (tenía su h1).
   Patient Dashboard y Clinical Mode suman un `h1` `sr-only`.
5. **Títulos de card y de sección.** Card: 15/700 `ink`. Sección dentro de un formulario o una card: 14/700 `ink`, en `h2`.
   Se van `text-black` (13 archivos), los 14/600 de Insurance y `form.tsx`, los 15/600 de Fee Schedule y Household, el
   18/700 de Edit Template y el 20/700 de Household/Same Guarantor. General Information de Edit Patient y Employee pasa
   de `h3` a `h2`. `CardTitle` de `ui/card` va en bold.
6. **Escala.** Mínimo 11 px para texto común y pills (`Pill` sm, las pills del panel del paciente, fechas de findings,
   metadatos de workflows); 10 px para etiquetas en mayúscula y contadores dentro de un círculo (el 9 del badge de
   notificaciones, Total amount, Treatment progress). Los decimales del Figma se redondean (11.52 → 12, 12.5 → 13, 13.5 →
   13). Quedan afuera, a propósito: las miniaturas de Help, el hero del Login, el odontograma, los chips del calendario,
   `DescriptorFields` y `ConsentDocument` (imita la hoja impresa).
7. **Color.** No queda ningún `-[#hex]` en `src/pages` ni `src/components` (salvo `help/demos`). Los que estaban a uno o
   dos tonos de un token pasan al token (`#18181b` → `ink`, `#0056ef` de Treatments → `dash-blue`, grises a `surface-*`
   y `line`); los que se repetían son tokens nuevos: `info-subtle`, `info-strong-bg`, `info-line`, `info-line-strong`,
   `amber-hover`, `amber-fg`, `status-ok-hover`.
8. **Botones.** `Plus` para todo "New/Add" (fuera `CirclePlus`); `PlusCircle` / `MinusCircle` siguen en los ajustes del
   Ledger porque van en pareja. Los primarios escritos a mano (Save y Cancel de `FormFooter`, Upload de radiografías,
   Link de Treatment Plan, Vitals, New review, View de Scheduling…) usan `buttonClasses`: foco, hover y deshabilitado del
   sistema. Login queda como está (diseño propio del Figma).
9. **Pantallas sueltas.** Forgot Password con el título de Login (26/700 `ink`); 404 y Under construction con tokens y
   `Button`.
10. **Pie de tabla.** Ledger y Ledger Options dicen "Showing X to Y of N …", como `DataTable`.
11. **Área de toque.** `ICONO_SUELTO` e `InfoTip` crecen a 36 px en pantallas táctiles con un `::after` (`AREA_TOQUE`),
    sin mover nada.

Anomalías que quedan para decidir (contenido, no diseño): títulos distintos del menú (Treatment Plan, Documents Manager,
Search Coverage Table…), las cuatro fórmulas de título de ficha, los placeholders y Title/Sentence case de los botones
(New location, New template, New appointment). Tampoco se suman filtros por estado donde hoy no hay (Employees, Carriers,
Patients): hay que confirmarlo en Jira. Los paneles viejos de Clinical Mode (`clinical/panels.tsx`, `RecordRow`) siguen
con los tokens de shadcn.

Para validar con usuarios: si 32 px alcanza como área de toque para las acciones de página en tablet; si recepción
encuentra "Patient information" plegado en el celular.

## Sentence case, columnas Name y formularios de a dos (2026-11-20)

**Jira:** no hay historia; segunda tanda de normalización, a partir de la propuesta de consistencia que pasó Julián
(`Confidentally_UI_review.html`) y de sus notas. Decisión de Julián: **sentence case en toda la app**.

1. **Sentence case.** Títulos, botones, pestañas, columnas, labels, menús, drawers, estados y placeholders llevan
   mayúscula sólo en la primera palabra: "Location hours", "New patient", "Date of birth", "In progress", "No show",
   "Check in". Quedan con mayúscula: siglas (CDT, PPO, DOB, ZIP, UTC), nombres propios (personas, clínicas, carriers,
   estados de EE. UU., días, meses) y **Clinical Mode**, que es el nombre de la función. Se reemplazó por literal exacto
   en `src/` y `tests/` con un mapa revisado a mano (~1.400 textos), así que las comparaciones del código siguen
   coincidiendo. **No se tocan los datos de catálogo**, que son contenido configurable de la clínica: tipos de ajuste y
   de pago (Insurance Adjustment, Cash Payment…), los tipos de transacción (Patient Payment, Charge Adjustment), los
   lugares de servicio oficiales de CMS, las categorías de etnia del censo, nombres de templates, casos y planes, y las
   secciones de los workflows clínicos. Las frases que citan un elemento de la interfaz lo escriben como se ve
   ("Tick Add new person", "in Check in or In progress status"). Los mails para el backend (`emails/`) no se tocaron.
2. **Errores de tipeo del Figma corregidos** (antes se copiaban): Adress → Address, Lasr name → Last name, Suscription →
   Subscription, Abreviattion → Abbreviation, Overwiev → Overview, "Fee Schedule's Name" → Fee schedule name.
3. **Títulos con un mismo criterio.** El título de una lista es el ítem del menú: Coverage tables (antes "Search Coverage
   Table", también en la ficha); New coverage table; Consent templates; Ledger options.
4. **Placeholders "Search <lo que lista>".** Search patients by name, Search fee schedules, Search carriers by name or
   payer ID, Search plans, Search coverage tables, Search adjustment types / Search payment methods (Ledger options
   decía "Search patients"), Search exceptions, Search radiographs, Search problem list, Search procedures.
5. **Tablas.** La columna que identifica cada fila se llama **Name** (Patients, Employees, Locations, Carriers, planes,
   Adjustment types); Birthday/Birthdate → Date of birth; Is provider → Provider; Room → Rooms; Information → Address. Un
   switch es un estado editable, no una acción: la columna de Ledger options se llama **Enabled** en las dos pestañas.
   Un dato que navega va con `TABLA_LINK` (el Subscriber de Insurance).
6. **Formularios de a dos.** La regla de los drawers ("campos de a dos, nunca tres por fila") vale también para las
   pantallas. Se corrigieron: el nombre del paciente en Edit Patient y New patient (eran tres por fila), el teléfono de
   Account y del dueño (tres por fila), Extension de Employee (iba sola a todo el ancho), Location name (sola a todo el
   ancho) y Carrier name en New carrier. Medición en `forms.cjs` del scratchpad de la sesión: todos los campos a 36 de
   alto y labels 12/500. Quedan a propósito: los drawers del Ledger con los campos en fila (ledger.md, 2026-11-20) y los
   buscadores de persona de New appointment a todo el ancho (muestran resultados).
7. **Métrica compacta (Dashboard).** El componente Metric tiene dos variantes: **compacta** (Dashboard: rótulo y número
   en una línea, ícono, sin bajada; lo que cuenta cada número va en un ⓘ) y **estándar** (Ledger y Billing: monto
   destacado con su contexto). Comparten tipografía, color, formato numérico y bordes. Ver dashboard.md.
8. **Settings → Account.** Una clínica ve sólo su cuenta: el menú dice Account y abre Edit Account; la lista de cuentas
   (Accounts overview) se fue. Ver settings-accounts.md.

Propuestas funcionales de la misma revisión, **no implementadas** (cambian comportamiento; esperan el ok de Julián):

- **Consents: sacar Deactivate template y los switches de la lista, y que Active sea un campo que se guarda con Save.**
  Contradice CON-3719 (Desactivar Procedure Consent Template) y CON-3725 (Activar): desactivar es una acción propia,
  con una confirmación que lista los procedimientos afectados, y se aplica en el momento, en una transacción con sus
  mappings. No conviene juntarlo con el guardado del texto. Sí se puede sumar el aviso "Unsaved changes" del editor sin
  tocar eso.
- **Ledger options: filtros separados por Direction, Impact y Category, y una tabla mínima de Payment methods.** Las
  historias de Ledger (CON-3877 List Ledger Payment Methods, CON-3878 List Ledger Adjustment Types) están en análisis:
  conviene definirlo ahí.
- **Employees: sacar los checkboxes de selección.** No hay historia de acciones masivas; la selección hoy no hace nada
  más que contar. Decidir si se saca o si se define la acción.
- **Fecha con formato en el encabezado ("Date of birth (MM/DD/YYYY)")**: no se aplicó; el formato ya se ve en los datos.

## Paginador siempre a la vista (2026-12-11)

Sin historia de Jira: pedido de Julián mirando Insurance ("el pie debería tener las flechas azules que tenemos en todas
las tablas"; después, "pasalo a todas"). Cambia el punto 1 de *Tablas estandarizadas v2*: el paginador ya no se esconde
con una sola página. `Pagination` se dibuja siempre: "‹ 1 ›", la página en azul y las dos flechas apagadas. El pie tiene
la misma forma en toda tabla, tenga 4 filas o 400, y no cambia de forma al filtrar. Alcanza a todo lo que usa `PieTabla`:
`DataTable`, Ledger y el Unassigned del Treatment Plan.

## Tablas estandarizadas v2 (2026-11-24)

**Texto de las celdas en negro (2026-12-14, pedido de Julián).** "Todas las tablas, en vez de gris, el color de los
textos interiores, menos los hipervínculos, en negro." Sin historia de Jira.

- El texto de una celda es `text-ink` (antes `text-ink-soft`): `TABLA_TEXTO` y `TABLA_MINI_FILA` en `lib/estilos`, las
  filas del Ledger, las de procedimientos de Treatment plan y el detalle que se abre debajo de una fila.
- También lo que iba en gris dentro de una celda: el guion de dato vacío ("—"), la zona horaria bajo la fecha (Patient
  summary), la especialidad bajo el proveedor (Records) y "No procedures".
- **Siguen como estaban:** los links (azul), los encabezados de columna y los rótulos de la card de celular (gris), las
  pills, la fila deshabilitada (atenuada) y los colores con significado (monto a favor en verde, vencido en rojo,
  aviso en ámbar).
- Una celda nueva no lleva `text-ink-soft` ni `text-ink-muted`: hereda el negro de la fila.

Sin historia de Jira: pedido de Julián con el HTML *Tablas estandarizadas v2* (13 tablas). Reglas para todas:

1. **Pie** (`PieTabla` en `ui/data-table`, el mismo en DataTable, Ledger y Treatment Plan): a la izquierda "Showing 1 to
   10 of 339 results", siempre *results* (se fue la prop `itemLabel`: "patients", "documents", "entries", "active
   prescriptions", "insurances"); a la derecha *Rows per page* (10 / 25 / 50, `FILAS_POR_PAGINA`) y el paginador, que
   sólo aparece con más de una página (desde el 2026-12-11, siempre: ver arriba). Toda tabla arranca en 10 filas: Problem list y Procedures (antes 5), Billing
   (antes 8, que entraba sin scroll a 1440 × 900), Ledger (antes 8), Ledger options (antes 6), Employees y Locations
   (antes todo en una página). Las tablas propias paginan con `usePaginas`.
2. **Alineación:** texto, fechas, códigos, badges y toggles a la izquierda; importes, balances y cantidades a la derecha,
   con el encabezado igual que su contenido. *Actions* a la derecha. Cambian: Employees y Rooms (Locations), Group plans
   # (Carriers), Assignments (Fee schedules, estaba centrada), Locations / Employees / Licenses (Accounts), Fee (Treatment
   Plan) y Enabled (Ledger options, estaba a la derecha).
3. **Fechas:** *Created date* en Problem list, Procedures y Treatment Plan (antes *Date*); *Trans. date* en Ledger y
   Billing. MM/DD/YYYY en todas: Fee schedules mostraba día/mes/año como red.dev (`fechaDMA` → `fechaMDA`, también en
   la versión y en Compare fees) y el Treatment Plan "2025/01/24".
4. **Tooth antes de Surface** en las tablas clínicas: el Treatment Plan iba *Date, Surface, Tooth, Location*; ahora
   *Created date, Location, Tooth, Surface*, como Procedures.
5. **Avatar sólo en Patients y Employees.** Documents pasa de la caja azul a un ícono de archivo neutro; Lab order deja
   el avatar de Provider y Patient (sólo el nombre).
6. **⋮ sólo como columna final.** Ledger options pasa a `DataTable` (mismo encabezado y pie que el resto de Settings).

Anomalías y decisiones:

- Employees y Locations: el nombre vuelve a ser link a la ficha, como en el HTML (Julián, 2026-11-24). Corrige el punto
  1 del 2026-11-18 (a la ficha sólo por el ⋮); el ⋮ → *Edit* sigue. Accounts no cambia: no está en el HTML.
- El pie del Unassigned del Treatment Plan decía "Showing 15 of 15 insurances" (texto del frame, replicado). Ahora pagina
  y lo que se saca de un caso con *Delete from Tx* entra arriba de todo: al final quedaba en la página 2.
- Insurance plans conserva *Priority period* aunque el HTML no la muestra (rediseñar no es cambiar el contenido).

## Visor de documentos (2026-11-24)

Propuesta A de Julián (página de propuesta del 2026-11-24, *Un solo visor para los documentos*): todo documento para leer
o firmar se abre en `ui/document-viewer` (`DocumentViewer`), **siempre a pantalla completa y nunca en un drawer**.

1. **Barra de arriba:** volver con el destino en el texto (*Back*, *Back to history*, *Back to editing*), de quién o qué es
   (`subtitle`), el título, el estado (Pill) y *View PDF* (`onPdf`; en el celular, sólo el ícono).
2. **Un solo aviso** debajo (`notice`): qué falta o en qué modo está. `info` (azul) cuando pide algo; `neutral` (gris)
   cuando sólo informa (cambios sin guardar, quién firmó, ya no se firma).
3. **La hoja sobre el escritorio gris**, hasta 900 px: la hoja común (ver *Hoja de documentos*, abajo).
4. **Barra de abajo sólo si hay algo para hacer** (`footer`): firmar. Firmado, cerrado o en preview, no aparece.
5. *Preparing document...* con `loading`; Escape vuelve como el botón.

Dónde: Clinical note (`pages/ClinicalNote.tsx`), Procedure consent de Clinical Mode (`ConsentDetail`), *View consent*
desde Consent required (`VistaConsentimiento`, antes drawer) y el preview de Consent templates (`PreviewPaciente`).

## Hoja de documentos (2026-11-24)

Propuesta B de Julián, pedida después del visor (*"los pdf de adentro el diseño también lo cambiaría y unificaría"*):
todo documento usa `ui/document-sheet` (`DocumentSheet`), y el PDF descargado tiene el mismo diseño.

1. **Membrete:** iniciales de la clínica en un cuadrado azul, nombre, sede y dirección, contacto en otra línea
   (`data/clinica.ts` › `MEMBRETE`, el mismo en todos los documentos); a la derecha, el rótulo y la fecha (`meta`).
   Una línea negra de 2 px lo cierra.
2. **Tipo y título:** el tipo chico, en mayúsculas y azul (lo único con color); el título grande.
3. **Resumen en tabla de tres columnas** (dos en el celular) en lugar de una card por dato.
4. **Secciones numeradas** (en un documento legal se citan), sin bandas grises ni rótulos en mayúscula con línea.
5. **Firmas lado a lado al final:** trazo o nombre sobre la línea, *nombre · rol* y *Signed electronically · fecha* o
   *Pending signature* / *Not signed yet*.
6. **Pie:** clínica · documento · paciente y *Page 1 of 1*.

Se usa en `ConsentDocument` (preview de Consent templates, Procedure consent y View consent: la misma hoja en los tres) y
en la Clinical note (`VistaDocumento`). El PDF de la Clinical note (`documentoTarea` › `pdfDeDocumento`) se dibuja con el
mismo diseño. Se va `settings/HojaConsentimientoPdf` (el formato de cards de red.dev del preview).

**Para backend:** el PDF real lo genera el servidor; el formato de referencia es este (`pdfDeDocumento` lo muestra en
una página A4 con Helvetica).

**2026-11-28 (Patient Summary, clinical-mode.md):** `ui/document-html` (`DocumentHtml`) muestra dentro del visor la hoja
HTML de una plantilla de `src/pdfs`, la misma que abre *View PDF*: lo que se lee es lo que se imprime. La usa la Clinical
note de Patient Summary; un documento que ya tiene plantilla puede mostrarse así en lugar de rearmarse con
`DocumentSheet`.


## Regla: el tacho va en rojo, con un solo formato (2026-11-27)

Sin historia de Jira. Julián: *"pasalos a rojo en toda la app"* y, después, *"algunos quedaron con el fondo rojo y otros
con el fondo gris: deberíamos igualar para todo con un solo formato"*. Todo tacho (`Trash2`) que borra o quita algo usa una
de estas dos constantes de `lib/estilos.ts`; nadie arma el suyo:

- **`ICONO_TACHO`** — sólo ícono, para una fila o un ítem (rangos, excepciones, salas, credenciales, asignaciones): botón
  de 28 px, `Trash2` de 16, `text-dash-bad-fg` en reposo y fondo `dash-bad-bg` al pasar el mouse, con el nombre en el
  `aria-label` (*Remove …* / *Delete …*). Lo que pide el lugar (un margen para alinear con un campo) se suma con `cn`.
- **`BOTON_BORRAR`** — sobre un `ui/button` `secondary` o `ghost` con texto (*Remove* de una credencial, *Remove
  medication*, *Discard draft*, *Delete* del turno, borrar una suscripción): mismo rojo y mismo fondo al pasar.
- En un **menú ⋮**, `DropdownMenuItem variant="destructive"`, como siempre.

Antes convivían tres formatos: `ICONO_SUELTO` en rojo (fondo gris al pasar), botones a mano con fondo rojo y otros que sólo
cambiaban el tono del ícono, en 14 o 16 px y con cajas de 24 a 36 px. El *Delete* deshabilitado del turno sigue apagado.

## Regla: breadcrumb y título van de la mano (2026-11-27)

Sin historia de Jira (no hay reglas de negocio sobre el rastro; las que lo nombran son de diseño o están canceladas).
Julián: *"siento que el título y el breadcrumb no van de la mano … apliquemos las mejores prácticas"*. Relevadas las 40
rutas (rastro, H1 y pestañas). En 13 pantallas el H1 decía otra cosa que el último tramo (*Consents* / *Consent
templates*, *Elena Martinez* / *Employee information*, *Aetna Dental Plans* / *Edit carrier*…), y en Location y Employee el
H1 cambiaba con la pestaña.

La regla (NN/g, Carbon, Atlassian: el último tramo es la página actual, sin link, y el encabezado lo repite):

1. **El H1 dice lo mismo que el último tramo**, palabra por palabra. Las pantallas de primer nivel no llevan rastro y su
   H1 es el nombre del menú.
2. **Una sección se llama como en el menú** (menú de Settings, menú del paciente): el menú, el rastro y el título usan
   la misma palabra. *Consents*, *Ledger*, *Preferences*, *Account*; en el paciente, *Treatments*, *Documents*,
   *Insurance*.
3. **Un ítem se llama por su nombre**, no por la acción: *Abril*, *Elena Martinez*, *Aetna Dental Plans*, *Acme Corp*. La
   pantalla ya se edita; el verbo va en el botón (*Save changes*). Lo que todavía no existe sí lleva la acción: *New
   role*, *New fee schedule* (rastro y título iguales). *Edit patient* queda: es una pantalla aparte del Overview.
4. **Las pestañas no cambian el título**: el H1 de la ficha sigue siendo el ítem y la pestaña dice la sección.
5. **Lista y editor en una pantalla** (Consents, Fee schedules, Coverage tables): el rastro y el H1 terminan en la
   sección, y el encabezado del editor es **el nombre del ítem elegido** con su estado (*UCR - Red* · Active · Default),
   no *Edit template* / *Edit fee schedule*. Así se lee la jerarquía de corrido: sección → ítem.
6. El estado de un ítem va al lado de su título (`SettingsPageHeader` › `etiquetas`), no repetido más abajo: en la ficha
   del empleado el nombre y el pill salen de la card (queda la foto y *Is clinical practitioner*).

`tests/breadcrumb-titulo.e2e.ts` recorre las pantallas con rastro y falla si el H1 no es el último tramo.

**Regla corregida (2026-11-30).** Revisión externa que mandó Julián (tabla *Pantalla / Hoy / Debería quedar*). Casi todo ya
estaba aplicado desde el 27/11; suma tres puntos:

7. **Pantalla de configuración única** (sin lista, como *Account*): el título nombra la sección y el nombre del ítem
   (*Red Dental Studio*) queda como campo *Name*.
8. **El panel de lista no lleva título propio** (Consents, Fee schedules, Coverage tables y el rail de Treatment plan):
   repetía el de la página (*Templates* bajo *Consents*). `PanelLista` conserva `titulo` como nombre accesible.
9. **La primera pestaña de una ficha se llama *Information*** (Account, Location, Employee), no como la pantalla.

Lo que no se toma: el rastro de Consents terminando en la plantilla (*Settings / Consent templates / Extraction…*) con el
título en la sección rompe el punto 1 y no coincide con lo que la misma revisión pide para Fee schedules; las tres
pantallas de lista y editor siguen iguales (rastro y H1 en la sección, el ítem en el encabezado del editor). *Consents*
queda corto en menú, rastro y título porque sólo tiene plantillas. El avatar del empleado sigue en la card: el nombre ya no
se repite y subirlo pide una variante nueva de `SettingsPageHeader` (se propone aparte).

Auditoría de la app entera antes de publicar (58 pantallas, recorridas siguiendo los links y probando cada pestaña): todas
cumplen. Quedan fuera de la regla, a propósito y sin rastro: **Help** (el H1 es la pregunta del buscador, *What can we
help you with?*, patrón de centro de ayuda) y el placeholder compartido de Message, Contacts, Documents y Reports (*Page
under construction*, como el original). Si se quiere, el placeholder puede titularse con la sección; espera ok. Los datos
mock muestran a John Smith en cualquier paciente (`/patients/abril-viola`): rastro y título coinciden igual.

Se revierten textos copiados de red.dev o del Figma: *Treatment plan* (treatments.md, 2026-11-12), *Documents manager*,
*Insurance plans*, *Edit account*, *Edit carrier*, *Edit insurance plan*, *Account preferences*, *Ledger options*,
*Consent templates*; el *Queda para decidir* de settings-billing.md (2026-11-26) queda resuelto.

**A validar con usuarios:** si *Ledger* en Settings se confunde con el Ledger del paciente (si pasa, se renombra en el
menú, el rastro y el título a la vez, p. ej. *Ledger options*), y si en Edit patient falta el nombre del paciente en el
rastro (hoy `Patients / Edit patient`, decisión de patients.md).

## Regla: globos y hovers, un solo criterio (2026-11-28)

Julián: "veo inconsistencias en los globos de notificaciones o cuando abro el panel de notificaciones; unifiquemos
criterios". La auditoría encontró siete dibujos de contador, cuatro grises de hover y el celeste de "sin leer" usado como
hover en los menús. Sin historia de Jira: es una regla visual del design system.

1. **Un solo gris de hover: `surface-muted`.** Para todo lo neutro sobre blanco: botones ghost y secondary, íconos
   sueltos, filas, ítems de menú y opciones de listas. Presionado, `line`. Se dejó de usar `surface-subtle` como hover
   (casi no se veía sobre blanco: 60 usos), `surface-alt`, `line-soft`, `page-background` y `black/5` (invisible en modo
   oscuro: Sidebar, LocationSelector, Consents, RolesLocation, PatientDetailsPopover).
2. **Celeste sólo para estado** (`info-bg`, `dash-count-bg`): elegido, actual, sin leer. Nunca para hover. Por eso
   `ui/dropdown-menu` resalta en gris (antes `accent`, celeste) y el combobox de `form.tsx` y `ui/search-picker` también.
   Sobre un fondo de color (el banner ámbar, un segmentado gris) el hover es blanco (`surface`).
3. **Un solo contador: `ui/globo`** (se movió de `dashboard/primitives`). Azul con el número en blanco; en cero no se
   muestra; arriba de 99, "99+"; tooltip y texto para el lector que dicen qué se cuenta. **md** (20 px) junto a un
   título; **sm** (16 px) sobre un ícono o dentro de un botón: la campana, Filter y Columns. `valor` muestra una
   proporción (Columns "7/9", Permissions "3/12"). `ui/count` (celeste) se borró: FilaDetalle y PermissionsPicker usan
   el globo. Las pestañas siguen con "(n)": son totales, no avisos.
4. **La campana y Notifications dibujan la misma fila:** punto azul y negrita si no se leyó, ícono en círculo gris,
   hover gris. Se sacó el fondo celeste de las filas sin leer de la pantalla (el hover lo tapaba y en el panel no
   estaba). *Mark all as read* del panel es `ui/button` link; el ícono de acción de la fila va en negro (`ICONO_SUELTO`).
5. **Piezas a mano pasadas a `ui/`:** los primarios azules (Confibot, PendingTaskCard, CoachMark, Login, Scheduling,
   Vitals, New Procedure) a `ui/button`; *Reset selection* de LinkExistingPerson pasó a secondary (no es la acción
   principal). Los cinco switches a mano (`settings/primitives` Toggle, LocationDetail, RolesLocation, LedgerOptions,
   Insurance, que era más chico) usan `ui/switch`, que toma el dibujo que más se repetía: 36×20, azul y gris. Los seis
   radios a mano (puntos de 7, 8 y 10 px) usan `ui/radio-mark`. Las pills a mano (px-2 py-[2px], que no era ningún
   tamaño) usan `ui/pill`, que ahora acepta colores propios por `className` sin `tone`.

**Queda afuera, a propósito:** botones teñidos de azul que son azules en reposo (crédito del Ledger, Treatment Panel):
su hover es un azul más fuerte, no un estado. Las casillas a mano (`form.tsx` y otras) contra `ui/checkbox` quedan para
otra tanda.

**A validar con usuarios:** si el gris de hover alcanza en monitores con poco contraste (recepción), y si sin el fondo
celeste las notificaciones sin leer se distinguen bien sólo con el punto y la negrita.

## Regla: "Seleccionado", un solo dibujo (2026-11-28)

Julián: al apretar una card de Appointments o de Rooms, los filtros, *Today* y las cards clínicas del Patient Dashboard se
marcaban distinto (celeste con borde, anillo azul separado, azul pleno), y el *Week* del calendario iba azul sin borde.
Se probó celeste con borde para todo y después azul pleno para todo; en las cards el azul pleno pesaba demasiado y
Julián eligió el color de Find patient (Billing). Sin historia de Jira: es una regla visual del design system.

1. **Controles** (pestañas, segmentados, filtros, chips, *Today*): `SELECCIONADO`, azul pleno con texto blanco, el mismo
   par del botón principal; hover `dash-blue-hover`.
2. **Cards y filas** (turno con su ficha abierta, fila del Dashboard, cabecera de la sala abierta, cards clínicas del
   Patient Dashboard, opciones de listas y selectores, la locación actual del header): `TARJETA_SELECCIONADA`, el
   `dash-count-bg` y el stroke gris (`shadow-inner-card`) de Find patient en Billing, con el texto como está. Antes: anillo azul separado (turno), azul pleno (cards clínicas), celeste con borde
   (opciones de Settings, Scheduling, Apply to, locaciones).
3. **Dónde va azul pleno:** `ui/tabs` y `ViewToggle` (Day/Week/Month, Inbox/Unread, Ledger), *Today* (todo el bloque de
   fecha cuando se ve hoy), Filter, Columns y el filtro de fechas aplicados (antes celeste con borde), el menú del
   paciente, los contadores de Clinical Mode, la lista de casos y el favorito de Treatment plan, los segmentados de
   Vitals, Descriptors, Billing profile y la botonera de dientes, chips de Treatment panel, dientes de Lab order y New
   procedure, superficies y acciones del odontograma, el ícono de info del diente, días de Location hours y la paginación
   del Ledger.
4. **Celeste con borde ya no marca nada como elegido.** Los turnos que faltan dentro de una sala abierta iban así; ahora
   van en blanco y el estado lo dicen el punto y el texto (*Upcoming*, *In progress*). El celeste sin borde queda para
   botones teñidos (Clinical Mode del menú del paciente, que suma hover `info-strong-bg`).
5. **Selector de locación del header:** las filas tenían un borde izquierdo transparente de 3 px (resto de una barra vieja)
   que corría el contenido y dejaba el hover desparejo, y la estrella iba arriba. Ahora padding de 10 px en los cuatro
   lados, avatar y estrella centrados con la fila, y la estrella con hover blanco sobre el gris de la fila.
6. **Salas del Dashboard:** con el mouse encima, toda la sala pasa al gris del hover con el filo de las cards (negro al 12 %,
   el de `shadow-inner-card`; blanco al 14 % en oscuro); abierta, cabecera `dash-count-bg` y el mismo filo. Antes el borde
   quedaba del color del estado y, después, en `line-row`, un gris opaco que sobre el hover no se veía. El estado lo sigue
   diciendo la pill; cerrada y quieta, la sala conserva su color.
7. **Sin cambio:** el ítem activo del menú lateral y el círculo de "hoy" del calendario (azul pleno); casillas, radios y
   switches prendidos conservan su relleno.

## Regla: contadores con punto y número (2026-11-28)

Julián: en vez del globo relleno, "sólo el número, en azul", con la estructura del rótulo de la Waiting Room
(*CHECKED IN · 1*): el punto y el número al lado. Reemplaza el punto 3 de *Globos y hovers*.

1. **`ui/globo`** dibuja `· n`: punto `ink-faint` y número `dash-blue` en semibold, con el tamaño de letra del texto que
   acompaña. Títulos de panel (*Appointments · 9*, *Waiting room · 8*, *Rooms · 6*, *Today appointments*, *Recent
   patients*), cada sala, las cards clínicas (*Medication · 4*), los rótulos de etapa de la Waiting Room (ahora con el
   número azul), los rótulos de grupo de Pending task (*CLINICAL NOTE · 2*), los de `ui/list-group` (*CLINICAL NOTE · 2* en Pending task), las pestañas de `ui/tabs` (*All · 8*;
   en la activa, blanco; el lector sigue oyendo "All (8)"), el selector de locación del header (*Select location · 5*,
   *Favorites · 1*), FilaDetalle y Permissions (*· 3/12*).
2. Sobre un fondo azul (Filter y Columns aplicados, un contador abierto de Clinical Mode) va `invertido`: punto y número
   en blanco. Los contadores de Clinical Mode son botones en píldora con el padding parejo (el `pr-1.5` era para el globo).
3. **La campana es la única con globo, y en rojo** (`aviso`, `dash-bad-fg`): es lo único que pide atención.
4. Siguen las reglas: en cero no se muestra, arriba de 99 "99+", tooltip y texto para el lector que dicen qué se cuenta.

**A validar con usuarios:** si en recepción el número azul sin globo se encuentra tan rápido como antes, y si con *Today*
en azul casi siempre (es la vista por defecto) el bloque de fecha compite con el botón principal.

## Regla: cards con barra de color, una sola (2026-11-28)

Julián: las cards con barra de color a la izquierda tenían que verse igual en toda la app; en Scheduling el turno del
calendario tenía la barra recta, sin redondeo de ese lado y sin stroke. Sin historia de Jira: regla visual.

1. **`TARJETA_CON_BARRA`** (`lib/estilos`): la card interna (`rounded-lg`, `bg-surface`, stroke gris `shadow-inner-card`)
   con barra de 3 px que sigue el redondeo; el color va aparte (`border-l-<tono>` o `borderLeftColor`). La referencia es
   la card de turno del Patient Dashboard (`TarjetaTurno`).
2. **Pasaron a ella:** el turno del calendario (Day/Week/Month, la muestra de la leyenda, la grilla de horarios de un
   empleado y los bloques del selector de horario de New appointment; el fondo sigue siendo el del estado), *Reason for
   visit* de la ficha rápida, hallazgos (`FindingCard`, `LinkedFindingCard`, `DatosHallazgo`), radiografías, el bloque de
   consentimiento, `RecordRow`, las preguntas, procedimientos y workflows de Treatment panel y las condiciones de
   Treatment plan. Antes convivían barras de 2, 3 y 4 px, esquinas rectas, bordes de 1 px y sombras sueltas.
3. **Hover de las cards en los drawers de Clinical Mode** con la regla de *Globos y hovers*: gris `surface-muted`, sin
   levantar sombra ni pintar el borde de azul (Treatment plan, procedimientos, chips y superficies del odontograma,
   hallazgos de Confirm procedure, workflows); lo elegido, con `TARJETA_SELECCIONADA` (cards) o `SELECCIONADO`
   (controles). Las tarjetas de turno dentro de una sala también pasan de sombra a gris.
4. **Ficha del turno, una sola** (`ui/ficha-turno`): el detalle de Scheduling y la ficha rápida que se abre desde los turnos
   y las salas del Dashboard eran dos cards distintas (una con el color del estado en un borde arriba, la otra gris, con
   avatar grande, cajas sueltas y el botón verde arriba). Ahora las dos son `FICHA_TURNO`: blanca, `rounded-xl`, barra
   del color del estado al costado; `FichaCabecera` (avatar 36, nombre que lleva a la ficha, bajada, pill de estado,
   íconos de acción y la X), filas `FichaFila` (ícono gris, texto y valor a la derecha) y la acción principal abajo, a lo
   ancho (*Check in* en Scheduling, *Start encounter* en el Dashboard). El contenido de cada una no cambió: en el
   Dashboard siguen *Reason for visit* con la tabla de procedimientos, peso, altura, teléfono, última visita y seguro.
5. **Ícono de las notificaciones** (campana y pantalla) en cuadrado celeste (`rounded-lg`, `info-bg`, ícono
   `dash-busy-fg`), como Pending task y las métricas del Dashboard: el círculo no se usaba en ningún otro lado.
6. **Un ícono que nombra algo va en cuadrado celeste: `CAJA_ICONO`** (`lib/estilos`, 2026-11-30). Pending documents, Pending
   task, notificaciones (campana y pantalla), los bloques clínicos del Patient Dashboard y los contadores de Clinical
   Mode. El tamaño lo pone cada uso (36, 32 o 20 px dentro de un botón chico). Un ícono que *hace* algo no va acá: es
   `ICONO_SUELTO`.

## Regla: un solo valor por estado, tamaño y tabla (auditoría del 2026-11-28)

Julián: "analizá toda la app … que todo esté perfectamente alineado". Sin historia de Jira (regla visual). Medidas con
Playwright en 29 pantallas y conteo en el código; el detalle y lo que quedó como propuesta, en `design-system.md`
(2026-11-28).

1. **Deshabilitado = `opacity-40`** y `cursor-not-allowed` en todo control (antes 30, 35, 40, 50 y 70 %).
2. **Foco = `outline-2 outline-offset-2 outline-dash-blue`** (sin `ring`, sin `dash-ring`).
3. **Sombra chica de campos y botones = `shadow-xs`** (no la clase arbitraria).
4. **Controles de 28 / 32 / 36**: nada de 40.
5. **Tabla chica dentro de una card, popover o drawer = `TABLA_MINI_ENCABEZADO` / `TABLA_MINI_FILA`** (36 px). La de
   pantalla, `DataTable` (44 / 56).
6. **Pill md en celdas de tabla, sm en cards, listas y drawers.**
7. **Casillas con `ui/checkbox`**; una opción en card elegida, `TARJETA_SELECCIONADA`.
8. **Botón celeste = `Button variant="tonal"`** (nuevo, espera ok): no se arma a mano.

Queda para decidir (cambia color): Treatments, *Discarded* de radiografías, colores de empresa del horario de empleados,
date picker y cards de Settings. **A validar con usuarios:** si el 40 % de deshabilitado se distingue en monitores de
recepción con poco contraste.

## Regla: menú ⋮ estándar (2026-11-30)

Sin historia de Jira. Julián: *"en una parte está el nombre que dice Actions y las acciones, y en la de abajo no dice
nombre"*. Había 22 menús ⋮: 9 con título (siete textos —Actions, Options, Consent actions, Actions case, Workflow,
PHASE, Estimation details— en cuatro estilos) y 13 sin título; tres botones distintos (el suelto, uno con caja y borde en
las citas del Dashboard y uno más chico y gris en los findings); ítems con y sin ícono, de 13 y 14 px; tres rojos para
borrar (`destructive`, `dash-bad-fg`, `field-error`) y anchos de 180 a 248 px. Julián eligió la opción "Siempre
*Actions*" y normalizar todo lo demás:

- **Todo ⋮ es `ui/row-actions-menu` (`RowActionsMenu`)**: el mismo botón (`ICONO_SUELTO`, 28 px, marcado mientras está
  abierto), `aria-label` *Actions for {nombre}* y el título **Actions** (12 px, semibold, `text-ink`) que pone la pieza
  sola; nadie lo escribe a mano. *Options* de las tareas (red.dev) pasa a *Actions*.
- **Ítems:** siempre con ícono de 16 px en `text-ink-muted` y texto de 13 px (lo fija el menú, no cada ítem). Lo que
  borra o cancela va con `variant="destructive"`, al final y después de un separador.
- **Más de un grupo:** cada uno con `RowActionsGroup`, con el mismo estilo que el título (12 px, semibold, negro, sin
  mayúsculas; tercera vuelta, Julián: *"debe ir en negro y en minúscula como el de Actions"*): *Case* / *Treatment* en el caso,
  *Phase* / *Procedure* / *General* en el procedimiento de la cita (antes el último se llamaba *Actions*, igual que el
  título), *Estimation details* en el Ledger.
- **Sin acciones en ese estado:** `RowActionsEmpty` lo dice (*No case actions available*). El ⋮ de Conditions, que sólo
  mostraba un aviso, ahora abre el menú con *No condition actions available*. Las citas sin acciones guardan el lugar
  del ⋮ en vez de mostrar un botón que no abre nada.
- **Ancho:** mínimo 200 px y hasta 280, según el texto más largo.
- **~~Dos bloques~~ → botoneras por entidad y estado desde el 2026-12-01 (ver abajo).** Antes: **normales arriba, rojas abajo** (tercera vuelta, Julián: *"juntar las acciones en rojo en un lado y las
  otras agruparlas en la parte de Actions"*). Todo lo que no borra ni cierra va primero, en un solo bloque; después de
  una sola línea, todas las rojas juntas, con *Delete* al final. `porPeligro(lista, esRoja)` de `ui/row-actions-menu`
  arma los dos bloques en los menús que salen de una lista (procedimientos, Problem list, findings, tareas, caso). En los
  menús con grupos, el orden vale dentro de cada grupo. El menú de la card del caso en la lista usa el mismo `ItemsCaso`
  que el encabezado (antes mezclaba *Delete* del caso y del tratamiento sin grupos). *Deactivate* deja de ser rojo en
  Roles y en los planes de un carrier, como en el resto de Settings: se revierte con *Activate*.
- **Textos: sólo la acción** (segunda vuelta, Julián: *"debe ser solo el nombre: Edit, Cancel"*). La fila ya dice sobre qué
  se actúa, así que el ítem no lo repite: *Edit appointment* → **Edit**, *Cancel appointment* → **Cancel**, *Edit / Delete
  relationship* → **Edit / Delete**, *Remove from case* → **Remove**, *Delete treatment* → **Delete** (bajo el grupo
  *Treatment*). Abrir o ir al detalle es siempre **View** (antes *Go to appointment*, *Overview*, *View permissions*,
  *View workflow*, *View clinical note*, *View full record*, *Open in treatment plan*). El objeto queda sólo cuando no es
  la fila: *View history*, *Apply credit*, *Manage licenses*, *Compare fees*, *Disable clinical practitioner* (al lado
  de *Disable*), *Generate consent*. Los pasos de estado siguen con su verbo (*Start monitoring*, *Mark as treated*,
  *Mark as no-show* —antes también *no show*—), y en el procedimiento de la cita *Start*, *Complete* y *Complete at
  phase N*. *Discarded* del caso pasa a **Discard** y *Inactive / Active* de los planes de un carrier a **Deactivate /
  Activate**, como el resto. Los botones de las confirmaciones (*Cancel appointment* / *Keep appointment*) no cambian:
  ahí el objeto evita confundir con el *Cancel* del diálogo. **Anomalía:** CON-4177 lista *Edit appointment, Mark as
  no-show y Cancel appointment*; en la app quedan *Edit*, *Mark as no-show* y *Cancel*.
- Se fueron el tooltip *More actions* del ⋮ de procedimientos (ningún otro ⋮ lo tenía) y el *History* del consentimiento
  pasa a 28 px como el ⋮ de al lado. *Hours* de una Location suma íconos y deja *Cancel appointment* en rojo al final.

## Regla: botoneras por entidad y estado (2026-12-01, segunda vuelta)

Sin historia de Jira. Julián pasó la *Guía de botoneras de acciones (menú ⋮)* y su prototipo HTML
(*Botoneras de acciones por entidad y estado*) y pidió alinear todo a eso. Reemplaza la de "cuatro grupos" de la
mañana (abajo, tachada).

| Bloque | Qué contiene | Estilo |
|---|---|---|
| 1. Acceso | *Overview* del paciente, *Edit*, o *View* si el registro ya no se puede modificar (siempre primero y habilitado; ver 2026-12-26, abajo), *View PDF*, *Duplicate*, *Enable/Disable clinical practitioner*, *Compare fees*, *Manage licenses*, *View history* | Normal |
| 2. Avanzar | Pasos del flujo en su orden y resultados reversibles: *Start*, *Complete*, *Refer*, *Request*, *Check in*, *Check out*, *Present*, *Accept*, *Activate*, *Deactivate*, *Suspend*, *Reactivate*, *Archive*, *Unarchive*, *Delivered*, *Delayed* | Normal |
| 2b. (sólo Finding) | Los resultados que cierran la condición: *Treated*, *Treated externally*, *No treatment needed*, *Patient declined* | Normal, tras su línea |
| 3. Cerrar | Estado terminal negativo: *Discard*, *Discontinue*, *Expire*, *Reject*, *No-show*, *Terminate*, *Cancel* (siempre último) | Rojo |
| 4. Borrar | *Remove from visit*, *Remove from case* (normal: desvincula) y *Delete* (rojo, último) | — |

- **Un bloque sin acciones no se dibuja**; cada bloque va tras una línea (ahora también Acceso). Sin ninguna acción:
  *No actions available* en cursiva. Todo sale de `RowActionsItems` (`ui/row-actions-menu`): `bloqueDe(label)` decide
  el bloque, `esRoja` el rojo y `porGrupo` el orden; ningún menú pone separadores ni `variant="destructive"` a mano.
- **Gris con tooltip** sólo si el estado es el correcto pero falta una condición (`motivo` del ítem): *Treated* sin un
  procedimiento vinculado Completed, *No-show* antes de la hora del turno, *Start/Complete* con el plan sin aceptar,
  *Deactivate/Delete* de una lista bloqueada.
- **Hover:** gris azulado (`accent`) en los normales y rosado (`dash-bad-bg`) en los rojos; en reposo, sin fondo.
- **Etiquetas:** sin "Mark as"; resultado sin verbo = nombre del estado (*Treated*, *No-show*, *Delivered*).

Por entidad (lo que cambió en la app):

- **Procedure** (Problem list, Treatment plan, Unassigned): Delete sólo en Planned; *Remove* pasa a *Remove from visit*
  y *Remove from case*, sólo con el caso en Planning (antes en Pending también, gris con motivo). *Remove from visit*
  es nuevo: saca el procedimiento de esa visita y, si no queda en otra, vuelve a Unassigned. En End encounter el menú
  pierde los encabezados General / Phase / Procedure (es una sola entidad).
- **Treatment / Case:** sale *Generate consent* (la guía: los consentimientos son automáticos). *Expire* ya no aparece
  en Planning ni Pending. Encabezados *Case* y *Treatment* sólo si las dos secciones tienen acciones.
- **Finding** (Problem list y examen, una sola definición en `clinical/accionesCondicion.ts`): *Edit │ Reactivate ·
  Monitor · Refer · Clinic declined │ Treated · Treated externally · No treatment needed · Patient declined │ Discard │ Delete*
  (*Discard* volvió el 2026-12-28). Salen *Start treatment* (In treatment lo pone el sistema), *Rollback* (ahora *Reactivate*) y
  *View* del examen.
- **Appointment** (Dashboard): *Edit appointment · Edit patient │ Check in │ No-show · Cancel* en Booked; en la Waiting
  Room *Edit appointment · Edit patient │ Check out* (o *Cancel* en Checked in, CON-1670; en On hold, *Check out* gris, 2026-12-28). Sale *View* de la card de
  Patients. Settings › Hours: *Mark as no-show* → *No-show*.
- **Employee:** *Edit · Disable/Enable clinical practitioner │ Suspend o Reactivate │ Terminate │ Delete*; sale el
  *Disable* genérico. Suspend / Reactivate / Terminate siguen sin estado de cuenta detrás (aviso).
- **Lab order / Referral / Prescription:** *Edit* en Pending y *View* después (desde el 2026-12-26; antes, *Edit* siempre); *Deliver/Delay* → *Delivered/Delayed*; sin *Expire* en Prescription.
- **Fee schedule:** suma *Edit*; *Archive* deja de ser rojo; *Restore* → *Unarchive*.
- **Role, Insurance plan, listas de Settings:** *Deactivate* vuelve a normal. Rol de sistema: *View* (desde el 2026-12-28).
- **Account:** *Suspend* normal. **Patients:** *Overview · Edit patient │ Deactivate patient* en la tabla y en *Recent patients* (2026-12-28). **Treatment panel, notas clínicas:** *View* → *Edit*.

### View en vez de Edit cuando ya no se puede modificar (2026-12-26)

Pedido de Abril (Teams, 2026-12-26), aprobado por Julián. Sin historia de Jira. Reemplaza el "no existe *View*" del 1/12: mostrar *Edit* en
un registro que ya no se edita promete algo que no se puede hacer.

- **Cuándo:** Lab order, Prescription y Referral en todo estado posterior a Pending. *View* ocupa el lugar de *Edit*:
  primero y siempre habilitado, con el ojo (`Eye`) en vez del lápiz. *View PDF* va segundo.
- **Qué abre:** la misma ficha, en sólo lectura y sin *Save*; el pie queda con *Back*. Título: *New / Edit / View* + entidad
  (`tituloFicha`).
- **No cambia:** el resto de las acciones, ni *Edit* en Pending sin permiso (sigue *Save* apagado con el motivo).

| Entidad | Estado | Menú |
|---|---|---|
| Lab order | Pending | Edit │ Request │ Cancel │ Delete |
| Lab order | Requested | View │ Delivered · Delayed │ Reject · Cancel |
| Lab order | Delayed | View │ Delivered │ Reject · Cancel |
| Lab order | Delivered, Rejected, Canceled | View |
| Prescription | Pending | Edit │ Activate │ Cancel │ Delete |
| Prescription | Active | View │ Cancel |
| Prescription | Canceled, Expired | View |
| Referral | Pending | Edit │ Request │ Cancel │ Delete |
| Referral | Requested | View │ Complete │ Reject · Cancel |
| Referral | Completed, Rejected, Canceled | View |

Queda por definir: los consentimientos pedidos (Pending documents) siguen con *Edit*, que abre el documento para firmar; el
mensaje de Abril no los nombra.

### Las 15 entidades contra la guía (2026-12-26)

Julián pidió trasladar al sistema la guía de botoneras (el HTML de Abril, ya con *View*). Se compararon sus 15 entidades, estado por
estado, con la app; la referencia viva queda en Storybook, *Patterns / Action menus*.

- **Corregido:** *Remove from visit* y *Remove from case* aparecían también con el caso en Presented; van sólo en Planning.
- **La app difiere de la guía, a definir con Abril** (no se tocó):
  1. *Cancel* de una Prescription Active: la guía pide justificación del profesional; CON-2355 y red.dev, sólo confirmar.
  2. Appointment en curso: la guía suma *Cancel*; la app no lo ofrece desde On hold (CON-1670).
  3. Appointment Fulfilled, Canceled o No-show: la guía deja *Edit*; la app no (CON-3249).
  4. Appointment Proposed: la guía dice *Book* y *Move to waiting list*; la app, *Booked* y *Waiting list*, como red.dev.
  5. Appointment en Check-in: la guía pone *Start* en el ⋮; en la app es el botón *Start encounter*.
- **La app suma** *View PDF*, *Compare fees* (Julián, 2026-10-09), que la guía no tiene.

### Correcciones de Abril a la guía (2026-12-28)

Mensajes de Teams del 2026-12-28 sobre *Patterns / Action menus*. Lo que cambió, en la app y en la página:

| Entidad | Cambio | Detalle |
|---|---|---|
| Finding | Se llama sólo *Finding*; suma *Discard* y el estado Discarded | `clinical-mode.md` |
| Rol del sistema | *View* en vez de *Edit* | `roles.md` |
| Patient | *Overview · Edit patient │ Deactivate patient* también en la tabla | `patients.md` |
| Appointment On hold | *Check out* en gris, con el motivo (CON-1682) | `dashboard.md` |
| Pending tasks y documents | Rehechas con CON-4321 y CON-4323; sin permiso, la acción no se muestra | `dashboard.md`, `patient-dashboard.md` |

De los puntos a definir del 2026-12-26, sus mensajes no tocan los cinco de arriba: la app sigue igual. Los consentimientos en Requested
siguen con *Edit*.

### ~~Regla: menú ⋮ en cuatro grupos (2026-12-01)~~

Reemplazada por la de arriba. Ponía *View* en Acceso sin línea con Avanzar, y en rojo *Suspend*, *Deactivate*,
*Disable* y *Remove*.

## Auditoría de drawers contra las reglas recientes (2026-11-30)

Julián: *"fijate que todos los drawer de toda la app cumplan con las reglas que fuimos haciendo últimamente en hover,
colores, etc."* Sin historia de Jira (regla visual). Se recorrieron los 408 pasos de `scripts/figma/flujos/` con
Playwright y, en cada drawer o diálogo abierto (70 distintos), se pasó el mouse por todo lo clickeable y se midió contra
las reglas de *Globos y hovers*, *Seleccionado*, *Un solo valor por estado* y los tokens (script en el scratchpad de la
sesión, `auditar-drawers.mjs`). El hover ya era `surface-muted` en 269 de 341 elementos; lo que no cumplía:

1. **Hovers con opacidad** → gris `surface-muted` o el azul más fuerte: Save notes del caso, `AccionCaso`, los íconos
   de alcance de New procedure (`ProcedureRow`, ahora `dash-blue-hover` sobre el cuadrado azul).
2. **Cards con borde dentro de un drawer** → `TARJETA_INTERNA`, y elegidas con `TARJETA_SELECCIONADA` en vez de borde azul:
   filas de procedimiento y condición (`ProcedureRow`, `ConditionRow`, New condition; se va la sombra arbitraria),
   hallazgos de la radiografía, perfiles de Insurance defaults, la card abierta de Roles & location, el procedimiento
   elegido de New procedure (su estado pasa a `Pill`), Assignments y las cards de Exam review (su botón, `secondary`).
3. **Secciones con caja**: las de los tres drawers del Ledger (`SeccionLedger`) quedan como `DrawerSection`, sin caja ni
   borde (regla de los pop ups).
4. **Deshabilitado = 40 %**: el Delete apagado del turno (antes texto gris) y la persona elegida de un buscador.
5. **Texto base y diálogos con tokens de la app**: `ui/drawer` pinta `text-ink` (heredaba el `foreground` de shadcn) y la
   bajada de `ui/dialog` usa `ink-muted` (era `muted-foreground`). Mismo valor a ojo (#09090b / #0a0a0a, #71717a / #737373).
6. **Campos sin hover propio**: el date picker oscurecía el borde al pasar; ningún otro campo lo hace. La ✕ de limpiar un
   buscador suma el hover gris.
7. **Drawers sin bajada**: se va *"Customize the schedule you want to see"* de View (Scheduling), cuyo título pasa a 18 bold
   como `ui/drawer`.
8. **`LinkTreatmentPlanDrawer`** (desconectado, scheduling.md) estaba armado a mano: pasa a `ModalShell` + `DrawerSection` +
   `DrawerActions`, cards de opción del sistema y chips con `Pill`.
9. **Títulos y textos del Figma que ya no se copian** (regla del 20/11): *New medication* y *New past surgery or
   hospitalization* (los dos decían *New allergy*), *Strength* (era *Strenght*) y el placeholder de Notes de Medication
   (*Add notes*, era el de un referral). Ver patient-dashboard.md, anomalías 44 a 46.

10. **La lista de un contador no queda encima del drawer** (Clinical Mode): *Add* y el lápiz de Medications, Conditions y
    Allergy cierran la lista al abrir el drawer (antes quedaba sobre el velo, sin oscurecerse).

**Queda para decidir** (cambia color, ya anotado el 28/11): el date picker usa `primary` y `border-input` de shadcn y sus
flechas van al 50 % en reposo. El alcance elegido en New procedure sigue con anillo azul: los cuadrados ya son azules y
`SELECCIONADO` no se distinguiría; hace falta otro dibujo para el no elegido. Los campos deshabilitados siguen en gris
(fondo `surface-muted`), no al 40 %.

## Regla: movimiento, tres velocidades y fondos que se deslizan (2026-11-30)

Julián pidió microanimaciones "que le den vida a la app", con fluidfunctionalism.com de referencia. Se armó un demo
(Sidebar y Tabs), lo aprobó y pidió sumar las estrellas y los steppers. Sin historia de Jira: es una regla visual del
design system.

1. **Tres velocidades y una curva, en `index.css`:** `--duracion-rapida` 120 ms (hover, tooltips), `--duracion-media`
   220 ms (menús, popovers, pestañas, paneles flotantes chicos), `--duracion-lenta` 320 ms (drawers, hojas, pasos, el
   activo de tabs y menú lateral) y `ease-fluido`. **Salir es un escalón más rápido que entrar:**
   `--duracion-salida-media` 160 ms y `--duracion-salida-lenta` 220 ms. *(Subidas el 2026-11-30 desde 80/160/240: a
   Julián las animaciones le resultaban rápidas.)* Las ~20 animaciones sueltas de entrada (100 a 260 ms, cuatro curvas) se pasaron a
   estos tokens. Quedan con su tiempo las coreografías propias: tours, Login, Confibot, `session-live`, `col-hint`,
   `paciente-entra`.
2. **Fondo que se desliza (`lib/movimiento`):** en una lista, el hover es un solo fondo que viaja de un ítem a otro en vez
   de prenderse y apagarse en cada uno; el activo de pestañas y del menú lateral también viaja al cambiar. Llega desde
   afuera sin viajar (aparece en su lugar). Va en `ui/tabs` y `TabLinks` (activo azul + hover blanco sobre el gris del
   segmentado), el menú lateral (activo azul + hover gris; Confibot abierto y Settings conservan su fondo propio), el
   menú flotante de Settings, el selector de locación, todo `ui/dropdown-menu` (sigue a `data-highlighted`, así que
   también con teclado; en rojo tenue sobre una acción destructiva) y las filas que se abren de `ui/data-table`.
   **No va** en tablas que se reordenan (las filas cambian de lugar), en cards sueltas con fondo propio (`search-picker`),
   ni donde un clic equivocado hace daño (odontograma).
3. **Drawers salen:** la X, Escape y el clic afuera cierran con `panel-out` (160 ms) y recién después llega `onClose`.
   Guardar y Cancel siguen cerrando en el acto: los cierra el padre, que desmonta el drawer.
4. **Estrella de favorito** (selector de locación): al marcarla salta y suelta un anillo de su color; al sacarla se
   achica; la fila entra con un fade a su lista nueva. Las chispas de IA (`Sparkles`) titilan una vez con el hover.
5. **Stepper (`ui/step-indicator`):** al avanzar, en orden: salta el tilde, la regla se llena y el paso nuevo se enciende
   (azul con anillo) cuando la regla llega, a los 440 ms. Al volver, sin espera. Al abrir el drawer no se anima nada.
6. **Reducir movimiento:** los fondos y menús dejan de desplazarse y escalar (queda el fade) y los drawers cierran en el
   acto.

**A validar con usuarios:** si en recepción, que cambia mucho de pestaña, los 160 ms del activo se sienten ágiles, y si
los 440 ms del stepper no demoran a quien avanza rápido.

**Fases 3 y 4 (2026-11-30, mismo día):** feedback de estado y entrada.

7. **Casilla (`ui/checkbox`):** al tocarla el tilde se dibuja (160 ms) y la caja se achica un poco mientras se aprieta.
   Si aparece ya marcada (una tabla que carga con filas elegidas), no se dibuja.
8. **Switch (`ui/switch`):** el círculo se estira mientras se aprieta y llega al otro lado con un rebote corto.
9. **Toast:** el ícono entra con el salto del tilde de un paso. Con acción (Undo, ir a…), una barra de 2 px al pie cuenta
   los 9 s que quedan para usarla y se frena con el mouse encima, como el toast.
10. **Métricas (`StatCard`, `StatStrip`):** al cambiar, el número rueda hasta el valor nuevo (400 ms) y conserva lo de
    alrededor ("$", "%", decimales, comas). Si cambia el formato (un texto), salta directo. Al llegar a la pantalla no
    rueda.
11. **Entrada de pantalla (`revelar` en `<main>`):** al llegar a una pantalla, sus bloques se asientan juntos, del 40 % al
    100 % de opacidad en 160 ms, sólo con fade: nada se desplaza ni se mueve con el scroll. Cambiar de sub-ruta dentro de
    la misma pantalla no lo repite. *(Corregido el mismo día: antes arrancaban en 0 y de a uno, y al navegar quedaba un
    cuadro en blanco y los bloques aparecían de a uno; Julián lo vio trabado.)*
12. **Listas (`revelar-items`):** las filas de Notifications y del panel de la campana entran de a una (30 ms, hasta 8,
    desde el 40 %). `ui/data-table` hace lo mismo al pasar del skeleton (`loading`) a las filas.
13. Lo que tiene su propia animación de entrada la conserva: `revelar` va en una capa sin especificidad.

**Fase 5 (2026-11-30, mismo día):** lo que faltaba, y el texto del activo.

14. **El activo de tabs y botoneras (`CapaActiva`, `lib/movimiento`):** el fondo azul viaja de una opción a otra llevando el
    texto blanco recortado a su forma (una copia de las etiquetas con `clip-path`, que se anima junto con el fondo). Antes
    el texto cambiaba de color por su cuenta: en el viaje la pestaña que se iba quedaba blanca y pálida sobre gris y la que
    llegaba gris sobre azul (Julián, en los tabs de Clinical mode). Debajo, todas las opciones quedan como inactivas.
    - Lo usan `ui/tabs` (`Tabs` y `TabLinks`) y la botonera de exámenes y registros de Clinical mode, que antes fundía dos
      botones a la vez (el primario y el secundario) y además corría la fila 2 px, porque el primario no tiene borde.
    - Los fondos toman el radio de la opción (8 px en Clinical mode). El blanco del hover se apaga de una cuando el azul
      llega a la opción, para que no asome al lado.
15. **Confibot:** la pregunta entra desde su esquina, tres puntos dicen que "piensa" (650 ms) y la respuesta entra desde la
    suya. Lo que ya estaba al abrir no se anima. Si la hoja se cierra mientras piensa, la respuesta queda guardada. Con
    reducir movimiento responde al instante.
16. **Scheduling:** el turno nuevo, movido o editado se asienta en su lugar con un anillo azul que se abre
    (`marcarRecien` en `TurnoCalendario`), así se ve dónde quedó aunque la grilla tenga muchos.
17. **Notificaciones:** el punto azul de sin leer se achica al marcarla leída y vuelve a crecer al marcarla sin leer. El
    globo rojo de la campana salta cuando sube la cuenta, nunca al cargar.
18. **Rango de fechas (`MonthCalendar`):** la franja sigue por detrás de los dos extremos hasta su mitad, así el rango se
    lee como una sola banda, y cambia a la velocidad rápida mientras sigue al mouse.

**Fluidez (2026-11-30, mismo día):** Julián vio partes de la app trabadas. Medido cuadro a cuadro (Playwright, CPU normal
y frenada 4x), lo que se veía trabado era:

19. **El activo que persigue a su ítem:** cuando cambia el tamaño del contenedor (el menú lateral que se abre o se cierra),
    el fondo azul relanzaba su viaje de 160 ms en cada cuadro y quedaba atrás del ítem. Ahora sólo viaja cuando cambia la
    selección; si lo que cambió es el tamaño, acompaña cuadro a cuadro (`useIndicador`).
20. **El cuadro en blanco al navegar:** ver el punto 11.
21. **Clinical mode al abrir Exams** (Julián lo seguía viendo trabado): dos causas, ninguna de las animaciones.
    - Cada diente de `react-advanced-odontogram` traía su propio `<style>`, y cada uno que entra hace recalcular los estilos
      de toda la página. `vite.dientes.ts` los saca al armar la app y la regla (`[data-active="0"]`) vive una sola vez en
      `odontogram-scoped.css`.
    - `CarasLinguales` volvía a clonar los 12 dientes linguales en cada cambio de clase del odontograma, cuadro a cuadro
      mientras cargaba. Ahora sólo los clona si cambió su SVG o la librería avisó un cambio; si no, sólo acompaña la
      selección.
    - Con la CPU frenada 4x: de unas 12 tareas largas de ~120 ms seguidas a 3, de 40 a 76 ms.

**Cierres y despliegues (2026-11-30, mismo día):**

22. **Las cruces de cerrar** no se mueven (giraban un cuarto de vuelta hasta el 2026-12-10; Julián pidió sacarlo) y llevan
    el tooltip "Close" (`ConNombre`, `ui/tooltip`): drawer, dialog, panel View, toast, Confibot, coach mark y odontograma.
23. **Drawer:** entra desde el borde derecho entero (240 ms) y sale hacia él (160 ms); sus secciones suben de a una detrás
    del panel (`desplegar`, 40 ms entre sí). Cada paso conserva su propia entrada.
24. **La ficha del turno** (Dashboard y Scheduling): crece desde el borde de la card que la abrió, a la altura de su centro
    (`origenFicha` en `lib/anclaje`), con el contenido subiendo detrás, y la X, Escape o el clic afuera la hacen volver
    hacia la card (`useSalida` en `lib/movimiento`). En celular, la hoja baja al cerrarse. Tocar otra card con una abierta
    abre la nueva; los links que llevan a otra pantalla cierran de una.

**Ritmo y momentos (2026-11-30, mismo día):** a Julián las animaciones le resultaban rápidas.

25. **Más lentas en general:** los tokens del punto 1 subieron ~40 % y los tiempos que dependen de ellos (cierre del
    drawer, `useSalida`, la regla verde del stepper) los acompañan. La cruz gira en 320 ms y el activo de tabs, botoneras y
    menú lateral viaja en 320 ms (`velocidad="lenta"`).
26. **Resultados de búsqueda y filtros (`useEntrantes`):** en `ui/data-table` y `ui/search-picker`, lo que aparece al
    buscar, filtrar o cambiar de página sube de a uno (35 ms entre sí); lo que ya se veía no se mueve. Al montar no anima.
27. **Filtros:** el tilde de la opción salta al elegirla (`ui/dropdown-menu`), el botón pasa a azul con fade y el contador
    salta cuando sube (`ui/globo`, ahora en todos los contadores, no sólo la campana).
28. **Botones con flecha →:** la flecha avanza y vuelve mientras el mouse está encima, salvo los que llevan `anillo`
    (punto 30). El reloj de la card del turno no se anima.
29. **Entrada a Clinical mode** (`EntradaClinica`, con el video de referencia que pasó Julián, en blanco y azul; se
    probaron también un brillo en el contorno y un skeleton, y eligió este). **Sólo la primera vez de la sesión**
    (`sessionStorage`); las siguientes, el contenido sube sin demora. Una grilla de puntos grises en canvas donde dos
    manchas de luz se mueven y agrandan y pintan de `dash-blue` los puntos que pasan por debajo. En el centro brilla
    *Preparing Clinical mode* y después *Loading the dental chart*, con el porcentaje debajo (va con el tiempo de la
    animación, no con una carga real). A los 2,4 s se funde, el contenido sube y la capa se desmonta. Con movimiento
    reducido no aparece. Sin colores nuevos. **Puntos finos (Julián, 2026-12-02, opción B de cuatro):** punto de
    1,2 px que con la luz llega a 3,6 px, separados 16 px (antes 2 px, hasta 6,8 px, cada 22 px).
30. **`anillo`, el trazo del foco con el mouse encima:** el de la card del turno (2 px, separado 2 px), en el color del
    botón (`--anillo`, verde si no se dice). Lo llevan Start encounter (ficha del turno y barra de Clinical mode; Resume,
    Complete y Completed no), los badges CC y TR de Clinical mode (verde o rojo según estén completos) y las acciones del
    turno: Check in, Check out y Cancel en cards y filas del Dashboard (`ANILLO_TURNO`) y Check in en la ficha de
    Scheduling. Va en `@layer components` para que el foco con teclado le gane. *Cancel encounter* usa la variante
    `destructive` del menú.
31. **Menú del Patient dashboard:** al colapsar o expandir, el ancho se anima (320 ms) y lo que aparece entra con fade
    cuando el panel ya se abrió (`aparecer`).
32. **Alertas (`ui/alert`): sin animación** (Julián, 2026-12-01, a partir de la de Periodontal): ni la caja sube ni el
    ícono se mueve; aparecen quietas en todas las pantallas. Antes la caja subía y el ícono se sacudía, saltaba o daba un
    saltito según el tono. **Banner de avisos:** el ícono queda quieto
    (Julián, 2026-12-01; antes se sacudía) y, al pasar con ‹ ›, el aviso nuevo entra desde el lado hacia el que se pasó.
33. **Clinical Mode (`degradado-ia`, 2026-12-01):** con el mouse encima, el fondo del botón tonal del menú del paciente
    (abierto y colapsado) es un degradado que corre, estilo IA, en los azules del mismo botón (`info-bg`,
    `info-strong-bg`, `info-line` y un toque de `dash-blue`): el más fuerte es `info-line`, para que el texto azul no
    baje de 4,5:1. Sin colores nuevos; con movimiento reducido queda quieto. **Con el dedo** (`pointer: coarse`, tablet
    y celular) no hay hover, así que corre siempre (Julián, 2026-12-10); en escritorio sigue sólo con el mouse encima.


## Lo elegido en un buscador, con la regla *Seleccionado* (2026-11-30)

Julián: en Edit procedure (pestañas Findings y Diagnostic) el hover de las cards elegidas iba de otra manera. Sin
historia de Jira (regla visual).

1. **`ui/search-picker`**: lo vinculado o elegido iba en card blanca con anillo azul (el dibujo que la regla
   *Seleccionado* reemplazó) y sin cambio con el mouse. Ahora es `TARJETA_SELECCIONADA`, como en el resto de las cards.
   Vale para todos sus usos: Edit procedure, New procedure, New condition (Radiographic), Lab order, Referral e Insurance
   defaults.
2. **La persona elegida** (`PersonSearchField` de `form.tsx`: guardián, relaciones, seguros) y la de *Link existing
   person* (New employee) tenían borde azul (y la segunda, celeste con borde): pasan a `TARJETA_SELECCIONADA`. Con error,
   la primera conserva el borde rojo sobre blanco.
3. **El botón de sacar o desvincular** que está sobre lo elegido tiene hover blanco (`surface`): está sobre un fondo de
   color (*Globos y hovers*, punto 2). Sobre la card con error, sigue el gris.

## Regla: un dato con ícono, un solo dibujo (2026-11-30)

Julián preguntó si las cards de Relationships estaban alineadas en el color de los íconos. Medido en la app publicada,
cada pantalla usaba otro gris para el ícono de un dato (Date of birth, Phone, Carrier, la hora…): negro con rótulo negro
y valor gris en el panel del paciente, `ink-muted` en Relationships, `ink-muted` con rótulo `ink-faint` en Insurance,
`ink-faint` en la ficha del turno, `ink-medium` en las filas y cards de turnos, azul en el pie de Treatments. Julián
aprobó la recomendación. Sin historia de Jira (regla visual).

1. **Ícono y rótulo en el mismo gris, el valor en negro.** `ICONO_DATO` (`size-3.5`, `ink-muted`) y `ROTULO_DATO`
   (11 px, `ink-muted`) en `lib/estilos`; el valor en `ink`. El dato es lo que se lee; el rótulo y el ícono lo nombran.
   La referencia son las cards de Relationships.
2. **Pasaron a la regla:** el panel del paciente (General y Contact: el rótulo deja de ir en negro y el valor pasa a
   negro, 13 px), Insurance → *Select a subscription* (`FilaDato`: ícono de 16 a 14 y rótulo de `ink-faint` a
   `ink-muted`), `FichaFila` de la ficha del turno, la hora de las filas del Dashboard (`DashboardRows`), la card grande
   de turno (`AppointmentCard`: provider, sala y hora, con el texto en negro), el horario de Appointment details,
   `TarjetaTurno` (de 12 a 14 px; cuándo y dónde, en negro) y el pie de los planes de Treatments (*Created on*, *Total amount*: de azul a gris).
   En una segunda pasada, Dashboard y Clinical Mode: el popover del paciente (*Reason for visit* y las filas de
   `FichaFila` con valor: rótulo gris y valor negro, antes al revés), el provider de los turnos de una sala
   (`OperatoryCard`), la card compacta de turno, el pie de los planes de Clinical Mode (`TreatmentPlanList`, de azul a
   gris) y el tipo y la fecha de los workflows de Treatment (de 12 a 14 px).
3. **No entra:** los íconos en caja (`CAJA_ICONO`, el cuadrado gris de `DatosHallazgo`, las `StatCard` del estimado),
   los de acción (`ICONO_SUELTO`, el botón de la cita de una visita), los de un campo de formulario (el sobre del Login),
   los que dicen un estado con su color (*Credentials expired*, *Reviewed*) y los que van sobre la radiografía.
   Tercera pasada (barrido de todas las rutas con Playwright, 2026-12-01): la card de Patients (email: de 12 a 14 px,
   en negro), *Coordination order* de Insurance y las filas de *Manage subscription* (`FilaLectura`: ícono de 16 a 14,
   rótulo de `ink-faint` a `ink-muted`) y los íconos de `Assignments` de los fee schedules (de `ink-faint` a `ink-muted`).
   Quedan afuera el documento de consentimiento (`ConsentDocument`, es el documento que se firma, con su propio
   formato), la cuenta al pie de Account y la ayuda *Drag column edges* de las tablas.
4. **Fecha de un registro al lado de su título, todo en gris:** la `Fecha` de findings (elegida por Julián,
   clinical-mode.md 2026-11-30) y la fecha y el tipo de un workflow. Es metadato del registro, no un dato de la card.

**A validar con usuarios:** en el panel del paciente, si recepción busca los datos por el rótulo (antes en negro) o por
el valor; con el valor en negro se lee primero el dato.

## Regla: el Filter, siempre a la izquierda con el buscador (2026-12-01)

Sin historia de Jira: pedido de Julián, después de comparar cómo lo resuelven otros sistemas. Las dos escuelas son el
Filter a la izquierda junto al buscador (PatternFly, GitLab, Genesys, Basis) o a la derecha con las herramientas y la
acción principal (Carbon, Siteimprove, varias EHR). Todas coinciden en que buscar y filtrar son un mismo grupo, separado
de las acciones, y ninguna cambia el Filter de lado según la pantalla. Se eligió la primera:

1. **El Filter va a la izquierda, pegado al buscador** (`SettingsSearch` + `FilterMenu`, o el `filter` de
   `ui/data-table`). **Sin buscador, abre la barra** (`toolbarStart`, `align="start"`).
2. **Si la barra tiene fecha** (`ui/date-nav`), primero el Filter y después la fecha (Patient summary, Scheduling).
3. **La acción principal y las demás herramientas van en la otra punta** (New lab order, Download, Columns, Day / Week /
   Month), lejos del Filter.
4. **Buscador que ocupa todo el ancho** (drawers, listas de Settings › Billing): el Filter queda pegado a su borde
   derecho, que sigue siendo "al lado del buscador". No cambia.
5. **Encabezados de card o panel** (Dashboard, Workflows) y **Problem list**: el título o las pestañas ocupan la
   izquierda y el grupo buscador + Filter va a la derecha, juntos. No cambia.

Cambia: Scheduling (el Filter pasa de la derecha, junto a Day / Week / Month, a la izquierda, antes de la fecha; su
panel se abre alineado al borde izquierdo). El resto ya cumplía.

**El botón Search se queda** (Julián, 2026-12-01): en las barras con `SettingsSearch` el orden es campo, Search y
Filter. Se había sacado el 2026-09-09 y volvió el 2026-09-12 (`modulos/settings-accounts.md`); no se vuelve a proponer.

**A validar con usuarios:** si en Scheduling el Filter se encuentra a la izquierda, lejos de Day / Week / Month.

## Regla: los switches, en dos formas (2026-12-01)

Julián preguntó si los switches estaban en la misma posición en todos lados. No: había cinco formas (rótulo arriba con
Yes / No, fila con Yes / No, fila sin texto, switch adelante y texto atrás, columna de tabla). Quedan dos; es una regla
de diseño, no pasa por red.dev (Julián: "diseño es la biblia").

1. **En un formulario**, entre otros campos: rótulo arriba y el switch con su estado al lado (Yes / No, o Active /
   Inactive en New room). `Toggle` con `label`.
2. **En cualquier otro lugar** (fila de ajuste, fila de lista, opción suelta, menú): **el rótulo a la izquierda y el
   switch después**; en una fila con título y bajada, el switch al borde derecho. Sin Yes / No: el switch ya dice si está
   prendido. `Toggle inline` o `Toggle ariaLabel`.
3. **En tablas**, como columna de estado: al final, antes del ⋮ (Settings › Ledger *Enabled*, Location › Rooms). Dos
   excepciones con motivo: Working hours (al lado del día, porque prende o apaga la fila) y Predeterminations (primera
   columna, porque es una selección, como una casilla).

Cambian cuatro lugares: *Show plan history* (Insurance del paciente) e *Is clinical practitioner* (ficha del empleado)
pasan a rótulo y switch; *Warn when the selected provider is not contracted* (Insurance defaults) y *Use this location as
a billing provider* (Billing profile) pierden el Yes / No. Roles › Locations, Permissions y el Dark mode del menú ya
estaban así.

## Campo de fecha con la forma del selector del Dashboard (2026-12-02)

Julián: el campo de fecha (ícono gris pegado al texto) tenía que tener el estilo del selector del Dashboard, adaptado a
su función. Las fechas de formulario (`DatePicker`) y el `DateField` vacío de los formularios usan ahora las partes de `DateNav` (`PartesFecha`): calendario en azul, el texto y
⌄ al final, que gira al abrir. Conservan su tamaño y su estado (h-9, borde azul al abrir). Notifications ya usa el `DateNav` mismo
(#329, #330). Sin ‹ Today ›: eso es navegación de una pantalla, no un campo.

## Feedback de Abril: contadores, Save e íconos (2026-12-03)

Revisión de diseño de Abril Viola (video de Teams que pasó Julián). Decisiones de Julián entre paréntesis.

- **Contadores sin tooltip.** El globo negro repetía lo que ya dice el título ("9 appointments to check in" al lado de
  "Appointments · 9"). `ui/globo` ya no lleva tooltip ni la prop `sinTooltip`; el lector de pantalla sigue diciendo qué se
  cuenta. Si un número necesita explicación, el problema es el rótulo: se cambia el rótulo, no se agrega un tooltip.
- **ⓘ sólo cuando el indicador necesita una definición.** Se sacó el de *Appointments* en el Dashboard (se entiende solo);
  quedan los de *Waiting room* y *Open encounters*, que cuentan algo que no es obvio.
- **Botón Save e íconos** (Julián: "Sí, tal cual" y "ninguno, salvo flechas"):
  - El texto es siempre **Save**: nada de "Save changes", "Save room", "Save Step", "Save measures", "Save credentials"…
    Lo que es otra acción conserva su verbo (Save as draft, Publish, Apply credit, Sign, Confirm).
  - **Save y Next step nunca se deshabilitan por validación.** Al tocarlos con algo pendiente, no avanzan y dicen qué
    falta: en un drawer, el aviso *Uncompleted fields* arriba del contenido (`DrawerActions` con `saveMissing` /
    `nextMissing`, que reemplazan a `saveDisabled` / `nextDisabled` para validar); en `ConfirmDialog`, `confirmMissing`
    (texto en rojo sobre los botones); en las pantallas y la ventana de firma, el mismo aviso al lado del botón.
  - **Sin cambios, Save igual está activo**: en un drawer cierra; en una pantalla guarda lo mismo o, si no hay nada que
    guardar (ROS/Physical), avisa "No changes to save.".
  - Sigue deshabilitado sólo lo que no es validación: mientras guarda (`saveDisabled`, evita el doble envío), una
    precondición con su motivo a la vista (sin encuentro en curso) o un registro de sólo lectura.
  - **Botones sin íconos**, en drawers y en pantallas por igual. La única excepción son las flechas de **Return** y
    **Next step**, que dicen hacia dónde se va. Se sacaron la ✕ de Cancel/Close, el ✓ de Save y los íconos de Edit, Sign,
    Download, Apply changes y Regenerate en los pies.
- **Tablas:** la medición de columnas (`anchoContenido`) cuenta el avatar entero (`data-slot="avatar"`), no sus iniciales:
  antes faltaban ~8px y el nombre más largo de Patients ("Sophia Johnson") quedaba cortado con "…".

## Regla: listas largas con scroll interno, sin "Show N more" (2026-12-03)

Julián, sobre Pending task del Dashboard: "no sé si sirve", y después de revisar cada lugar: "yo volaría el show more de
todos lados, que sea con scroll interno, queda mucho mejor". `ui/show-more` ya no tiene botón:

- **Caja con scroll adentro:** mide las primeras `limit` filas y asoma el borde de la siguiente (24px, `ASOMA`) bajo el
  degradé de abajo, que se va al llegar al final. Si todo entra, no hay scroll ni degradé. La caja se alcanza con Tab y
  se mueve con las flechas (`role="region"`, *All {label}*).
- **`alPie`:** el alto de `limit` filas es la base y la caja se estira hasta el pie del panel. Las columnas del Dashboard
  terminan parejas.
- **`llenarAlto` + `cargarAlScroll`:** paneles con alto propio (Patient Dashboard, Pending task del Dashboard en 400px):
  cuenta las filas que entran y suma tandas al scrollear. Sin cambios.
- Se fueron `enCaja` (ahora es lo de siempre), `maxHeight` y `SHOW_MORE_ALTO`.
- Sin tope, se ven todos: Treatment plans de Clinical mode (3 activos) y Carriers del billing profile (Settings), que es
  una lista de configuración con buscador y contador.

El "+N" de Medications en Records (`Show 1 more medications`) no es una lista con tope, es la cuenta de lo que no entra en
la celda, y sigue igual. Detalle en dashboard.md, clinical-mode.md y settings-billing.md, 2026-12-03.

## Carga máxima: la app arranca así (2026-12-04)

Julián: "un scheduling colapsado de appointments, un dashboard colapsado, el pending task, los documents, cómo ver la
cantidad de información que soporta cada cosa". La app carga, con los mismos campos de siempre, mucho más de lo que tiene un
día normal. Los nombres salen de `nombreNumero` (`src/data/cargaMaxima.ts`, 1.440 sin repetir) y
`useCargaMaxima()` lee el parámetro. `?day=busy` (35 turnos) sigue igual.

| Pantalla | Qué carga | Cómo aguanta (1440×900) |
| --- | --- | --- |
| Dashboard (`/`) | 160 turnos en 10 sillones, 40 en espera, 100 tareas, 11 salas | Appointments, Waiting y Pending task scrollean adentro. **Rooms no tiene tope**: con 11 salas la fila mide ~1.080px y arrastra a Appointments y Waiting. |
| Scheduling (`/scheduling`) | 65 turnos por día hábil, 5 a la vez cada 45 min, 5 semanas | Como Google Calendar: los simultáneos van lado a lado y lo que no entra se junta en un "+N" que abre la lista. Day muestra los 5; Week, 2 y "+3"; Month, 2 por celda y "+63 more" (la página pasó de ~7.700px a ~980px). Antes se apilaban y se veía 1 de cada 5. |
| Patient Dashboard (`/patients/1`) | 48 documentos pendientes, 60 tareas, 56 turnos | Bien: las tres cajas scrollean adentro y la página no crece. |
| Documents del paciente (`/patients/john-smith/documents`) | 300 documentos | Como todas las tablas: de a 10 (10/25/50) y el pie pegado a la última fila. Antes se estiraba al alto del menú (`llenar`) y quedaban ~110px de blanco antes del pie. El paginador dibuja todos los números sin "…": con más documentos se desborda. |

Arreglado en el camino: la caja de `ui/show-more` ahora es `relative`. Los `sr-only` de las filas (absolute) quedaban
afuera del scroll y estiraban la página: con 160 turnos el Dashboard medía 2.795px con 1.866 de contenido (un blanco
enorme abajo). Con `?day=busy` eran 13px y no se notaba.

**Por defecto, sin link especial** (Julián, mismo día: "no quiero poner link de load max, que cargue directamente; cuando
cambio de clínica en Location, que vuelva a estado normal"). Se fue `?load=max`: la app arranca en carga máxima y
elegir otra clínica en Location (`LocationSelector` → `salirDeCargaMaxima`) vuelve a los datos de la demo hasta recargar
la página. `useCargaMaxima()` lee ese estado (`useSyncExternalStore`). Los e2e y el Storybook arrancan normales:
`sessionStorage` `carga=normal` (`initScripts` de `e2e.config.ts` y `.storybook/preview.tsx`).

## Carga por clínica (2026-12-04)

Julián: "cuando vuelvo a Abril - Los Angeles no aparece de nuevo la agenda llena; podés variar también entre location y
diferentes variaciones de agendas llenas". Cada clínica de Location trae su agenda (`CARGA_DE_SEDE`,
`src/data/cargaMaxima.ts`) y volver a una la vuelve a mostrar; recargar vuelve a Abril.

| Clínica | Carga | Dashboard | Scheduling | Paciente (turnos · tareas por tipo · pendientes · documentos) |
| --- | --- | --- | --- | --- |
| Abril · Los Angeles | máxima | 10 sillones, 160 turnos, 40 en espera, 100 tareas por tipo | 5 a la vez cada 45 min | 56 · 15 · 48 · 300 |
| Alaska Medical · Anchorage | normal | el día de la demo | la agenda de la demo | la ficha de la demo |
| Bayside Dental · Miami | media | el día cargado de `?day=busy` (35 turnos) | 3 a la vez cada hora, de 30 a 60 min | 14 · 5 · 12 · 36 |
| Northgate Clinic · Seattle | alta | 6 sillones, 84 turnos, 20 en espera, 30 por tipo | 4 sillones cada hora, corridos un cuarto, de 30 a 90 min: se pisan a medias | 30 · 8 · 24 · 120 |
| Riverside Care · Austin | picos | 8 sillones, 64 turnos, 28 en espera (el pico es ahora), 20 por tipo | mañana llena (6 a la vez cada media hora, de 8 a 12) y tarde casi vacía | 20 · 10 · 6 · 60 |

- `useCarga()` lee la clínica elegida (`elegirSede`, que llama `LocationSelector`). Dashboard (`DIA_DE_CARGA`),
  Scheduling (`EVENTOS_DE_CARGA`, armadas con `generar`), Patient Dashboard y Documents (`PACIENTE_DE_CARGA`) cambian
  al instante, también en la pantalla abierta.
- Scheduling: con turnos encadenados (Northgate) el grupo de solapados puede ser el día entero; el "+N" va uno por tramo
  de ocultos que se pisan, a su altura, no uno de punta a punta.
- e2e y Storybook siguen con la normal (`sessionStorage` `carga=normal`).

## Regla: permisos, cómo se ve lo que el usuario no puede hacer (2026-12-09)

**CON-4218** (contrato del backend: cada registro trae `can*` con `{ value, message }`, y `currentUser.permissions(locationId)`
da los grants sin registro) y **CON-4131** (revisar cómo se ve cada permiso que falta). Sale de la guía visual que pasó
Julián (*Doc 05 — Permission-driven Actions*, `~/Desktop/doc-05-permissions-guide.html`): se aplica su funcionamiento con
las piezas de la app. El tooltip es el nuestro (oscuro), no el celeste de la guía; los avisos, `ui/alert`.

**Política** (`motivoDe` en `src/lib/permisos.ts`):

| `canX` | Se ve |
| --- | --- |
| no viene (`undefined`) | habilitado, sin tooltip |
| `value: true` | habilitado; sólo lo apaga un motivo del contexto (sin encuentro, el turno ya empezó) |
| `value: false` | apagado, con `message` del backend en el tooltip (o *You do not have permission to perform this action.*) |

**Grants sin registro** (crear, exportar, páginas `/new`): `usePermiso(grant, mensaje)` devuelve `{ cargando, permitido, motivo }`.

| Estado | Botón | Aviso en la pantalla |
| --- | --- | --- |
| Cargando | apagado, *Loading permissions...* | ninguno: no es una negación |
| Error al pedirlos | apagado, *Unable to verify permissions. Please try again.* | sí (fail closed) |
| Con el grant | habilitado | ninguno |
| Sin el grant | apagado, con su mensaje | sí, con el mismo mensaje |

El aviso nunca lee el motivo crudo: `avisoDe(...accesos)` lo devuelve sólo cuando ya cargó y falta el permiso
(`resolveCreateBannerMessage` de la guía).

**Piezas** (todas con el motivo en el tooltip de `ConMotivo`, `ui/tooltip`):

- `Button motivo` y `Switch motivo`: lo apagan y dicen por qué. `ConMotivo` pasa de ExamPanelHeader a `ui/tooltip`: lo usan
  `MotivoSinEncuentro` y *Create new version* de Fee schedules, que tenían su copia.
- Ítems del ⋮: el `motivo` de `ItemMenu` (ya existía). En Lab order, Prescription y Referral, *Edit* queda siempre (abre
  la ficha de sólo lectura: alcanza con poder leer) y el resto se apaga sin `update`.
- ⋮ que pide los permisos al abrir (fetch-on-open): `RowActionsMenu cargar` / `DataTable rowActionsLoad`. Spinner en el ⋮
  y el menú se abre solo al llegar; si falla, toast de error y se reintenta en el próximo clic. Cambiar de Location vacía
  la caché.
- Formularios: `FormFooter saveMotivo` y, en las fichas clínicas, `AvisosFicha sinPermiso` (*Access denied* al crear,
  *Update permission denied* al editar; reemplaza al *Read-only mode*). Sin permiso el botón de la izquierda dice *Back*.

**El usuario mock** (`src/data/permisos.ts`): los grants dependen de la Location elegida, con los roles que muestra el
selector. Cambiar de Location vuelve a pedirlos (400 ms de *Loading permissions...*). En el backend los grants de cuenta
(Account) no dependen de la Location; en el mock, sí, para poder verlos.

| Location | Rol | Le falta |
| --- | --- | --- |
| Abril, Alaska Medical, Northgate Clinic | Administrator | nada |
| Bayside Dental | Dentist | editar la cuenta, exportar billing, catálogos del Ledger (adjustment types y payment methods) |
| Riverside Care | Hygienist | lo de Bayside, más crear y mover Lab orders, Prescriptions y Referrals, crear procedimientos, postear y leer el Ledger |

**Dónde se aplica** (las variantes A–E de la guía):

- **A · ⋮ de una tabla** — Lab order, Prescription y Referral en Clinical Mode, el ⋮ de sus fichas y Pending Task del
  Dashboard: fetch-on-open y transiciones apagadas sin `update`.
- **B · botón partido** — ya cumplía: *Cancel* apagado con motivo cuando el turno empezó (`AccionDelTurno`). *Start
  encounter* sólo para providers es un gate de rol, fuera de `canX` (guía, sección 5).
- **C · crear desde un examen** — *Add Procedure* (`create.patientProcedure`). La app no tiene FAB: es el botón de la barra.
- **D · botón suelto y switches** — *New lab order / prescription / referral*; *Export CSV* de Billing
  (`Location.canExportBilling`); los switches de Settings › Ledger (sin grant, y *Insurance Write-off* es del sistema:
  *System adjustment types cannot be deactivated.*).
- **E · formularios** — E1, sólo Save apagado con aviso: las fichas de Lab order, Prescription y Referral. E2, todo de
  sólo lectura: Settings › Account (*Read-only access*, campos apagados en un `fieldset`, Save con motivo).
- **Ledger (3517)** — los tres botones de posteo apagados (Ledger del paciente y Billing con paciente, ahora la misma
  `AccionesLedger`); sin `read.ledgerTransaction`, el aviso *Read permission denied* arriba y la tabla sigue a la vista,
  como dice la guía.

## Auditoría de consistencia (2026-12-28)

Sin historia de Jira: pedido de Julián, auditar toda la app y corregir sólo lo que no sigue un patrón. Se midieron 417 estados
a 1512 px y 25 rutas en nueve anchos (320 a 1920). Ningún color de una pieza cambió, salvo los grises que la regla
*Texto de las celdas en negro* ya pedía en negro.

1. **Pills: dos altos.** `Pill` fija el interlineado: `md` 24 px, `sm` 20 px. Heredado, la misma pill medía de 18,5 a 24,5 px
   según dónde estaba. Las de sala (`StatusPill`, `PatientInSessionPopup`) usan `Pill` y conservan su color.
2. **Filas de tabla: 44 o 56 px.** `TABLA_FILA` lleva `min-h-11` (Fee schedules, Consent history, Compare fees…); los
   procedimientos del Treatment plan pasan de 40/48 a 44/44; *Ledger transactions* de los pagos, de 52 a 44; Working hours,
   Rooms y Exceptions de una Location usan `TABLA_MARCO`, `TABLA_ENCABEZADO` y filas de 56. La lista de aplicaciones del
   detalle de un movimiento es una tabla chica (36 px, banda gris).
3. **Celdas en 13 px regular negro**, también los códigos (CDT, SNOMED), que iban en 12, en negrita o monoespaciados.
   **Excepción:** el saldo que resulta (*Ledger bal.*, *Balance* de los pagos) sigue en negrita.
4. **Dato vacío: siempre "—"** (`oRaya` en `lib/estilos`), también si el dato viene como "-".
5. **Títulos:** card 15/700 (Vitals, visitas, Unassigned) y sección de un formulario o drawer 13/700. Los rótulos en mayúscula
   suben de 10 a 11 px. Siguen en 10 lo que depende del espacio: turnos del calendario, avatares chicos, globos y documentos.
6. **Esquinas:** las cards y cajas que iban en `rounded-xl` pasan a `rounded-lg`, como `TARJETA_PANEL`; `rounded-xl` queda para lo que flota.
7. **Textos que faltaban de reglas viejas:** *Created date* y *Generated date* en Claims; "Procedure date", "Area of oral
   cavity", "Place of service", "Other credit" y "Guar estimate" (sentence case). El PDF del ADA no cambia.
8. **Celular:** Clinical Mode se corría de costado entre 320 y 390 px (faltaba `relative` en la tira de contadores) y en
   *Consent history* "View consent" quedaba cortado. Lo cubre `tests/anchos.e2e.ts`.

**A decidir por Julián:** el rojo de los menús ⋮ (`destructive`) no es el del resto (`dash-bad-fg`); "Inprogress" (anomalía 57);
*Expired on* / *Created at* en Account. Los colores por estado se resolvieron el 2026-12-29 (abajo).

## Un color por estado (2026-12-29)

Sin historia de Jira: sale de la auditoría del 2026-12-28 y lo aprobó Julián. El mismo estado lleva el mismo tono de `Pill` en
toda la app:

| Estado | Tono | Antes |
|---|---|---|
| *Inactive* | `neutral` | `danger` en Roles, Fee schedules, Carriers e Insurance |
| *Expired* | `neutral` | `danger` en Treatments (también la barra de avance) y en un consentimiento vencido |
| *Credit Adj* | `success` | `neutral` en Billing |
| *ASAP* | `danger` | `warning` en Pending tasks |
| *Completed* | `success` | `neutral` en procedimientos y derivaciones, `purple` en Patient summary, `info` en la ficha y las notas del Dashboard |
| *Planned* | `neutral` | `success` en procedimientos y en la ficha de la visita del Dashboard, igual que *Completed* |
| *Fulfilled* | `success` | `info` en la ficha de la visita del Dashboard |

No entran: la fecha de vencimiento en rojo (es una fecha, no un estado), el botón *Completed* apagado del encuentro y los
mails, que tienen sus propios tonos.
