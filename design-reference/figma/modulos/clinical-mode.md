# Clinical Mode

**Jira** (funcionamiento de la app; índice en [jira.md](../../jira.md)):

- Epics: CON-1611 Encounter · CON-1610 Encounter Events · CON-1608 Vitals · CON-2825 [Post Demo] Vitals · CON-1609
  Procedure · CON-771 [CLINICA] Procedimientos, Conditions y Diagnosis · CON-3114 [Post Demo] Clinical Mode · CON-1397
  Exams 2.0 · CON-2067 Exams continuacion · CON-2083 [Exams] Procedure & Conditions · CON-880 Exam "Physical" ·
  CON-881 Exam "Extra Oral" · CON-882 Exam "Intra Oral" · CON-883 Exam "Dental Assessment" · CON-965 Examen "Review of
  Systems" · CON-810 Extraoral · CON-1649 Radiographic · CON-2212 Prescription · CON-2214 Lab Order · CON-2321
  Referral · CON-2724 Nota Clinica · CON-2793 Encounter continuacion · CON-900 Medical conditions · CON-1751 Cambios
  Procedure y Condition · CON-1961 Condition [Treatment Area] · CON-3900 Modelo de procedimientos · CON-3742 Dental
  Asessment nueva libreria · CON-3686 Patient Dentition · CON-570 Workflow · CON-2258 Workflow configuration ·
  CON-2412 Llenado de preguntas workflow · CON-4153 Ejecución y trazabilidad de procedimientos por encounter
  ([historias](https://confidetally.atlassian.net/issues?jql=parent%20in%20%28CON-1611%2CCON-1610%2CCON-1608%2CCON-2825%2CCON-1609%2CCON-771%2CCON-3114%2CCON-1397%2CCON-2067%2CCON-2083%2CCON-880%2CCON-881%2CCON-882%2CCON-883%2CCON-965%2CCON-810%2CCON-1649%2CCON-2212%2CCON-2214%2CCON-2321%2CCON-2724%2CCON-2793%2CCON-900%2CCON-1751%2CCON-1961%2CCON-3900%2CCON-3742%2CCON-3686%2CCON-570%2CCON-2258%2CCON-2412%29%20AND%20issuetype%20%21%3D%20Bug%20AND%20status%20%21%3D%20Cancelled%20AND%20%28labels%20is%20EMPTY%20OR%20labels%20%21%3D%20%22design-system%22%29%20ORDER%20BY%20created%20DESC))
- Historias de abril: CON-2827, CON-2828, CON-2829, CON-2830, CON-2936, CON-2832, CON-2833, CON-2834, CON-2835,
  CON-2845, CON-2852, CON-2939, CON-2846, CON-2854, CON-2955, CON-2937, CON-2884, CON-2885, CON-2886
  ([Jira](https://confidetally.atlassian.net/issues?jql=key%20in%20%28CON-2827%2CCON-2828%2CCON-2829%2CCON-2830%2CCON-2936%2CCON-2832%2CCON-2833%2CCON-2834%2CCON-2835%2CCON-2845%2CCON-2852%2CCON-2939%2CCON-2846%2CCON-2854%2CCON-2955%2CCON-2937%2CCON-2884%2CCON-2885%2CCON-2886%29%20ORDER%20BY%20key%20ASC))

Figma:

| Que | Nodo |
|---|---|
| Barra, botonera y overview por defecto | **4235:135661** |
| Botonera de registros (el desplegable "Exams") | **4265:56662** |
| Vitals | **4106:205304** "Vitals — Section (Entry Form)", 4 estados |
| Lab Order | **4070:148911** (listado, detalle y modal New Laboratory) |
| Tablero anterior, **descartado** | 4235:136447 / 4235:136450 |

El primer tablero (4235:136447) era una version vieja: barra con capsulas,
pills verdes claras, Medical history a la izquierda y "Ovewiev" como pestana.
La buena es **4235:135661**: pills verdes solidas, constantes como texto
pelado, Overwiev como boton de la barra y Treatment Plan como overview.

## Que es

Un **takeover**: no usa el shell de la app -ni rail ni header-, porque la
pantalla se ocupa entera con el paciente que se esta atendiendo. La unica
salida es "Exit Clinical Mode". Se entra desde el panel del paciente.

## Barra superior (4235:135661)

Solo Exit y Overwiev llevan caja; lo demas va suelto sobre el fondo `#fafbfe`.
**Desviacion a pedido de Julian:** esos dos botones van **solo con el icono**
(36x36, sin caja); al pasar el mouse -o con foco de teclado- el boton muestra
su caja y **se abre con el texto adentro**, como el del frame. **Empuja lo que
tiene al lado, no lo tapa**: probamos dos alternativas y las dos se descartaron
-un tooltip (Julian queria el texto en el mismo boton) y abrirse por encima con
un fondo que tapaba los primeros contadores, que dejaba el boton superpuesto
con Medications y compania-. El costo de empujar es que la barra se corre
mientras el mouse esta encima; a 1280 no llega a generar scroll horizontal.
Overwiev seleccionado conserva el azul solido -es el estado "aca estas", no
decoracion-. Ambos llevan `aria-label`. En pantallas tactiles no hay hover,
asi que el nombre no se ve.
De izquierda a derecha: `< Exit clinical Mode`, `Overwiev`, las pills verdes
solidas **CC** y **TR** (`#28c563`), los cuatro contadores redondos, las
constantes como texto (34 yrs / Male / 1.68 m / 85 kg), el profesional con su
avatar y `Start Enconter` con su chevron. El frame tambien dibuja un boton de
nota clinica redondo entre los dos: **se saco a pedido de Julian**.

- **Los cuatro contadores son desplegables**, no numeritos: cada uno abre una
  lista flotante con lo que cuenta -Referrals, Medications, Conditions,
  Allergy-. Ahi vive ahora la historia clinica del paciente; el tablero viejo
  la tenia como card en la columna izquierda y 4235:135661 la sacó.
- Todo va en una fila pegada con la misma separacion entre piezas: nada se
  estira. Cuando el grupo del medio crecia, quedaba un hueco enorme antes de
  Start Enconter.
- CC y TR abren el panel derecho. En el frame estan siempre en verde, o sea
  completadas; se marca cual esta abierta con el anillo del sistema.
- El contador en **0** va en gris. Un contador vacio no es una novedad y no
  deberia llamar como los otros; el frame los pinta todos iguales.
- **Overwiev no es una pestana**: es el boton de la barra que vuelve al panel
  del paciente desde cualquier examen o registro.

## Botonera: dos juegos y un desplegable

El primer boton no es una pestana mas, es el que **cambia la botonera entera**
(4265:56662):

- **Exams**: Ros, BMI, Vitals, Physical, ATM/O-F, Intra Oral, Extra Oral,
  DentAssmt, Periodontal, Radiography.
- **Records**: Treatment Plan, Treatment, Treatment History, Lab Order,
  Prescription, Referral, Clinical Note.

El rotulo del boton dice siempre "Exams" en los dos frames -es el nombre del
menu, no el del juego activo-, con chevron derecho cerrado y chevron abajo
abierto. Cual juego esta puesto se ve marcado adentro del desplegable. La
pestana activa va en azul solido con texto blanco.

**Maquetadas**: el overview, **Vitals** y **Lab Order** (listado). El resto
queda con el empty state del sistema; cada una cuelga de su propio tablero, de
hasta 7752px de ancho.

## Overview

- **Treatment Plan**: cuatro planes con profesional, nombre, pill
  "Available", tres datos (Created On en azul / Total Procedures / Total
  Amount) y el porcentaje grande con la barra. La columna scrollea sola para no
  estirar la pagina al doble del alto del odontograma; desde el 2026-10-18 llega
  hasta el final de la tabla (ver abajo).
- **Centro**: el odontograma sobre fondo punteado, con el boton de ampliar y el
  aviso de ultima condicion anclado abajo. Desde el 2026-10-18 es el chart de
  DentAssmt, de solo lectura (ver abajo).
- **Problem list**: Date, Surface, Condition, Exam, Provider, Note, Status,
  Actions. Sin columna de pieza: el frame no la tiene.

## Vitals (4106:205304)

Seis tarjetas en grilla de 3: Anthropometry, Blood Pressure, Temperature,
Respiration, Heart Rate y SpO2. Cada una lleva titulo, subtitulo, el medidor
semicircular con el valor adentro, los campos con -/+ y el rango abajo.

- **El medidor se arrastra.** La perilla se agarra y el valor sigue al angulo;
  tambien anda con las flechas del teclado, con Home/End y PageUp/PageDown,
  porque un control que solo funciona con el mouse deja afuera a quien carga
  signos con el teclado. Los botones -/+ y el campo siguen andando.
- **El color del arco dice algo.** El frame muestra un tablero con los estados
  Normal / Elevated / Dangerously low; aca el estado sale del valor contra su
  rango, asi que el color no es decorativo. Dentro de rango el arco va azul.
- **Anthropometry** alterna Weight / Hight arriba y lb / kg abajo.
- **Blood Pressure** lleva dos campos y el aviso azul del cuarto tablero.
- Abajo, el composer "Add notes" con adjuntar, dictar y Send -apagado sin
  texto, como en el frame- y las tres acciones flotantes del borde derecho.

## Lab Order (4070:148911, listado)

Tabla de Provider / Patient / Status / Updated / Created / Expiration Date /
Actions, con Filter, New Prescription y el pie "Showing 9 active
prescriptions". Las que vencen pronto van en rojo. El detalle y el modal
"New Laboratory" quedan pendientes. Desde el 2026-10-08 va con la estética de
la app (tabla estándar, filtro y botones): ver *Lab Order con la estética de la
app* más abajo.

## Desviaciones deliberadas

1. **El render 3D del centro se reemplaza por el odontograma.** El frame pone
   una imagen de una boca en 3D. El odontograma que ya tiene el sistema -32
   piezas por 7 superficies- dice lo mismo, se puede operar y es un componente
   nuestro, no una foto.
2. **Los encabezados de la tabla no se parten.** En el frame se leen "Dat e",
   "Toot h", "Surf ace", "Condit ion", "Exa m", "Provi der", "Not e", "Sta tus",
   "Acti ons": las columnas quedaron mas angostas que las palabras. Es un error
   de layout, no contenido.
3. **La columna Date lleva fechas.** El frame repite tres filas con "Perez
   Marti..." truncado en la columna Date; el nombre es el del proveedor, que
   tiene su propia columna.

## Anomalias

| # | Que | Donde |
|---|---|---|
| 67 | La pestana dice **"Ovewiev"** | tabs |
| 68 | La pill verde abierta dice **"Chief Compliace"** | barra / panel |
| 69 | Medical history repite **"Conditions"** en dos tiles, con 0 y con 5 | columna izquierda |
| 70 | El boton de la barra dice "Exit Clinical" en un frame y "Exit Clinical Mode" en el otro | barra |
| 71 | La paginacion muestra `1 2 3 4 5 3 ...`: un **3 repetido y en gris** despues del 5 | Problem List |
| 72 | La columna Date lleva un nombre de persona truncado | Problem List |
| 73 | Los encabezados de la tabla se parten a la mitad de la palabra | Problem List |
| 74 | "Total Procedures" muestra `$` como valor en una de las cards | Treatment Plan |
| 75 | La pill dice **"TR"** y el panel "Triage"; en el tablero viejo era "TT" | barra |
| 76 | **"Start Enconter"** | barra |
| 77 | **"Exit clinical Mode"**, con la c minuscula | barra |
| 78 | La pestana dice **"Ros"** y no "ROS" | botonera |
| 79 | El boton del desplegable dice "Exams" tambien cuando muestra los registros | botonera |
| 80 | Condition dice **"Carries"** | Problem list |
| 81 | El plan se llama **"periodontists Alternative"**, en minuscula | Treatment Plan |
| 82 | Anthropometry alterna **"Hight"** | Vitals |
| 83 | La unidad de presion es **"mHg"** en el numero y "mmHg" en el rango | Vitals |
| 84 | El aviso azul de Blood Pressure habla de **horarios y dias**: es texto de otra pantalla | Vitals |
| 85 | El pie de Lab Order dice **"active prescriptions"** y el boton **"New Prescription"** en una pantalla de ordenes de laboratorio | Lab Order |

Se replican las de contenido (67 a 70, 75 a 85). No se replican 71 a 74: son
errores de layout o de dato, no decisiones de diseno.

## Responsive

- Barra: una fila en `lg`, con la capsula de constantes absorbiendo el sobrante
  por scroll interno. Abajo de `lg` envuelve y **Start Encounter ocupa la fila
  entera**, que es donde tiene que estar la accion principal en un telefono.
- **Tablet (768-1023px), pedido de Julian:** tres lineas. 1) Exit y Overwiev a
  la izquierda, CC y TR al final; 2) los cuatro contadores a la izquierda y, al
  final, constantes + profesional + Start Enconter; 3) la botonera. Desktop y
  telefono quedan como estaban: las clases del rango son `md:max-lg:`, y los
  `max-lg:` que envolvian el grupo del paciente pasaron a `max-md:`. (Con el
  boton de nota puesto, la segunda linea no entraba a 768: 721px contra 708
  utiles. Al sacarlo sobran ~27px y no hace falta recortar nada.)
- **CC y TR, pedido de Julian:** mas grandes que el export (28px de alto, texto
  13, tilde 12; el export trae 22.81 / 10.9 / 9.08, donde el tilde casi no se
  distinguia). **Desde `lg` van pegadas a la edad del paciente**, a la izquierda
  de "34 yrs"; en tablet y telefono siguen donde estaban (al final de la
  primera linea / con Exit y Overwiev). Son dos copias de los mismos botones,
  una oculta con `hidden` segun el ancho. Con las pills ahi la fila de desktop
  entra sin scroll desde ~1190px; abajo de eso scrollea de costado, como ya
  hacia.
- Pestanas: scroll horizontal. Son cortas y una grilla las volveria un bloque
  de botones.
- Panel TT/CC: columna de 300px en `lg`, hoja completa abajo.
- Odontograma y Problem List: scroll horizontal propio, sin desbordar el
  documento. Verificado 0 de desborde en 390 y 1280.


## Detalles que costaron una vuelta (2026-08-31)

1. **El desplegable de Exams quedaba escondido.** El boton vivia adentro del
   contenedor con `overflow-x-auto` de las pestanas, y ese overflow recorta a
   los hijos absolutos. Ahora el boton esta afuera y solo scrollean las
   pestanas. Es el tercer bug de la misma familia -el flotante de Settings, el
   rail de Clinical, este-: una propiedad del contenedor cambia lo que puede
   hacer un hijo posicionado, y el sintoma aparece lejos de la causa.
2. **La columna del Treatment Plan pasó de 300 a 360.** Medido: la etiqueta
   "Total Procedures" pide 72px en una linea y con 300 la caja daba 67, asi que
   se partia en dos y desalineaba las tres cajas entre si. Con 360 la caja da
   80.


## Padding general de 38px (2026-08-31)

Las pantallas de Clinical Mode llevan **38px** de padding, no los 12/20 que
tenian. Con el padding chico la columna del Treatment Plan quedaba pegada al
borde izquierdo de la pantalla y toda la grilla leia corrida. En mobile baja a
16/24, que es donde 38 se come la mitad del ancho util.

El numero del medidor bajo de 34 a 27px: a 34 competia con el titulo de la
tarjeta y se montaba sobre el arco en los valores largos.


## Fill container en la barra y la botonera (2026-08-31)

En el Figma las dos ocupan el ancho entero del contenedor, y eso no era
decorativo: **Start Enconter cae en el borde derecho** y las diez pestanas son
de ancho parejo repartidas de punta a punta. Empaquetadas a la izquierda, como
estaban, sobraba un hueco a la derecha y la botonera leia corrida.

- Barra: `justify-between` en desktop; el `gap` queda de minimo y el sobrante
  se reparte entre las piezas.
- Botonera: **hug content** (4496:109598). Cada pestana mide lo que dice mas
  18px a cada lado, y el contenedor reparte el sobrante entre ellas. Medido
  contra el frame: Ros 61 vs 62, Vitals 73 vs 73, ATM/O-F 95 vs 95,
  Radiography 116 vs 111. Anchos iguales, como estaban antes, era fill en los
  hijos y no era lo que pedia el diseno.
- En angosto las pestanas vuelven a su tamano y scrollean, porque repartir once
  botones en 390px los dejaria en 30px.

El boton **Overwiev** seleccionado usa el mismo azul solido que la pestana
activa, y el hover tira a azul. Antes se marcaba con un borde negro, que no es
un estado del sistema.


## Detalles de la barra (4106:196634)

- **Gap de 12px** entre todas las piezas, el mismo de la botonera.
- Las cuatro constantes van separadas por **reglas finas**: son cuatro datos
  distintos, no una frase.

## Radiography (4106:197453)

Grilla de placas: cada card lleva la imagen con la fecha encima abajo a la
derecha y, debajo, el profesional. En el frame son cinco columnas fijas; aca
van de 1 a 5 segun el ancho. Al pie, las dos acciones flotantes azules -sumar
imagen y vista de tabla-. Clickear una placa la abre a pantalla completa.

**La placa sale del propio Figma** (nodo 4106:202592, el visor). Ojo con ese
nodo: la **columna de botones es hija del frame de la imagen**, asi que el
export la venia quemando dentro del PNG y quedaban dos juegos de controles -los
del diseno incrustados y los nuestros encima-. `contentsOnly` no los saca
porque no son contenido flotante, son hijos. Se recorta la franja x 752..819 en
vez de tocar el archivo del usuario.

Escala de grises y JPEG progresivo: 40 KB la grande y 8 KB la chica, embebidas
como data URI porque el artifact es un solo archivo y no puede pedir imagenes a
ningun host. Cada estudio la muestra con un filtro de brillo y contraste
derivado de su id: es una sola imagen de origen, no veinte.

Los tres botones del visor van **abajo a la derecha** de la placa, que es donde
los pone el frame, no centrados en su alto.

### Anomalia

| # | Que | Donde |
|---|---|---|
| 86 | Las veinte placas son la misma imagen, la misma fecha y el mismo profesional | Radiography |

No se replica: una grilla de veinte estudios identicos no se puede leer ni
ordenar. Aca varian el tipo y la fecha.


## El flujo de Radiography (2026-08-31)

Tres pantallas, no tres modales; el Figma las dibuja como pantallas completas.

1. **Grilla** (4106:197453). Al pie, dos acciones flotantes **redondas** -las
   tenia cuadradas-: sumar imagen y vista de tabla.
2. **Visor** (4106:202309). Columna de *Findings* a la izquierda -pill de
   estado, fecha en azul, kebab, zona, condicion y descriptores, con barra de
   acento roja o verde segun el estado- y la placa grande a la derecha, con las
   tres acciones redondas: sumar condicion, alejar y acercar. El zoom anda de
   verdad y muestra el porcentaje. Abajo, la tira de miniaturas con el boton de
   sumar al final, y arriba "All images" para volver.
3. **New Condition** (4106:202622). Panel derecho de dos pasos: area
   seleccionada, buscador con Filter, el catalogo de procedimientos -con el
   D0150 deshabilitado, como el frame- y, en el paso 2, descriptores y nota.
4. **Subida** (4106:201810). Zona de arrastre real, carga por URL y la lista de
   archivos. En el frame los cuatro estan congelados en "55% - 37 sec left";
   aca cada uno tiene su propio avance, porque un progreso que no se mueve no
   dice nada.

### Anomalias

| # | Que | Donde |
|---|---|---|
| 87 | **"Discarted"** en la pill de los hallazgos | Findings |
| 88 | **"Uper left"** en el area seleccionada | New Condition |
| 89 | **"PND"** entre los formatos aceptados | Subida |
| 90 | Los cuatro archivos suben con el mismo porcentaje y el mismo tiempo restante | Subida |

Se replican 87, 88 y 89 (texto). La 90 no: es un estado congelado del frame,
no una decision.

## Barras compactas y padding (2026-08-31)

Padding general de **30px** a cada lado (16 abajo de `sm`). Las barras no se
estiran igual porque los botones son hug y el gap es fijo: el sobrante queda a
la derecha en vez de repartirse entre ellos. Lo que las estiraba antes era
`justify-between`, no el ancho del contenedor.

- Botonera: gap de **12px**, el del frame, y las pestanas siguen en hug.
- Barra: gap de **8px**. El frame usa 12, pero sus controles miden 34 de alto y
  los nuestros 36 con texto de 13px; con 12 la fila no entraba en 1124 y
  scrolleaba. Medido: con 8 entra justa, 1124 de contenido en 1124 de caja.


## Treatment Plan (Figma 4118:220403)

Seccion "Cases, Workflow & Dialogs". Vive en la pestana **Treatment Plan** de
la botonera de registros.

- **Rail de estados**: Unassigned, Pending Decision -desplegable, con los tres
  casos-, Acepted y Discarted. La columna mide 240px: medido, "Periodontists
  Recommended" pide 179px de texto y con el icono y el padding no entraba en
  los 190 del frame.
- **Unassigned**: tabla de procedimientos sueltos con New Case Group, New
  Alternative Case y Move to.
- **Caso**: cabecera con el nombre y su lapiz, Move to y el kebab con Present /
  Accept / Discard / Delete; fecha y autor; categoria y notas; total; y una
  tabla por visita con la barra azul del encabezado.
- **Estado del caso**: Planning -> Pending -> Presented -> Accepted (o
  Discarded). El kebab los mueve: Finish Planning (no esta en el frame), Present,
  Accept y Discard; cada accion sólo se ofrece desde el estado donde tiene
  sentido.
  - Planning: lapiz para renombrar, Move to y la categoria como combo.
  - Presented: sólo el ojo de vista previa.
  - Fuera de su estado, lapiz, ojo y Move to no se esconden: quedan
    deshabilitados y el tooltip dice cuando se pueden usar. La categoria, fuera
    de Planning, es texto fijo.
- **Dialogos** con la copia del frame: Present Case, Accept Case, Discard Case,
  Remove Procedure y Delete Case -este ultimo con las dos opciones de alcance-.

### El consentimiento sube al principio

El frame lo deja **al pie del caso**: una fila ambar con el titulo, la misma
advertencia repetida dos veces -"Provider signature pending"- y dos botones de
icono sin rotulo. Para saber quien firmo habia que abrir Consent history y
recien ahi elegir el documento.

Rediseñado a pedido de Julian: el documento es **lo primero de la pantalla** y
el bloque responde las tres preguntas que importan sin abrir nada.

- **Que documento es**: titulo, pill de estado y cuantas firmas faltan.
- **Quien firmo**: una fila por firmante con su nombre, tilde verde y fecha si
  firmo, o alerta ambar y "Signature pending" si no.
- **Que falta hacer**: la accion pendiente es un boton rotulado -"Sign as
  provider"-, no un icono escondido. Al lado, "Open document".
- **El historial es secundario**: un boton "History" que abre un panel lateral
  con la linea de tiempo de versiones.

El ambar se mantiene, pero como acento del estado pendiente y no como marco de
toda la card: cuando entran las dos firmas el bloque pasa a verde solo y el
texto cambia a "All signatures collected". Verificado.

### Anomalias

| # | Que | Donde |
|---|---|---|
| 91 | **"Acepted"** y **"Discarted"** en el rail | Treatment Plan |
| 92 | La card de consentimiento repite **"Provider signature pending"** dos veces | Consent |
| 93 | El pie de la tabla dice **"Showing 8 of 8 insurances"** en una tabla de procedimientos | Unassigned |
| 94 | El dialogo Delete Case rotula **"Select destination case"** lo que en realidad es el alcance del borrado | Delete Case |

Se replican 91, 93 y 94 (texto). La 92 no: la advertencia repetida se
reemplaza por la lista de firmas, que es lo que el usuario pidio.


## Ajustes (2026-08-31, segunda vuelta)

- **Padding de 25px.** Con eso las dos barras arrancan en la misma x que las
  cards de abajo. Medido: barra, botonera y card, las tres en x=25.
- **Botón de sólo ícono** (Figma 4122:248298): caja blanca, borde gris finito y
  el **ícono en negro**, con el mismo hover que los botones con texto. Va sólo
  en los **flotantes** —el zoom del visor y las acciones al borde de Vitals y
  Radiography—, que antes eran azules fijos. Los kebabs de tabla y los íconos
  dentro de una card siguen sueltos, sin caja. Los tres estilos están en
  `src/lib/estilos.ts`.
- **Las pills CC y TR cuelgan un desplegable**, la misma lógica que los
  contadores. Eran un panel lateral de 300px que ocupaba media pantalla para
  mostrar dos párrafos. `ClinicalSidePanel` se fue.

## Treatment Plan: ajustes

- Se entra por **Unassigned**, que es el estado por defecto del frame
  (4118:220406), y el ítem activo del rail va en pill azul.
- El **bookmark marca favorito** —relleno cuando lo está—; el resto de la fila
  navega. Antes el ícono era decorativo.
- **Move to** y **New Alternative Case** abren el mismo modal, "Move Procedure
  to Existing Case" (4122:246942), con el select y los radios del sistema. Que
  New Alternative Case abra un modal titulado "Move Procedure" es del Figma.

| # | Que | Donde |
|---|---|---|
| 95 | New Alternative Case abre un modal titulado **"Move Procedure to Existing Case"** | Treatment Plan |
| 96 | Las dos opciones del modal traen **el mismo detalle**, aunque "Move to destination plan only" diga lo contrario | Move Procedure |

## Dashboard: atajos en la ficha del turno

El popup del paciente mostraba el turno y no llevaba a ningún lado. Ahora tiene
dos accesos con el botón de ícono del sistema: la **ficha del paciente** y
**Clinical Mode**.


## Ajustes (2026-08-31, tercera vuelta)

- El **consentimiento** perdió la fila de botones del pie y el rótulo del
  History: quedan el ícono con su título y el kebab, que ahora incluye la firma
  pendiente además de Open document, Send to patient again, Replace document y
  Download PDF. El estado de cada firma sigue a la vista, que era el punto.
- La tabla de **Unassigned** lleva casillas por fila y una de seleccionar todo.
  Con filas marcadas aparece una barra que dice cuántas y ofrece Move to,
  Remove y Clear: seleccionar sin acción no sirve de nada.
- El modal de **Move Procedure** respira: la bajada baja a 12px, los bloques se
  separan y las tarjetas de opción ganan padding. Antes era todo 13px pegado.
- Los **contadores clínicos de la barra** usan el `ClinicalPopover` y el
  `ClinicalItemModal` del dashboard del paciente, así que desde ahí se puede
  **agregar, editar y borrar** medicación, condiciones y alergias, y el número
  del contador sigue la lista. Referrals no es una categoría clínica y conserva
  su lista simple.
- `ClinicalPopover` tomaba el ancho del ancla. Colgado de una card del
  dashboard eso era el ancho de la card; colgado de un contador de 46px el
  panel quedaba en una tira ilegible. Ahora nunca baja de 300.


## Findings segun el design system (432:15211)

El panel de Findings del visor no seguia el componente. Ahora si:

- Cabecera con **dos botones**: "+ Review Exam" en azul apagado (#8eaadd) y
  "+ No Finding" en azul pleno. Antes el primero era un link de texto.
- Cada hallazgo es una **card gris #f9f9f9** con barra de acento a la izquierda
  -verde #1e9850 activo, rojo #d20319 descartado-, la pill de estado, la fecha
  en gris, y **dos acciones en cajitas blancas**: borrar y editar. Antes era un
  kebab sobre fondo blanco con divisores.
- La zona va en **versalitas** y Condition / Descriptors debajo.
- Al pie, **"All result (6)"** con chevron.
- Seis hallazgos, que es lo que dice ese contador.

El design system escribe **"Discarded"**; el frame de Radiography escribia
"Discarted". Se usa el del design system: es el que define el componente.

**Bug que aparecio al armarlo**: la lista es flex con alto maximo, y sin
`shrink-0` las cards se achicaban hasta recortar Condition y Descriptors -71px
de alto contra los 123 que necesitan-.

## Ajustes finales de Treatment Plan

- **New Case Group** (4122:246100): un solo campo, Case Name.
- **Complete Procedure** (4122:250957): las tres condiciones ligadas con su
  pill, fecha, kebab y "Go to procedure". El texto pide **seleccionar** las
  condiciones a marcar como tratadas y el frame no da con que: se les suma la
  casilla del sistema, y el toast dice cuantas se marcaron.
- La **bajada de los dialogos** pasa a la columna del titulo. Suelta a lo ancho
  se metia por debajo de la X.
- La placa del visor baja a 16/9 con tope de 430px: a 16/11 se comia la
  pantalla y obligaba a scrollear para ver la tira de miniaturas.


## Barra y botonera desde el CSS del Figma (2026-08-31)

Julian exporto el CSS de los nodos "Clinical Header" y "Tab Bar". Las medidas
salen de ahi, decimales incluidos, porque son las que hacen que las tres filas
de la pantalla queden alineadas entre si.

**Barra** — fila de 1124, gap **21** entre los cinco grupos; ninguno crece, y
la suma de los grupos mas los gaps da exactamente 1124.

| Grupo | Gap interno | Detalle |
|---|---|---|
| Nav & Status | 9.82 | Exit (171x35.36) y Overwiev (118x35.36), caja blanca, radio 5.89, label 13.75/600. Las pills CC y TR: 22.81 de alto, radio completo, `#28C563`, label 10.9/400, check de 9.08, con gap 11.25 entre ellas |
| Notification Icons | 6 | Capsulas de 18.17 con fondo `#F9FAFB`, borde `#E5E7EB`, icono `#1D56BC` de 11.88 y badge de 14.04 en `#1D56BC` con el conteo en 7.57 |
| detail-info-bar | 3.93 | Cuatro celdas de 15.71 con regla a la derecha `#E4E4E7` -la ultima no lleva-, texto 11.79 en negro |
| user-info-bar | 3.19 | Avatar de 23.71 y el nombre en 11.95/600 `#18181B` |
| Start Encounter | 9 | Boton de nota redondo de 31.43 con borde `#E4E4E7`, y el pill verde de 142.41x31.79 radio completo con play de 13.75, label 10.8/600 y chevron de 15.71 adentro |

El export pinta el badge del contador en **azul tambien con 0**: se abandona la
idea de pintar el cero en gris.

**Botonera** — fila de 1124, gap **10.64**. Cada pestana: alto 33.96, padding
21.27, radio 5.32, label 11.52/600, y **`flex-grow: 1` con la misma base**: las
once terminan del mismo ancho llenando la fila. 11 x 92.51 + 10 x 10.64 = 1124.
En angosto vuelven a su tamano y scrollean.

En el telefono los grupos de la barra **envuelven**: los 370px del primero no
entran en 358 y la fila terminaba scrolleando de costado.

## Vitals: el arco recortado y el aviso (2026-08-31)

- **El arco se veia cortado** en las dos puntas y abajo. La perilla sobresale
  del trazo -su radio es GROSOR/2+4- y el viewBox no tenia margen para ella.
  Ahora el viewBox lleva ese padding: 196x114 en vez de 184x96.
- **El aviso azul de Blood Pressure ya no esta por defecto**: aparece cuando el
  valor se va del rango normal. Fijo, era una advertencia que nunca advertia de
  nada.
- El medidor toma un alto fijo dentro de la card, asi los campos y la linea de
  rango quedan a la misma altura en las seis y la grilla deja de verse
  desordenada.

## La placa: 819x552

El tope va en el **ancho**. Topando solo el alto, en una columna mas ancha el
marco quedaba en 874x552 y la proporcion se iba a 1.58 en vez de 1.48. Y el
`w-fit` en el contenedor con un hijo `w-full` los colapsaba a los dos a 0.

## Iconos de accion en negro

`ICONO_SUELTO` pasa a `#09090b`. Un icono que hace algo -el kebab, el history,
el ojo- se dibuja con el mismo peso que el texto que acompana; en gris parecia
deshabilitado.


## Ancho y padding (2026-08-31)

Se probaron las tres variantes hasta dar con la que Julian queria:

1. **Estirar los botones** para llenar el contenedor -`flex-grow`-: rechazada,
   cambia el diseno de los botones.
2. **Topar el contenido en 1110**, el ancho natural de la botonera con sus
   botones en hug, y centrarlo: deja las dos filas justas, pero a 1280 son 85px
   de padding a cada lado y en pantallas grandes desaprovecha el ancho.
3. **Repartir el sobrante en los huecos** con `justify-between`: la fila llega
   al borde pero los huecos se van a 19 en 1280 y 47 en 1600, muy lejos de los
   10.64 del export.
4. **La que quedo**: el hueco queda **fijo en 10.64** y el sobrante lo absorben
   las **pestanas**. `grow` con base automatica reparte el extra en partes
   iguales, asi cada pestana crece lo mismo y conserva su diferencia de ancho
   -no es `basis-0`, que las igualaria a todas-.

Medido a 1280: huecos de 11 y pestanas de 72 / 73 / 83 / 98 / 102 / 103 / 106 /
113 / 115 / 122, terminando exacto en el borde. A 1600 el hueco sigue en 11.
Es la estructura de la captura: huecos chicos y parejos, pestanas de anchos
distintos, fila llena.

Padding lateral de **48px** en desktop -16 en telefono- y tope de 1440.

## Contadores e items del desplegable

- Los **iconos de los contadores** pasaron de 12 a **16px** y la capsula de
  18.17 a 26: a 12 no se distinguia de que era cada contador.
- En el desplegable, **el nombre del medicamento va en su propia linea**.
  Compartia fila con la pill, el "Since" y los dos iconos, y en un panel
  angosto se truncaba hasta desaparecer: colgado del contador no se leia que
  medicacion era. El ancho minimo del popover subio de 300 a 360.


## La barra alta: un solo hueco (2026-09-01)

Con `justify-between` el sobrante se repartia entre los cinco grupos y quedaban
separados casi el doble de lo que muestra la captura. Ahora los cuatro primeros
van pegados con su hueco de **12** y el sobrante cae **entero antes del ultimo
grupo** —el boton de nota y Start Enconter—, que se corre al borde derecho con
`ml-auto`.

Medido a 1280: huecos de 12 / 12 / 12 y uno de 86 antes del grupo final, que
termina en 1232, el borde del contenido. Es donde lo pone la captura.

En el telefono el grupo final ocupa la fila entera, como el resto.

## DentAssmt, primer examen real (2026-09-08)

`EXAMENES` ya tenía `DentAssmt`/`Intra Oral`/`Extra Oral` en la lista desde
antes, cayendo los tres en el placeholder genérico "Planned" -nunca se habían
construido-. Se porta DentAssmt completo desde el proyecto hermano (ver
[[red-clone-dashboard-figma-sibling]] en memoria): un panel de findings con
menú de acciones (Monitor, Treat, Treated, Discard, Delete...), confirmación
antes de cada cambio de estado, un wizard de 3 pasos para cargar un
procedimiento (elegir código → superficie → vincular findings) y firma de
revisión del exam.

**Diferencia grande con el original**: ellos arman el chart con una imagen
PNG (1042×797) y hotspots invisibles encima calculados a mano por porcentaje.
Acá se reusa **nuestro `Odontogram` real** -ya existe, ya opera, y es
justamente lo que este mismo archivo documentaba como decisión desde el
principio: "no una foto"-. Clickear un diente en DentAssmt abre su detalle en
vez de pintar superficies -eso vive adentro de "New Procedure", con su propia
rueda de superficies-.

**La rueda de superficies es propia, no la del proyecto hermano**: ellos
usan un vocabulario distinto (BC/B/O/P/PC/D/M). Acá va la rueda rediseñada
con las 7 superficies que ya modela `odontogram.ts` (MB/B/DB/O/ML/L/DL), en
el mismo orden, como 6 sectores iguales alrededor del círculo oclusal.

**Simplificación documentada**: el drawer de edición del original es un
wizard de 2 pasos con estimados en dólares por finding y un segundo paso
para re-vincular findings/diagnósticos. Acá "Edit" cubre proveedor,
superficies y notas en una sola pantalla -no hay ningún otro lado de la app
que modele "estimado de costo" por finding, y re-vincular ya se hace desde
"New Procedure"-.

**"Delete" pasa a ser deshacible**: el original dice "This can't be undone".
Como toda eliminación en esta app, ahora sale con Undo en el toast.

Pendiente para otra vuelta: **Intra Oral** y **Extra Oral** -mismo panel de
findings, pero clickeás una región de un diagrama en vez de un diente-. Los
diagramas ya están embebidos como data URI en
`src/assets/clinical/intra-oral-diagram.ts` y `extra-oral-diagram.ts`
-mismo criterio que `panoramic.ts`-, listos para cuando se arme esa pantalla.

## Corrección: nada de Drawer/Sheet (2026-09-08)

Primera versión de "New Procedure", "Edit Finding" y el detalle de diente
usaba `Sheet`/`SheetContent` -el panel deslizante desde el borde derecho-,
copiado tal cual del proyecto hermano. Julián lo corrigió: red-clone no
tiene ese patrón en ningún lado -ver [[feedback_no_drawer_pattern_in_red_clone]]
en memoria-. Se reescriben los tres como `ModalShell` (el mismo contenedor
de `NewAppointmentModal` en Scheduling, con `footer` propio por paso en el
wizard), y de paso "New document" -que ya era un modal centrado, pero hecho
a mano- pasa a usar `ModalShell` también en vez de duplicar ese markup.

`NewProcedureDrawer.tsx` → `NewProcedureModal.tsx`,
`EditProcedureDrawer.tsx` → `EditProcedureModal.tsx`,
`ToothDetailDrawer` → `ToothDetailModal`. `src/components/ui/sheet.tsx` se
borra: sin ningún uso en el proyecto, no tiene sentido dejarlo instalado
como invitación a usarlo de nuevo.

**Regla para lo que falta** (Intra Oral, Extra Oral, y cualquier otro
módulo que se porte de acá en más): el contenedor de cada pantalla del
original no se copia tal cual. Se mapea primero a lo que ya existe acá
-página propia, tabs, `ModalShell` o `Dialog`- y recién ahí se escribe el
componente.

## Odontograma con estilo propio (2026-09-13)

Julián pasó como referencia **react-advanced-odontogram**
(`ZoliQua/React-Odontogram-Modul`, demo en react-odontogram-modul.vercel.app):
*"necesito que el dentall assestment sea como el que te pase pero adecuado a
nuestro estilo"*. No se instala el paquete ni se copia su código -es un
módulo npm genérico, con su propia paleta, numeración FDI y un montón de
features que acá no van-; se reimplementa lo que define visualmente a ese
odontograma, con nuestros tonos y sobre nuestro modelo de datos.

**Lo que se portó** (`src/components/clinical/dental/ToothGlyph.tsx`):

1. **Dos vistas por pieza**, que es lo que más distingue a la referencia de
   la grilla abstracta que teníamos: la **anatómica** -corona, encía, raíces
   y conductos- y la **oclusal** con las superficies. La anatómica se dibuja
   en este orden: raíces, encía encima del arranque, corona al frente. Sin
   ese orden las raíces flotan sobre el rosa y los molares leen como orejas
   de conejo -pasó en las dos primeras vueltas-.
2. **Forma por tipo de pieza**, deducida de la posición en la arcada
   (1-3 y 14-16 molares · 4-5 y 12-13 premolares · 6 y 11 caninos · 7-10
   incisivos): el molar lleva una masa de raíz bifurcada, el canino la raíz
   más larga, el incisivo la corona en cincel.
3. **El número de la pieza codifica su estado**, como el "bold blue /
   bold italic red" de la referencia, pero calculado con **nuestros propios
   estados de Finding**: rojo si hay uno sin resolver
   (Active/Monitoring/In Treatment), azul si tiene alguno cerrado, gris si
   no tiene nada. El esmalte lleva el mismo tinte, muy suave.
4. **La vista oclusal con esquinas en diagonal**, el patrón clásico del
   odontograma. La referencia parte la mesa en 5 (M/D/B/L/O); acá se
   respetan las **7 superficies que ya modela `odontogram.ts`**
   (MB · B · DB / O / ML · L · DL), así que cada banda va partida en tres y
   la mesa oclusal ocupa el ancho completo.

**Lo que no se portó, y por qué**: el modelo **Status/Plan de dos capas con
diff** duplica lo que ya hace el flujo de Findings y procedimientos de esta
app; la **carta periodontal** completa es un módulo clínico aparte, no una
feature del gráfico; **dentición primaria/mixta**, el generador de prótesis
("Upper 12-22 zirconia"), **export FHIR/JSON**, multi-idioma y el tour
guiado son features de un paquete npm genérico, no de una clínica con su
propio backend. La **selección múltiple** y los toggles de visibilidad
(ocultar oclusal, muelas del juicio, hueso, pulpa) quedan pendientes: son
baratos y suman, pero no son el gráfico.

**El flujo de interacción no cambió**: clickear una pieza sigue abriendo su
detalle, y pintar superficies sigue viviendo adentro de "New Procedure" con
su propia rueda. La referencia edita el diente desde un panel lateral
permanente; acá eso chocaría con el panel de Findings que ya ocupa esa
columna.

## Corrección: se usa la librería real, no una reinterpretación (2026-09-13)

La sección de arriba describe un odontograma dibujado a mano imitando la
referencia. **Julián lo rechazó dos veces**: *"sigue mal, no podés
simplemente tomar el repositorio de github y pegar eso... es justamente eso
lo que quiero, que esté igual a lo que te pasé pero con la estética de
nuestro sistema"*. O sea: la librería de verdad, no una versión propia
parecida.

Ahora DentAssmt monta **`react-advanced-odontogram`** (MIT, (c) Zoltán Dul,
`ZoliQua/React-Odontogram-Modul`) vía npm, envuelto en
`src/components/clinical/OdontogramEmbed.tsx`.

Tres cosas que hubo que resolver para que conviva con esta app:

1. **Su CSS es el de una app entera, no el de un componente**: trae `*`,
   `html, body` y clases genéricas (`.btn`, `.card`, `.title`, `.pill`).
   Importado tal cual pisaba media app. `scripts/scope-odontogram-css.mjs`
   (postcss, `npm run odontogram:css`) reescribe los 650 selectores
   acotándolos a `.odonto-embed` y genera `src/styles/odontogram-scoped.css`,
   que es lo que se importa. Verificado que Billing, Patients y Dashboard
   quedan intactos.
2. **La paleta** sale de los `--odon-*` que la librería expone por
   `themeConfig`, mapeados a los tokens de la app (azul `#1d56bc`, borde
   `#e4e4e7`, texto `#09090b`). Lo que no sale de variables -radios,
   tipografía, el header de su demo con marca/idioma/GitHub, los selects con
   pastilla celeste- se corrige en `src/styles/odontogram-theme.css`.
3. **Su layout responde al viewport, no al contenedor**: apila chart y
   controles recién abajo de 1100px de viewport, así que en nuestro panel
   -que es más angosto que la ventana- el chart quedaba en 325px con scroll.
   Se fuerza `display:flex; flex-direction:column` en `main.layout`.

**Los controles al costado, no debajo**. Primero se ocultaron -Julián:
*"me dificulta estar scrolleando y no ver el gráfico"*- pero enseguida
aclaró que no iban eliminados: *"sin eso cómo le agrego al diente que tiene
caries o algún sangrado"*. Son justamente el formulario con el que se marca
la pieza, así que tienen que verse **al mismo tiempo** que el gráfico:

- `main.layout` vuelve a ser la grilla de la librería (chart + panel de
  340), pero decidida por **container query** sobre el ancho del panel del
  examen, no por media query sobre la ventana -ese fue el error de la
  primera vuelta: la librería apila recién abajo de 1100px de *viewport*, y
  acá lo que manda es el contenedor-.
- El **chart queda sticky** y la **columna de controles también**, con su
  propio scroll: se puede bajar a leer "Tooth information" sin perder de
  vista ni el odontograma ni los controles.
- El listado de Findings de la izquierda se **pliega** con un botón, para
  liberar los 300px que esa columna necesita en pantallas de 1440.

También se perdió el modal "Details for Tooth N#" propio: la librería maneja
la interacción con la pieza. El panel de Findings, New Procedure y la firma
de revisión del exam **no cambiaron**.

**Detalle que costó encontrar**: `themeConfig` aplica los `--odon-*` sobre
el nodo interno de la librería, pero el CSS acotado los lee en
`.odonto-embed` -el wrapper, que está más arriba-, así que las variables no
llegaban y quedaban los colores de fábrica. Se declaran también como estilo
inline del wrapper. Los segmentados (tabs y Status/Plan) además no
coincidían entre sí -radio 6 contra 8- ni con los de Billing/Ledger: se
igualan en `odontogram-theme.css`.

**Costo**: el bundle pasa de ~1 MB a ~5,4 MB (la librería arrastra jsPDF,
html2canvas y fuentes Noto para el export en PDF). El artifact de una sola
página sigue entrando en el límite de 16 MB, pero conviene tenerlo presente.

## Los controles, en un flotante paso a paso (2026-09-13)

Idea de Julián, después de probar la columna al costado: *"toda la parte de
Controls, Status lo haría estilo carrusel, entonces vas paso por paso y queda
todo más chico, y podemos agregarle un ícono flotante más donde estén estas
funcionalidades... de esta manera vemos todo el gráfico"*.

Cómo quedó:

- Un **FAB más** en la columna del examen -un chevron, no un "+"- abre y
  cierra el panel. El "+" sigue siendo New Procedure.
- El panel va **debajo del gráfico, en el flujo**, no flotando encima:
  flotando tapaba justo lo que se está mirando. Muestra **una sección por
  vez**: Controls,
  Statuses, Tooth details, Orthodontics, Caries, Fillings, Root and
  periodontium, Diagnoses y Tooth information. Nueve pasos, con
  anterior/siguiente y el contador en la barra de abajo.
- Se puede **minimizar**: queda sólo la barra y el odontograma se ve entero
  sin perder en qué paso estabas.
- Las filas de la librería son `<div class="row"><span>Label</span><select>`,
  y como cada label mide distinto los selects arrancaban en distinta x. Se
  alinean con una grilla de columna fija (`:has(> select)`), con el control
  acotado a 360 para que no se estire a todo el ancho.
- `main.layout` va en **flex column**: con `grid-template-columns: 1fr` el
  panel se iba igual a una columna implícita y terminaba al costado,
  apretando el chart. Pasó dos veces, queda anotado.
- Las secciones son nodos que dibuja la librería, así que se descubren del
  DOM y se muestran/ocultan por índice. Un `MutationObserver` las vuelve a
  leer porque la librería monta y desmonta cards según la pieza activa
  -Orthodontics sólo aparece en piezas elegibles-. Los títulos salen de
  `.card-title` **sacando los botones de adentro**: si no, el paso se llama
  "Statuses−" o "Tooth detailsReset".

### Ajustes del panel (2026-09-13, misma vuelta)

- **Los FAB no se mueven y siguen donde estaban**: anclados al pie de la
  card subían y bajaban al abrir el panel, y llevados a `fixed` se iban al
  borde de la ventana. Ahora `OdontogramEmbed` publica el pie del **gráfico**
  como `--odonto-chart-fin` (ResizeObserver sobre `.chart`) y la botonera se
  posiciona contra esa variable: medido, queda a 486px del tope de la card
  con el panel cerrado, abierto y minimizado.
- **Las cards de abajo van en blanco**, no con el verde del fondo punteado
  del examen: la librería las pinta con su propio `--card` y sobre ese fondo
  quedaban verdosas.
- **Las filas van en varias columnas** (`repeat(auto-fit, minmax(300px,1fr))`
  sobre la card): apiladas de a una dejaban media card vacía y obligaban a
  scrollear. Los selectores de superficie y las tiras de checkboxes siguen
  ocupando la fila entera.
- **Las filas sin contenido se colapsan**. La librería deja en el DOM filas
  que quedan vacías según la pieza activa; en una grilla seguían ocupando su
  celda. `OdontogramEmbed` mide el alto real y les pone `.odonto-vacio`,
  limpiando la marca antes de cada medición para que reaparezcan cuando
  vuelven a tener contenido. De 14 hijos pasan a 5 visibles en Tooth details.
- **Cuidado con el `display` inline del carrusel**: al paso activo hay que
  *sacarle* la propiedad, no ponerle `block`. Con `block` se pisaba el `grid`
  de la card y las filas volvían a apilarse -costó encontrarlo-.

### Rediseño del panel (2026-09-13, comentario en el artifact)

Julián comentó sobre el `aside` de controles: *"se ve mal y no está alineado
a nuestra plataforma, hacerlo mejor, mantené la lógica, sólo enfocate en el
diseño"*. Sólo CSS, ningún id ni handler de la librería tocado:

- **Cabecera de card**: título a la izquierda y acciones a la derecha con una
  línea debajo. El botón de plegar flotaba suelto contra el borde.
- **Botones** (Reset, Reset mouth, Primary dentition, OK...) con el
  secundario de la app: 28-32px, borde `#e4e4e7`, radio 6, texto 12/500.
- **Campos**: label 12/500 en `#09090b` como `FieldLabel`, y selects e
  inputs a 36px con nuestro borde, radio y sombra.
- **Tiras de checkboxes y toggles** como pastillas, con el azul de la app
  para el estado activo.
- **Tabla del resumen** con la cabecera gris del resto de las tablas, sin el
  celeste de la librería y sin cursivas.
- Los grupos que no son par label+control (`status-actions`,
  `status-extra-row`, `select-actions`) van a lo ancho y en línea: repartidos
  en las columnas de la grilla partían "Add: [select] OK" en dos renglones.
  **Ojo con la especificidad**: hay que nombrarlos `.row.status-extra-row`,
  porque si no gana `.row:has(> select)`, que suma la del argumento.

### Fuera el gate de dentición, panel más chico (2026-09-13)

- **Se saca el gate de entrada de DentAssmt**: la card "Initial Patient
  Dentition" con Permanent/Primary y la fila "Not found detection · Try
  again". Pedido de Julián. Eran de la spec del proyecto hermano, pero la
  librería ya trae Primary/Mixed/Edentulous en su panel de Statuses, así que
  preguntarlo antes de mostrar nada sólo tapaba el gráfico. Ahora el
  odontograma aparece directo al entrar a la pestaña.
- **Panel más compacto**: techo de 300px, controles de 32px, cabeceras de 12
  y pastillas de 26. El panel acompaña al gráfico, no es la pantalla.

### El panel, rediseñado de verdad (2026-09-13, 2ª vuelta)

Retocar colores no alcanzó -*"lo sigo viendo igual, quiero algo diferente"*-
porque el problema era la **disposición**, no la paleta:

1. **Cada card repetía el título que ya está en la barra de pasos**
   ("Tooth details" arriba y abajo). Se saca el texto del `.card-title` y
   queda sólo su fila de acciones (Reset, Clear selection), chica y a la
   derecha.
2. **El par label+control en línea** obligaba a una columna de label fija y
   se comía el ancho. Ahora el label va **arriba** del control, como los
   formularios de la app, y entran 3-4 campos por fila
   (`auto-fit, minmax(180px, 1fr)`).
3. **El vacío de media card** eran las filas que la librería deja sin
   contenido: `.odonto-vacio` las colapsa, pero la regla la **pisaban las de
   layout de más abajo** (`.inline-checks`, más específicas). Va con
   `!important`, que acá se justifica: es una utilidad cuyo único trabajo es
   ganarle al CSS de un tercero.

Resultado medido: la card pasa de 204px a 75 y el panel de 299 a ~200.

### El panel pasa a ser nuestro (2026-09-13, 3ª vuelta)

Estilar el markup de la librería no alcanzaba -*"sigo viendo la misma card
horrenda"*-, así que el panel **se dibuja con nuestros componentes**:
`src/components/clinical/dental/OdontogramPanel.tsx`.

Cómo funciona, que es lo no obvio:

- La librería sigue montada y con toda su lógica, pero su `aside.panel` se
  manda **fuera de pantalla** (`position:absolute; left:-10000px`), **no** a
  `display:none`: hace falta que siga teniendo layout para poder saber qué
  controles están visibles y espejarlos. Con `display:none` todos miden cero.
- `leerControles()` recorre la card activa y arma un modelo de sus
  `select`, `input[type=checkbox]` y `button` reales -con su label, su valor
  y si están deshabilitados-.
- Se redibujan con nuestro diseño, y cada interacción **escribe sobre el
  control original y dispara su evento** (`change` o `click`), así que la
  librería reacciona igual que si la hubieran tocado a ella.
- Un `MutationObserver` sobre la card refresca el modelo: la librería
  reescribe sus controles al cambiar de pieza o de estado.

Los controles deshabilitados **se muestran igual**, en gris: hasta elegir
una pieza la librería los deja inactivos, y esconderlos dejaba la card casi
vacía -que era justo la queja-.

Verificado de punta a punta con un render automatizado: apretar nuestro
botón "All" deja `activeToothLabel` en "32 teeth" y habilita los campos, y
elegir "Radix" en nuestro select escribe `radix` en el `#substrateSelect` de
la librería.

### Estados y separación del panel propio (2026-09-13)

- **Los campos ya no van pegados**: la grilla pasa a
  `auto-fill, minmax(200px, 280px)` con 24px de separación, en vez de
  estirarse a todo el ancho.
- **El botón apretado queda en azul**. La librería **no marca** sus botones
  de selección rápida -comprobado: al clickear "Teeth" no cambia ni la clase
  ni `aria-pressed`-, así que el estado lo lleva `OdontogramPanel` y se
  limpia al cambiar de paso. "Clear selection" no queda marcado, porque
  deshace la selección en vez de elegir algo.
- **Foco azul en los campos**: borde `#1d56bc` y anillo de 3px. La regla va
  en `odontogram-theme.css` y no en clases de Tailwind porque el CSS de la
  librería es **sin capa** y le gana a las utilidades, que van en `@layer`.
  Ese es el motivo de fondo de varias peleas de especificidad de esta vuelta.
- **Los labels ya no arrastran el texto de las `<option>`**: al leer la
  etiqueta hay que saltear el propio control y cualquier nodo que lo
  contenga; si no, "Incisal wear" salía como
  "Incisal wearnoneAttrition (tooth-to-tooth)Erosion...".

### Cruz de superficies y confirmaciones (2026-09-13)

- **El selector de superficies pasa a ser nuestro**. En la librería es un
  `.surface-cross` con cinco `label.surface-cell.pos-*`, cada una con su
  checkbox. `CruzSuperficies` lo redibuja como la cruz de un odontograma
  -vestibular arriba, lingual/palatina abajo, mesial y distal a los costados,
  oclusal al medio- con la referencia al lado, y cada celda escribe sobre su
  checkbox real. Esos checkboxes se excluyen del listado genérico para que no
  salgan además como pastillas sueltas.
- **Cerrar no pierde nada**: el botón X abre una confirmación que lo dice
  explícitamente -lo cargado queda en el odontograma, cerrar sólo esconde los
  controles-. Verificado que "Keep open" deja todo como estaba.
- **Lo que sí borra, avisa**: los botones cuyo nombre cae en
  `reset|clear|edentulous` piden confirmación antes, con el botón de
  confirmar en rojo. Son los únicos que efectivamente vacían la
  configuración.

### El panel escribía sólo en el DOM (bug real, 2026-09-13)

Julián reportó *"cuando cierro, la configuración vuelve al default"*.
Comprobado con el propio resumen de la librería: marcar una superficie no
cambiaba `Caries: No carious teeth.`, o sea que **el panel no llegaba a su
estado**. Estaba poniendo `.checked` / `.value` a mano y disparando un
`change` sintético: eso cambia el DOM, la librería no se entera y en el
siguiente render vuelve todo atrás.

Ahora los controles se accionan **como lo haría una persona**: los
checkboxes con `el.click()` -que dispara el flujo nativo completo- y los
selects con el setter nativo de `HTMLSelectElement.value` más `input` y
`change`. Verificado con el resumen, que pasa a
`Caries: 1 (O) – superficial, 2 (O) – superficial, ...`, y con un cierre y
reapertura del panel: el estado queda.

**Lección**: para saber si una escritura entró en la librería no sirve leer
de vuelta el mismo nodo que escribiste -eso siempre da true-; hay que mirar
algo que produzca ella, como el resumen.

También, el botón marcado se guarda **por sección** (`accionPorPaso`): al
volver a un paso tiene que seguir elegido lo que se dejó.

### Cerrar descarta, minimizar guarda (2026-09-13)

Quedaron como dos gestos distintos, que era la confusión de antes:

- **La cruz descarta**: confirma primero -en rojo, avisando que no se puede
  deshacer- y devuelve el odontograma al default. Se apoya en el
  `#btnResetAll` de la librería, que es quien sabe cuál es ese default.
- **El chevron minimiza**: esconde los controles sin tocar nada, y el propio
  aviso de la cruz remite a él para el caso de "sacarlo de en medio sin
  perder lo hecho".

Descartar deja todo como recién entrado: además del reset, llama al
`clearSelection()` que la librería exporta -si no, las piezas quedaban
elegidas- y el carrusel vuelve al paso 1 con el panel remontado, así no
queda ningún botón marcado.

Verificado con el resumen de la librería: minimizar deja
`Caries: 1 (O) – superficial, ...`; descartar vuelve a
`Caries: No carious teeth.`, con `activeToothLabel` en "—", el paso en
"1 of 9" y el botón "Teeth" sin marcar.

También se saca el botón de plegar el listado de Findings.

### "Tooth information" también pasa a ser nuestro (2026-09-13)

Era el último paso que seguía con el markup de la librería -numeración en
rojo itálica, la leyenda de negritas, los hallazgos como párrafos largos-.
`ToothInfoPanel` lee ese nodo -que sigue siendo la fuente, con su
`MutationObserver` para los cambios del chart- y lo muestra como ficha:
titular, la tabla de arcadas con la cabecera gris del resto de la app, y los
hallazgos en columnas de rótulo + valor. Los renglones sin dato -los que la
librería escribe empezando en "No"/"no"- van en gris claro, para que no
pesen lo mismo que un hallazgo real.

Con eso el nodo de la librería se manda fuera de pantalla igual que el
panel: **ninguno de los nueve pasos usa ya su markup**.

### El azul es sólo estado activo (2026-09-13)

El FAB de "New procedure" estaba azul fijo, como si estuviera prendido. Los
cuatro botones de la columna van neutros -blanco con borde- y el azul queda
reservado a los que **sí** tienen estado: los controles cuando el panel está
abierto y la tabla cuando es la vista elegida.

### "No me marca las caries" (2026-09-14)

Verificado que **sí marca**: seleccionando una pieza y tocando una
superficie, el diente muestra la lesión negra en la vista anatómica y en la
oclusal -igual que la referencia, donde la caries también se dibuja en
negro- y el resumen pasa a `Caries: 1 (O) – superficial`.

Lo que faltaba era el paso previo: **sin pieza elegida la librería
deshabilita todos los campos**, así que se tocaba una superficie y no pasaba
nada. Ahora, cuando están todos deshabilitados, el panel lo dice:
*"Pick a tooth on the chart to edit it"*.

Nota para depurar esto en el futuro: el primer `[data-tooth]` del chart es
el **18 en FDI**, que con nuestra numeración universal se muestra como
**1**. Recortar una captura por `data-tooth` sin tener eso en cuenta lleva a
mirar el diente equivocado y creer que no se pintó nada -me pasó-.

### Fillings: el orden importa, y ahora se avisa (2026-09-14)

*"Fillings and restorative no funciona"*. Comprobado contra el resumen, el
problema es de **orden**, no de la integración:

- Marcar una superficie con Type en "No filling" no hace nada.
- Y elegir el material **después** tampoco lo recupera: la marca se perdió.

O sea que el único orden que funciona es material → superficie, que es el
inverso del natural (primero dónde, después qué). Ahora, mientras
`#fillingSelect` está en `none`, la cruz va apagada y el panel lo dice:
*"Choose a filling type first — marking a surface before that has no
effect."* Al elegir material el aviso desaparece y marcar la superficie
registra `Fillings: 1 (O)`.

### Pendientes al minimizar (2026-09-14)

Pedido de Julián: al esconder la card, que avise qué quedó sin completar.
El panel marca como *tocada* cada sección donde se cambió algo -select,
checkbox, superficie o botón-, y al minimizar la barra pasa a decir
"7 sections left" con los nombres ("Controls · Statuses · Tooth details +4",
y el resto en el `title`). "Tooth information" no cuenta: es un resumen, no
algo para completar.

### Ajustes del panel (2026-09-14)

- **La cruz de superficies va al lado de los campos**, no debajo: la fila es
  un flex y los selects ocupan lo que sobra.
- **Chevron propio en los selects**: `appearance: none` y el `ChevronDown`
  de la app encima, para no mostrar la flecha del sistema.
- **Los chevrones de paso van juntos**, como un paginador. Separados a los
  extremos de la barra costaba saltar de sección.
- **Minimizado muestra las dos caras**: arriba lo cargado
  ("Set: Caries · Fillings") y abajo lo que falta ("7 left: Controls ·
  Statuses…"), con la lista completa en el `title`.

Sobre *"no aparece lo que seleccioné"*: no pude reproducirlo. Probado elegir
un valor, cambiar de paso y volver, y minimizar y restaurar: el select
siempre conserva lo elegido y coincide con el de la librería. Se interpretó
como "al minimizar no veo lo que cargué", que es lo que resuelve el resumen
de arriba.

### Fondo blanco en Clinical Mode (2026-09-14)

Comentario en el artifact: *"esto debe estar en blanco"*. Quedó anclado al
`body`, sin señalar ningún elemento, así que se interpretó como el **fondo
de página**: era `#fafbfe`, el mismo que el Figma usa en el dashboard, y
pasa a blanco **sólo en Clinical Mode**. Las otras pantallas siguen con el
`#fafbfe` del diseño; si el pedido era global, se cambia el
`--page-background` de `index.css` y listo.

### Las caras linguales/palatinas (2026-09-14)

Pedido de Julián: que se vea la otra cara del diente, en el medio del
gráfico. La librería sólo dibuja vestibular y oclusal.

**Primer intento, descartado**: se agregaron dos filas nuevas con un dibujo
anatómico propio de la cara lingual. Julián lo rechazó -*"te quedó raro"*- y
aclaró el pedido real: **no había que agregar filas**, sino llenar los **12
cuadrados que ya estaban vacíos** con *"una copia fiel del dibujo de arriba,
como el 6, 7, 8, 9, 10, 11, pero más chicos"*.

Esos 12 huecos son los `.tooth-tile.occl-view.placeholder` de los seis
anteriores de cada arcada: no tienen cara oclusal, así que la fila los dejaba
en blanco. `CarasLinguales.tsx` los llena con una **copia del SVG que ya
dibuja la librería** para esa misma pieza -no un dibujo aparte, así no se
despega del original ni hay dos versiones que mantener-, acotada por alto al
82% para que entre entera, y clickeable: seleccionar desde ahí es lo que
permite cargarle condiciones como a cualquier otro diente.

Detalles que importan:

- **Se le sacan todos los `id` a la copia**: duplicarlos rompería los
  `getElementById` con los que la librería resuelve sus propios controles.
- Se vuelve a copiar con el `onStateChange` de la librería, y la selección
  -que no pasa por ahí- con un observer de clases diferido con
  `requestAnimationFrame`, porque ese observer también ve nuestros cambios.

### Las caras nuevas aceptan condiciones (2026-09-14)

Verificado de punta a punta que desde una de esas 12 celdas se puede cargar
lo mismo que desde cualquier diente: seleccionar deja `activeToothLabel` en
la pieza, "Tooth condition" escribe `radix` en el `#substrateSelect`,
"Restoration" deja `Prosthetics: 6: Crown – zirconia` -idéntico a hacerlo
desde el diente de arriba, que da `Prosthetics: 1: …`- y marcar una
superficie registra `Caries: 6 (L) – superficial`.

Lo que sí faltaba era **mostrarse seleccionadas**: ahora se les pone la clase
`active` de la librería en vez de una propia, así heredan exactamente el
mismo contorno azul punteado que el resto y no hay dos estilos de selección.

Nota de depuración: los selects del panel están dentro de un `span` -el que
posiciona el chevron-, así que un locator `label > select` no los encuentra.
Dos pruebas dieron falsos negativos por eso antes de notarlo.

### Periodontal Status en dos desplegables (2026-09-15)

El tab traía las dos arcadas -dientes 1 a 16, después 32 a 17- una abajo de
la otra dentro de un mismo scroll (`.perio-fullgrid-scroll`), con las ~17
filas de cada una (Miller Class, BOP, CAL, GM, PD, Furcation, el gráfico de
dientes, Plaque, PI, GI, Mobility, CEJ, Root concavity, KG, GT) apiladas:
para llegar a la segunda arcada había que bajar más de 1000px. Julián pidió
partirlo justo donde el número de diente pasa de 16 a 32 -que es exactamente
la frontera entre arcadas- y volver cada mitad un desplegable, además de
angostar la columna de rótulos de la izquierda.

La grilla la arma la librería con DOM plano (`buildArch` en `PerioChart.tsx`
del paquete), no JSX, así que no hay prop para partirla. `PeriodontalAccordion.tsx`
saca los dos `.perio-fullgrid-arch` (330 celdas interactivas cada uno) del
scroller y los reinserta -la pieza real, no una copia, para no perder sus
listeners- adentro de dos secciones propias ("Maxillary" / "Mandibular", los
mismos rótulos que ya usa el tab Odontogram), colapsables de forma
independiente. Igual que "Periodontal Status" en general, el tab se
desmonta entero al cambiar a otro (no es un `display:none`), así que cada
vez que se reabre aparece un scroller nuevo con sus arcadas enteras: se
detecta por mutaciones en la raíz y se reparte una vez por montaje.

El ancho de la columna de rótulos (`ROW_LABEL_WIDTH = 220` en el código de
la librería) también es un valor que escribe JS, no CSS: va inline en el
`gridTemplateColumns` de cada arcada. Se angosta a 130px pisando sólo ese
primer track cada vez que la librería lo recalcula (en cada resize del
panel); las filas ya estaban preparadas para que un rótulo largo pase a dos
líneas en vez de cortarse, así que no se pierde texto.

### Gráfico más chico y carga de "Buccal PD" al arrastre (2026-09-15)

Dos pedidos con un video de referencia (otra app armada sobre la misma
librería): achicar el gráfico de dientes+curva de cada arcada, y agregar la
posibilidad de cargar "Buccal PD" arrastrando el mouse en vez de tipear
cada sitio.

**El arrastre** (`PerioPdArrastre.tsx`) reconstruye lo que se ve en el
video: apretar sobre el gráfico y mover el mouse carga la fila de un
trazo, con la altura del cursor como profundidad (1-15mm, el mismo rango
del `input` de la librería) del sitio que tiene debajo. No hay nada de
esto en la librería instalada (2.5.0, la última publicada -se revisó
también la rama principal en GitHub, sin tagear, y tampoco está ahí-): es
un overlay propio, igual en espíritu a `OdontogramPanel`.

Dos decisiones de la implementación:

- **Un punto por sitio, no por diente.** Cada diente tiene 3 sitios por
  cara (MB/B/DB o ML/L/DL) con su propio `input`; el arrastre no los
  agrupa, sólo recorre los 48 inputs de la fila en el orden del DOM -que es
  el orden en que se ven-, así que la curva sale tan fina como en el video
  de referencia (48 puntos por arcada, no 16).
- **La escala se mide en vivo, no se hardcodea.** El eje del gráfico dibuja
  sus propias etiquetas ("5"/"10"/"15" en `.perio-mm-grid text`); se toman
  dos de esas etiquetas por sus `getBoundingClientRect()` reales y de ahí
  sale la recta píxel↔mm. Así da igual el alto que tenga el gráfico, y si
  la librería cambia el layout del eje, se recalibra sola.

Si el mouse saltea sitios entre dos eventos de un arrastre rápido, se
interpola el valor entre el sitio anterior y el actual en vez de dejar
escalones. "Buccal CAL" no se toca directamente: ya sale igual a "Buccal
PD" porque la librería lo deriva sola cuando "Buccal GM" está en cero.

**Primer intento del gráfico más chico, descartado.** Achicarlo pisando el
alto del SVG (`.perio-tooth-arch`, viewBox 688x130, `height:auto` por
defecto) con `preserveAspectRatio="none"` lo estiraba: el diente quedaba
deformado. Julián lo marcó -*"el gráfico quedó deformado, debería estar
como antes"*- y pidió que se achique sin perder la forma, y que la arcada
entre en pantalla sin scroll. La solución real está en la sección
siguiente (2026-09-16): angostar las COLUMNAS en vez de estirar el SVG.

### Tabs para las arcadas, columnas angostas de verdad y caries en rojo (2026-09-16)

Tres correcciones sobre lo del día anterior, con la app abierta y
señalando qué estaba mal.

**Por qué angostar el contenedor no achicaba el gráfico.** Antes de
resolverlo bien se probó la vía "obvia": angostar el `.perio-fullgrid-
scroll` (con `max-width` o con un resize real de ventana) y dejar que la
librería reacomode sola sus columnas -tiene un `ResizeObserver` sobre ese
mismo contenedor para eso, `applyArchColumns` en su código-. No pasó nada:
con la ventana en 500px el SVG seguía midiendo 1030px, sin importar cuánto
se esperara. El `ResizeObserver` existe en el bundle instalado (se
confirmó en el JS minificado), pero no reacciona en esta integración -no
se llegó a determinar por qué-, así que no es un camino confiable.

**La solución que sí funciona:** pisar directamente el
`gridTemplateColumns` de la arcada, la MISMA técnica que ya angostaba la
columna de rótulos a 130px, extendida a las columnas de dientes (factor
0.6). Como todas las filas -incluida la del gráfico- comparten esa única
grilla, angostar las columnas angosta parejo toda la arcada; y como el SVG
del gráfico sigue en `width:100%; height:auto` (se sacó el
`preserveAspectRatio:"none"` del intento anterior), su alto sale solo de
ese ancho más chico, sin deformar nada. De 195px bajó a ~117px con las
proporciones intactas -verificado con `getBoundingClientRect()`, no a
ojo-. Vive en `PeriodontalTabs.tsx` (`ajustarColumnas`); ya no hace falta
el archivo aparte que sólo tocaba el SVG.

**Maxillary/Mandibular pasaron de desplegables a tabs.** Julián pidió tabs
explícitamente -*"en vez de dropdowns que sea en forma de tabs"*- para no
scrollear ni entre arcadas ni dentro de una. `PeriodontalAccordion.tsx` se
reemplazó por `PeriodontalTabs.tsx`: mismo mecanismo de mudar los dos
`.perio-fullgrid-arch` reales fuera del `.perio-fullgrid-scroll` de la
librería, pero a dos paneles mutuamente excluyentes en vez de dos
secciones colapsables independientes.

**El arrastre ahora funciona en los dos gráficos de cada arcada, no sólo
el bucal.** Cada arcada tiene un segundo gráfico -"Palatal" en Maxillary,
"Lingual / Palatal" en Mandibular- que antes no tenía el trazo enganchado.
`PerioPdArrastre.tsx` ahora saca el aspecto ("buccal"/"palatal") del
propio nombre de clase del SVG (`perio-tooth-arch-{aspecto}`) en vez de
tenerlo hardcodeado, y arma el selector de inputs con ese mismo valor -es
el que ya usa `data-perio-aspect`, así que no hay mapeo propio-.

**Las caries se pintan de rojo.** El color no es una regla de CSS: viene
horneado como `style="fill:#0a1018"` inline en cada `<path id="caries-
{surface}">` del SVG de la pieza (assets de la librería). Se pisa con
`!important` -`.odonto-embed [id^="caries-"], [id^="subcaries-"] { fill:
#dc2626 !important }`-, reusando el mismo rojo que ya usa el número de
diente con problema en `Odontogram.tsx`. Verificado leyendo el `fill`
computado del `<path>` real tras activar una cara con caries desde el
propio checkbox de la librería (`#chk-caries-{surface}`), no sólo mirando
la pantalla.

### Tres correcciones más sobre lo de arriba (2026-09-16, tarde)

**El gráfico no rellenaba el panel.** El `0.6` fijo de `ajustarColumnas`
multiplicaba lo que la librería hubiera calculado ANTES -que, según el
ancho real de pantalla de quien mira la app, puede no ser lo mismo que se
vio acá al probar-, así que en una ventana más ancha quedaba un hueco vacío
a la derecha del gráfico y de todas las filas, y en una más angosta pedía
scroll horizontal. Se cambió a que las columnas de dientes sean `fr` -osea
que reparten TODO el ancho disponible, no un número de px fijo- y a poner
el techo en el contenedor (`.perio-tabs-cuerpo { max-width: 750px }`), no
en las columnas. Así el ancho real depende sólo de la pantalla de quien
mira, no de la que se usó para calcular un factor.

Un `fr` a secas casi rompe esto: por default vale `minmax(auto, 1fr)`, y
ese `auto` es el min-content de la celda más ancha de esa columna en
CUALQUIER fila (un checkbox, un número). Con contenido que no quiere
achicarse la grilla "explota" mucho más ancha que el contenedor en vez de
repartir de verdad -se vio en vivo: gráfico de 3727px en un panel de
741px-. La solución es `minmax(0, Nfr)`, que saca ese piso. Verificado con
`getBoundingClientRect()` en tres anchos de ventana (480, ~750 y 1400px):
el borde derecho del SVG coincide con el del contenedor en los tres, sin
hueco y sin overflow.

**Algunas caries quedaban en negro.** No todas: las de las 12 caras
lingual/palatinas nuevas (`CarasLinguales.tsx`). Esas caras son un
`cloneNode` del SVG lateral **al que se le sacan todos los `id`** -para no
duplicar los que la librería resuelve con `getElementById`-, así que el
selector por `id` del fix de caries no las alcanzaba: quedaban con el
`style="fill:#0a1018"` original de la librería. Antes de sacar el `id`,
si empieza con `caries-`/`subcaries-` se le deja la clase `.caries-clon`,
que `odontogram-theme.css` pinta igual que las demás.

**"None" no se leía al seleccionarlo.** El CSS scopeado de la librería
trae DOS reglas para `.perio-overlay-switch-btn.is-active` -la primera
pone el texto en blanco, más abajo en la misma hoja (mismo peso: una sola
clase de estado) otra lo vuelve a poner en `#0b1220`, casi negro, sobre el
mismo fondo azul de fábrica-. Con el botón activo así, el texto se leía
apenas, y por eso todo el selector se sentía "amontonado" -no se
distinguía dónde terminaba un botón y empezaba el siguiente-. Se repone el
blanco con una regla `.odonto-embed .perio-overlay-switch-btn.is-active`
-gana por tener un ancestro de más, sin necesitar `!important`-.

### El "fill container" era del PANEL, no de la grilla sola (2026-09-16, noche)

Julián mandó una captura de su pantalla real -mucho más ancha que la del
navegador con la que se venía probando- con flechas a mano marcando un
hueco vacío a la derecha de toda la sección "Periodontal Status". El
`max-width: 750px` de la corrección anterior estaba puesto sólo en
`.perio-tabs-cuerpo` (la grilla): en una pantalla angosta eso alcanza para
que todo se vea prolijo, pero en una ancha el selector "None/PD/CAL…" y
los tabs -que no tenían ningún techo- seguían estirándose al ancho
completo del panel mientras la grilla, ya achicada, quedaba corta: quedaba
un descalce entre filas de la MISMA tarjeta, no un problema de la grilla
en sí.

El techo se movió al panel entero (`.perio-inline-panel`, el `#perioInlinePanel`
que contiene el título, el selector de superposición, los tabs y la
grilla), así todo se achica junto y no hay ancho que no coincida con otro
dentro de la misma sección. Verificado con la ventana en 1800px: el
selector, los tabs y la grilla terminan los tres en el mismo borde
derecho.

**Las caries seguían viéndose negras en algunas caras (labial, mesial,
incisal, distal, lingual).** El `fill` sí daba rojo -se verificó de nuevo,
en las cinco superficies-, pero el `stroke` horneado en el SVG
(`stroke:#000`) no se había tocado: con el relleno a `opacity:0.45` -así
codifica la profundidad ICDAS, eso no se toca- un contorno negro sólido es
lo que más pesa a la vista, y de lejos la mancha se leía negra con apenas
un tinte rojo. Se agregó `stroke: #dc2626 !important` a la misma regla del
`fill`.

### El techo de 750px también sobraba: fill container real (2026-09-16, más tarde)

Julián pidió aplicarle "fill container" a la tabla, sin más. El
`max-width: 750px` del arreglo anterior evitaba el descalce entre filas
-eso estaba bien-, pero seguía siendo un techo inventado: en una pantalla
angosta la tabla quedaba más chica de lo necesario, y en una ancha dejaba
un hueco vacío al lado de la tarjeta (comparado con las demás pestañas,
que sí ocupan todo el ancho). Se sacó el `max-width` y se puso
`width: 100%` en `.perio-inline-panel` y en `.perio-tabs-cuerpo`: la tabla
ahora ocupa el ancho real que le da la pantalla de quien mira, ni más ni
menos, igual que el resto de la app. Las columnas siguen en `fr`
(`ajustarColumnas`), así que reparten ESE ancho -sea cual sea- en vez de
uno fijo calculado en otra pantalla.

Es un trade-off consciente: en una pantalla muy ancha el gráfico vuelve a
crecer -si el panel mide 1000px en vez de 750px, el gráfico crece con
él-, pero ya no hay ningún ancho inventado por esta sesión que no
coincida con el de al lado. Verificado en 700px (angosto) y 1800px
(ancho): panel, selector, tabs y grilla terminan los tres en el mismo
borde en ambos casos, y el ancho de la tabla coincide con el ancho real
del contenedor que le da la página (998px a 1800px de ventana, no 750).

### "Tooth information" pasa de paso del carrusel a ícono propio (2026-09-16)

Julián pidió sacar "Tooth information" de la lista de pasos del panel
flotante (Controls/Statuses/.../Diagnoses/Tooth information, que se recorre
con los chevrones) y ponerlo en un ícono circular propio -mismo
`BOTON_ICONO_REDONDO` que "Add condition" en Radiography- arriba a la
derecha del gráfico: al pasar el mouse adelanta el resumen en un hover
card (`ToothInfoTrigger.tsx`, con el `HoverCard` de shadcn -se instaló para
esto, `npx shadcn add hover-card`, con los mismos dos bugs de siempre del
CLI: file en `@/components/ui/` en vez de `src/`, e import de `cn` desde
`"cn"` en vez de `@/lib/utils`-), y al clickear lo abre entero en un
`ModalShell`.

`OdontogramEmbed.tsx` ya no mete el nodo `.tooth-info` en `pasos`: lo lee
aparte en su propio estado (`infoNodo`), con el mismo mecanismo -mismo
`releer()`, misma comparación para no re-renderizar de más-. El nodo real
de la librería sigue siendo la fuente (`ToothInfoPanel.tsx` no cambió), y
sigue **siempre** en `display:none` en CSS -antes sólo se mostraba con
`.controles-abiertos`, y las docenas de reglas de estilo que tenía para
cuando SÍ se mostraba inline quedaron sin efecto pero sin tocar, por si
algún día vuelve a mostrarse así-.

Verificado en vivo que "Tooth information" es un resumen del EXAMEN
entero, no de la pieza seleccionada -muestra "32 permanent teeth", una
tabla de arcadas y hallazgos agregados (Caries/Fillings/Root canal/
Diagnoses/...), y ese contenido no cambia según qué diente esté
`.active`, pero sí se actualiza solo al marcar una condición real (se
probó marcando una caries y viendo aparecer "Caries: 7 (L) – superficial"
en el resumen)-. Es el comportamiento de siempre de la librería, no algo
que haya cambiado esta sesión: antes se veía igual, sólo que como último
paso del carrusel en vez de acá.

De paso, un pedido corto sobre el mismo examen: el FAB "Tooth controls"
(el de los sliders, que abría el panel de controles) se sacó -quedaba
redundante-, y su función se sumó al "+" de "New procedure": clickearlo
abre el modal de New Procedure y de una vez deja `controlesAbiertos` en
`true`, así que al cerrar el modal (Cancel o Save) el panel del diente ya
está ahí, sin un segundo click.

### El ícono se muda a la fila de botones de la librería (2026-09-16)

El ícono de "Tooth information" quedó al lado de los tabs Odontogram/
Periodontal Status/Diagnoses -pisando "Diagnoses", que quedaba cortado
("Diagno…")-. Julián mandó una captura pidiendo sacarlo de ahí y ponerlo
alineado, del mismo tamaño, en la fila de "conditions" -los botones
propios de la librería a la derecha del título "Dental chart": vista
oclusal, cordales, hueso, pulpa, limpiar selección (`.chart-actions`, con
sus botones `btn btn-ghost btn-icon`, `min-width:44px` puesto por la
librería)-.

`OdontogramEmbed.tsx` ahora también relee `.chart-actions` (mismo
mecanismo que `infoNodo`, guardado en `accionesNodo`) y se lo pasa a
`ToothInfoTrigger`, que arma su botón con las mismas clases de la
librería en vez de copiarles el tamaño a mano.

**Bug real encontrado en el camino, ya solucionado**: la primera versión
portaba el botón adentro de `.chart-actions` con `createPortal`. Al
cambiar de tab (Odontogram → Periodontal Status) React tiraba, siempre,
un error sin capturar: `"Target container is not a DOM element"`. La
causa: `.chart-actions` es de la librería, que lo saca del DOM en el
mismo instante del cambio de tab -de forma síncrona-, mientras que el
`MutationObserver` que lo nota en React corre recién en el siguiente
tick; el portal llega a intentar reconciliar contra un contenedor que ya
no está.

Un chequeo de guardia (`contenedor instanceof Element` antes de
`createPortal`) NO alcanzó: el error seguía, y un log confirmó que el
componente ni siquiera se estaba re-renderizando con un valor viejo -la
falla es interna a cómo React limpia un portal al desmontarlo, no algo
que se pueda frenar filtrando el valor de la prop-.

La solución real, en `ToothInfoTrigger.tsx`: nada de `createPortal`. El
botón se renderiza normal, adentro del propio árbol de React (como
cualquier otro hijo de `OdontogramEmbed`), y un `useLayoutEffect` lo
MUEVE con `appendChild` directo a `.chart-actions` -React sigue el nodo
por su propia referencia, no le importa dónde vive en el DOM en cada
momento-. Al desmontar, ese mismo efecto lo devuelve a su padre
original ANTES de que React intente sacarlo: React borra sus nodos
buscándolos en el padre donde él los montó, así que si el nodo ya no
está ahí (porque lo moví) tira `NotFoundError: the node to be removed is
not a child of this node`. Tiene que ser `useLayoutEffect`, no
`useEffect`: la limpieza de un efecto pasivo corre DESPUÉS de que React
ya sacó sus nodos durante el commit -se probó, y ese timing tardío no
alcanza a devolver el nodo a tiempo-.

Verificado con 5 cambios de tab seguidos (Odontogram/Periodontal
Status/Diagnoses en cualquier orden) sin un solo error en consola, y con
el ícono re-enganchándose solo cada vez -un único botón vivo en todo
momento, nunca duplicado-.

**Bug hermano, sin arreglar todavía**: `PeriodontalTabs.tsx` tiene el
MISMO problema -porta con `createPortal` adentro de
`.perio-fullgrid-scroll`, que la librería también saca del DOM al
cambiar de tab-. Se reprodujo el mismo error saliendo de Periodontal
Status. Queda anotado como tarea aparte (mismo arreglo: cambiar el
`createPortal` por el patrón de mover un nodo ya renderizado con
`useLayoutEffect`), no se tocó en esta sesión por no ser parte del
pedido.

### Corrección: el ícono va en la barra de tabs, no en `.chart-actions` (2026-09-16)

Interpretación errónea de la sesión anterior: "alineado, del mismo
tamaño, en la fila de conditions" se leyó como "adentro de
`.chart-actions`". Julián mandó de nuevo la captura de referencia -el
ícono "i" redondo, solo, a la derecha de los tabs Odontogram/
Periodontal Status, en su propia línea- y aclaró: "no quiero que esté
en la misma fila" (la de vista oclusal/cordales/hueso/pulpa/limpiar
selección). El punto 1 de esa captura ("saca el boton de diagnostic")
tampoco se había hecho: pedía sacar el botón **"Diagnoses"**
(`#openCaseDiagnosesBtn`) directamente, no sólo separar el ícono de él.

Arreglo real:
- `#openCaseDiagnosesBtn` se oculta por CSS (`display:none` en
  `odontogram-theme.css`, scopeado a `.perio-launch-bar`) — Diagnoses
  ya no está en la UI.
- `ToothInfoTrigger` se porta ahora a `.perio-launch-bar` (la barra que
  contiene el toggle Odontogram/Periodontal Status), no a
  `.chart-actions`. Mismo mecanismo `useLayoutEffect` + `appendChild`
  de más arriba, mismo motivo (esa barra también se rearma al cambiar
  de tab). En `OdontogramEmbed.tsx` el estado se renombró
  `accionesNodo` → `barraNodo` para que el nombre no mienta.
- El botón dejó las clases de la librería (`btn btn-ghost btn-icon`) y
  volvió a `BOTON_ICONO_REDONDO` -el mismo estilo circular que "Add
  condition"-, con `ml-4 size-8` para separarlo del toggle y que entre
  en la altura de la barra (32px, la misma que tenían los tabs).

Verificado con el mismo test de 4 cambios de tab seguidos: cero errores
en consola, `.perio-launch-bar` conserva el ícono enganchado, y
`#openCaseDiagnosesBtn` queda en `display:none` en todo momento.

### "Tooth information" pasa de modal a panel debajo del chart, y punto rojo de notificación (2026-09-16)

Dos pedidos cortos de Julián sobre el mismo ícono:

1. Que clickearlo **no abra un modal** -tapaba el gráfico- sino que
   despliegue el panel **debajo del "Dental chart"**, como un acordeón
   más (en el mismo lugar donde ya aparecía el panel de Controls/
   Statuses/Tooth details/etc al elegir una pieza).
2. Un **punto rojo** sobre el ícono cuando hay algo cargado para ver,
   así el usuario no tiene que abrirlo "por las dudas".

**Cambio de estructura**: `ToothInfoTrigger` ya no guarda el estado
`abierto` ni dibuja el `ModalShell` -sólo dibuja el botón redondo (lo
que se porta a `.perio-launch-bar`)-. El estado (`infoAbierto`) y el
panel expandido ahora viven en `OdontogramEmbed`, justo después de
`<OdontogramShell>`, como una card más (mismo estilo que el panel de
controles): así el botón puede vivir adentro de la barra de tabs -que
se porta con `appendChild`- mientras el panel que abre vive en su lugar
natural del árbol, sin que un modal tenga que salir de ese mismo
`<span>` portado.

**Punto rojo**: se extrajo la lectura del resumen (`leerResumen`, en
`ToothInfoPanel.tsx`) a un hook exportado, `useResumenDental(nodo)`, que
usan tanto `ToothInfoPanel` (para pintar la ficha) como
`ToothInfoTrigger` (para decidir el punto). "Hay algo para ver" no es
sólo "algún renglón no vacío": se agregó `hayHallazgo(resumen)` porque
**"Periodontal status" es la excepción** -sano se lee "the periodontium
is healthy", un texto que no arranca con "no" y que el `sinDato` del
panel (pensado sólo para atenuar visualmente, no para esto) contaba
como si fuera un hallazgo real. Sin ese caso especial, el punto rojo
quedaba prendido SIEMPRE, incluso en un examen sano recién empezado -se
detectó probando en frío, con el examen mock sin tocar-. `hayHallazgo`
descarta ese renglón cuando el valor contiene "healthy".

Verificado marcando un aparato de ortodoncia real en una pieza (Ortho
appliance → Bracket): el punto aparece al instante y el renglón
"Orthodontics" pasa de gris a texto normal en el panel; sacando el
aparato, el punto se apaga. En el examen sano de base (sin tocar nada)
el punto no aparece.

### El panel también muestra el resumen de Periodontal Status (2026-09-16)

Julián mandó una captura de la card "Summary" (Avg PD, Avg CAL, BOP%,
Charted sites, Worst CAL, Max PD, Max furcation, PI%) pidiendo que sea
"lo que vas marcando en el periodontal" -el resumen en vivo del sondaje,
no un texto fijo-.

La librería ya la dibuja sola: es `.perio-summary-card` (título
"Summary" + `.perio-fullgrid-summary-item` con label/value,
`role="status"`), con los mismos textos -se encontraron las claves de
i18n `perio.summary.avgPd`, `.avgCal`, `.maxFurcation`, etc. en
`node_modules/react-advanced-odontogram`-. No hubo que calcular nada:
alcanzó con leerla igual que `.tooth-info`.

**Bug encontrado al cablearlo**: `.perio-summary-card` sólo existe en el
DOM mientras se ve la vista Periodontal Status -la librería la saca por
completo al volver a Odontogram, igual que hace con `.chart-actions` a
la inversa-. Pero **`.tooth-info` es al revés: sólo existe en
Odontogram, no en Periodontal Status** -esto no se había notado antes
porque nunca se probó el ícono estando parado en esa vista-. Como
`ToothInfoTrigger`/`OdontogramEmbed` exigían `infoNodo` (`.tooth-info`)
para dibujar el botón, **el ícono entero desaparecía en Periodontal
Status**, justo la vista donde el nuevo resumen es más útil.

Arreglo: `nodo` (`.tooth-info`) pasa a ser `HTMLElement | null` en
`ToothInfoTrigger`, `ToothInfoPanel` y `useResumenDental`; el botón se
dibuja si hay `infoNodo` **o** `perioNodo` (antes exigía sólo el
primero). `OdontogramEmbed` relee `.perio-summary-card` en el mismo
`releer()` que ya usaba para `.tooth-info`/`.perio-launch-bar`, guardado
en `perioNodo`.

`hayHallazgo` -el punto rojo- ahora también prende con `Charted sites`
> 0 en el resumen periodontal, no sólo con hallazgos del odontograma.
Un matiz conocido, no arreglado: como `.perio-summary-card` no existe
fuera de Periodontal Status, el punto por sondaje sólo se ve estando en
esa vista -si ya se cargaron sitios y se vuelve a Odontogram, el punto
se apaga hasta que algo en `.tooth-info` amerite prenderlo por su
cuenta-. Aceptable: no hay de dónde leer ese dato en Odontogram, la
librería no lo deja en el DOM.

Verificado cargando un "Buccal PD" real (5mm) en un sitio: el bloque
"Periodontal summary" del panel pasa de puros "–"/"0%" a "Avg PD 5",
"Charted sites 1", "Max PD 5" al instante, y el punto rojo del ícono
prende -estando en Periodontal Status-. Cero errores de consola.

### El panel pasa de inline a flotante fijo a la derecha (2026-09-16)

Con el resumen periodontal en vivo (arriba) surgió el caso de uso real:
Julián quiere ir cargando sitios en la grilla -que es larga, se scrollea
mucho- mientras compara contra el "Periodontal summary". Con el panel
inline de más arriba (debajo del "Dental chart") tenía que scrollear
hasta el final cada vez para verlo, lejos de la grilla que estaba
cargando.

Pasa a `position: fixed` -`top-20 right-4`, `max-h-[calc(100vh-6rem)]`
con su propio scroll-, así que queda anclado a la ventana y no a la
página: sigue a la vista mientras se scrollea la grilla, sin tapar nada
(no tiene fondo oscuro, la grilla sigue clickeable atrás) y sin
reservar espacio en el layout -al cerrarlo, todo vuelve exactamente a
como estaba-. Sigue sin ser modal, que es lo que Julián había pedido
explícitamente evitar en primer lugar: no atenúa el resto de la
pantalla ni bloquea interactuar con el gráfico.

Verificado: se scrolleó la grilla de Periodontal Status con el panel
abierto y quedó fijo en el mismo lugar de la pantalla; se cargó un sitio
con el panel abierto y el valor se actualizó ahí mismo sin cerrarlo; al
cerrar, la página quedó igual que antes de abrirlo. Cero errores de
consola.

### El flotante fijo tampoco sirvió: pasa a inline arriba de los tabs (2026-09-16)

El `position: fixed` de más arriba resultó ser justo lo que Julián NO
quería: "fijo del lado derecho **no flotante**, que no tape el
gráfico". Un fixed sigue siendo un overlay -sombra, se superpone a lo
que tenga debajo-, así que angostar el chart con una columna no alcanza
del todo: el panel corta contenido igual en pantallas más chicas. Y de
paso se encontró que `sticky` (probado como alternativa a `fixed` para
la misma columna) tampoco servía: se "despegaba" mucho antes de lo
esperado y quedaba clavado arriba de la ventana en vez de acompañar el
scroll -no se investigó la causa raíz porque el pedido cambió antes de
terminar de depurarlo-.

Julián lo resolvió con un pedido más simple y más preciso: que aparezca
**arriba de los tabs Maxillary/Mandibular**. Eso saca de encima toda la
necesidad de `fixed`/`sticky`: es contenido inline más, en su lugar
natural, entre la barra "Periodontal Status" (con "None/PD/CAL/
Recession/...") y los tabs de arcada -nunca se superpone a nada porque
no es un overlay, es parte del documento-.

El truco es DÓNDE insertarlo: `.perio-tabs-cabecera` -los botones
Maxillary/Mandibular- no es de la librería, es de `PeriodontalTabs.tsx`
(este mismo proyecto), que la arma con `createPortal` dentro de
`.perio-fullgrid-scroll` cada vez que se entra a Periodontal Status. Se
la lee igual que `.perio-summary-card`/`.tooth-info` (`releer()` en
`OdontogramEmbed`, guardada en `tabsPerioNodo`) y se le agregó un
componente nuevo, `PanelArribaDeTabs`, que mueve el panel real con
`insertBefore(panel, cabecera)` -mismo patrón de `useLayoutEffect` +
mover-el-nodo-y-devolverlo-al-desmontar que ya usa `ToothInfoTrigger`
para `.perio-launch-bar`, con el mismo motivo: no se puede `createPortal`
a ciegas porque la librería/`PeriodontalTabs` puede sacar
`.perio-tabs-cabecera` del DOM en cualquier cambio de vista.

En Odontogram no hay tabs Maxillary/Mandibular -`tabsPerioNodo` da
`null`-, así que ahí el panel vuelve a ser inline simple, debajo del
"Dental chart", como en la primera versión (antes del flotante).

Verificado: abrir el panel en Periodontal Status lo muestra pegado
arriba de "Maxillary | Mandibular", angostando en cero el gráfico de
abajo (nada se superpone, todo se ve completo). Cambiar de tab
(Odontogram ↔ Periodontal Status) varias veces seguidas con el panel
abierto y cerrado en distintos momentos: cero errores de consola, el
panel reaparece en el lugar correcto cada vez.


## Treatment Plan: caso más liviano (2026-09-30)

A pedido de Julian, dentro de un caso (Periodontists Recommended y los demas):

1. **Sin New Case Group ni New Alternative Case en el caso.** Siguen en
   Unassigned, que es donde se arman los casos.
2. **El consentimiento es una sola fila**: icono del documento en el color del
   estado, titulo, pill, y las dos firmas -Patient y Provider- en la misma linea,
   con History y el kebab al final. Medido: 50px de alto contra ~145 antes. La
   linea "1 of 2 signatures pending" pasa a texto para lector de pantalla: las
   firmas ya lo dicen.
3. **Con la card angosta se esconden los nombres de los firmantes** (container
   query a 1024px): quedan rol y estado. Medido: la fila pide 1068px con
   nombres; a 1440 la card mide 1088 y entra, a 1280 mide 928 y se partia.
4. **La card del consentimiento ya no recorta**: sin `overflow-hidden`, el menu
   del kebab se sale del bloque en vez de quedar cortado.
5. **Columna Consent en las tablas del caso**, antes de Actions: icono y palabra
   en el color del estado -Signed verde, Pending ambar, Not sent gris, Expired
   rojo-. Palabra y no solo icono, para que se lea sin pasar el mouse. No va en
   Unassigned: un procedimiento suelto no tiene consentimiento.


### Segunda vuelta: el caso se puede plegar (2026-09-30)

- **El caso se pliega** con un chevron al final del encabezado -el mismo gesto que
  Pending Decision en el rail-. Plegado queda una franja de 77px con el nombre,
  el estado y el total; las visitas siguen a la vista. Abierto mide 243px, contra
  348 antes de estos ajustes.
- **Una sola linea de campos: Treatment Case Category (240px) - Additional
  Discussion Notes - Total Amount**, en ese orden. El total va al final y con la
  misma altura que el select (36px); las notas pasan de 3 a 2 filas para que la
  linea no sea mas alta de lo necesario.
- **La categoria usa el `SelectField` de la app**, el mismo de los modales. Era un
  `<select>` nativo con la flecha pegada al borde.
- **Plegado, el total conserva su caja** (fondo `dash-count-bg`, "Total Amount:
  231.12") en el encabezado, junto al estado: es la misma caja abierta y plegada.
- **Preview sube al encabezado** como icono, junto al lapiz, con tooltip. Antes
  era un link de texto debajo del select.


## DentAssmt: Add Procedure / Add Condition en un drawer (2026-10-03)

A pedido de Julian, siguiendo la organizacion del Figma UX-UI 2.0 (1669:87207
el drawer, 1669:87208 los tres pasos) con el design system de la app:

1. **Drawer a la derecha** (`components/ui/drawer.tsx`) en vez de modal: el
   chart queda a la vista mientras se carga. Es la excepcion pedida a la regla
   de no usar drawers en red-clone.
2. **"Add Document" pasa a "Add Condition".** Los dos botones abren el mismo
   drawer: Add Procedure arranca en *Planned* y se titula New Procedure; Add
   Condition arranca en *Existing* (algo que el paciente ya tiene hecho) y se
   titula New Condition.
3. **Los pasos tienen nombre**: el indicador dice Procedure, Surfaces y Link to
   finding en vez de "Step" (`StepIndicator` con `labels`). Al completar un
   paso la insignia y la regla hacia el siguiente quedan en **verde** (antes la
   regla quedaba azul). La animacion: el tilde entra con un rebote corto y un
   anillo que se abre (`paso-check`, `paso-anillo`), y despues la regla se
   llena hacia el paso siguiente. Con *reduce motion* no se anima (Julian,
   2026-10-05).
4. **Procedure**: la busqueda tiene pestañas *Existing* / *Planned* con su
   cantidad. Existing muestra solo lo que queda en la boca (restauraciones y
   endodoncias); el estado se guarda con el procedimiento (Existing queda como
   Externally Treated, Planned como Active).
5. **Surfaces** es opcional: no todo procedimiento va en una superficie.
6. **Link to finding** lista los hallazgos del examen (no los descartados):
   cada card dice el nombre del hallazgo y, si tiene, sus superficies
   ("Localized periodontal pocketing - B, MB") y debajo la zona. El estado va
   en el color del estado, igual que en la card de Findings: *In Treatment* en
   azul, *Monitoring* en ambar. Antes era verde o rojo y nada mas (Julian,
   2026-10-05).
7. **Botones arriba a la izquierda del chart**, en la fila de Odontogram /
   Periodontal Status, que ahi esta libre: Add Procedure, Add Condition y View
   Problem List. Abajo quedaban fuera de la pantalla (Julian: "ahi abajo no se
   ven"). Medido: centrados con esa fila a 1440, 1280 y 1024. Con menos de
   1280 queda solo el icono, con su tooltip; en el celular van en su fila.
8. **View Problem List abre la tabla del overview flotando** (`ProblemList` en
   un Popover) sobre el chart, sin cambiar de vista. Se cierra con Escape o
   tocando afuera.

### La busqueda de procedure, como en la app real (red.dev, 2026-10-03)

Mirado en red.dev sin guardar nada (New Procedure y New Condition, abiertos y
cancelados). Lo que se trajo al paso Procedure del drawer:

- Placeholder **"Search by code or description"**.
- **Las 14 categorias del catalogo** (Adjunctive service, Cosmetic & aesthetic
  services, Diagnostic services, Endodontic services, Implant services,
  Maxillofacial prosthetics, Oral and maxillofacial surgery, Orthodontic
  services, Periodontal services, Preventive services, Prosthodontics fixed y
  removable, Restorative services). En la app real son una columna a la
  izquierda de un modal ancho; en un drawer de 440px van en un select
  "Category". La app real escribe "Adjuntive service"; aca va bien escrito.
- **El embudo filtra por area de tratamiento** con switches: Show all
  treatment, Arch, Mouth, Quadrant, Surface, Tooth. Con filtros activos el
  embudo se pone azul y muestra cuantos hay.
- **Cada procedimiento muestra su area** en un chip debajo de la descripcion,
  como los resultados de la busqueda real.
- **Codigos y descripciones reales** (D0120 Periodic oral evaluation -
  established patient, D2740 Crown - porcelain/ceramic, D4341 scaling and root
  planing...). D3310 decia "Treatment of Root Canal Obstruction", que es otro
  codigo: ahora dice Endodontic therapy, anterior tooth.

Lo que la app real hace distinto y no se trajo: New Procedure es un modal
centrado (se pidio drawer) y al pasar de paso avisa con un "Validation warning"
si el area elegida no coincide con la que pide el procedimiento. New Condition
es un flujo aparte, una busqueda de condiciones filtrada por el area elegida;
aca Add Condition abre el mismo drawer en Existing, como se pidio.


### DentAssmt: botonera de la app real y sin tabla de controles (2026-10-03)

A pedido de Julian:

1. **Sin la tabla de controles.** Add Procedure ya no abre el panel "Controls"
   (1 of 8) debajo del chart; la seleccion de piezas pasa a la botonera.
2. **La botonera de la app real arriba del chart** (`dental/BotoneraDientes.tsx`):
   Permanent / Primary, Upper arch, Lower arch, Q1-Q4, All, Clear y las flechas
   para ir a la pieza anterior o siguiente. Maneja la seleccion de la libreria:
   sus botones por id (`#btnSelectAll`, `#btnSelectUpper`, `#btnSelectLower`) y,
   para los cuadrantes y las flechas, clic con CMD/CTRL sobre cada pieza
   (`.tooth-tile[data-tooth]`, que viene en FDI; la pantalla numera en
   Universal). Verificado: Q1 elige 1-8, Q2 9-16, Q3 17-24, Q4 25-32; las
   arcadas 1-16 y 17-32; All las 32; las flechas avanzan de a una.
   - **Primary** usa `applyPrimaryDentition()` de la libreria (piezas A-J).
     La libreria no tiene "volver a permanente": **Permanent** vuelve con
     `resetMouth()`, que tambien borra lo marcado, asi que pide confirmacion.
   - Con poco ancho la botonera baja a dos lineas, como en la app real.
3. **Las acciones del examen como Exit clinical Mode**: solo el icono y, al
   pasar el mouse o con el foco, se abren con su texto (mismas clases,
   `BOTON_EXPANDIBLE` y `ETIQUETA_EXPANDIBLE` en `lib/estilos.ts`, que ahora
   comparten con la barra de Clinical Mode). Van a la izquierda de la barra de
   Odontogram / Periodontal Status, metidas en la barra de la libreria con el
   mismo truco que el boton de Tooth information (`EnBarra` en
   OdontogramEmbed): siguen ahi al cambiar de pestaña.

4. **Cambiadas de lugar** (Julian): las tres acciones del examen van arriba, en
   la fila propia del lienzo, y la botonera de seleccion va a la izquierda de
   la barra de Odontogram / Periodontal Status (`accionesBarra` de
   OdontogramEmbed). Ahi va en version compacta -Upper / Lower, cuadrantes sin
   icono, Clear solo con el icono- para compartir la fila con las pestañas:
   medido, a 1440 entra todo en una fila; con menos ancho la barra baja a dos
   lineas (`flex-wrap` en `.perio-launch-bar`) y las pestañas quedan a la
   derecha.

5. **La botonera como controles segmentados** (Julian pidio algo mas lindo de
   usar): cada grupo es una sola pieza con los botones unidos -[Permanent |
   Primary], [All | Upper | Lower], [Q1 | Q2 | Q3 | Q4], [← | →] y Clear-, asi
   se lee de un vistazo que va con que y ocupa menos. All paso al grupo de las
   arcadas: boca entera, arriba, abajo.
   - **Lo elegido queda en azul** (arcada, cuadrante o todas) hasta que la
     seleccion cambia: Clear, las flechas o un clic sobre una pieza del chart.
   - **Siempre en una fila**: debajo de 1400px Permanent / Primary quedan solo
     con el icono (con su tooltip) y Upper / Lower sin icono. Medido a 1440 y
     1280: la barra mide 40px, una sola linea con las pestañas. Se usa
     `max-[1400px]:hidden` y no `hidden …:inline` porque la libreria del
     odontograma pisa la clase `.hidden`.

6. **Editar un finding tambien va en el drawer** (`dental/EditFindingDrawer.tsx`,
   antes `EditProcedureModal`): el finding entero arriba (estado, fecha, zona,
   condicion y descriptores, con la misma card del panel), debajo lo que se
   edita -Provider, Surfaces si es una pieza, Notes- y los procedimientos
   vinculados. Save y Cancel fijos al pie, como New Procedure.


## Todos los examenes con Findings y las acciones (2026-10-03)

A pedido de Julian:

1. **Las acciones vuelven a ser blancas** (borde y sombra, como antes) y
   mantienen la animacion de Exit clinical Mode: al pasar el mouse se abren
   con su texto.
2. **Se repiten en todos los examenes** (Ros, BMI, Vitals, Physical, ATM/O-F,
   Intra Oral, Extra Oral, DentAssmt, Periodontal, Radiography) con
   `ExamLayout`: arriba del contenido Add Procedure, Add Condition y View
   Problem List, y a la izquierda el panel de **Findings** con Review exam.
   - **Vitals** lleva las acciones y no Findings, como se pidio.
   - **Radiography** lleva las acciones; sus findings ya viven en el visor de
     cada placa, asi que no se duplica el panel.
   - Los registros (Treatment Plan, Lab Order...) no cambian.
3. **Los findings son del paciente**: `ExamFindingsProvider` (en ClinicalMode)
   los guarda mientras se cambia de examen. Verificado: una nota editada en
   Physical aparece en Ros.
4. DentAssmt queda solo con su chart; el panel, las acciones y los drawers
   (New Procedure, Edit Finding, confirmaciones, Review exam) son los de
   `ExamLayout`.
5. **Radiography**: sin los botones flotantes de abajo (Add image y Table
   view). El buscador va en la misma fila que las acciones del examen, a la
   derecha (`extra` de `ExamLayout`), y al lado **Add image**, que es el unico
   camino a la carga de placas. La grilla usa todo el ancho (sin el margen que
   les dejaba a los flotantes). El visor y la carga tambien llevan las
   acciones arriba.
6. **Vitals**: sin los tres botones del costado (Add vital, New document,
   Table view); quedan las acciones comunes arriba y el contenido usa todo el
   ancho.
7. **Tooltips en las acciones** (2026-10-05). No repiten el nombre, que ya se
   lee al abrirse el boton: dicen que hace cada una ("Chart a planned
   procedure", "Chart a condition or work the patient already has", "Open the
   patient's problem list"). Abajo del boton, con 400 ms de espera para no
   saltar mientras se abre la etiqueta.

## DentAssmt estaba lento (2026-10-05)

Julian: "esta como medio lento los botones de add procedure". Medido con la
build de produccion, no a ojo:

1. **Un bucle que no paraba.** `CarasLinguales` mira los cambios de `class`
   en el chart para copiar la seleccion a las caras linguales, pero veia
   tambien los que hacia ella misma (`classList.add` de una clase que ya esta
   igual cuenta como mutacion). Cada copia disparaba otra: en reposo, ~2000
   mutaciones cada 2 s, las 12 piezas recopiadas en cada frame, y los demas
   observers del chart (`OdontogramEmbed`, `PeriodontalTabs`,
   `PerioPdArrastre`) corriendo detras. La pantalla iba a **28 fps**. Ahora
   descarta sus propias mutaciones (`takeRecords`) e ignora las de las celdas
   copiadas: **0 mutaciones en reposo, 61 fps**. La seleccion se sigue
   copiando (Q1 marca sus caras; Clear las limpia).
2. **Abrir el drawer recalculaba toda la pagina.** Radix bloquea el scroll y
   define `--removed-body-scroll-bar-size` en `:root`; una variable heredable
   ahi obliga a recalcular los estilos de cada elemento, y el odontograma
   tiene ~27.000. Registrada sin herencia (`@property` en `index.css`; nada
   nuestro la usa): la tarea al abrir pasa de **~90 ms a ~43 ms**. En los
   examenes sin chart ya abria en ~20 ms.
3. **La etiqueta de los botones** se abre y se cierra en 150 ms (antes 200)
   y su tope pasa de 160 a 128 px: con tanto aire sobre la etiqueta mas larga
   (111 px), al cerrarse tardaba en arrancar. Vale tambien para Exit clinical
   Mode y Overwiev, que comparten la constante.

## Treatment Plan por fecha, menu Exams y Surfaces condicional (2026-10-05)

Pedido de Julian con captura de la app real (red.dev, Clinical Mode >
Treatment Plan).

1. **Los planes se agrupan por fecha**, no por Pending Decision / Acepted /
   Discarted (revisado en red.dev). A la izquierda, **Unassigned Items** y
   debajo una fila por fecha de creacion (DD/MM/YYYY, la mas nueva arriba)
   con el estado del grupo en una pastilla (PLANNING, PENDING, PRESENTED,
   WAITING FOR CONSENT, ACCEPTED, DISCARDED) y un chevron. La fecha se
   despliega con sus casos (las alternativas), unidos por la linea del arbol:
   marcador naranja, nombre, "Update: fecha" y un punto con el color del
   estado del caso; el elegido queda en azul. Cada fecha se abre y se cierra
   sola, tambien la del caso abierto (antes quedaba forzada abierta y, al
   elegir un caso de otra fecha, la anterior se cerraba sola). El estado del grupo es el de
   sus casos vivos, o Discarded si se descartaron todos. Se suma **Waiting
   for consent** (como en la app real): Accept Case lo deja ahi, esperando
   las firmas.
2. **Que se ve segun el estado**: lo que no corresponde **se oculta**, ya no
   queda deshabilitado con tooltip.
   - *Planning*: lapiz (renombrar), ojo, **New Alternative Case** (boton azul
     chico, `Button size="sm"`), Move to,
     categoria como combo, y las visitas se editan: cada procedimiento se
     arrastra a otra visita o a **"Drag procedure here to create new visit"**,
     que arma una visita nueva (las vacias se van y se renumeran). New
     Alternative Case crea una copia en Planning con la misma fecha y la abre.
   - *Pending*: solo el ojo, para ver el plan antes de presentarlo (Finish
     Planning ya dice que deja de ser editable).
   - *Presented y siguientes*: sin Move to, ojo ni lapiz; la categoria queda
     como texto y las filas sin menu de quitar.
3. **La barra, como en red.dev**: en los examenes, el boton **Exams ›**
   queda marcado (fondo azul claro) y despliega los registros: Treatment
   Plan, Treatment, Patient Summary, Lab Order, Prescription y Referral. Al
   elegir uno, las pestanas pasan a ser los registros y **Exams** queda como
   boton comun que vuelve al ultimo examen abierto.
4. **Surfaces solo cuando hace falta**: el paso aparece cuando el
   procedimiento es de diente + superficie (D2140, D2330) y se eligio
   cargarlo en superficie. El boton Surface de la fila solo esta en esos
   procedimientos. Sin superficie el drawer tiene dos pasos, Procedure y Link
   to finding. Con el paso, Next Step pide al menos una superficie.

## Iconos y estados del design system 2.0 (2026-10-05)

Figma *Design system · 2.0* (QZThiRTqdCgD1H6fv3k5zf):

1. **Iconos de procedimiento** (535:2307, 535:2822): diente, boca y arcada
   en blanco sobre un cuadrado de 23 px con el color del estado
   (`src/assets/procedure-icons/`, `ScopeIcon`, `CajaIcono`). Figma repite
   la boca en dos lugares: aca va en Quadrant. No hay icono de superficie:
   Surface sigue con la grilla.
2. **Filas con estados** (`ProcedureRow`, `ConditionRow`): default,
   selected (borde azul), inactive (gris azulado, `input-inactive`), error
   (borde y codigo rojos, fondo `dash-bad-bg`) y disabled (apagada, no se
   elige). El drawer de New Procedure usa default y selected; la lista de
   diagnosticos (oculta por ahora) usa `ConditionRow`.
3. **Badges CC / TR del header** (254:2930, `ClinicalBadge`): CC es Chief
   Complaint y TR **Triage** (asi en Figma y en el panel). Tilde (`ok`) o
   cruz (`no`), en active (lleno), inactive (suave) y disabled (gris, sin
   dato). El header los lee de `ESTADO_CLINICO`; hoy los dos en active con
   tilde. Tamano `md` en el header (el de Figma, 22 px, hace ilegible el
   tilde).
4. Tokens nuevos en `index.css`: `input-inactive`, `input-inactive-bg`,
   `status-ok`, `status-ok-muted`, `status-ok-strong`, `status-bad-muted`,
   `status-bad-strong`.

## Treatment Plan: menu, turnos, seleccion y acceso limitado (2026-10-05)

Revisado en red.dev (casos en Planning, Waiting for consent, Accepted y
Discarded):

1. **Encabezado del caso**, en el orden de la app real: New Alternative Case
   (azul chico), lapiz, ojo, Move to; despues el menu y el pliegue.
2. **El menu (los tres puntos) tiene dos secciones**, "Actions Case" y
   "Actions Treatment", como en red.dev; lo que borra o cierra va en rojo y,
   sin acciones de caso, dice *No case actions available*:
   - Planning: Delete | Finish Planning, Expire, Cancel (red.dev dice
     Present: aca primero se termina de planear).
   - Pending: — | Present, Expire, Cancel.
   - Presented: — | Accept, Discard, Expire, Cancel (no existe en red.dev).
   - Waiting for consent: — | Expire, Cancel.
   - Accepted: — | Generate Consent, Expire, Cancel.
   - Discarded: — | Generate Consent.
   Expire y Cancel confirman y dejan el caso en Discarded.
3. **Turno de la visita**: afuera de la tabla de cada visita, arriba a la
   derecha (la visita conserva su barra azul; Julian: "era solo poner el
   boton por fuera de esa tabla"). Sin turno dice
   **No appointment** y, al tocarlo, avisa "No active appointment. There is no
   active appointment in the current encounter." (el toast de red.dev). Con
   turno muestra fecha y hora y abre el detalle (fecha, hora, provider).
4. **Las filas de las visitas se marcan** en todos los estados, con la
   casilla de cada fila y la de toda la visita (marca solo las suyas). La
   barra dice cuantas y que hacer: Move to y Remove en Planning, Complete en
   Accepted y Waiting for consent.
5. **Acceso limitado**: un caso de otra ubicacion (`sinPermiso`) lleva el
   aviso "Limited access to this treatment case" con el estilo de avisos del
   design system (`ui/alert`, tono warning) y no se edita. `Alert` es el
   bloque Alert del constructor hecho componente; el constructor lee sus
   tonos de ahi.

## Tooltips, pasos del drawer y puntos del arbol (2026-10-05)

1. **Cada icono tiene tooltip** que dice que es: los alcances del buscador
   (Tooth, Surface, Quadrant, Arch), el diente de la condicion, el alcance
   elegido en Surfaces y las acciones de cada procedimiento en las visitas
   (More actions, Complete procedure, Imaging, Link to finding). red.dev se
   colgo al abrir los examenes, asi que los nombres son los de los alcances
   del buscador.
2. **Los pasos del drawer dependen de lo elegido**: Surfaces solo si el
   procedimiento lleva superficie (area Surface; al elegirlo queda en
   superficie), y Link to finding solo con Planned: lo ya hecho (Existing)
   no resuelve un hallazgo. Existing sin superficie es un solo paso: no se
   muestran pasos y el boton es Save.
3. **El punto de estado de cada caso** va al inicio, sobre la linea del
   arbol, con su tooltip.
4. **El menu de Informed Consent** usa el mismo diseno que el del caso
   (`DropdownMenu` con secciones con titulo e icono en cada item):
   *Signatures* (Sign as patient / provider, o "All signatures collected") y
   *Document* (Open document, Send to patient again, Replace document,
   Download PDF).

## Treatment: workflows, y CC / TR segun el workflow (2026-10-05)

Figma 9fYLxX9h 4540:26288 "Treatment — Section (Workflow Detail & Clinical
Note Confirmation)" para el diseno; red.dev (paciente Aaa Test Aaa, pestana
Treatment) para la logica.

1. **Regla de CC y TR** (la confirmo Julian): cada badge dice si el paciente
   completo su workflow en Treatment. CC = Chief Complaint, TR = Triage.
   Completo: verde con tilde (`ok` / `active`). Sin completar: rojo suave con
   cruz (`no` / `inactive`), como en red.dev, donde se ven en blanco con texto
   rojo y el icono de clipboard tachado. En red.dev, mientras carga, los dos
   van en gris con spinner; aca no hay carga.
2. **Al abrir CC o TR**: si esta completo, las respuestas por paso y la hora
   en que se completo; si no, "The patient has not answered the chief
   complaint / triage questions yet." (texto de red.dev, que lo muestra en un
   panel lateral; aca va en el desplegable de la barra) con el atajo **Answer
   in Treatment**, que abre Treatment con ese workflow.
3. **Treatment** (`TreatmentPanel`): a la izquierda el workflow elegido
   (codigo en azul y "Published vN", como red.dev), buscador de secciones y
   los pasos plegables con ojo para ocultar y "Show hidden". Se abre un paso
   a la vez. Las preguntas son chips (una o varias opciones, Yes / No) o
   texto. Una opcion puede colgar preguntas hijas, con el conector del arbol
   del Figma. Pie: **Generate Narrative** (abre el editor de narrativa, ver
   abajo) y **Save Step**, que guarda el paso abierto y se habilita cuando lo
   obligatorio esta contestado. A la derecha: Workflows (tarjetas con
   categoria y fecha; la elegida en azul; filtro por categoria y por codigo),
   Progress del workflow elegido (pasos guardados en verde con tilde) y
   Treatment plans.
4. **Workflows del mock**: Chief Complaint (Reason for Visit, Current Dental
   Problems (HPI)), Triage, Social History, Family History, Dental and Oral
   Health History y Prophylaxis (los seis pasos del Figma). Las preguntas de
   Triage y de Reason for Visit son las de red.dev; las demas son mock. Arranca
   con Chief Complaint completo y Triage sin contestar, para que se vean los
   dos estados. El progreso vive en `WorkflowsProvider` (pantalla de Clinical
   Mode) y lo leen Treatment y el header.
5. **Clinical Note** (4540:27072): al elegir *End encounter* en el menu del
   encuentro, el aviso "The clinical encounter has been completed" con
   *Remind me later* y *Review and sign*.

## Tabla del Overview: Problem List y Procedures (2026-10-05)

Como en red.dev:

1. **Dos pestanas** (`Tabs`): *Problem List* y *Procedures*. A la derecha,
   el filtro de estado (desplegable de una opcion) y el buscador.
2. **Problem List**: Date, Location, Tooth, Surface, Condition, Exam,
   Provider, Note, Status. Filtro por defecto **Active**; opciones: Active,
   Clinic declined, Discarded, Externally treated, In treatment, Monitoring,
   No treatment needed, Patient declined, Referred, Treated (sin "All", igual
   que red.dev).
3. **Procedures**: Date, Location, Tooth, Surface, Procedure (codigo y
   descripcion), Provider, Note, Status. Filtro por defecto **All**; opciones:
   Completed, Discarded, Discontinued, In progress, Planned, Referred.
4. **Celdas**: la pieza en una cajita gris (vacia si no es de un diente); la
   nota es el icono violeta con el texto en tooltip, o un guion; el estado en
   mayusculas.
5. **Menu de cada fila** ("Actions"): un problema activo tiene Edit, Start
   Monitoring, Start Treatment, Mark As Treated, Mark As Externally Treated,
   y en rojo Mark As No Treat. Needed, Mark As Patient Declined, Mark As
   Clinic Declined, Discard; despues Delete. Un procedimiento In progress:
   Edit, Discontinue, Rollback, Delete; uno Discarded: Edit, Rollback,
   Delete. Esos tres menus se vieron en red.dev; los de los demas estados son
   inferidos (lo abierto ofrece lo que falta, lo cerrado Rollback). Cada
   cambio avisa con Undo.
6. Usa la tabla estandar (`DataTable`): 5 filas por pagina con selector
   (Show: 5 / 10 / 20) y "Showing X to Y of N results". El menu de fila
   (`RowActionsMenu`) ahora crece hasta 280 px para que "Mark As Externally
   Treated" no se parta; las demas tablas siguen en 190.

## Narrativa, filtros y cards de Treatment Plan (2026-10-05)

1. **Narrativa con el flujo de red.dev** (`NarrativeEditor`): Generate
   Narrative abre el **AI Narrative Editor** (icono violeta, "CODIGO -
   PUBLISHED Vn"). Al abrirse genera el borrador con lo contestado en los
   pasos **guardados** (skeleton mientras genera) y lo deja guardado como
   *Original Clinical Draft*. Sin pasos guardados, el editor queda vacio y
   avisa "no answered questions to summarize" (en red.dev: "Failed to
   regenerate narrative · No answered questions to summarize"). Barra de
   formato: Bold, Title, Subtitle, Text, List. Editar pasa a *Unsaved
   changes* y habilita **Apply Changes** (deshabilitado con el borrador
   original, como red.dev). Cerrar con cambios sin aplicar pide confirmacion;
   **Regenerate** tambien, si pisa una version editada. La narrativa guardada
   se ve resumida arriba de los pasos (Open vuelve al editor) y el boton pasa a
   *Edit Narrative*. El borrador se arma con plantilla, sin IA real.
2. **Filtro de Workflows**: encabezado con *Clear all*, tipos con icono y
   cuantos workflows hay de cada uno (el que no tiene ninguno queda
   deshabilitado), busqueda por codigo o descripcion (Enter aplica), y al pie
   cuantos quedarian antes de aplicar. Lo aplicado se ve en chips debajo del
   titulo, cada uno con su X, y *Clear*; sin resultados, *Clear filters*.
3. **Filtro de estado de la tabla**: el punto del color de cada estado (el
   mismo de su pill) y cuantas filas tiene cada uno, en el boton y en el menu.
4. **Cards de Treatment Plan del Overview**, con la estructura de red.dev:
   iniciales y profesional, nombre del caso con su estado (los colores del
   rail de Treatment Plan), grupo y cantidad de procedimientos, Total amount y
   Created on en cajas grises con icono, y Treatment progress con el
   porcentaje, "x of y completed" y la barra. Salen de los casos del paciente
   (los descartados no), no de cuatro copias de "periodontists Alternative".
   Toda la card abre ese caso en Treatment Plan; *All treatment* abre la
   lista. El icono de documento sigue afuera, como pidio Julian. Endodontic
   Treatment trae la primera visita completa, para que se vea avance.

## Card Treatment plans: dos propuestas más, y los pasos de New Procedure (2026-10-06)

- Julián pidió algo distinto para la card *Treatment plans* del workflow sin perder el detalle de la A. Quedan tres
  opciones en `TreatmentPlansCard` (`variante`): **A · tarjetas** (la publicada, la que se ve en la app), **B ·
  progreso** (cada plan en su caja con estado, barra de avance y monto; la pieza encabeza cada procedimiento) y **C ·
  recorrido** (un plan a la vez con flechas, avance en tramos y los procedimientos en línea de tiempo por visita). Las
  tres muestran estado, código, nombre, pieza, superficie, proveedor y el menú. Pendiente: que Julián elija. Design
  system: *Components / Clinical / Treatment plans card*.
- **New Procedure** conserva los nombres de sus pasos (Procedure, Surfaces, Link to finding) con `stepLabels`; los
  demás drawers dicen "Step". El rótulo ya no ocupa ancho, así la línea entre círculos es igual en todos.
- **New Alternative Case** pasa al tamaño normal del botón (36px), como New Case Group y los íconos de al lado.

## Cards con sombra, sin borde (2026-10-06)

Julián pidió que en toda la app las cards generales lleven la sombra de los paneles del Dashboard en vez de stroke.
En Clinical Mode: el Overview (Treatment Plan, odontograma, Problem List), Treatment (el workflow, Workflows, Progress y Treatment plans), Treatment Plan (la lista de planes y el caso), la columna de los exámenes, Vitals, Radiography y el bloque de consentimiento. Las cards de adentro siguen con borde fino y sombra suave (`InnerCard`). Ver *Elements / Cards*.

## Card Treatment plans: queda la A (2026-10-06)

Julián eligió la **A** (las tarjetas, la que ya estaba publicada). B y C se sacaron del código junto con la prop
`variante`; la página *Components / Clinical / Treatment plans card* documenta sólo la A, con la decisión.

## Treatment Plan antes de aceptar, Link to diagnosis y los nombres de los pasos (2026-10-06)

- **Sin consentimiento ni turno antes de aceptar:** en Planning, Pending y Presented no se muestran el bloque de
  consentimiento, la columna Consent de los procedimientos ni el turno de cada visita (`SIN_CONSENTIMIENTO_NI_TURNO` en
  TreatmentPlanSection). Julián nombró Planning y Presented; Pending queda entre los dos, así que va igual.
- **New Procedure, Link to diagnosis:** para Planned, después de Link to finding, un paso más con los diagnósticos de
  los hallazgos del examen **por código ICD-10 y superficie** (`LinkedDiagnosisCard`), sin estado ni fecha; se guardan
  como "K05.31 · B, MB". Los códigos salen de `CODIGO_DIAGNOSTICO` (data.ts). Se fue la pestaña oculta "Diagnostics".
- **Surfaces** depende del procedimiento elegido (lleva superficie o no), tanto en Planned como en Existing.
- **Los pasos dicen su nombre** en todos los drawers (Procedure, Surfaces, Link to finding, Link to diagnosis…), no
  "Step": así se sabe qué se está haciendo.

## Detalle desplegable en Problem List y Procedures (2026-10-08)

Pedido de Julián con un prototipo HTML (*Compact clinical details*): que cada fila de la tabla del Overview muestre lo
que cuelga del registro, reusando el desplegable del Ledger.

1. **El desplegable es el del Ledger** (`rowDetail` de `DataTable`): chevron al inicio, clic en la fila, *Collapse all /
   Expand all* desde que hay una abierta, y el detalle con fondo gris claro debajo. Vale en el Overview y en el flotante
   de *View Problem List* de los exámenes.
2. **Bloques** (`RecordDetail.tsx`, cards adentro de un panel), en 3 columnas, 2 o 1 según el ancho **de la tabla**
   (container query, no media query: el flotante del examen es más angosto que la pantalla). Arriba, el nombre completo
   y la pieza / superficie: la celda de la fila corta los nombres largos.
   - *Procedimiento:* **Treatment** (estado del grupo, el caso con su estado, la visita del procedimiento con su turno,
     las otras visitas y los casos históricos plegados), **Lab order** + **Referral** en un mismo bloque, **Findings /
     diagnoses** (el hallazgo y su diagnóstico ICD-10 + superficie, como Link to diagnosis) y **Procedure consent** a lo
     ancho.
   - *Problema:* **Procedures** que lo resuelven, **Treatment** (sólo el caso, sin visitas), **Lab order** + **Referral**
     con el procedimiento relacionado y **Source exam** a lo ancho.
   - Lo que no entra en el resumen va detrás de "N more…"; un bloque vacío queda y dice qué no hay ("No lab orders
     linked."), así el detalle tiene siempre la misma forma.
3. **Se reusa lo que ya había**: el turno de la visita es `CitaVisita` de Treatment Plan ("No appointment" avisa igual),
   el consentimiento es `EstadoConsentimiento` de sus tablas, y las pills son las de cada pantalla (casos como el rail,
   órdenes como Lab Order, la tabla como la tabla). **Antes de aceptar el caso** (Planning, Pending, Presented) no hay
   turno ni consentimiento, la misma regla que Treatment Plan.
4. **Los links llevan a donde se trabaja**, en vez del diálogo de "preview" del prototipo: el caso y el consentimiento a
   Treatment Plan con ese caso abierto, la orden a Lab Order, la derivación a Referral, el examen de origen a su pestaña.
   Un hallazgo o un procedimiento cambia a la otra pestaña, ajusta el filtro para que se vea y abre esa fila
   (`defaultExpanded` de DataTable, que abre en la página de la fila). Desde el flotante de un examen, el flotante se
   cierra al navegar. La navegación la provee ClinicalMode (`NavegacionClinica`); sin provider, el link avisa adónde iría.
5. **View full record** abre un drawer de sólo lectura (Pop ups = drawer): los datos de la fila de a dos y una sección
   por bloque, sin nada plegado. Pie: Close y Edit, que avisa como Edit del menú de la fila.
6. **Datos** (`VINCULOS_PROCEDIMIENTO` y `DERIVACIONES_PROBLEMA` en `data/clinical-mode.ts`): cada procedimiento apunta
   a un caso de `CASOS` y al procedimiento del caso (de ahí salen visita, turno y consentimiento), a sus hallazgos, órdenes
   y derivaciones. Los problemas toman lo de sus procedimientos. Quedan registros sin nada para que se vea el vacío
   (D0220).
7. **Columnas**: el chevron suma 28px y la Problem List pasaba de 934 a 960 a 1440 (scroll lateral). Location 96 → 80,
   Exam 88 → 84 y Provider 96 → 88: las dos pestañas entran otra vez a 1440 sin scroll.
8. **En el teléfono** la tabla scrollea de costado; el detalle queda fijo en la parte visible (`sticky` + el ancho
   visible de la tabla, como el Ledger), ahora para toda tabla con detalle.

Del prototipo no se toma: el "Phase" de cada visita (el modelo no tiene fases) y el "Dental chart context".

### Anomalía

| # | Qué | Dónde |
|---|---|---|
| 97 | El contador de Referrals de la barra dice **0** aunque hay procedimientos y problemas en estado Referred (y ahora derivaciones vinculadas) | barra / detalle |

No se tocó la barra en esta tanda: queda para decidir si el contador sale de las derivaciones.

### Segunda vuelta: lista en vez de cards (2026-10-08)

Julián: las cards ocupaban lugar. El detalle pasa a ser **una lista**: una fila debajo de la otra, separadas por una
línea fina, sin card ni sombra, con el título (y la cuenta) en una columna de 150px a la izquierda y los datos a la
derecha; en angosto el título va arriba.

1. **Orden, el que pidió:** Treatment, Lab order, Findings, Procedure consent. Referral sale del bloque de Lab order y
   pasa a su propia fila, justo después. El problema sigue el mismo orden con su contraparte: Treatment, Lab order,
   Referral, **Procedures** (donde va Findings) y **Source exam** (donde va el consentimiento). El drawer de *View full
   record* usa el mismo orden.
2. **Cada dato en una línea**: link, estado y contexto seguidos. El estado del grupo se suma a la línea del caso
   ("Group status") en vez de ocupar una línea propia, y la visita va sin la caja gris.
3. Con más ancho por fila, el hallazgo **y** su diagnóstico se ven sin abrir nada (antes el diagnóstico iba plegado);
   se pliega desde el tercero. Las otras visitas y los casos históricos siguen detrás de "N more…".
4. `BloqueDetalle` y `SubtituloBloque` se van; quedan `FilaDetalle`, `FilasProcedimiento` y `FilasProblema`.

## Lab Order con la estética de la app (2026-10-08)

Pedido de Julián: unificar Lab Order con el resto de la app -tabla, buscador, botones y filtros-. Tenía una `<table>`
propia con borde, un link azul suelto para New Prescription, un `FilterTrigger` que no filtraba y un pie armado a mano.

1. **Card de la página** (`TARJETA_PANEL`, sombra y sin borde, 16px de aire) con la **tabla estándar** (`DataTable`)
   adentro, como la Problem List del Overview.
2. **Barra**: el buscador primero (provider, paciente o estado) y después **Filter**, que ahora filtra: los seis estados
   de a varios, con su cantidad y el punto del color de su pill (`ORDEN_TONO`, en el orden del pedido: Requested,
   Pending, Delayed, Delivered, Canceled, Rejected). Para eso el `filter` de `DataTable` acepta opciones con `count` y
   `tone` (`FilterOption`), no sólo texto.
3. **Botones** con `ui/button` (36px, el alto del buscador y de Filter): *New Prescription* es la acción principal
   (azul sólido, antes un link) y *View History* pasa del pie a la barra como secundario: el pie es el de la tabla.
4. **Filas**: las iniciales en el círculo celeste del equipo (32px, como `PersonCell tone="soft"`) sin link -la orden no
   lleva a la ficha-; los nombres en `ink` medium. La pill y el rojo de lo que vence pronto quedan.
5. **Acciones**: el ícono de documento y el kebab se juntan en el kebab estándar (`RowActionsMenu`): *View order*,
   *Edit order* y, mientras la orden sigue abierta (Requested, Pending, Delayed), *Cancel order* en rojo, que la pasa
   a Canceled con Undo. View y Edit avisan que no están en esta versión, como antes el ícono.
6. **Pie** de la tabla estándar: "Showing 1 to 9 of 9 active prescriptions" (anomalía 85, se mantiene), *Show* 5 / 10 / 20
   y la paginación. 10 por página: entran las 9 del frame.
7. **Vacíos**: la búsqueda sin resultados usa el de la tabla ("No results"); sin órdenes, "No lab orders yet".
8. El panel recibe `ordenes` opcional (por defecto las del frame), para mostrar el vacío y la paginación en Storybook.

Desviación del frame: View History deja el pie y el ícono de documento de cada fila pasa al menú. Storybook:
*Components / Clinical / LabOrderPanel* (Playground, Parts, States y Specs) y *Elements / Tables* (filtro con cantidad y
color).


## View Problem List con lugar para toda la tabla (2026-10-09)

Julián, con captura de Vitals a ~1480px: el flotante de *View Problem List* cortaba la tabla. Medido: el flotante medía
820px y la tabla pedía 146px más, así que Status quedaba cortado y Actions sólo se veía scrolleando de costado. Además,
con una fila abierta el flotante pasaba el borde de abajo de la pantalla (910 en 830) y lo de abajo no se podía ver.

1. **Ancho:** hasta 1240px (o la pantalla menos 32px). Desde 1024px la tabla entra entera, con Status y Actions, y a
   1280 y 1480 la columna Condition ya no parte los nombres. Si no entra a la derecha del botón, Radix lo corre a la
   izquierda dejando 16px (`collisionPadding`). A 768 y 390 la tabla sigue scrolleando de costado adentro de su caja.
2. **Alto:** hasta el borde de abajo de la pantalla (`--radix-popover-content-available-height`) y scroll adentro del
   flotante (`overscroll-contain`, para que la rueda no mueva la página de atrás).
3. La sombra pasa al contenido del popover y el radio a 8px, el de la card de la tabla: con el scroll adentro, una
   sombra en un hijo quedaría recortada.

Se pensó en pasarlo a drawer (la regla de Pop ups), pero es una consulta rápida sin salir del examen, que es para lo que
está el flotante. Si Julián quiere más lugar todavía, el siguiente paso es un drawer xl.

## Selected area con el Chip del design system (2026-10-09)

El área elegida de **New Procedure** y de **New Condition** (Radiography) pasa a `ui/chip`: celeste, texto azul 12px y la
✕ a la derecha (antes a la izquierda, 11px Semibold; la de Radiography además con esquinas cuadradas y un azul más
oscuro). Julián eligió la ✕ a la derecha: se lee primero qué es y después la acción, es la convención de Gmail, Jira o
Material y coincide con el cerrar de drawers y toasts. *"Uper left"* sigue tal cual (anomalía 88).

## New Procedure y New Condition: rótulos y controles de la app (2026-10-10)

Regla de Julián (2026-10-10, sobre una captura de Post payment con campos de anchos distintos): en los drawers los
campos van de a dos y del mismo ancho, y vale para todo. Está en *Components / UI / Drawer → Specs → Fields* y se
controla con `npm run ds:campos`.

1. **New Procedure**: Selected area, Procedure y Surfaces usan `FieldLabel` (12px Medium `ink`, la regla de la línea 809)
   en vez de un rótulo semibold gris hecho a mano; los buscadores usan `control()`, con la misma sombra que los demás
   campos.
2. **New Condition** (visor de radiografías): lo mismo, más la lupa y el placeholder "Search by code or description" de
   New Procedure, que busca en el mismo catálogo (antes decía "Select"). Note pasa a `TextArea`.
3. La búsqueda con su botón Filter es una barra de catálogo, no un par de campos: queda fuera de la grilla.

## Orden del detalle por importancia y lo del cobro (2026-10-13)

Julián, con dos tablas de orden recomendado y el prototipo *Expanded transaction detail* (que es para el detalle de
**Procedures** de esta tabla, no para el Ledger: una primera vuelta lo puso en el Ledger por error y se deshizo).

- **Procedimiento:** Treatment (el caso, su aceptación, visitas), **Procedure consent** (después de ver la aceptación,
  si el consentimiento está), Findings / diagnoses (qué condición resuelve), Referral y Lab order; y después lo del
  cobro, en el orden del prototipo: **Clinic location**, **Financial details** y **Applied transactions**.
- **Problema (finding):** Procedures (qué procedimientos lo resuelven y en qué estado), Treatment, Referral, Lab order y
  Source exam (la trazabilidad, al final). No lleva cobro: se cobra el procedimiento.

Lo del cobro sale del cargo del Ledger que cobra el procedimiento (`procedimiento` en `data/ledger.ts`):

1. *Financial details*: Original charge, Insurance paid, Payments applied, Credit adjustments applied y **Outstanding
   balance** (destacado), con la nota "Balance of this charge only, not the patient or guarantor balance.". Los números
   van en columnas de 112px como mínimo, tantas como entren, y el monto abajo de su rótulo para que queden alineados
   aunque un rótulo se parta.
2. *Applied transactions*: fecha, tipo, la transacción y lo aplicado a este cargo. La referencia abre la transacción en
   el mismo registro de sólo lectura del Ledger (`LedgerRowModal`), sin salir de Clinical Mode.
3. **Clinic location** y no "Location" como el prototipo: la tabla ya tiene una columna Location que es la zona de la
   boca (Soft Palate, Upper Arch).
4. Sin cargo, las tres filas quedan y lo dicen ("Not charged yet."). Hoy tienen cargo D0120, D1110, D0220 y D4341; el
   ejemplo con pagos parciales es D4341 ($310, faltan $170).
5. `APLICACIONES` en `data/ledger.ts` dice a qué cargo fue cada pago, ajuste o seguro; cierra con `creditoDisponible`
   (lo aplicado por cada origen más lo disponible da su monto) y ningún cargo recibe más de lo que vale. El Ledger no
   cambia.

Las fechas del Ledger (2025) y las de Clinical Mode (2026) vienen de mocks distintos y no coinciden; queda anotado.

El drawer de *View full record* sigue el mismo orden. Las piezas de la lista pasan a `ui/detail-list`
(*Components / UI / DetailList*).

## El detalle de la Problem List desde un examen y desde Treatment Plan (2026-10-13)

Julián: la Problem List lista todos los findings, pero parado en un examen también hay que poder ver esa información,
desde los tres puntos de cada finding; y cada tabla de Treatment Plan (Unassigned y los casos por fecha) tiene que
desplegarse como la Problem List, porque ahí se ve el estado del consentimiento.

1. **Findings del examen** (`ExamLayout`): el menú de cada finding empieza con **View full record**, junto a Edit (mirar
   antes de cambiar). Abre el mismo drawer de sólo lectura de la Problem List: los datos del finding (con
   *Descriptors*, que la tabla no tiene) y Procedures, Treatment, Referrals, Lab orders y Source exam. Un hallazgo o
   procedimiento vinculado cambia el drawer a ese registro sin salir del examen; un caso, una orden, una derivación o un
   examen llevan a su pestaña. No se suma un desplegable en la card: el panel mide 300px y el drawer es el patrón de
   "ver todo" (Pop ups = drawer).
2. **Los findings del examen y las filas de la Problem List son mocks distintos.** Cada finding lleva ahora `examen`
   (el Source exam; lo cargado desde un examen toma ese examen) y, si es una fila de la tabla, `problema`. Hoy sólo
   *Tooth 3 · chronic enamel dental caries* es una fila (p5: procedimiento D2391 en Restorative Plan); los otros cuatro
   muestran las filas vacías ("No procedures linked."). El estado y los datos del drawer son los del finding.
3. **Treatment Plan**: cada fila de Unassigned y de las visitas de un caso se despliega con el detalle de la Problem
   List (`detalle` de `TablaProcedimientos`): chevron, clic en la fila menos en sus controles (casilla, menú, íconos;
   arrastrar sigue igual) y un solo *Collapse all / Expand all* arriba de las visitas del caso o de Unassigned, desde
   que hay una abierta. El detalle muestra el caso que se está viendo con la visita y su turno, **Procedure consent**
   (el estado del consentimiento de ese procedimiento, o que se genera al aceptar), los hallazgos, derivaciones y
   órdenes del procedimiento del paciente que es, y lo cobrado. Una fila suelta no tiene caso ni consentimiento: esas
   filas quedan y lo dicen. El link al caso lo abre en Treatment Plan mismo; un hallazgo, en el drawer.
4. **Las filas del caso que son procedimientos del paciente llevan sus datos** (`DEL_PACIENTE` en
   `data/treatment-plan.ts`): c1v2p1 D4341 Upper Arch, c3v1p1 D2391 pieza 3 O, c3v1p2 D2392 pieza 14 O, D, c5v2p1 D3330
   pieza 19 y c7v1p1 D7140 pieza 16. Antes decían D0120 pieza 1 como el resto del frame, y el detalle mostraba un
   hallazgo de la pieza 3 debajo de una fila de la pieza 1. Fecha, provider y fee quedan como el frame.
5. **Procedure** corta los nombres largos con "…" (tooltip con el nombre entero; el detalle lo muestra completo), como
   la tabla del Overview, y **Location** no se parte: con el chevron y los nombres reales la visita de un caso aceptado
   pedía 1054px en 1026. A 1440 entra entera; más angosto scrollea de costado como antes y el detalle queda en la parte
   visible.

Radiography no cambia: sus findings viven en el visor de cada placa y no tienen menú.

Para validar con usuarios: si en el examen alcanza con el drawer o hace falta ver el resumen sin abrir nada, y si el
odontólogo usa el detalle de Treatment Plan para revisar el consentimiento antes de la visita o sigue mirando la columna
Consent.

### Pills de una sola forma, y el cobro sale de acá (2026-10-14)

Julián, con capturas del detalle de Treatment Plan: había pills repetidas (el caso *Planning* y al lado *Group status
PLANNING*), algunas en mayúsculas y otras no, y la de Status del drawer más grande.

1. **Una pill por dato**, chica (sm) y en **minúscula inicial**, como las 50 pills del resto de la app. El estado del
   grupo pasa a texto en la línea del caso ("Group status: Accepted") y sólo cuando no es el del caso (una alternativa
   descartada de un grupo aceptado); si es el mismo, no se repite.
2. Las únicas pills en mayúsculas de la app eran de Clinical Mode y venían de red.dev: Status de la Problem List y
   Procedures, el estado de cada fecha del rail de Treatment Plan y la card de Treatment plans del Overview. Pasan a
   minúscula inicial, así la fila y su detalle dicen el estado igual.
3. **Lo del cobro (Clinic location, Financial details, Applied transactions) sale del detalle de Clinical Mode** y de
   Treatment Plan: va en el detalle de la fila del Ledger y de Billing (ver `ledger.md` y `billing.md`, 2026-10-14).
   El detalle de un procedimiento termina en Lab order.
4. Clinical Mode abre desde el Ledger: `?case=` abre ese caso en Treatment Plan y `?procedure=` abre Procedures con esa
   fila desplegada (el link del caso y *View procedure* del detalle de una fila del Ledger; ver `ledger.md`).

## Consent required al cambiar el estado de un procedimiento (2026-10-17)

Julián armó el diseño en un prototipo HTML (*Consent modals revised*) para tres historias de Jira: CON-3927, CON-3946 y
CON-3950. **No se pudieron leer los tickets** (el conector de Atlassian de esta sesión no estaba conectado): lo de abajo
sale del prototipo y de cómo ya funciona la app. Conviene cotejarlo con los criterios de aceptación.

**Problema:** cambiar el estado de un procedimiento (completarlo, empezarlo) sin consentimiento firmado dejaba seguir
sin avisar. Quien lo usa es el odontólogo o la recepción, en pleno turno, y necesita decidir rápido: mandar el documento
para que el paciente firme después, firmarlo ahí mismo o seguir igual.

1. **Dónde sale.** *Complete* en Treatment Plan (el ícono de la fila o el *Complete* de la barra con filas marcadas, ya
   después de Confirm en Complete Procedure) y *Start* en el menú de la fila de **Procedures** del Overview. Un
   procedimiento suelto (sin caso) no lleva consentimiento: cambia directo.
2. **Dos variantes**, según el consentimiento (`consentimientoRequerido()`):
   - **No consent sent** (sin documento, borrador sin mandar o vencido): *Cancel · Sign now · Send consent and sign
     later*. La acción principal manda el documento (o reusa el borrador) y aplica el estado, **sin segunda
     confirmación**; el consentimiento queda Pending.
   - **Signature pending** (se mandó y falta la firma): *Cancel · Sign now · Continue without signed consent* y el link
     *View consent ↗* al documento. Aplica el estado con la firma pendiente: no crea otro documento ni lo reenvía.
   - Con varios procedimientos manda el peor caso: si uno no se mandó, es No consent sent. Todos firmados, sin diálogo.
3. **Sign now no es una firma.** Abre la revisión y la firma que ya existen (el prototipo aclara que ese flujo no se
   rediseña); acá avisa que no está en esta versión y el estado no cambia. Cancel, la X y Esc dejan todo como estaba.
4. **Caso no listo.** Si el caso no está aceptado (Planning, Pending, Presented) no hay diálogo: el procedimiento no
   cambia y sale un aviso de error con título **Procedure cannot be updated** ("The treatment case must be Accepted and
   its treatment plan must be Accepted or In Progress.") y la acción *View case*, que abre el caso en Treatment Plan.
   *Waiting for consent* cuenta como aceptado (espera las firmas). En Treatment Plan, antes de aceptar, la fila **no
   ofrece Complete** (lo que no corresponde se oculta, como el resto de la pantalla); un procedimiento ya completado
   tampoco.
5. **Desvíos del prototipo, a propósito.** El prototipo muestra el toast fijo arriba a la derecha; el sistema ya tiene
   toasts abajo a la izquierda, así que el aviso usa ese (`aviso.error` ahora acepta `{ titulo, texto }`). El prototipo
   usa una X propia para cerrar; `ConfirmDialog` no la lleva (Cancel y Esc cierran, como el resto de las confirmaciones).
   El diálogo es **un `ConfirmDialog`** (no un drawer): se contesta sin cargar nada, igual que Discard o Accept.
6. **Undo.** El aviso de *Start* sigue ofreciendo Undo y deshace el estado, pero **no retira el consentimiento ya
   enviado** (el documento salió). Si se vuelve a tocar Start, el diálogo ya dice *Signature pending*.
7. **Datos de ejemplo.** D2740 (Crown) cuelga de Crown Option, que está en Presented: Start muestra el aviso. D2391 y
   D2392 cuelgan de Restorative Plan (Waiting for consent): Pending y Not sent, una por variante.

**A validar con usuarios:** si *Expired* debe ir con No consent sent (se manda uno nuevo) o pedir *Replace document*; si
al elegir varios procedimientos conviene un único diálogo (como ahora) o uno por procedimiento; y si *Sign now* debería
volver al paso siguiente después de firmar sin que la persona tenga que repetir la acción.

Código: `clinical/ConsentRequiredDialog.tsx` (`ConsentRequiredDialog`, `ResumenConsentimiento`,
`consentimientoRequerido`, `avisarCasoNoListo`, `CASO_LISTO`); textos en `CONSENTIMIENTO_REQUERIDO` (`data/treatment-plan.ts`).
Design system: *Components / Clinical / ConsentRequiredDialog*, *Elements / ConfirmDialog* y *Components / UI / Toast*.

## Overview: el chart de DentAssmt y Treatment Plan hasta abajo (2026-10-18)

Pedido de Julián, sobre una captura del Overview: *"sumarle el mismo gráfico que tenemos en dental assessment, que te
muestre la última condition que cargaste a modo informativo"* y *"el treatment plan se corta muy temprano, debería
llegar hasta abajo justo cuando termina la tabla, así no queda espacio muerto"*.

**Problema:** el Overview tenía su propio odontograma (`Odontogram`, el viejo de 32 piezas por 7 superficies, con datos
inventados) y DentAssmt otro (la librería). Dos dibujos distintos del mismo paciente: lo cargado en uno no se veía en el
otro. Quien entra a Clinical Mode (el odontólogo, al empezar el turno) quiere ver de un vistazo cómo está la boca y qué
fue lo último que se cargó, sin editar nada.

1. **El mismo chart, de sólo lectura** (`OdontogramaLectura` en `clinical/OdontogramaOverview.tsx`): la grilla de
   react-advanced-odontogram (`OdontogramProvider` + `OdontogramChartSurface`, sin controles ni panel) con `readOnly`,
   las caras linguales de los anteriores (`CarasLinguales`) y el mismo tema. Por CSS (`.odonto-resumen`) se van la ayuda
   "Click a tooth. For multi-select…", Status / Plan y los botones de vista: acá no hacen nada. El hover de la pieza
   también se va.
2. **Un solo odontograma** (`dental/estadoOdontograma.ts`). La librería guarda su estado en el módulo y lo borra al
   desmontarse (`destroyOdontogram`), así que DentAssmt y el Overview, que nunca están montados a la vez, lo comparten
   copiándolo: al armarse cada uno carga lo guardado (`importStatus`) y DentAssmt guarda cada cambio (`getStatusChart`).
   Arranca con **la caries oclusal de la pieza 3**, que es la última condición del frame (Problem List p5, Chronic enamel
   dental caries, superficie O): ahora se ve también en DentAssmt.
3. **La última condición.** Al entrar es la del frame (Caries, 20/06/2025, pieza 3). Cuando se carga otra con **Add
   Condition** en cualquier examen pasa a ser esa: el procedimiento elegido, la fecha de hoy y su pieza
   (`ultima` en el estado de `ExamFindingsProvider`, `useUltimaCondicion()`). Add Procedure no la cambia: es algo
   planeado, no una condición. En DentAssmt no se pinta el chart desde la app (no hay controles desde el 2026-10-03), así
   que la condición nueva se ve en el aviso y en la pieza resaltada, no dibujada.
4. **La pieza resaltada** como la elegida del frame: borde azul y fondo `dash-count-bg` en sus dos celdas y el número en
   una pastilla azul. Sin pieza (una condición de zona, como un Mucocele) no se resalta nada. Para lectores de pantalla,
   el aviso suma "on tooth N".
5. **Show details** antes elegía la pieza en el chart y avisaba con un toast; en un chart de sólo lectura no tiene
   sentido. Ahora **lleva al examen donde se cargó** (el mismo destino que el link *Exam* del detalle de la Problem List)
   y, si es DentAssmt, abre con la pieza ya elegida. Sin examen con pestaña, no hay botón.
6. **El aviso en una línea desde sm**: con un nombre largo ("Resin-based composite crown, anterior") se partía en dos y
   tapaba los números de abajo. El nombre se corta (el completo va en el tooltip) y el aviso llega hasta 600px. En el
   celular sigue a todo el ancho y en dos líneas.
7. **Ancho:** el chart usa toda la columna (antes se topaba en 900); ampliado va de 900 a 1100 centrado, para que las
   piezas no se estiren de más. Debajo de 720 scrollea a lo ancho adentro de la card, como antes.
8. **Caries en rojo, de verdad.** Las caras oclusal, mesial y distal son un grupo (`g#caries-occlusal`) con la forma
   adentro, y el negro horneado está en la forma: la regla de 2026-09-14 pintaba el grupo y la caries seguía casi negra.
   Se pinta también `*-shape`. Pasaba igual en DentAssmt.
9. **Treatment Plan hasta abajo.** En desktop la card (`TreatmentPlanList llena`) es absoluta dentro de su columna: el
   alto lo marca la columna de al lado (chart + Problem List) y la lista scrollea adentro, así termina justo donde
   termina la tabla y no estira la fila. Si la tabla crece (otra página, una fila abierta) la card la acompaña. Apilado
   (menos de 1024px) sigue con el tope de 560px.

**Desvío anotado:** el frame muestra "Last Condition" con un texto fijo; ahora cambia con lo que se carga, que es lo que
pidió Julián ("la última condition que cargaste").

**A validar con usuarios:** si "Last Condition" debería decir también la pieza a la vista (hoy sólo la marca el chart);
si una condición cargada en DentAssmt debería pintarse en el chart (eso pide volver a tener controles o mapear cada
código a un estado de la librería); y si Show details tiene que quedarse en el Overview abriendo el detalle de la
Problem List en vez de cambiar de examen.

Código: `clinical/OdontogramaOverview.tsx` (`OdontogramaOverview`, `OdontogramaLectura`),
`clinical/dental/estadoOdontograma.ts`, `ULTIMA_CONDICION` / `UltimaCondicion` en `data/clinical-mode.ts`,
`useUltimaCondicion` en `ExamLayout.tsx`, `pestanaDeExamen` en `RecordDetail.tsx`, `llena` en `TreatmentPlanList`.
Design system: *Components / Clinical / Overview chart* y *Components / Clinical / TreatmentPlanList* (*Fill the
column*, *Specs*).

## Confirm Procedure y Clinical Note pasan a ConfirmDialog (2026-10-19)

Julián sintió que clinical mode necesitaba su propia definición de pop up. No era así: el sistema ya está decidido
(`ui/drawer` para todo lo que carga o edita, `ui/confirm-dialog` sólo para una pregunta antes de seguir, un flotante
anclado para consultar sin bloquear — CLAUDE.md y `design-system.md` 2026-10-06) y `ConsentRequiredDialog` ya lo sigue
bien. Lo que pasaba es que dos piezas de clinical mode se escribieron rearmando `Dialog` a mano, antes de `ConfirmDialog`
o sin encontrarlo, con botones `<button>` propios y colores hardcodeados (`bg-dash-blue`, `bg-field-error`) en vez de
`ui/button` y sus variantes.

- **`ConfirmProcedureDialog`** (`dental/ConfirmProcedureDialog.tsx`): confirma el cambio de estado de un finding, con un
  checklist opcional para marcar como Treated las condiciones vinculadas del área. Pasa a `ConfirmDialog`, con el
  checklist como children (igual que `ResumenConsentimiento` en `ConsentRequiredDialog`). `tone="danger"` en las
  acciones destructivas de `actions.ts` (discard, delete, no-treatment, patient/clinic declined), `primary` en el resto.
- **`ClinicalNoteDialog`** (`ClinicalTopBar.tsx`): ofrece firmar la Clinical Note al cerrar el encuentro. Pasa a
  `ConfirmDialog` con `cancelLabel="Remind me later"` en vez de "Cancel". Efecto colateral, a propósito: cerrar con Esc
  o clickeando afuera ahora también dispara el aviso "We will remind you to sign the Clinical Note" (antes sólo lo hacía
  el botón) — como en cualquier otro `ConfirmDialog` de la app, cerrarlo de cualquier forma es la misma decisión de no
  seguir ahora.

No se suma ningún patrón nuevo ni cambia el flujo de ninguna pantalla: es una corrección de consistencia, no una
decisión de UX nueva.

Código: `clinical/dental/ConfirmProcedureDialog.tsx`, `clinical/ClinicalTopBar.tsx` (`ClinicalNoteDialog`).
Design system: *Elements / ConfirmDialog* (fila nueva en *Specs* › *Where*).

## New Procedure: vincular pide un procedimiento ya cargado (2026-10-20)

Julián vio el problema: para vincular un finding y un diagnóstico hace falta tener el procedimiento cargado, pero el
drawer no lo cargaba hasta el final. Los cuatro pasos (Procedure, Surfaces, Link to finding, Link to diagnosis)
compartían un único Save al cierre, así que nada quedaba guardado si se cerraba antes, y conceptualmente se pedía
vincular algo que todavía no existía.

1. **Procedure (y Surfaces, si el procedimiento va en superficie) ya no llevan a "Next Step" hacia los pasos de
   vínculo**: ese paso es ahora el último antes de guardar, con el botón **Save**. Guarda el procedimiento sin
   vínculos (`linked: []`, `diagnoses: []`) y dispara el mismo aviso de siempre ("D0120 charted as planned on tooth
   21").
2. **Recién con eso guardado aparecen Link to finding y Link to diagnosis** en el indicador de pasos, para vincular
   hallazgos y diagnósticos al procedimiento que ya existe. El Save de Link to diagnosis guarda esos vínculos sobre
   ese mismo procedimiento (no crea uno nuevo) y cierra el drawer.
3. **Existing no cambia**: nunca tuvo pasos de vínculo (lo ya hecho no resuelve un hallazgo), así que sigue siendo un
   solo paso, sin indicador, con Save.

`NewProcedureDrawer` separa `onSave` (crea el procedimiento y devuelve su id) de `onLink` (guarda `linked`/`diagnoses`
sobre ese id); `ExamLayout.saveProcedure` devuelve el id generado y suma `linkProcedure` para el segundo guardado. La
UI y el catálogo de procedimientos no cambian, sólo cuándo se guarda cada parte.

Código: `clinical/dental/NewProcedureDrawer.tsx`, `clinical/ExamLayout.tsx`.
Design system: *Components / Clinical / Dental / NewProcedureDrawer* (Parts, Specs y los estados `LinkToFindingStep` /
`LinkToDiagnosisStep` actualizados).

## La guía visual de descriptores de una condition (2026-10-22)

Julián pasó el Figma *Platform Design* (5294:107675, pantalla "Edit Finding") pidiendo una mejora de esa guía visual:
trece filas -Borders, Attachment, Color, Depth, Shape, Size, Color (de nuevo), Surface, Consistency, Mobility, Pain,
Bleeding, Exudate-, cada una con sus opciones como píldoras de una sola elección. Hoy `Finding.descriptor` es un solo
texto libre y ni New Condition ni Edit Finding lo tocan: se ve, no se carga ni se edita.

También pidió revisar el flujo real de Add Condition en **Extraoral** (red.dev, un examen todavía sin construir acá,
con el `EmptyState` genérico), copiando esa pantalla. **No se pudo**: `red.dev.confidentally.com` no resuelve desde
esta sesión en la nube -la política de red del entorno no lo tiene en *Allowed domains*-, y agregarlo a mitad de
sesión tampoco alcanzó (el proxy lo siguió rechazando). Queda pendiente para una vuelta con acceso real o con capturas
de Julián; no se inventa el diagrama de regiones de Extraoral ni su flujo de Add Condition sin esa referencia.

**Lo que sí se hizo, con lo que había (el Figma, alcanzable):**

1. **`DescriptorFields`** (`dental/DescriptorFields.tsx`), nuevo: las trece filas de `DESCRIPTOR_ROWS` (`dental/data.ts`),
   cada una con su `FieldLabel` arriba -como Provider, Surfaces y Notes del mismo drawer- y las píldoras envolviendo
   debajo, en vez de la grilla fija de 5 columnas del frame -ahí sólo cierra con exactamente 5 opciones, y ocho de las
   trece filas tienen menos y dejan columnas vacías-. Una elección por fila, ninguna obligatoria; tocar la píldora ya
   elegida la deselecciona (el frame no muestra esto, pero una guía con todo opcional necesita poder volver a "nada
   elegido"). `textoDescriptores` arma el texto de `Finding.descriptor` -lo que ve la card- con lo elegido, unido por
   coma.
2. **Nueva en New Condition, nunca en Add Procedure**: el paso **Descriptors** -opcional, no bloquea Next Step/Save-
   aparece sólo con `mode="condition"`, después de Procedure (y Surfaces, si corresponde) y antes de guardar. Un
   procedure no tiene esta guía: su "descriptor" sigue saliendo de la superficie o el alcance, como hoy.
3. **Edit Finding** suma la misma sección, cargada con lo que el finding ya tenía, sólo si `finding.kind === 'condition'`.
   `Finding` suma `kind?: 'procedure' | 'condition'` -qué botón lo cargó- y `descriptors?: Record<string, string>` -la
   guía, por id de fila-; `ExamLayout.saveProcedure` los completa al crear.
4. **Corrige el punto 3 de "vincular pide un procedimiento ya cargado" (2026-10-20):** Existing ya no es siempre un
   solo paso sin indicador. Sin superficie son dos (Procedure, Descriptors); con superficie, tres. Sigue sin Link to
   finding/diagnosis -lo ya hecho no resuelve un hallazgo-, que es lo que decía ese punto.

**Sin resolver, a propósito:** las trece filas son siempre las mismas para cualquier condition -el frame tampoco
filtra-, así que una caries (D2391) muestra Attachment, Mobility o Bleeding, que son de una lesión de tejido blando,
no de una pieza. Con sólo este Figma como referencia no hay de dónde sacar qué fila va con qué condition sin
inventarlo; **a validar con Julián** si conviene agrupar o filtrar por tipo en otra vuelta, con una fuente (red.dev o
el catálogo clínico) que diga qué corresponde a cada una.

### Anomalías del frame (5294:107675)

| # | Que | Donde |
|---|---|---|
| 98 | Attachment dice **"Peculate"** (Pedunculate) | Edit Finding |
| 99 | Depth dice **"Ulcerate"** (Ulcerated) | Edit Finding |
| 100 | Dos filas se llaman **"Color"**: Normal/White/Red/Yellow y, más abajo, Red/Purple/Brown | Edit Finding |
| 101 | Consistency dice **"Smoothr"** (Smooth) | Edit Finding |

Se replican las cuatro (contenido, como "Adress"): van tal cual en `DESCRIPTOR_ROWS`. **No se replica** que
Consistency repite "Papillated" dos veces -esa fila tiene Hard, Smoothr, Papillated, Papillated, Hairy en el frame-:
es un bug de lista, como la paginación `1 2 3 4 5 3` de la anomalía 71, no una opción.

Código: `clinical/dental/DescriptorFields.tsx`, `clinical/dental/data.ts` (`DESCRIPTOR_ROWS`, `Finding.kind`,
`Finding.descriptors`), `clinical/dental/NewProcedureDrawer.tsx`, `clinical/dental/EditFindingDrawer.tsx`,
`clinical/ExamLayout.tsx` (`saveProcedure`).
Design system: *Components / Clinical / Dental / DescriptorFields* (nueva), *NewProcedureDrawer* (paso Descriptors en
Parts/Specs, estado `DescriptorsStep`) y *EditFindingDrawer* (sección Descriptors, estado `ProcedureFinding` sin
ella).

## Las doce filas reales, no las del Figma (2026-10-24)

Julián consiguió acceso real a red.dev (el bloqueo de red de esta sesión en la nube se resolvió) y mandó, además,
dos grabaciones de pantalla navegando **Extraoral** e **Intraoral** -de ahí sale todo lo de más abajo-. Primer dato
importante: la guía visual de descriptores de la vuelta anterior (2026-10-22) copiaba el Figma *Platform Design*
(5294:107675), pero **la app real usa otro catálogo**, igual en los dos exámenes. Se reemplaza `DESCRIPTOR_ROWS` por
el real; las cuatro anomalías de la sección anterior (Peculate, Ulcerate, Smoothr, la fila "Color" repetida) ya no
aplican -eran erratas del frame viejo, no de este catálogo-.

**Las doce filas** (`dental/data.ts`, `DESCRIPTOR_ROWS`), confirmadas en los dos exámenes:

| Fila | Opciones |
|---|---|
| Quantity | Solitary · Multiple diffuse · Multiple coalescing |
| Symmetry | Unilateral · Bilateral |
| Size | Small (e.g., 0.5 cm) · Medium (e.g., 1-2 cm) · Large (e.g., >2 cm) |
| Shape | Round · Oval · Irregular · Linear |
| Borders | Well demarcated · Poorly defined · Raised · Flat |
| Colors | Red · Pale · Pink · White · Gray · Blue · Brown · Black · Yellow |
| Surface | Smooth · Rough · Papillated · Ulcerated · Hairy |
| Consistency | Hard · Soft · Firm · Fluctuant · Indurated |
| Mobility | Fixed · Movable |
| Pain | Painful · Painless |
| Bleeding | Present · Absent |
| Exudate | Absent · Serous · Purulent · Bloody |

Sin erratas que anotar esta vez: son los rótulos tal cual los escribe la app real.

### Lo que las grabaciones muestran de Extraoral e Intraoral (sin construir todavía)

No alcanza el tiempo de esta tanda para armar las dos pantallas enteras, pero queda documentado para la próxima:

1. **El gráfico tiene regiones clickeables, de verdad.** Extraoral son cuatro vistas de cabeza (perfil izquierdo,
   frente, nuca, perfil derecho); Intraoral, boca y lengua desde dos ángulos. Clickear una región la resalta
   (amarillo mientras se está por cargar; verde azulado cuando ya tiene una condition activa).
2. **Se pueden elegir varias regiones a la vez** antes de cargar la condition: cada una queda como chip en "Selected
   area", con su ✕ para sacarla. Regiones vistas: Scalp, Right/Left Posterior Head, Right/Left Forehead, Right/Left
   Eye (Extraoral); Right/Left Maxillary Gingiva, Right Mandibular Gingiva, Right/Left Ventral Tongue, Right Hard
   Palate, Soft Palate (Intraoral). Seguro hay más: esto es sólo lo que aparece en las dos grabaciones.
3. **"Add Condition" es un catálogo propio, no el de procedimientos**: en las grabaciones, "Atrophy (morphologic
   abnormality)", "Blister (morphologic abnormality)", "Abscess (morphologic abnormality)" y "No Findings". El
   buscador dice "Search a Condition Here...", con un botón "Filter" al lado.
4. **Dos pasos, mismo título "New Condition", sin indicador de pasos visible**: 1) área + catálogo de condición, con
   "Select descriptors" como botón de avance (no "Next Step"); 2) las doce filas de arriba, con "Save". Ninguna fila
   es obligatoria: las condiciones de ejemplo quedan con 2 a 12 filas elegidas, nunca las doce completas.
5. **La card del finding dice "Location:"**, no "Area", con las regiones separadas por coma si son varias, y
   "Descriptors:" sólo con lo elegido (overflow como "+9 more").
6. **Add Procedure no cambia**: catálogo de códigos, pestañas Existing/Planned -igual al `NewProcedureDrawer` que ya
   existe acá-.
7. **Edit Procedure es un modal centrado**, no el drawer con pasos de acá: General Information a la izquierda (Created
   date, Status, Fee, el código, Provider, Note) y, a la derecha, pestañas **Findings**/**Diagnostics** -el mismo
   buscador de vincular, pero las dos conviven en pestañas en vez de ser pasos sucesivos del wizard-. **No se tocó**:
   `NewProcedureDrawer` sigue siendo drawer, que fue un pedido explícito de Julián (2026-10-03) como excepción a la
   regla de no usar drawers; cambiarlo a este modal de dos columnas queda pendiente de que lo confirme, no es un
   cambio que se decida solo.

No se armó el gráfico de regiones (necesitaría los límites de cada zona, que no se pueden sacar con precisión de
pixeles de una grabación) ni el catálogo de condiciones por examen. Extraoral sigue con el `EmptyState` genérico.

Código: `clinical/dental/data.ts` (`DESCRIPTOR_ROWS`).
Design system: *Components / Clinical / Dental / DescriptorFields* (Playground, Parts y States actualizados con el
catálogo real).

## Extraoral: el gráfico de regiones (2026-10-24)

Julián pidió seguir con Extraoral en la misma tanda. Dos fuentes nuevas, además de las grabaciones:

1. **El Figma real tiene las cuatro vistas de cabeza**, como imagen plana (nodo 4106:157537/4106:158958 de *Platform
   Design*, página "Clinical Exam — Extra Oral"), con una región ya pintada de ejemplo. Se intentó sacarle esa pintura
   con inpainting (OpenCV, TELEA y Navier-Stokes) para reusarla como base limpia: **no salió bien** -quedan manchas y
   un borde fantasma en la frente, la parte más visible de las cuatro vistas-, así que no se usó. El PNG de
   `extra-oral-diagram.ts` (ya en el repo de una vuelta anterior) es este mismo asset, en baja resolución.
2. **Jira** (CON-2770, CON-2066, CON-1860, CON-2063): confirma que el área se guarda como `location` -una región con
   nombre, no un diente- y que el gráfico es clickeable de verdad.

**Se construye el gráfico como SVG propio**, no la imagen del Figma ni una reinterpretación de ella: mismo criterio que
el `Odontogram` ("no una foto", más arriba en este archivo). `ExtraOralDiagram.tsx` dibuja las cuatro vistas -perfil
derecho, frente, nuca, perfil izquierdo, el orden de una foto clínica- a mano, con las siete regiones vistas en las
grabaciones (Scalp, Right/Left Forehead, Right/Left Eye, Right/Left Posterior Head) como `<path>` clickeables.
**Los límites de cada región son una aproximación** -no hay fuente vectorial de la app real, se estimaron a ojo sobre
capturas de video-; ajustar cuando haya más referencia. Una región puede dibujarse en más de una vista (Right/Left
Forehead, en su perfil y en el frente) y todas sus formas se marcan juntas. Scalp queda sólo en el frente por ahora:
en las grabaciones también se veía en los dos perfiles, pero ahí se pisaba con Forehead/Posterior Head -pendiente
para la próxima pasada, con más espacio en el dibujo-.

**Estados del color, los mismos tokens que ya usa la app**: `pending` (ámbar, `warn-fg`, mientras se elige antes de
guardar) y `active` (verde, `dash-ok-fg`, el mismo de un finding Active) -nada de colores nuevos.

**El flujo, calcado de las grabaciones**:

1. Clickear una o más regiones las agrega a "pending" -queda en ámbar-, estén o no con el drawer abierto.
2. **Add Condition** abre `RegionConditionDrawer`: dos pasos, los dos titulados "New Condition" (la app real no
   muestra un indicador de pasos; acá sí, como todos los drawers del sistema). Paso 1, **Condition**: las regiones
   elegidas como chips removibles y el catálogo de condición -propio, no el de procedimientos: sólo **Atrophy**,
   **Blister** y **Abscess** (todas "morphologic abnormality") aparecieron en las grabaciones, seguro hay más y no se
   inventan sin verlas-. El botón de avance dice **"Select descriptors"**, no "Next Step" -así lo dice la app real-,
   y se suma un `nextLabel` opcional a `DrawerActions` para esto (con "Next Step" de default, no cambia ningún otro
   drawer). Paso 2, **Descriptors**: la misma guía visual de `DescriptorFields`.
3. **Save** crea el finding -`kind: 'condition'`, `area` con las regiones unidas por coma, `examen: 'Extraoral'`- y
   limpia la selección; las regiones quedan en verde.

**`ExamLayout` suma `onCondicion`**, opcional: si se pasa, Add Condition lo llama en vez de abrir el
`NewProcedureDrawer` genérico (que siempre carga contra un diente). Add Procedure no cambia -sigue siendo el genérico,
pendiente para otra vuelta; CON-2063 sugiere que ahí el área se autodetecta como "todo el examen", no se elige una
región, pero no alcanza a verse bien en las grabaciones-. También se suma `useFindingsEstado`, el hook para que un
examen con su propio Add Condition pueda guardar un finding directo (sin pasar por `NewProcedureDrawer`); `ExtraOralExam`
se envuelve en su propio `ExamFindingsProvider` si no hay uno puesto (para andar suelto en Storybook, como ya podía
`DentalAssessmentExam` con su fallback).

**Lo que vieron las grabaciones y no se replicó, a propósito**:

- La card de un finding muestra la **condition en negrita** arriba ("Atrophy (morphologic abnormality)") y
  "Location:"/"Exams:" como líneas con rótulo debajo; acá `FindingCard` sigue mostrando el área en negrita y
  "Condition:" como línea, la decisión ya documentada en "Findings según el design system" (más arriba). Son dos
  formatos de card distintos -no sólo Extraoral: cambiaría la de todos los exámenes-. **A confirmar con Julián** antes
  de tocarlo.
- El catálogo de condición completo (más que Atrophy/Blister/Abscess) y los límites exactos de cada región: sin una
  fuente mejor que un video, no se inventan.

Código: `clinical/ExtraOralExam.tsx`, `clinical/dental/ExtraOralDiagram.tsx`, `clinical/dental/RegionConditionDrawer.tsx`,
`clinical/dental/data.ts` (`EXTRAORAL_REGIONS`, `REGION_CONDITIONS`), `clinical/ExamLayout.tsx` (`onCondicion`,
`useFindingsEstado`), `ui/drawer.tsx` (`DrawerActions.nextLabel`), `pages/ClinicalMode.tsx`.
Design system: *Components / Clinical / Dental / ExtraOralDiagram* y *RegionConditionDrawer* (nuevas), *Components /
Clinical / ExtraOralExam* (nueva).

## Extraoral e Intraoral con el gráfico del Figma, y los tres Edit con su diseño (2026-10-24)

**CON-881, CON-882 y CON-934** (Exam Extra Oral, Exam Intra Oral, [Exam] Add condition). Julián: "no cambies los gráficos que
te pasé, los diseños deben ser lo que están en Figma"; "el intra oral también debe aparecer sin nada marcado"; "la lógica
usa la que armamos, pero el diseño el del Figma".

**Los gráficos son los PNG del Figma**, no un dibujo (`clinical/dental/RegionDiagram.tsx` es la base; `ExtraOralDiagram` e
`IntraOralDiagram` la usan; `assets/extraoral-heads.png` e `assets/intraoral-mouth.png`, a 2048 px).

- Los dos PNG traen una región de ejemplo ya pintada de celeste (el chip "Uper left", con typo, **anomalía #102**), y el
  Figma no tiene una versión limpia. Se probó borrarla con inpainting (deja manchas y se pierde la nariz de los perfiles)
  y aclararla con un filtro (lava todo el dibujo). Lo que funcionó: **deshacer la mezcla por cálculo**. La capa celeste es
  translúcida, así que se estimó cómo se mezcla con el dibujo y se invirtió; en Extraoral, donde el arte es gris, queda
  el dibujo original. En Intraoral el color de debajo no se puede recuperar entero: el labio se completó con su espejo
  (el dibujo es simétrico, eje 1144 px), y en el paladar blando se recuperó la luz y el color se rellenó con el del
  paladar de al lado; se borraron los bordes blancos que traía la capa. Los resultados se ven limpios, pero **son una
  reconstrucción**: el reemplazo correcto es el asset de red.dev (cabeza y boca sin celeste y una capa por región).
- **Las zonas** (invisibles hasta pasar el mouse) salen de las formas celestes del propio PNG, completadas por simetría, y
  de la partición que se ve en red.dev. Los ojos, Scalp y el paladar duro son una aproximación mía. Right = lado derecho
  del paciente: en el frente queda a la izquierda del dibujo, en la nuca a la derecha, en el Intraoral a la izquierda.
- **Extraoral**: 7 zonas (Scalp, Right/Left Forehead, Right/Left Eye, Right/Left Posterior Head). **Intraoral**: sólo las
  de nombre confirmado: Right/Left Hard Palate (CON-882 da "Right Hard Palate") y Soft Palate (el nombre del Figma). El
  resto de lo que se ve en red.dev -labios, arcada, mejillas, lengua, piso de boca- espera su lista de nombres: no se
  inventan. Tampoco cuello y hombro (Jira da "Right Anterior Neck", "Left Shoulder"): el Figma no los marca.
- `RegionExam` (`clinical/RegionExam.tsx`) es el examen de los dos: pending ámbar, active turquesa, el mismo Add Condition
  por región (`RegionConditionDrawer`, que ahora acepta cualquier nombre de región). Sin región elegida se carga como
  **Not Localized** (CON-881/CON-882). La pestaña Intra Oral deja de ser un placeholder.
- **Jira vs. app real, sin cambiar**: Jira dice "una fila por locación" al elegir varias regiones; red.dev muestra **una
  sola card con todas las locaciones**. Se deja lo que hace la app real. También sin aplicar, por no verse en la app: las
  pestañas *Most Used / All Conditions* y los códigos SNOMED, los textos exactos de CON-934 ("Condition successfully saved
  to the exam." y los dos errores) y los descriptores en orden alfabético.

**Los tres Edit con el diseño del Figma y nuestra lógica.** `EditFindingDrawer` ahora elige según el finding:

| Finding | Drawer | Figma |
|---|---|---|
| Procedimiento (Add Procedure) | **Edit Procedure**: General Information / Findings / Diagnostic | 5294:85084 |
| Condition en un diente | **Edit Condition**: Selected Area con la rueda y las superficies, descriptores, notas | 5301:149072 |
| Condition sin diente (Extraoral, Intraoral) | **Edit Finding**: Selected Descriptors | 5294:107675 |

- Las filas de datos de arriba (Creation date, Provider, Exams, nombre con su estado) son `DatosHallazgo.tsx`: card con la
  línea azul a la izquierda y sombra suave. La píldora de estado del Figma mide **6,5 px de texto**: se usa la `Pill` chica
  del sistema (10 px), que sí se lee (**anomalía #103**).
- **DescriptorFields** pasa al diseño del Figma en toda la app (New Condition, Edit, Extraoral/Intraoral): rótulo a la
  izquierda y control segmentado (caja gris, la opción elegida en azul). Antes eran píldoras sueltas debajo de cada rótulo.
  La lógica no cambia (una opción por fila, ninguna obligatoria, tocar la elegida la deselecciona).
- El pie es Cancel a la izquierda y Save a la derecha, del mismo ancho (antes estaban al revés). Los drawers ya no
  llevan bajada con el área y la condition: ese dato es ahora una fila.
- **Edit Condition**: el proveedor va como dato, sin editar, como en el Figma. Las superficies y los descriptores se
  corrigen acá, independientes entre sí (CON-2770); el Figma de esta pantalla no trae descriptores, así que van con el
  diseño de Edit Finding debajo del área. **La rueda es la nuestra** (MB/B/DB/O/ML/L/DL), no la del Figma
  (BC/B/D/M/P/PC/O) ni sus nombres ("D - Distal", "M - Masial", "B - Bucal"): es otro vocabulario de superficies, no se
  mezcla sin confirmar con Julián.
- **Edit Procedure**: el Fee sale del arancel UCR del código (`precioUcr`, `data/finanzas.ts`) y se guarda en el finding al
  cargar el procedimiento; si no hay precio, la fila no aparece. Findings y Diagnostic reusan las cards y el buscador de
  Link to finding / Link to diagnosis de New Procedure; un solo Save guarda proveedor, notas y vínculos.
- Una condition de un diente con descriptores ya no se edita desde "Edit Finding" sino desde "Edit Condition" (el e2e se
  actualizó).

Código: `clinical/dental/{RegionDiagram,ExtraOralDiagram,IntraOralDiagram,RegionConditionDrawer,DatosHallazgo,EditFindingDrawer,
EditConditionDrawer,EditProcedureDrawer,DescriptorFields}.tsx`, `clinical/{RegionExam,ExtraOralExam,IntraOralExam,ExamLayout}.tsx`,
`dental/data.ts` (`INTRAORAL_REGIONS`, `Finding.fee`), `data/finanzas.ts`, `pages/ClinicalMode.tsx`. Storybook sin tocar
(se hace al final, cuando Julián lo pida).

### Ajustes: notas, Intraoral más chico, buscadores y contraste con Jira (2026-10-24)

**CON-2770 (Edit Finding), CON-934 (Add condition), CON-1399.** Julián: "edit finding falta el note"; "el intra oral está
enorme, achicalo (tomá de referencia el video)"; "los search deben funcionar como un search: no deberían estar por
default las condition cargadas, deben aparecer cuando las busco".

- **Edit Finding** suma **Notes** y la fila **Treatment Area** (el área del finding). Así cumple CON-2770, que pide
  mostrar fecha, estado, condition, examen y área de tratamiento de sólo lectura, y editar superficie (si corresponde),
  notas y descriptores. El Figma de Edit Finding no trae ni Notes ni Treatment Area: manda Jira.
- **Intraoral** mide como en la grabación de red.dev: unos 740 px de ancho, centrado, en vez de todo el examen.
- **Buscadores**: `ui/search-picker.tsx` (nuevo, `SearchPicker`), el mismo formato que `PersonSearchField`. No muestra
  nada hasta escribir; las coincidencias flotan en un desplegable pegado al input y lo elegido queda debajo con una ✕. Se
  usa en la condition de New Condition (Extraoral/Intraoral), en Findings / Diagnostic de Edit Procedure y en Link to
  finding / Link to diagnosis de New Procedure. **Contradice CON-934**, que lista las condiciones de entrada (pestañas
  *Most Used / All Conditions*) y usa la búsqueda para filtrar: se sigue lo que pidió Julián. El catálogo de
  procedimientos de New Procedure/New Condition de DentAssmt (con embudo, Category y Existing/Planned) **no se tocó**: es
  la pantalla de la app real; queda a confirmar si también pasa a buscador.
- La región con una condition activa se pinta con el celeste del Figma y de red.dev (token nuevo `region-active`,
  `#90dbd5`); el verde de la app sobre el rosa del Intraoral quedaba oliva.
- **Jira consultado**: CON-2770 (Edit Finding, la más nueva, manda sobre CON-1399, de 2025, que además dejaba editar
  locación y estado), CON-3142 / CON-3143 (VOL 2 Edit Procedure / Edit Condition: sin descripción) y CON-774 (Edit
  Procedure del catálogo de admin, no aplica al examen). Para Edit Procedure del examen no hay historia con campos: la
  lógica sigue siendo la nuestra (proveedor, notas, vínculos).

Código: `ui/search-picker.tsx`, `clinical/dental/{EditFindingDrawer,EditProcedureDrawer,NewProcedureDrawer,
RegionConditionDrawer,IntraOralDiagram,RegionDiagram,OpcionesVinculo}.tsx`, `index.css` (`region-active`). Storybook sin
tocar: las historias de RegionConditionDrawer y NewProcedureDrawer que eligen de la lista van a tener que escribir en el
buscador cuando se documente.

### Buscadores como en red.dev (2026-10-24)

Julián, con dos grabaciones de red.dev (New Procedure y Edit Procedure): "es un buscador independiente que busca"; "no me
gusta cómo quedó el diseño del search cuando busco un finding o una condition: lo haría como el video, pero con el estilo
de nuestra app".

- **New Procedure / New Condition (DentAssmt)**: la lista del catálogo queda como está, filtrada por Category, área y
  Existing/Planned. El buscador ya no la filtra: es **independiente**, busca en todo el catálogo del estado elegido y
  abre su propio desplegable encima de la lista, con código, descripción y los alcances posibles (Tooth, Quadrant…).
  Elegir un resultado lo marca en la lista y la desplaza hasta él; si la categoría o el área lo escondían, se limpian.
- **`SearchPicker`**: los resultados son **cards** con el estilo de la app (`TARJETA_INTERNA`) sobre un fondo gris
  claro. Un finding se ve como la card de finding (estado, fecha, nombre en negrita, Exams, Location), un diagnóstico
  como "código - descripción" con el área debajo, una condition con su grupo. Al pasar el mouse aparece la acción
  (vincular o agregar). Lo elegido queda debajo en una card con borde azul y su botón para desvincular o sacar; arriba,
  "Linked findings" / "Linked diagnoses". El input lleva una ✕ para limpiar.
- En red.dev los resultados de Edit Procedure quedan en el panel y no en un desplegable, y los findings aparecen de
  entrada: acá se mantiene el pedido anterior (nada hasta escribir, desplegable como el resto de los buscadores).
  La descripción del diagnóstico es la condition del finding (no hay catálogo de diagnósticos con su texto).

Código: `ui/search-picker.tsx`, `clinical/dental/{OpcionesVinculo,NewProcedureDrawer,EditProcedureDrawer,RegionConditionDrawer}.tsx`.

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

## Los Edit: orden de los datos, dos pestañas y el área de tratamiento (2026-10-27)

**CON-3700 (Findings, cambios de modelo), CON-1761 ([Condition] Treatment Area), CON-2770 (Edit Finding).** Julián:
"el procedure arriba, luego fecha, precio y capaz arriba el precio"; "separá en 2 tabs General de Descriptors tanto en
Edit Condition como en Edit Finding (así queda más corto)"; "Treatment area iría con el símbolo de extra oral o intra
oral, el ícono diseñado igual que cuando marcamos un tooth (fondo azul e ícono en blanco)… cada procedure y finding
tiene un treatment area o no tiene; si tiene, el sistema guarda cuál es esa área y cuál es el valor".

- **Orden de los datos**, según el mockup que mandó Julián después ("nuevo orden"): nombre con su estado → Creation
  date → (Fee, sólo procedimientos) → Exams → Provider → el área de tratamiento al final. Edit Procedure no muestra
  Exams y su proveedor es el select editable de abajo, así que queda nombre → fecha → Fee → área. Un primer intento
  ponía el Fee antes de la fecha y el área antes del examen; quedó descartado.
- **"Edit Condition" se llama "Edit Finding".** Julián: "dice condition pero siempre es finding": una condition
  cargada es un finding, así que el drawer de una condition en un diente (`EditConditionDrawer`, Figma 5301:149072)
  también se titula **Edit Finding**, igual que el de Extraoral/Intraoral. Anomalía: el Figma lo titula "Edit
  Condition". El componente conserva su nombre interno; sólo cambia lo que ve el usuario.
- **El diente encabeza la rueda.** En ese drawer ya no van el título "Selected Area" ni la cabecera "Tooth N ·
  Permanent" adentro de la card: la fila del área (`FilaArea`, Tooth · "20 · Permanent") es la cabecera de una card
  `TARJETA_INTERNA` con la rueda de superficies, "Selected surface" y la ayuda, como en el mockup.
- **Edit Finding (las dos variantes)** pasa a dos pestañas, **General Information** (datos, área, notas) y
  **Descriptors**, con `ui/tabs` en el drawer, como Edit Procedure.
- **Área de tratamiento** (CON-3700, `findings.specs`): `Finding.treatmentArea` guarda `{ tipo, valor }`. Tipos: Tooth,
  Range, Quadrant, Arch, Mouth e Intraoral/Extraoral (en el backend, un único `INTRA_EXTRA_ORAL` con la lista de
  `location`). El valor es el diente, el cuadrante ("Upper Left", código 20), la arcada ("Maxillary", 01), la boca entera
  ("Entire oral cavity", 00) o las regiones marcadas en el gráfico. Se guarda al cargar: Add Procedure / Add Condition
  según el alcance elegido (`areaDeAlcance`), Extraoral / Intraoral con su ubicación. Lo cargado antes, sin el dato, lo
  deduce `areaDeTratamiento` (diente → Tooth, examen Extraoral/Intraoral → su región).
- La fila muestra el ícono del tipo en el cuadrado azul con el ícono en blanco, como el del diente (`IconoArea`,
  `FilaArea`), el nombre del tipo ("Intra Oral", "Quadrant") y su valor. En Edit Procedure reemplaza la fila "Tooth".
- **A validar con usuarios:** si recepción y odontólogos esperan ver "Condition" en algún lugar (la acción del
  odontograma sigue siendo *Add Condition* y el drawer de alta, *New Condition*): cargar una condition y editarla como
  finding es coherente con el modelo, pero conviene confirmar que el cambio de nombre no confunde.
- **Íconos, a confirmar**: diente, boca y arcada son los del design system; Range usa el diente. Para Extraoral e
  Intraoral el Figma no tiene ícono: Extraoral lleva la cara de lucide (`ScanFace`) e Intraoral la boca abierta, que el
  Figma también usa para Quadrant (y acá para Mouth). Conviene que diseño defina un ícono propio para cada tipo.

Código: `clinical/dental/{data.ts,ScopeIcons,DatosHallazgo,EditFindingDrawer,EditConditionDrawer,EditProcedureDrawer}.tsx`,
`clinical/{ExamLayout,RegionExam}.tsx`, `tests/clinical-mode.e2e.ts`.

## Edit Finding: el nombre sin el ícono del diente (2026-10-28)

**CON-2770 (Edit Finding).** Julián, sobre el drawer de una condition en un diente: "en el nombre de la condición creo que
es innecesario el ícono, porque el ícono de la location ya lo pusiste en el tooth".

- La fila del nombre (`FilaNombre`) muestra sólo el nombre y el estado, en los tres Edit. El ícono del área va una sola
  vez, en su fila (`FilaArea`: Tooth, Quadrant, Intra Oral…), y no se repite arriba. Se quitó la prop `alcances`, que
  sólo usaba este drawer.
- Anomalía: el Figma 5301:149072 pone el ícono del diente delante del nombre; acá se saca para no duplicar el dato.

Código: `clinical/dental/{DatosHallazgo,EditConditionDrawer}.tsx`.

## Extraoral e Intraoral: sin región elegida no se carga nada (2026-10-28)

**CON-1398 ([Intra Oral / Extra Oral] Add Finding), CON-1401 ([Intra Oral / Extra Oral] Exam), CON-881, CON-882.**
Julián: "en red.dev, en el flujo de Add Condition y Add Procedure hay una validación antes que te dice que no podés
cargar una condition sin antes seleccionar una parte de la cabeza (para ambos exámenes va esto)".

- **Validación:** en Extraoral e Intraoral, Add Condition y Add Procedure sin ninguna región elegida no abren el drawer;
  avisan con un toast de advertencia: "Select at least one area on the chart to add a condition." / "…to add a
  procedure." (mismo patrón que "Select at least one document to download." de Documents). Lo resuelve `ExamLayout`
  con la prop `regiones`, así vale para los dos botones y los dos exámenes.
- **Add Procedure va a la región.** Hasta ahora, en estos exámenes Add Procedure abría el New Procedure de diente
  ("Upper left", dientes del cuadrante). Las grabaciones de red.dev (2026-10-24) muestran New Procedure con "Selected
  area: Right Malar Region ×": se carga sobre las regiones del gráfico. Ahora `NewProcedureDrawer` con `regiones`
  muestra esas regiones como chips (requeridas, se pueden sacar), sin los íconos de alcance por diente ni el paso
  Surfaces, y guarda `area` = las regiones y `treatmentArea` = Extraoral/Intraoral con ese valor (CON-3700).
- **Si se sacan todas las regiones dentro del drawer** (New Condition o New Procedure), en lugar de los chips dice
  "Select at least one area on the chart." y no deja avanzar ni guardar.
- **Se va "Not Localized".** Anomalía / conflicto con Jira: CON-1398 y CON-1401 dicen que sin locación elegida se usa
  `"Not Localized"`; red.dev hoy valida, y Julián pidió seguir a red.dev. En las grabaciones del 2026-10-24 red.dev
  todavía abría los dos drawers sin región, así que la validación es posterior. Conviene que la historia se actualice
  (no se tocó Jira: es sólo lectura).
- **Texto a confirmar:** no se pudo entrar a red.dev (pide login) para copiar el mensaje exacto de la validación; el
  texto de arriba es provisorio hasta tener una captura.
- **FindingCard** ya no muestra "Descriptors:" vacío: la línea aparece sólo si hay descriptores (una condition sin
  descriptores o un procedimiento por región dejaban el rótulo solo).

Código: `clinical/{ExamLayout,RegionExam}.tsx`, `clinical/dental/{NewProcedureDrawer,RegionConditionDrawer,FindingCard}.tsx`,
`tests/clinical-mode.e2e.ts`.

## El Overview sin scroll: la tabla flota desde View Problem List (2026-10-29)

Julián: en Clinical Mode el ícono de la tabla tiene que ser igual al de las demás pantallas, en la misma ubicación y
flotante, para ver toda la pantalla a simple vista sin scroll.

- El Overview tenía la **Problem List / Procedures** fija debajo del chart (la pantalla medía 1.274px a 829 de alto, 445
  más que la ventana). Ahora la tabla sale del flujo y se abre **flotando** desde el botón *View Problem List* (ícono
  `Table2`), el mismo de los exámenes: arriba a la izquierda del contenido, blanco, con el texto al pasar el mouse y el
  tooltip "Open the patient's problem list". Página: 1.274 → 891px a 1519×829 (en 1080 de alto entra entera).
- Una sola pieza: `ProblemListFlotante` (botón + tooltip + popover con la tabla). `ExamLayout` ya no arma su propio
  popover: la usa en la fila de acciones. Con `?procedure=` (el link del Ledger) el Overview abre la tabla ya en
  Procedures con esa fila, como antes.
- El botón está también con el chart ampliado, donde antes la tabla se escondía.
- Sin cambio de contenido: las mismas pestañas, filtros, filas y acciones, ahora en el flotante.
- **Anomalía de nombre:** el pedido habla de "Clinical Notes"; no hay pantalla con ese nombre en la app (sólo la
  Clinical Note que se ofrece firmar al cerrar el encuentro). Se tomó como el Overview de Clinical Mode, que es donde la
  tabla estaba fija. Confirmar con Julián.
- **A validar con usuarios:** si el odontólogo abre seguido la tabla en el Overview (en ese caso conviene dejarla
  anclada) o la consulta de paso; y si el botón de sólo ícono se descubre sin el texto.
- `tests/clinical-mode.e2e.ts`: los tests que usaban la tabla del Overview abren primero *View Problem List*; los de
  consentimiento cuentan el dialog *Consent required* (el popover de la tabla también es `dialog`).

## El fondo del panel del examen llega hasta el borde de Findings (2026-10-29)

Julián, con captura: en los exámenes (Extra Oral entre otros) el panel blanco de la derecha quedaba corto -terminaba
bien antes que la lista de Findings de la izquierda y dejaba a la vista una franja del gris de la página abajo.

- La fila de `ExamLayout` (columna de Findings + columna del examen) tenía `lg:items-start`: cada columna tomaba sólo
  el alto de su propio contenido, sin importar la otra. Pasa a `lg:items-stretch` -el default de flexbox, que se había
  pisado a propósito- así las dos columnas quedan parejas, a la altura de la más alta.
- Eso sólo empareja la columna; el panel propio de cada examen (el borde con el gráfico, el odontograma, el
  "Planned" de los exámenes sin armar) seguía siendo alto por su contenido. Ahora `ExamLayout` envuelve `children` en
  un `div` `flex-1` y cada panel (`RegionExam`, `DentalAssessmentExam`, el `enConstruccion` de `ClinicalMode`) lleva
  `h-full`: el fondo blanco (o el punteado de Extra/Intra Oral) estira hasta el final de esa columna, no sólo el
  contenido.
- Vitals (`findings={false}`, sin columna de Findings) no cambia: con una sola columna `items-stretch` no tiene nada
  contra qué emparejar.
- Cuando el examen tiene más contenido que Findings (DentAssmt con el odontograma completo), ahora es la columna de
  Findings la que se estira pareja -antes quedaba corta del lado del examen-.

Código: `clinical/{ExamLayout,RegionExam,DentalAssessmentExam}.tsx`, `pages/ClinicalMode.tsx`.

## Treatment Plan: Estimate details desde el Total Amount (2026-10-28)

**CON-3710 (Botón manual de calcular estimations), CON-2529 (Actualización de valores frente a cambios del plan)**, epic
CON-3695 (indexado en `treatments.md`). Julián: el botón del precio del Treatment Plan lleva a una pantalla con el
detalle en tabla. Referencia: su prototipo `estimate_details_interactive_1.html` (no está en el Figma). red.dev pide
login, así que la pantalla de ahí no se pudo ver.

- **Entradas:** el `Total Amount` del caso (en la fila de campos y plegado en el encabezado) y el `Total amount` de las
  cards del Overview pasan a ser botones con chevron. La card entera sigue abriendo el caso: el botón del total va encima
  de una capa que cubre la card (un botón no puede ir dentro de otro).
- **Pantalla** (`EstimateDetails`): reemplaza al rail y al caso a todo el ancho —la tabla tiene nueve columnas— y se
  vuelve con "Back to Case". Encabezado con el caso, estado de la estimación, fecha del último cálculo y la acción;
  cinco totales (Plan case total, Deductible applied, Insurance portion, Insurance adjustments y Patient portion, este
  resaltado); "Procedure breakdown" agrupado por visita (plegable) con Amount charged, Allowable amount, Coverage %,
  Copayment, Deductible applied, Insurance portion, Insurance adjustment y Patient portion, y la fila Case total.
- **Estados:** Not calculated (estado vacío + Calculate estimates), Up to date, Update needed (los números son el cálculo
  anterior y se dice), Updating estimates… (spinner, se siguen viendo los anteriores), Update failed (Alert + Retry
  update) y Locked (desde Pending; "Locked at presentation" desde Presented). Update failed se ve con Prototype
  controls (abajo).
- **Regla (CON-2529):** sólo se calcula en Planning y con permiso sobre la ubicación; después la estimación es de sólo
  lectura. Calcular actualiza todas las alternativas en Planning del grupo ("Updates all treatment alternatives").
  Sin amount charged no se estima.
- **Disparador implementado:** mover un procedimiento de visita (trigger 8 de CON-2529) deja la estimación en Update
  needed. La estimación guarda la foto del plan con la que se calculó: la tabla muestra esa foto hasta recalcular.
- **Aviso "Ins. est. update available"** (CON-2529, paso 2-4): en el caso en Planning con la estimación desactualizada,
  al lado del Total Amount. Abre la confirmación "Insurance Estimate Update Available" con la copia de la historia y
  "Update" recalcula.
- **Desviación del prototipo:** con la estimación al día el botón no desaparece, queda como secundario "Recalculate".
  CON-3710 pide poder calcular a mano "para corroborar los resultados" mientras se arma el plan.
- **Desviación del prototipo:** en celular la columna Procedure queda fija y los montos scrollean de costado.
- **Dato corregido:** el `total` de cada caso sale ahora de la suma de sus fees. Era un número suelto (231.12) que no
  cerraba con los procedimientos ($1,872.00 con 8 de $234): al abrir el desglose se iba a leer como error. Los totales
  de cada visita ("$100.000") siguen como estaban.
- **Mock del cálculo** (`data/estimaciones.ts`): cobertura por categoría del CDT (D0-D1 100 %, D2-D4 80 %, resto 50 %),
  allowable del 90 % / 85 %, deducible de $50 que se consume en orden en lo no preventivo, copago 0. Charged = insurance
  + adjustment + patient en cada fila. Arranque: Periodontists Recommended desactualizado (la foto no tiene el último
  procedimiento de la Visit 2), Periodontist Alternative sin calcular, el resto calculado.

**Segunda vuelta (Julián, mismo día):**

- La pill del estado va **al lado del título**, no debajo.
- Sin "Last calculated …", sin el texto bajo el botón ("Updates all treatment alternatives") y sin bajada en Up to date
  ("No changes affecting estimates…"): con la pill alcanza. El resto de los estados conserva su bajada porque dice algo
  que la pill no (que los números son del cálculo anterior, que está congelado). Calcular sigue actualizando todas las
  alternativas del grupo; lo dice el toast.
- El rótulo de arriba ("Treatment case · …") pasa al rótulo chico del sistema (el de ListGroup): 11px, semibold,
  `tracking-wide`, `text-ink-muted`. Tenía 10px y `tracking-[0.12em]`, demasiado interletrado.
- **Prototype controls**, como en su HTML: una franja punteada arriba de la pantalla con el escenario (Update needed /
  Up to date / Not calculated / Update failed / Presented / Locked), "Simulate plan change" y "Fail next calculation".
  Es una herramienta de demo, no parte del producto: el escenario fuerza la estimación (`forzar`) aunque el estado del
  caso diga otra cosa, y así Update failed y Locked se pueden mostrar en cualquier caso. Antes de pasarlo a los devs
  hay que sacarlo o esconderlo detrás de un flag.

A validar con usuarios: si recepción entiende "Allowable amount" e "Insurance adjustment" sin ayuda (quizá un InfoTip en
el encabezado); si el aviso con confirmación suma o alcanza con el botón de la pantalla; y si Patient portion es el dato
que más buscan (hoy es el único resaltado).

Código: `clinical/{EstimateDetails,TreatmentPlanSection,TreatmentPlanList}.tsx`, `pages/ClinicalMode.tsx`,
`data/{estimaciones,treatment-plan}.ts`, `tests/treatment-plan.e2e.ts`.

## CON-4052: acciones del procedimiento y su consentimiento (2026-11-02)

**CON-4052** ([Procedure] Mostrar las acciones según el estado del procedimiento y el contexto del treatment plan), epic
CON-3939 (indexado en `treatments.md`); se cruza con **CON-2980** (Waiting for consent → Accepted). Julián pasó dos prototipos HTML: el primero
(*procedure_actions_prototype*) con los escenarios del ticket, y el que manda (*treatment_procedure_consent_revised*), con
los estados del consentimiento del procedimiento y cómo funciona el menú ⋮. Pidió el estado y el comportamiento, no el
diseño: todo va con las piezas del design system.

**El menú ⋮** (`accionesProcedimiento.tsx`: `accionesDe`, `ItemsAcciones`), el mismo en Unassigned, en las visitas de un
caso y en Procedures del Overview:

| Procedimiento \ plan | Suelto | Planning / Pending / Presented | Waiting for consent | Accepted / In progress | Discarded / Cancelled / Expired |
|---|---|---|---|---|---|
| Planned | Edit · Complete · Refer · Discard · Delete | Edit · Complete (bloqueado) · Refer · Discard · Delete | — | — | Edit |
| Pending | — | — | Edit · Start y Complete (bloqueados) · Refer · Discard | Edit · Start · Complete · Refer · Discard | Edit |
| In progress | Edit · Complete · Discontinue | | | Edit · Complete · Discontinue | Edit |
| Completed, Referred, Discarded, Discontinued | Edit | Edit | Edit | Edit | Edit |

- Lo incompatible con el estado **se oculta**; Start y Complete bloqueados por el plan **se ven deshabilitados** con el
  tooltip ("This procedure cannot be started or completed until its treatment case is accepted and its treatment plan is
  accepted or in progress."; Julián cambió el del ticket, que hablaba de "still being planned or waiting for consent").
  Se pueden enfocar con el teclado para leerlo; el texto también va como `aria-describedby`.
- **Presented es igual que Planning** (Julián, mismo día; faltaba en el prototipo): Edit · Complete bloqueado · Refer ·
  Discard · Delete, sin Start y sin columna Consent. Pending (Finish Planning) también.
- **Start no sale de Planned** (no existe esa transición) y **Delete sólo de Planned**. **Pending** no se elige a mano:
  aceptar el caso pasa sus Planned a Pending.
- El atajo de Complete de la fila (el ícono) sigue al menú: está si el menú lo ofrece y bloqueado si allá lo está.
- **Qué abre cada acción** (del prototipo): Edit, un drawer con las notas ("Only authorized fields can be edited. Notes do
  not change clinical state."), que en Procedures se ven en la columna Note; Refer, Discard y Discontinue, una
  confirmación "{Acción} procedure" con el cambio de estado; Delete suelto, "Are you sure you want to delete this
  procedure? This action cannot be undone."; Delete en un caso, el alcance con tres salidas: Cancel · **Delete from Tx**
  (sale del caso y va a Unassigned) · **Delete Procedure**. Como dice el diálogo, Delete no tiene Undo; el resto sí.

**El consentimiento del procedimiento** (no el del caso, que es el bloque de arriba):

1. **Cinco estados**, los del prototipo: *Not generated* (hay template, no hay documento), *Not sent* (generado, sin
   mandar), *Pending* (mandado, falta la firma), *Signed* y *Not required* (sin template). **Expired sale**: estaba desde
   2026-09-30 y el prototipo no lo tiene.
2. **La columna Consent** se ve con el caso aceptado (Waiting for consent, Accepted, In progress, y Cancelled o Expired si
   se había aceptado: `Caso.aceptado`). No en Planning, en Unassigned ni en un caso descartado. Está también en Procedures
   del Overview, con la misma regla.
3. **Tocarla**: con documento (Not sent, Pending, Signed) abre el **detalle del consentimiento** (`ConsentDetail`), que es
   lo que pidió Julián: la hoja de Consent Templates con los datos del paciente y, al lado, las firmas de paciente y
   provider con su botón Sign (drawer con las cinco afirmaciones, y la firma dibujada o escrita). Firmar ahí no repite el
   cambio clínico. Sin documento avisa: "No document yet. Start or Complete initiates consent management when allowed." o
   "No mapped template: no specific consent flow.". También se abre con `?case=…&consent=…` y desde el detalle de la fila.
4. **Start y Complete** (`useFlujoConsentimiento`, el mismo en las dos pantallas): Signed o Not required, se aplica
   directo; Pending, Consent required con *Continue without signed consent* y *View consent*; Not generated o Not sent,
   *Send consent and sign later* (genera si hace falta, manda y aplica). **Sign now** abre *Review and sign consent*
   ("Opening this view does not sign the document."; Back vuelve al diálogo) y, firmado, *Consent signed*: *Cancel clinical
   change* deja el procedimiento como estaba con el consentimiento ya firmado; *Confirm Start/Complete* lo aplica.
5. **El plan pasa a In progress** con el primer Start de un caso Accepted. Se suman los estados de caso **In progress**,
   **Cancelled** y **Expired**: Expire y Cancel ya no dejan el caso en Discarded.
6. **CON-2980**: firmar el consentimiento **del caso** (el bloque de arriba, las dos firmas) pasa un caso en Waiting for
   consent a Accepted. Firmar el de un procedimiento no lo cambia (así lo aclara el prototipo).

**Lo que cambia de antes** (2026-10-17): Waiting for consent ya no cuenta como aceptado (`CASO_LISTO` sale); el aviso
"Procedure cannot be updated" ya no aparece porque Start y Complete bloqueados no se pueden elegir (`avisarCasoNoListo`
queda sólo en su story); "Sign now" ya no es un aviso de "not available"; Rollback sale del menú de procedimientos
(CON-4052 no lo tiene); la columna Consent ahora también está en Procedures.

**Datos de ejemplo**: Endodontic Treatment (Accepted) tiene en la Visit 2 un Signed, un Pending a medio firmar (falta el
provider) y un Not generated; Restorative Plan (Waiting for consent) un Pending y un Not sent; Bridge Option un Not
required. En Procedures, D2950 y D2954 son los del caso aceptado.

**Anomalías / desvíos del prototipo**: el prototipo muestra la falla al mandar con un simulador; acá queda el lugar en el
diálogo (`error` en `ConsentRequiredDialog`, Alert danger) sin disparador. Complete en Treatment Plan sigue pasando
primero por *Complete Procedure* (las condiciones vinculadas, Figma 4122:250957): el prototipo dice que los flujos
existentes no se reproducen. El caso Cancelled del prototipo (con el caso aceptado) se arma cancelando un caso aceptado.

**A validar con usuarios:** si recepción entiende la diferencia entre el consentimiento del caso (arriba) y el de cada
procedimiento (la columna); si *Cancel clinical change* después de firmar se lee como "no pierdo la firma"; y si el
tooltip de Start/Complete bloqueados alcanza o conviene decir qué falta ("Waiting for the patient's consent").

Código: `clinical/{accionesProcedimiento,ConsentDetail,ConsentRequiredDialog,ConsentBlock,TreatmentPlanSection,ProblemList}.tsx`,
`data/{treatment-plan,clinical-mode}.ts`, `pages/ClinicalMode.tsx`; e2e en `tests/{treatment-plan,clinical-mode}.e2e.ts`.

### Cada escenario y cada consentimiento como en el prototipo, la hoja a todo el ancho (2026-11-02)

Julián pidió revisar cómo reacciona cada escenario del HTML (*Scenario* × *Specific procedure consent*). El HTML del link
de SharePoint es el mismo que pasó adjunto; ese link y el de red.dev piden login y no se pudieron abrir desde acá.

1. **Un procedimiento suelto también tiene consentimiento** (hay template): no se ve en Unassigned, pero su Complete pasa
   por Consent required como en un caso, sin la línea del caso. Los de ejemplo arrancan en Not generated (uno, Not
   required).
2. **Send consent and sign later** genera el documento si no había (Not generated → Not sent) y lo manda. Si el envío
   falla, el procedimiento no cambia y el diálogo lo dice ("The consent could not be sent. The procedure has not
   changed. Retry using the same document, or sign now."); se reintenta con el mismo documento.
3. **Sign now** genera el documento aunque después se vuelva con Back o se cancele.
4. **View consent** abre el documento en un drawer (*Procedure consent*: "Specific consent for this procedure — not the
   treatment case consent.", estado y firmas) y **Back** vuelve al diálogo con el pedido intacto. Antes salía a la
   pantalla del consentimiento y se perdía el Start o Complete.
5. ~~Prototype controls~~: sacados el mismo día (ver abajo); las variantes son datos reales.
6. **Escenarios que no tenían caso**: Night Guard Plan (In progress), Whitening Plan (Cancelled después de aceptar, con
   la columna Consent) y Sealant Plan (Expired antes de aceptar, sin columna). Los cerrados no van a las cards del
   Overview.
7. **La hoja a todo el ancho** en el detalle del consentimiento (pedido de Julián): las firmas pasan arriba, en dos
   tarjetas lado a lado, y el documento ocupa el ancho de la pantalla sin el tamaño de carta (`ConsentDocument
   ancho="completo"`). Al pie de la hoja quedan **las dos firmas estampadas**, la del paciente (*Patient / Legal
   Guardian*) y la del provider, cada una con el trazo dibujado (o el nombre escrito) sobre la línea y su fecha.

**Pendiente:** el diseño de la firma de red.dev (el consentimiento y *Patient signature*) no se pudo ver: el link pide
login. Lo armado sigue el patrón del documento; conviene ajustarlo con capturas.

**Fuera del prototipo:** en Procedures del Overview, los sueltos no tienen datos de consentimiento y cambian directo.

### Variantes reales, Complete como el HTML y la firma de red.dev (2026-11-02, 3ª vuelta)

Julián, con un video de red.dev (consentimiento del procedimiento, *Patient Signature* y *Provider Signature*):

1. **Sin Prototype controls.** Lo del HTML eran las variantes para ver, no controles de la pantalla: ahora son
   procedimientos reales. Endodontic Treatment (Accepted), Visit 2: Signed (D3330, derivado), Pending a medio firmar
   (D2950), Not generated (D2954), Not sent (D2750), Not required (D0230) y Signed (D9910, Start directo). Night Guard
   Plan (In progress): D1110 cuyo envío **falla** (`envioFalla`). Unassigned: D2330 Not generated, D2331 Not sent, D7210
   Pending, D4910 Signed y D1206 Not required (no se ven en la tabla; Complete actúa según cada uno).
2. **Complete como el HTML**: de la fila, del ícono o de la barra va directo al consentimiento. Sale el paso previo
   *Complete Procedure* (las condiciones vinculadas del Figma 4122:250957): `DialogoCompletar` queda sólo en su story.
3. **La pantalla del consentimiento, como la de red.dev** con el design system: arriba *Back*, "Procedure Consent - código
   nombre", el estado y *View PDF*; "Preparing document..." mientras carga; el documento a todo el ancho; abajo, fijos,
   *Patient Signature* (secundario, izquierda) y *Provider Signature* (primario, derecha). Firmada, cada uno queda como
   "Patient signed fecha". Las firmas quedan estampadas al pie de la hoja.
   - **Patient Signature** (drawer): Printed Name e Initials (se completan solas), *Adopt Signature* (el nombre en letra
     de firma con las iniciales) o *Draw*, la vista previa con *Delete*, el texto legal de red.dev y *Cancel* / *Adopt
     and Sign*. **Desvío:** el paciente marca primero las cinco afirmaciones en el documento (el template ya dice "must be
     completed before the patient can sign"); hasta entonces el botón está deshabilitado y lo explica.
   - **Provider Signature** (drawer): "For security and legal purposes, please re-enter your credentials to sign this
     document electronically.", Email y Password (con ojo); *Sign* deshabilitado hasta completar. En el mock, cualquier
     credencial firma.
   - *Sign now* (Consent required) usa la misma firma con las afirmaciones arriba y *Back* / *Record signature*.
   - Salen "Send to patient" / "Send again" y los avisos de la pantalla: red.dev no los tiene; se manda desde el flujo.
4. **Los consentimientos no van uno abajo del otro**: van en el **historial** del bloque del caso (el reloj). El
   drawer *Consent history* lista primero cada *Procedure Consent* del caso con su estado y sus firmas (los que tienen
   documento se abren) y después las versiones del consentimiento del caso.
5. **Tooltip de la columna Consent**, como en red.dev: "Procedure Consent - código nombre" y "Open to present it to the
   patient for signature" (o, sin documento, lo que pasa). El detalle de la fila nombra el consentimiento igual.

A validar con usuarios: si el provider espera volver a poner la contraseña en cada firma o una vez por sesión; si
recepción entiende que el paciente marca las afirmaciones en el documento antes de *Patient Signature*.

## CON-4052: Sign now lleva al consentimiento, firma en pop up e historial único (4ª vuelta, 2026-11-02)

Pedido de Julián tras ver la 3ª vuelta. Jira: CON-4052 (con CON-2980 para el paso a Accepted).

1. **Sign now ya no abre un drawer**: genera el documento si no había y lleva a la pantalla del consentimiento del
   procedimiento (`ConsentDetail`). Arriba, un `Alert` dice "Sign to start/complete this procedure": con las dos firmas
   aparece *Consent signed* (Cancel clinical change / Confirm Start|Complete) y recién ahí cambia el procedimiento. Back
   deja el procedimiento como estaba (el consentimiento conserva lo firmado). Si el pedido era de varios, se firman de a
   uno y al terminar el último se confirma el cambio de todos (`pendiente.cola` en `TreatmentPlanSection`).
   Desde Procedures (`ProblemList`), Sign now cambia a la pestaña Treatment Plan con `DestinoClinico.accion`; el cambio se
   confirma ahí, en el procedimiento del caso (las dos listas del mock tienen estado propio: Procedures no se actualiza).
2. **Firmar abre un pop up** (`ui/dialog`), no un drawer: en red.dev esos botones llevan a un portal de firma, así que
   la ventana lleva la cinta "Secure signing portal". Es una excepción deliberada a "pop ups = drawer" porque representa
   otra página. Mismo contenido que antes (Patient Signature: Printed Name, Initials, Adopt Signature / Draw, preview,
   texto legal; Provider Signature: email y contraseña de nuevo); pie con dos botones del mismo ancho. El drawer de
   "Review and sign consent" con las cinco afirmaciones desapareció: las afirmaciones se marcan en el documento.
3. **Historial único** (el reloj): una sola línea de tiempo con el consentimiento del caso y el de cada procedimiento,
   lo más nuevo arriba; lo que espera una firma no tiene fecha y va primero (punto ámbar). Cada ítem dice el evento, el
   documento ("Case consent v3" o "Procedure Consent - D2950 …", este último abre su pantalla) y fecha. No son el mismo
   documento (el del caso se firma para aceptar el plan; el del procedimiento, para actuar sobre él), por eso se integran
   en vez de sacar uno. El bloque de la pantalla sigue mostrando sólo el último consentimiento del caso.

**Para validar con usuarios:** si el pop up de firma en el consultorio se entiende como "portal" (¿se espera que el
paciente firme en otra pantalla/tablet?), y si el historial mezclado se lee bien o conviene un filtro Case / Procedure.

## CON-4052: el bloque Informed Consent con las firmas en su propia fila (2026-11-02)

Pedido de Julián sobre una captura: con el bloque angosto los íconos (historial y menú) caían a una segunda fila a la
izquierda. Ahora la fila de arriba es el título con su estado y, a la derecha, los dos íconos; **Patient y Provider van
abajo, en una fila propia**, con el nombre siempre visible (antes se escondía con la card angosta). Mismo orden en
escritorio y celular; en celular el título se parte en líneas y las firmas quedan una debajo de la otra.

## CON-4052: una sola card de Informed Consent por caso (2026-11-02)

Julián mostró en video que, al pasar de un caso a otro en el rail, el bloque Informed Consent se apilaba (una card más
cada vez). Causa: el bloque y `VistaCaso` eran hermanos con la misma `key` (el id del caso) y React duplicaba el
bloque. Ahora el bloque lleva `key="consentimiento-<id>"`. Siempre hay **una sola** card de Informed Consent arriba del
caso; todo lo demás (versiones del caso y consentimientos de cada procedimiento) vive en **Consent history** (el reloj).
Planning, Pending y Presented siguen sin card. e2e: "al cambiar de caso queda una sola card de Informed Consent".

## CON-4052: Back del consentimiento vuelve al Consent history (2026-11-02)

Si el consentimiento de un procedimiento se abrió desde el Consent history (el reloj), **Back vuelve a ese drawer** y no
al caso. El estado del historial (`historial`) vive en `TreatmentPlanSection` y `ConsentBlock` lo recibe controlado
(`historial` / `onHistorial`), porque el bloque se desmonta mientras se ve el consentimiento. Desde la columna Consent o
Sign now, Back sigue volviendo al caso. e2e: "el historial del caso lista los consentimientos de cada procedimiento".

## CON-4119: los estados de la columna Consent (2026-11-11)

**CON-4119** ([Patient Procedures] Visualización y estados de la columna Consent en el listado de procedimientos), epic
CON-3118 ([Consent] Procedure). Pedido de Julián: actualizar los valores del consentimiento del procedimiento en
Treatment Plan por los de la historia. Reemplaza los cinco estados del prototipo de CON-4052 (punto 1 de 2026-11-02).

| Antes (prototipo CON-4052) | Ahora (CON-4119) | Tooltip (tal cual la historia) | Color |
|---|---|---|---|
| Not required | **Not required** | sin tooltip | gris atenuado (`ink-faint`) |
| Not generated | **Not generated** | "Consent will be automatically generated 24h before the appointment, or when starting/completing the procedure." | gris (`ink-muted`) |
| Not sent | — (se ve como Not generated) | | |
| Pending | **Requested** | "Consent requested, pending patient signature." | violeta (`purple-fg`; ámbar hasta el 2026-12-22) |
| Signed | **Accepted** | "Consent signed and accepted." | verde (`dash-ok-fg`) |
| — | **Rejected** | "Consent rejected by patient." | rojo (`dash-bad-fg`) |
| — | **Discarded** | "Consent discarded." | gris (`ink-muted`), ícono de anulado |

1. **Not sent desaparece.** Era "generado, sin mandar": el `PENDING` interno de la historia (regla 2), que no se le
   muestra al usuario. Mientras el documento no salió al paciente, la columna sigue en *Not generated*. Por eso, si el
   envío falla (*Send consent and sign later* en Night Guard Plan, D1110), el consentimiento queda *Not generated* y no
   *Not sent*; el diálogo sigue diciendo que no se pudo mandar.
2. **Se mantiene el formato de la columna** (ícono + palabra en el color del estado, no una pill con borde): es la pieza
   que ya estaba y la historia pide el estado y el color, no un componente nuevo. El encabezado del detalle sí usa `Pill`
   (`warning`, `success`, `danger`, `neutral`).
3. **Tooltip**: primero el nombre del consentimiento ("Procedure Consent - código nombre", como en red.dev) y abajo el
   texto de la historia. Reemplaza a "Open to present it to the patient for signature" y a los dos textos del prototipo
   ("No document yet…", "No mapped template…"). *Not required* no tiene tooltip ni nada que abrir: pasa a ser texto, no
   botón. En pantallas táctiles no hay hover: tocar *Not generated* muestra el mismo texto como aviso.
4. **Qué abre cada uno**: *Requested* y *Accepted*, el detalle del consentimiento como antes. *Rejected* y *Discarded*
   también abren el documento, pero **ya no se firma**: en el pie, en lugar de los dos botones, queda el texto del
   estado + "It can no longer be signed." y las afirmaciones no se pueden marcar (`consentimientoCerrado`).
5. **Start y Complete** (regla 4 de la historia, con CON-4052): *Accepted* o *Not required*, directo; *Requested*,
   Consent required con *Continue without signed consent*; *Not generated*, *Rejected* o *Discarded* (`sinPedir`),
   Consent required con *Send consent and sign later*, que genera un documento nuevo y lo deja *Requested*. *Sign now*
   también lo deja *Requested* (generado y esperando la firma, asistida) aunque después se vuelva con Back.
6. **Firmas**: con una firma sigue *Requested*; con las dos, *Accepted* (`estadoTrasFirma`).
7. **Consent history** (el reloj): un consentimiento rechazado o descartado aparece como "Rejected by patient" o
   "Discarded" (punto gris), no como "Not signed yet".
8. **Datos de ejemplo**: Endodontic Treatment, Visit 2: Accepted (D3330), Requested a medio firmar (D2950), Not
   generated (D2954), **Rejected** (D2750), Not required (D0230) y Accepted (D9910). Restorative Plan: Requested y Not
   generated. Whitening Plan (cancelado después de aceptar): los dos **Discarded**. Unassigned (no se ven en la tabla):
   Not generated, Rejected, Requested, Accepted y Not required.

**No cambia:** el consentimiento **del caso** (el bloque Informed Consent de arriba: Pending / Signed / Expired) es otra
entidad y la historia no lo nombra. Tampoco cambia dónde se ve la columna (ver anomalías).

**Anomalías / lo que la historia deja abierto:**

- La historia dice que la columna aplica igual en **Unassigned Items**; acá Unassigned y los casos sin aceptar siguen
  **sin columna Consent** (decisión de Julián del 2026-10-06 y prototipo de CON-4052). Falta definir cuál manda.
- La regla 3 ("Tooltip informativo") está vacía en Jira.
- La historia admite "`Not required` (o `—`)": se dejó la palabra, que dice más que el guion.
- No hay historia para lo que pasa al tocar **Start / Complete con el consentimiento Rejected o Discarded**: se resolvió
  pidiendo uno nuevo (punto 5). CON-2928 habla del rechazo del consentimiento del caso, no del de un procedimiento.
- La "actualización reactiva" (criterio 4) no se puede mostrar sin backend: en el mock el estado cambia al mandar o firmar.
- *Not required* en `ink-faint` es el "gris atenuado" que pide la historia, pero su contraste sobre blanco es bajo
  (≈2,6:1): conviene revisar si alcanza o si pasa a `ink-muted` como Discarded.

**A validar con usuarios:** si recepción distingue *Not generated* de *Not required* sin leer el tooltip; si *Requested*
se entiende como "falta que firme el paciente" (antes decía Pending); y qué esperan hacer frente a un *Rejected* (¿volver
a pedirlo, o hablar con el paciente antes?).

Código: `data/treatment-plan.ts` (`ConsentProcedimiento`, `AYUDA_CONSENTIMIENTO`; salen `SIN_DOCUMENTO` y
`AVISO_CONSENTIMIENTO`), `clinical/{ConsentDetail,ConsentRequiredDialog,ConsentBlock,TreatmentPlanSection,ProblemList,RecordDetail}.tsx`;
e2e en `tests/treatment-plan.e2e.ts` ("la columna Consent muestra los estados de CON-4119").

## CON-4144 · El encuentro de CON-1612 y textos de red.dev (2026-11-13)

Comparativa con red.dev del Overview, la barra y la Problem List (ticket CON-4144, asignado a Abril). El layout ya está
decidido (odontograma de DentAssmt, tabla flotante, botoneras Exams/Records): se deja como está.

1. **Botón del encuentro con los estados de CON-1612**. Antes el pill alternaba *Start / Pause Enconter*. Su menú tenía
   *End encounter*, *Discard encounter* y *Encounter settings*: dos no hacían nada y ninguno sale de Jira. Además, el menú
   no se veía, porque la barra tiene `overflow-x-auto` y lo cortaba. Ahora:
   - Sin empezar: "Start Enconter", sin menú: no hay nada que pausar ni cerrar.
   - En curso: "Complete Encounter" (lo cierra y ofrece firmar la Clinical Note, como hacía End encounter). El menú
     ofrece *Pause Encounter* y *Discharge Patient*, como red.dev.
   - En pausa (*On hold*): pill ámbar "Pending Encounter", el mismo de la ficha. Al tocarlo se retoma; el menú ofrece
     *Complete Encounter* y *Discharge Patient*.
   - El menú es el `DropdownMenu` del sistema: se abre en un portal y ya no lo corta la barra.
   - `ClinicalTopBar` pasa de `encuentro: boolean` a `EstadoEncuentro` ('sinEmpezar' | 'enCurso' | 'enPausa').
2. **"Mark as…"**: el 2026-10-05 se copió "Mark As" de red.dev, que hoy dice "Mark as". Se alinea en el menú de la
   Problem List y en las acciones de los exámenes (`dental/actions.ts`).
3. **"Rows per page:"** en la Problem List, Procedures, Lab Order y los registros. Decían "Show:", distinto de la tabla del
   sistema y de red.dev. Settings › Accounts decía "Mostrar:", en castellano: también pasa a "Rows per page:".
4. **A definir con Julián**:
   - Los nombres de los exámenes. red.dev usa Vitals, ROS, Physical, Extraoral, Intraoral, Dental assessment, Periodontal
     y Radiographic; nosotros, los del Figma (Ros, BMI, ATM/O-F, Intra Oral, DentAssmt, Radiography…).
   - Un solo formato de fecha. Clinical Mode usa día/mes; red.dev y el Ledger, mes/día; Documents, "Oct 27, 2026".
   - "Start Enconter" sin la u, que viene del Figma.
5. **A validar con usuarios**: si en recepción se entiende la pausa por el color ámbar, y si "Discharge Patient" en el
   mismo menú que Pause se toca por error (hoy no pide confirmación, como en red.dev).

### Decisiones de Julián sobre CON-4144 (2026-11-13)

1. **Exámenes con los nombres y el orden de red.dev**: Vitals, ROS, Physical, Extraoral, Intraoral, Dental assessment,
   Periodontal y Radiographic. Salen BMI y ATM/O-F: no existen en red.dev (el BMI está adentro de Vitals, en
   Anthropometry) y acá eran pestañas en construcción. El rótulo del área de tratamiento de los Edit también pasa a
   Intraoral / Extraoral. La columna *Exam* de la Problem List sigue con los nombres de los datos (Dental Assessment,
   Radiography).
2. **Un solo formato de fecha: MM/DD/YYYY, como red.dev**, en toda la app: tablas, detalles, cards, campos de fecha
   (DatePicker de formulario, `formatMDY` en `lib/fecha.ts`) y el campo tipeado de Insurance ("MM / DD / YY"). Los datos se
   pasaron a ese formato y `ordenFecha` (Treatment Plan) lo lee así.
   - Quedan en texto los títulos y las frases: el saludo ("Thursday - November 13, 2026"), el selector de la barra del
     Dashboard ("Feb 28, 2026"), la semana de la agenda, "moved to Mar 3" en los avisos y las fechas relativas de
     Notifications.
   - Las claves internas dd-mm-aaaa de la agenda y del Dashboard no cambian: no se muestran.
3. **"Start Encounter"** con la u, en la barra de Clinical Mode, en la ficha y en el popup del paciente del Dashboard.
4. **El botón de la ficha, igual que el de Clinical Mode**, con el mismo estado (`lib/encuentro.ts`, `useEstadoEncuentro`).
   - Sin empezar: *Start Encounter*, que además lleva a Clinical Mode (CON-2994).
   - En curso: *Complete Encounter*, que ofrece firmar la Clinical Note; si se deja para después, queda *Pending
     Signature*. El menú ofrece *Pause Encounter* y *Discharge Patient* (`OpcionesEncuentro`).
   - En pausa: *Pending Encounter* en ámbar.
   - Antes el menú de la ficha elegía directamente entre los dos estados del Figma.

## 2026-11-16 · CON-2212 · CON-2321 · CON-2214 · CON-1397 · Figma: segunda a cuarta tanda de Clinical Mode

Documentación en el archivo de flujos (`scripts/figma/flujos/clinical-mode-2.mjs`, `-3` y `-4`):

- **Capturado de la app:** Treatment — Workflows (7), Radiography — Gallery, Upload & Viewer (3), Lab Order — List & Actions
  (4), Dental Assessment — Tooth & Findings (7) y New Procedure (4: planned, filtro por área, existing y superficies).
- **Adecuado desde Platform Design** (en la app son placeholders «Planned»): Prescription (lista y New Prescription),
  Referral (lista y create), ROS · General y Treatment History. Se capturó el shell real de la app con la pestaña activa y la
  guía del flujo; el placeholder se reemplazó por el contenido del diseño, estirado a Fill container, con instancias,
  variables y estilos del design system. Los frames crudos quedaron en 🧪 Pruebas (`· original Platform Design`).
- **Decisión:** Physical sigue sin diseño en Platform Design; Patient Summary tampoco. Treatment History y Clinical Note
  son pestañas del diseño que la app no tiene todavía (Treatment History se muestra sobre el shell con la pestaña
  renombrada).

Anomalías del diseño (se copian tal cual y se anotan):

1. "Overwiev" y "Start Enconter" en la barra de Clinical Mode.
2. Referral · Create lleva el link **New Laboratory** (copiado de Lab Order) y dos campos de búsqueda con el mismo valor "I".
3. New Prescription: dos campos "Strength" (valor y unidad), "Frecuency" mal escrito, y Duration con una lista que dice "mg".
4. La columna Actions de la lista de Prescription son tres círculos vacíos (sin íconos definidos).
5. El pie de ROS dice "Showing 9 active prescriptions" y "View History" (copiado de Prescription).
6. Lab Order: el botón dice "New Prescription" y el pie "active prescriptions" (ya anotado, #85).
7. ROS · General: el interruptor "Negative" va en rojo, el mismo rojo de error; conviene validar si un síntoma negativo es una alerta.

### Dental Assessment: cierre (2026-11-16, `clinical-mode-5.mjs`)

- Se suman Edit Condition de región, Problem List · Procedures, Procedure actions y los drawers Edit / Complete / Discontinue
  procedure. Con `clinical-mode-3.mjs` queda cubierto Tooth information, el menú del hallazgo, Edit Finding, Discard, Delete,
  New Procedure (planned, existing, superficies) y el filtro por área.
- **Sin equivalente en la app:** los pop-ups de New Condition (8) de Platform Design: la app resuelve el alta con el drawer de
  dos pasos (Procedure · Descriptors).
- **Para después (decisión de Julián):** Treatment Workflow (detalle y Clinical Note) y Workflow Set Up: hay que pegarlos en el
  archivo de flujos.

## Vitals: el aviso de presión con `ui/alert` (2026-11-18)

Sin historia de Jira (devolución de diseño de Abril Viola). El aviso azul que aparece cuando un valor se va del rango
pasa de franja con barra a la izquierda a `Alert` tono info, el aviso único de la app (detalle en patients.md,
2026-11-18). El texto sigue siendo el del Figma, que no habla de presión (anomalía ya anotada en `AVISO_PRESION`).

## CON-2643 · El detalle de la Lab Order desde Pending Task (2026-11-20)

**Jira:** CON-2643 (CA5: Complete this Task lleva al detalle), CON-2641. De los videos de red.dev de Julián; sólo lo que
muestran.

- `?tab=<pestaña>` abre Clinical Mode en esa pestaña y `?task=<id>` busca la tarea (`buscarTarea`). En Lab Order entra
  directo a `LabOrderDetail`: *LAB ORDER* con *Delivery Expiration Date\**, estado, PDF y el ⋮ de la tarea (sin Edit);
  **General Information** (Receiving Laboratory\* + New Laboratory, ASAP, Procedures, Teeth & Surface) y **Details**
  (Dental Work Requested\*, Special Instructions, Attachments), cada una con su ícono; *Cancel* y *Save* abajo.
- **Teeth & Surface** como red.dev: primero *Initialize permanent dentition* / *Initialize primary dentition*; elegida,
  quedan *Permanent* / *Primary*, los dientes, la rueda de superficies y *Toggle all* / *Apply to unset*. La dentición se
  puede cambiar aun en sólo lectura (en red.dev también); lo demás no.
- **Decisión:** los dientes son botones numerados por arcada (Maxillary 1–16, Mandibular 32–17; en Primary A–J y T–K)
  en vez del odontograma dibujado de red.dev (`react-advanced-odontogram` no admite dos instancias montadas). Cada diente
  es un botón de 24px con `aria-pressed`. La rueda es la de New Procedure (`SurfaceWheel`).
- **Sin encuentro abierto:** `ui/alert` warning *Read-only mode* con el texto de red.dev, todo deshabilitado y *Save*
  apagado; *Cancel* vuelve a la lista. Con el encuentro abierto *Save* valida los tres obligatorios.
- *New Laboratory* avisa que no está en esta versión (el modal del Figma 4070:148911 sigue pendiente). Cancelar o borrar
  la orden desde su ⋮ vuelve a la lista. La orden de la tarea no está en la tabla de Lab Order (mocks distintos).
- *Back to History* de la Clinical Note (dashboard.md, 2026-11-20) abre esta pantalla en Patient Summary.

## Tablas estandarizadas v2 (2026-11-24)

Pie, alineación, fechas y avatar con las reglas comunes de todas las tablas: ver `design-reference/figma/README.md`
(*Tablas estandarizadas v2*, 2026-11-24).

## El consentimiento en el visor de documentos (2026-11-24)

Propuesta A (regla en `figma/README.md` › *Visor de documentos*).

1. **Procedure consent** (`ConsentDetail`) deja de abrirse dentro del módulo: va en `ui/document-viewer`, a pantalla
   completa. Arriba Back, el paciente, el título, el estado y View PDF.
   - El aviso *Sign to start/complete this procedure* pasa del `Alert` a la línea de aviso (`info`).
   - *Rejected/Discarded* (… *It can no longer be signed.*) pasa al aviso (`neutral`).
   - Con las dos firmas hechas, la barra de abajo desaparece y el aviso dice *Patient signed … · Provider signed …*.
2. **View consent** desde Consent required (`VistaConsentimiento`) deja el drawer: el mismo visor con *Back* (vuelve
   al diálogo), el estado y el aviso de quién firmó.

## La hoja unificada del consentimiento (2026-11-24)

Propuesta B (regla en `figma/README.md` › *Hoja de documentos*). `ConsentDocument` usa `ui/document-sheet`: membrete de
la clínica (antes el avatar *LA* y *Los Angeles, Dental Clinic*), resumen en tres columnas (antes la grilla de 2×2 con
íconos), secciones numeradas y firmas con *Signed electronically · fecha* o *Pending signature*. Se va la prop `ancho`.

## CON-2218 · CON-2285 · CON-3904 · Lab Order: rediseño del detalle y New Laboratory (2026-11-25)

**Jira:** CON-2218 (Edit Lab Order: sólo en Pending, "The lab order has been successfully updated."), CON-2285 (New
Laboratory), CON-3904 (procedimientos elegibles), CON-2643. Pedido de Julián con un video de red.dev (Pending Tasks →
Lab Order → ⋮ → Edit): cambiar el diseño de la parte de Clinical Mode respetando lo que hace.

Lo que el video muestra y se respeta: *LAB ORDER* con *Delivery Expiration Date\**, estado, PDF y ⋮; Receiving
Laboratory\* con ✕ y *New Laboratory*; ASAP; Procedures con buscador, **Filter** y la card del procedimiento vinculado
(chip del caso, estado, código - descripción, *Created date* y el tacho); Teeth & Surface con Permanent / Primary y las
arcadas; Details (Dental Work Requested\*, Special Instructions, Attachments); Cancel y Save fijos abajo; el modal New
Laboratory.

Decisiones:

1. **Cabecera liviana:** ícono, *LAB ORDER* y el estado juntos a la izquierda; PDF y ⋮ a la derecha. La fecha deja la
   cabecera y pasa a *General information* junto a ASAP: las dos dicen para cuándo es, y el error quedaba suelto lejos
   del campo.
2. **Dos columnas 3:2 por tarea:** a la izquierda lo que define la orden (laboratorio, plazo, procedimientos) y, en su
   propia card, *Teeth & surface*, que antes quedaba apretado debajo; a la derecha *Details*, que en desktop queda
   pegajosa (sticky) mientras se marcan dientes. En celular, una columna.
3. **Procedimientos:** `ui/search-picker` (busca al escribir, vincula) + `FilterMenu` por Status y Treatment case. Sólo
   aparecen los elegibles de CON-3904: sueltos en Planned o Pending / In progress de un caso aceptado (Waiting for
   consent, Accepted, In progress). Los vinculados, en cards internas con el chip del caso y la pill del estado
   (`TONO_PROCEDIMIENTO`). Mensajes de Jira: *No procedures match your search.* / *No eligible procedures available.*
   La orden arranca con uno (`PROCEDIMIENTOS_ORDEN`), como en el video. `SearchPicker` suma `disabled`.
4. **Arcadas en U (`dental/DentalArch`):** los mismos botones numerados (24px, `aria-pressed`) dispuestos como en el
   odontograma de red.dev: Maxillary 1–16 arriba, Mandibular 32–17 abajo (A–J y T–K en Primary), el ancho se ajusta al
   contenedor. Un punto marca los dientes que ya tienen superficies. Sigue sin la librería (no admite dos instancias).
   Permanent / Primary pasan a un control segmentado en el título de la card; antes de elegir, los dos *Initialize…*.
5. **Adjuntos:** zona compacta que acepta arrastrar y soltar de verdad, valida PDF/JPG/PNG hasta 10MB (*Only PDF, JPG or
   PNG files up to 10MB.*) y lista los archivos con su ✕.
6. **Cancel / Save en una barra flotante** (`sticky bottom-4`), siempre a la vista como en red.dev; en celular, del mismo
   ancho.
7. **Sólo lectura:** sin encuentro, el aviso de siempre; con encuentro pero la orden fuera de Pending, el de CON-2218
   (*This lab order cannot be edited because it is not in an editable state.*).
8. **New Laboratory = drawer con pasos** (regla de pop ups), `NewLaboratoryDrawer`: *General* (Organization name\*,
   Email\*), *Contact* (Country code\*, Area code (3 digits)\*, Number (7 digits)\*), *Address* (Address line 1\*, Address
   line 2, Country\*, State\*, City\*, ZIP code\*) y *Credentials* (opcional; *No credentials added yet.*, de a varias sin
   repetir tipo: Credential type\*, Number\*, Expiration date). Valida email, 3 y 7 dígitos y que no exista el mismo
   nombre + email. Al guardar avisa *The laboratory has been successfully created.*, se suma a la lista y queda elegido.

Anomalías / supuestos:

- El modal de red.dev pone Contact information adentro de General; acá es su paso. Placeholder del email genérico
  (`laboratory@example.com`) en vez de una dirección de hotmail. Los laboratorios viven en `data/laboratorios.ts` (de #190).
- Los tipos de credencial de CON-2285 están "en el documento" que no tenemos: se usan los de Employees (License, DEA,
  NPI) y License pide vencimiento. Validar con Julián.
- CON-2285 pide el aviso *Uncompleted fields…*; se mantiene el error por campo de la app (CON-4161).
- Cancel con cambios sin guardar no pregunta (tampoco en red.dev): propuesta aparte.

### Sin íconos y la tabla como las demás (2026-11-25, 2ª vuelta)

Pedido de Julián al revisar el link de prueba:

- **Fuera los íconos decorativos** del detalle: el del encabezado (*LAB ORDER*), los de los títulos de las cards
  (General information, Teeth & surface, Details), los de Permanent / Primary e *Initialize…* y el del adjunto. Quedan
  sólo los de acción (PDF, ⋮, ✕, tacho, *+ New laboratory*, buscador y Filter).
- **El listado de Lab Order alineado a las tablas generales** (Employees, Patients, Documents): sin la card blanca
  alrededor, la tabla sobre el fondo; *Search lab orders* con su botón **Search** (`SettingsSearch`, el
  `SearchInput` + `SearchButton` de toda tabla con buscador al inicio), Filter al lado y los botones en 32px (md), la
  misma altura que el buscador. Encabezados de fecha como el resto: *Last update* (Documents) y *Created date* (regla 3
  de *Tablas estandarizadas v2*); *Expiration date* queda. Vacío con búsqueda: *No lab orders found*.
- Se mergeó `main` (#190): los laboratorios y las arcadas salen de `data/laboratorios.ts`; New Laboratory arma el
  teléfono y la dirección con el formato de ese archivo, así el PDF los muestra.

## CON-4153 · End Encounter: los procedimientos del turno y sus fases (2026-11-25)

Epic **CON-4153** (Ejecución y trazabilidad de procedimientos por encounter) con sus cinco historias: **CON-4154** (HU 1,
Start procedure y fases intermedias), **CON-4155** (HU 2, Complete procedure y el cierre anticipado), **CON-4156** (HU 3,
el menú ⋮ por secciones), **CON-4157** (HU 4, el drawer End Encounter) y **CON-4158** (HU 5, el historial de ejecución).
La planificación de las fases viene de **CON-3942**. Julián pasó el prototipo *end_encounter_sequential_phases*; Abril
había comentado en el epic los cinco casos para probar.

**El flujo.** *Complete encounter* (el pill de la barra, CON-1612) ya no cierra directo: si el turno tiene procedimientos
previstos abre el drawer **End Encounter**; sin procedimientos sigue el cierre de antes. En el drawer:

- Arriba una línea de qué se hace ("Record the phases or procedures done in this appointment…") y el contexto del turno:
  fecha, hora, provider y cuántos procedimientos. No es bajada del título (la regla del drawer sigue): es contenido.
- *Appointment procedures* con `ui/list-group`: cada fila con código y nombre, la pill del estado (`TONO_PROCEDIMIENTO`),
  pieza/superficie o área y la fase ("Next: phase 2 of 4", "Single phase", "Last completed: phase 2 of 4 · Completed
  early"); debajo, en verde, lo registrado **en este encuentro** ("Phase 3 completed", "Procedure completed"). A la
  derecha la acción que toca y el ⋮ (`RowActionsMenu`), siempre visible.
- Pie con *Back* y *End Encounter*. Back y la X no cierran el encuentro ni deshacen nada; End Encounter lo cierra aunque
  queden fases sin registrar y sigue con la Clinical Note de siempre (*Remind me later* / *Review and sign*).

**La acción de la fila** (`accionPrincipal`, `lib/ejecucion.ts`), siempre la **siguiente fase sin registrar** (ejecución
lineal de CON-4154, no la fase agendada): una sola fase → *Complete procedure*; la 1 de varias → *Start procedure*
(Started, el procedimiento pasa a In progress); una intermedia → *Complete phase N* (Continued); la última → *Complete
procedure* (Finished, Completed). Registrar una fase deja disponible la siguiente **en el mismo encuentro** (lo que agrega
el prototipo *sequential phases*): se pueden hacer varias en una visita.

**El ⋮** (CON-4156), en tres secciones: *Phase* (la siguiente fase, si no es la última), *Procedure* (*Complete
procedure*, o *Complete procedure at phase N* si hoy ya se registró una; *Discontinue* si está In progress; *Refer* y
*Discard* si está Pending) y *Actions* (*Edit* y *View execution history*). En un estado final sólo quedan las de
*Actions*. Refer, Discard, Discontinue y Edit reusan los diálogos de CON-4052 (`DialogoCambioEstado`, `DialogoEditar`).

**Completar antes de la última fase** (CON-4155) pide *Complete procedure?* con el texto del ticket ("This procedure has
remaining planned phases…") y en qué fase termina. La fase de cierre es la última registrada hoy (esa misma fila pasa a
Finished, no se duplica) o, si hoy no se hizo ninguna, la siguiente. No se crean fases futuras ni se toca el plan.
Cancel no cambia nada.

**View execution history** (CON-4158) abre un drawer encima: el procedimiento con su estado y la tabla *Phase ·
Encounter date · Procedure event · Clinical note*, sólo con lo registrado y de menor a mayor. La nota: *View clinical
note* (con la pill *Unsigned* si no se firmó), *No clinical note* o *Access restricted*. *View clinical note* abre la
nota del encuentro en el visor de documentos (`ui/document-viewer` + `VistaDocumento`) y *Back to history* vuelve. Los
dos estados vacíos del ticket ("No phases have been recorded…" y el de Completed sin historial). Cerrar el encuentro
pasa lo de hoy a un encuentro con su fecha y la nota sin firmar; *Review and sign* la deja firmada (`onFirmar` de
`ClinicalNoteDialog`).

**Datos de ejemplo** (`data/ejecucion.ts`), los cinco casos del prototipo con códigos reales: D2391 (una fase, Pending),
D3330 (fase 2 de 4), D2750 (la 3 ya registrada hoy desde el Treatment Plan, aparece confirmada), D5110 (la última de 4)
y D6010 (tres fases sin empezar). Los encuentros anteriores cubren los cuatro estados de la nota. El estado vive fuera de
React (como `lib/encuentro`), así que lo hecho se conserva al cerrar y reabrir el drawer.

**Desvíos del prototipo y anomalías**

1. **Rótulos de Jira, no del HTML**: el HTML dice "Complete phase 1 / start procedure" y "Complete phase N / procedure";
   el ticket (HU 3 y HU 4) y el comentario de Abril, *Start procedure* y *Complete procedure*. Manda Jira.
2. El HTML pone "Dr. Julio Perez" como provider del turno: Julio Perez es el paciente. Acá va el provider de los datos.
3. El historial en el HTML es un modal de una línea; CON-4158 pide drawer con tabla: se siguió el ticket.
4. El pill de la barra sigue diciendo *Complete encounter* (CON-1612, red.dev); el ticket lo llama *End Encounter*. El
   drawer y su botón sí dicen End Encounter.
5. Los procedimientos del drawer tienen el consentimiento resuelto ("Execution permission granted" en el prototipo): no
   pasan por `useFlujoConsentimiento`. Con uno pendiente habría que encadenarlo (CON-4154 lo pide).
6. El fallo al cerrar ("el encounter permanece abierto") no tiene disparador en el mock.

**Pendiente (a definir con Julián)**

- **HU 3 en el Treatment Plan**: las acciones de fase en el ⋮ de las visitas del caso. Hoy el Treatment Plan no tiene
  fases (los datos de `treatment-plan.ts` no repiten procedimientos entre visitas) y el drawer usa su propia lista; unirlos
  es el próximo paso.
- **La ficha del paciente**: su *Complete encounter* sigue cerrando directo. El drawer va sólo en Clinical Mode, que es
  "la pantalla clínica actual" del ticket y la única con los procedimientos del turno.

**A validar con usuarios**: si "Next: phase 2 of 4" junto a "Phase 1 completed" se entiende como "ya hice una, sigue
otra"; si el odontólogo espera que *End Encounter* avise de procedimientos sin tocar (hoy no avisa, como pide el ticket);
y si *Complete procedure at phase N* en el ⋮ se distingue bien de la acción de la fila.

Código: `clinical/EndEncounterDrawer.tsx`, `lib/ejecucion.ts`, `data/ejecucion.ts`, `clinical/ClinicalTopBar.tsx`; e2e en
`tests/clinical-mode.e2e.ts` (y el de Pending signature en `tests/patient-dashboard.e2e.ts`, que ahora pasa por el drawer).

## CON-2321 · CON-2322 · CON-2323 · CON-2394 · El detalle de la Referral desde Pending Task (2026-11-25)

**Jira:** CON-2321 (Referral, epic), CON-2322 (New Referral: campos y validaciones), CON-2323 (Edit: sólo Pending),
CON-2394 (Request), CON-2391 (Cancel), CON-3436 (Delete), CON-2610 (autocomplete de Referral Provider y New Provider),
CON-3128 (especialidad del provider), CON-2643 (Complete this task lleva al detalle). Video de red.dev de Julián: Pending
Task → Referrals → *Complete this task* abre Clinical Mode en la pestaña Referral con la derivación cargada. Julián pidió
el mismo comportamiento pero **con el diseño de Clinical Mode**, no el de red.dev.

- **Qué se copió de red.dev (contenido):** título *Referral*, estado, ⋮; *General information* (Referral provider\* +
  New provider, Procedures, ASAP, Mandatory to continue treatment) y *Details* (Referral note\*, Attachments con la lista
  de archivos); *Cancel* y *Save*; *Read-only mode* sin encuentro abierto. New provider con los campos del modal de
  red.dev (nombre, apellido, email, notas, credenciales, dirección y teléfono).
- **Qué cambió (diseño):** red.dev arma dos cajas sueltas con un ícono en cada título, una barra de título aparte y los
  botones flotando debajo. Acá va **una sola card** (`TARJETA_PANEL`) como el panel de Treatment plan: encabezado con
  título, estado y ⋮ (más una línea con paciente, Register y Expiration date, los mismos datos de la fila de Pending
  task), las dos secciones **sin caja ni borde** (`DrawerSection`) en dos columnas, y *Cancel* / *Save* en el pie de la
  card con una línea fina arriba. Adjuntos: zona de arrastre en una fila (no un bloque alto) y cada archivo en
  `TARJETA_INTERNA` con su tamaño y ✕. New provider es un **drawer con pasos** (General, Address, Phone), regla de la app
  para todo pop up; red.dev usa un modal centrado.
- **Reglas de Jira aplicadas:** sólo se edita en Pending y con encuentro abierto; en Requested, aviso *This referral
  can't be edited* (CON-2323). Procedures busca sólo procedimientos **Planned** del paciente, varios a la vez
  (`SearchPicker`, CON-2322). Nota máx. 500 caracteres con contador; adjuntos PDF/JPG/PNG hasta 10MB, si no *Invalid file
  format or size.* Save valida provider y nota (*This field is required.* y el aviso *All required fields marked with (\*)
  must be completed before proceeding.*); al guardar, *The referral has been successfully updated.* El provider muestra su
  especialidad debajo y, sin coincidencias, *No results found.* (CON-2610). El provider nuevo queda elegido al guardar.
- **⋮ de Referral** (también en la fila del Dashboard y del Patient Dashboard; antes no tenía): Pending → Request,
  Cancel, Delete; Requested → Cancel. Request pregunta antes, con el texto de CON-2394 (*Once marked as Requested, you
  will no longer be able to edit this referral.*); Delete usa título y texto de CON-3436.
- Cancel vuelve a la pestaña Referral, que sigue en *Planned* (la lista de derivaciones, CON-3870, no está construida).

Anomalías y pendientes:

1. **Inventado para el mock** (red.dev no lo muestra): los providers (Dr. Laura Chen, Dr. Omar Haddad, Dr. Priya Shah,
   tomados de las derivaciones ya cargadas en la Problem List), la nota y el adjunto de ejemplo, y la lista de
   especialidades del drawer.
2. Complete (CON-2398) y Rejected (CON-2392) de una Referral Requested no se sumaron al ⋮: piden revisar los findings
   vinculados en el mismo modal, que todavía no existe.
3. *Provider Type* (CON-3128) no se agregó: la historia no dice qué opciones tiene. *Credentials* avisa que no está en
   esta versión (no hay historia con sus campos).
4. El `TextArea` compartido mete la ayuda (el contador) dentro del `<label>`: el lector lee "Referral note 94/500".

**A validar con usuarios:** si recepción entiende *Request* como "enviar al provider"; si el contador de 500 alcanza; y si
conviene ver los procedimientos derivados también en la lista de Treatment plan.

### CON-4153 · End Encounter: una sola línea de lo hecho y sin bajada (2026-11-25)

Pedido de Julián sobre una captura del drawer:

1. **Lo hecho hoy, una sola vez:** cada fila muestra sólo la última línea verde. Si en el mismo encuentro se completó la
   fase 2 y después el procedimiento, queda *Procedure completed* (antes se listaban *Phase 1 completed* y *Procedure
   completed* juntos). Sin cerrar el procedimiento, se ve la fase más alta registrada. El detalle completo sigue en
   *View execution history*.
2. **Sin bajada:** sale el texto *Record the phases or procedures done in this appointment…* y la línea de fecha,
   hora, provider y cantidad debajo del título, como pide la regla de drawers (título sin bajada). La cantidad sigue en
   *Appointment procedures · N*.
3. **Sin el texto del pie** (*You can end the encounter without completing every procedure…*).

**A validar con usuarios:** sin el texto del pie, si se entiende que End Encounter cierra aunque queden fases sin
registrar y que Back no deshace lo guardado.

## CON-2214 · CON-2321 · Lab order y Referral con la estructura de Edit account (2026-11-25)

Pedido de Julián: el detalle de Lab order y el de Referral tienen que verse como Edit account (Settings), "así es lo
mismo para todo". Las dos fichas usan ahora las mismas piezas (`clinical/FichaClinica.tsx`):

1. **Título de pantalla** (`EncabezadoFicha`): *Lab order* / *Referral* a 20px SemiBold, como `PageTitle`, con el estado al
   lado y PDF y ⋮ a la derecha. Sale la barra-card de arriba y el *LAB ORDER* en mayúsculas de red.dev.
2. **Cards apiladas a todo el ancho** con la card de Settings (`settings/primitives` `Card`, que suma `action` para un
   control junto al título): Lab order → *General information* (laboratorio + New laboratory | Delivery expiration date,
   ASAP, Procedures), *Teeth & surface* (la dentición como `action`) y *Details* (Dental work requested | Special
   instructions, Attachments). Referral → *General information* (provider + New provider | ASAP y Mandatory, Procedures) y
   *Details* (Referral note | Attachments). Campos de a dos desde 640px; en celular, uno debajo del otro.
3. **Cancel / Save abajo a la derecha, fuera de las cards** (`FormFooter`), como Edit account. Se van la barra fija de
   Lab order y el pie dentro de la card de Referral.
4. **Attachments compartido** (`Adjuntos`): zona de arrastre en una fila y cada archivo con tamaño y ✕. Lab order
   conserva su aviso (*Only PDF, JPG or PNG files up to 10MB.*); Referral el de Jira (*Invalid file format or size.*).
5. Referral pierde la línea de paciente / Register / Expiration date debajo del título (ninguna de las dos fichas la
   tiene, Edit account tampoco).

**A validar:** sin la barra fija, en una Lab order larga Save queda al final de la página; Edit account funciona igual.

## CON-4211 · CON-2770 · Los Edit desde las tablas, Estimate en Edit procedure y la card del plan (2026-11-25)

**CON-4211 ([Procedure] Insurance Estimate), CON-2770 (Edit Finding), CON-3142 (VOL 2 Edit Procedure), CON-2529.**
CON-4211, CON-3142 y CON-1598 no tienen descripción en Jira: el estimado sale de la captura de la app anterior que mandó
Julián (Edit Procedure › Insurance Estimates) y del vocabulario de Estimate details. Julián: "cuando tenés un tooth no
van los descriptors, sólo general information"; "cuando edito un procedure debería estar también el estimate"; "el edit
del ⋮ de la tabla (procedure o problem list) y el de Actions del treatment plan deberían ser estos drawers"; "el
treatment plan del clinical mode debe estar alineado en diseño al treatment plan del patient dashboard". El video que
mencionó no llegó: si el diseño del estimado era otro, se ajusta.

- **Títulos**: *Edit finding* (toda condition: con diente, Extraoral/Intraoral, Physical…) y *Edit procedure*. En
  minúscula inicial, como el resto de los drawers de la app ("New condition", "Edit relationship"); el mockup decía
  "Edit Finding" y el Figma 5301:149072 "Edit Condition" (anomalía: se sigue la regla de la app).
- **Edit finding con un diente**: sin pestañas ni descriptores, sólo General information (datos, rueda de superficies y
  notas). Consecuencia: los descriptores de una condition en un diente se eligen al cargarla y después no se editan.
  **A validar** con odontólogos si alguna vez corrigen un descriptor después.
- **Edit finding de Physical y ROS** (Generally unwell, Abnormal weight gain): sin la pestaña Descriptors, que son de una
  lesión. Extraoral e Intraoral la conservan.
- **Edit procedure suma la pestaña Estimate** (`dental/ProcedureEstimate.tsx`):
  - Arriba, sin editar: *Amount charged* (el fee), *Allowable amount* y *Coverage*, con las filas de `DatosHallazgo`.
  - *Outstanding insurance estimates*: "Calculate insurance estimates automatically" (casilla y no switch: se guarda
    con Save, regla de `ui/switch`). Con la casilla, Primary / Secondary insurance portion e Insurance write-off son el
    cálculo y no se tocan; sin ella se cargan a mano. *Patient portion* siempre es el resto (cargo − seguros − write-off).
    Volver a automático reemplaza lo cargado a mano.
  - *Insurance estimate overrides*: Primary y Secondary, cada uno con su casilla y su monto; el override manda sobre lo
    calculado y arranca con el valor actual. Si los seguros suman más que el cargo, el error se ve abajo y Save vuelve a
    la pestaña Estimate sin guardar.
  - **Bloqueado** (se ve, no se toca, con el aviso "Estimate locked" y el candado) cuando el procedimiento está en un
    caso que salió de Planning o sin permiso sobre la ubicación: la misma regla de Estimate details (CON-2529). Suelto,
    siempre se edita.
  - Sin fee: estado vacío "No amount charged" (sin cargo no se estima, CON-2529).
  - Mock (`resolverEstimado`, `data/estimaciones.ts`): la cobertura por categoría del CDT de Estimate details; el
    deducible se aplica en el caso, no acá; el mock no tiene seguro secundario (queda en $0). Sin tocar nada no se
    guarda copia: el procedimiento sigue calculándose solo. **Pendiente**: que Estimate details tome los overrides
    guardados (hoy recalcula sin ellos).
- **Edit del ⋮ en las tablas**: Problem List abre *Edit finding* (antes decía "Editing is not available"); Procedures
  y las filas de Treatment Plan (casos y Unassigned) abren *Edit procedure* (antes, un drawer sólo con la nota,
  `DialogoEditar`). Las filas se pasan a `Finding` con `dental/registroComoFinding.ts`; el estado que se ve es el de la
  fila (Planned, Pending…), el fee el del caso o el UCR, y Findings arranca con los vínculos de
  `VINCULOS_PROCEDIMIENTO`. Lo que se guarda (nota, proveedor, superficies, descriptores, vínculos, estimado) vuelve a
  la fila. End Encounter sigue con `DialogoEditar` (sólo la nota): **a confirmar** si también pasa a Edit procedure.
- Las superficies de la Problem List usan también M, D, I y F, que la rueda (MB/B/DB/O/ML/L/DL) no tiene: el chip las
  nombra igual ("D - Distal"), pero no se marcan en la rueda (anomalía: dos vocabularios de superficies).
- Nuevo estado de finding *Referred* (pill violeta), para editar una fila de la Problem List derivada.
- **Card del plan en el Overview** (`TreatmentPlanList`, `PlanCard`): pasa al diseño de la card de Treatment Plan de la
  ficha del paciente (`pages/patients/Treatments`): profesional y estado arriba; franja gris con el grupo y los
  procedimientos, el nombre del caso en azul, la barra fina (azul mientras avanza, verde al 100 %, roja si se canceló o
  venció) y "Overall completion: N % · x of N completed"; pie con Created on y Total amount, que sigue abriendo Estimate
  details. Mismos datos que antes. Va dentro del panel blanco, así que es `TARJETA_INTERNA`.

A validar con usuarios: si recepción entiende *Insurance write-off* (la app anterior lo llama "Ins write-off") y si el
override por seguro alcanza o piden override del Patient portion.

Código: `clinical/dental/{ProcedureEstimate,registroComoFinding,EditFindingDrawer,EditConditionDrawer,EditProcedureDrawer,
data,DatosHallazgo}.tsx`, `clinical/{ProblemList,TreatmentPlanSection,TreatmentPlanList,RecordDetail}.tsx`,
`data/{estimaciones,treatment-plan}.ts`, `tests/clinical-mode.e2e.ts`. Storybook sin tocar.

### Edit procedure: sin overrides y con un finding y un diagnóstico cargados (2026-11-26)

**CON-4211.** Julián: "el estimate overrides no va"; "el mensaje debajo de Link findings y Link diagnosis sacalo, y debería tener por default un finding cargado y un diagnostic cargado".

- **Estimate sin *Insurance estimate overrides***: queda *Outstanding insurance estimates* (automático o a mano) y el Patient portion como resto. Se saca del modelo (`EstimadoProcedimiento.override`) y de `resolverEstimado`. Revierte lo de 2026-11-25.
- **Link findings / Link diagnosis sin la bajada** de abajo del título.
- **Vinculados por defecto**: si el procedimiento no trae nada vinculado, arranca con un finding (el del mismo diente o, si no hay, el primero no descartado) y su diagnóstico. Lo ya vinculado manda y no se pisa. **A validar**: que preseleccionar no lleve a guardar un vínculo que nadie revisó; se puede sacar con la ✕.

## CON-2214 · CON-2321 · CON-2584 · Lab order y Referral: layout para escribir, mismo procedimiento y lo que muestran los videos de red.dev (2026-11-27)

**Jira:** CON-2214 (Lab Order), CON-2215 y CON-2221 (comentarios de Abril: Patient, Ordering Provider y Order Date;
firma del dentista para Requested), CON-2584 (comentario de Abril: el procedimiento tiene que mostrar fecha y diente,
superficie o zona, también una vez elegido; en sólo lectura New Laboratory y adjuntos apagados), CON-2321, CON-2322,
CON-2394, CON-2398, CON-2392, CON-3436. Pedido de Julián sobre la versión "como Edit account" del 2026-11-25 y cuatro
videos de red.dev (dos de Lab Order, dos de Referral).

**Problemas que marcó Julián** (y eran ciertos):

1. Los procedimientos tenían dos formatos: en Lab order el caso y el estado pero no el diente; en Referral el diente pero
   no el caso. No se comparó antes de mandar.
2. Las cards apiladas a todo el ancho le daban casi toda la pantalla a General information y dejaban el texto libre (lo
   único donde se escribe mucho y lo que lee el laboratorio o el especialista) en una caja de 4 filas, abajo y con scroll.
3. Espacio vacío: la fecha sola en media fila, el procedimiento en media fila, el recuadro punteado alto de *Initialize…*.
4. Teeth & surface iba en su propia card; tiene que estar dentro de General information.

**Decisiones**

1. **Dos columnas en desktop (≥1024 px), 7:5** (`COLUMNAS_FICHA`): a la izquierda *General information* (lo que define
   el pedido), a la derecha *Details*, que se estira al alto de la izquierda y le da ese alto al texto libre (`TextArea`
   suma `crecer`; `settings/Card` suma `bodyClassName`). En Lab order, *Dental work requested* se lleva 2/3 y *Special
   instructions* 1/3; en Referral, la nota todo. En celular y tablet, una columna con textos de 7 filas. Es lo que hace
   red.dev (dos columnas), con la estética de la app. Cancel / Save siguen abajo a la derecha (`FormFooter`).
2. **Teeth & surface dentro de General information**, como subsección con su rótulo y Permanent / Primary a la derecha.
   Sin el recuadro punteado: los dos *Initialize…* en una fila.
3. **Un solo formato de procedimiento** (`ProcedimientoResumen` y `ProcedimientosVinculados` en `FichaClinica`), en el
   buscador y en la lista, en las dos fichas: chip del caso (o *Independent*, el término de red.dev en los dos módulos;
   el Treatment plan los llama *Unassigned*), pill del estado, código - nombre y "Tooth 19 · O, D" o la zona ("Full
   mouth") con *Created date*. Vinculados uno debajo del otro, con el tacho. La Referral de ejemplo arranca con D2740 para
   que se vea igual que la Lab order.
4. **Ordering provider y Order date** (CON-2215, Abril) arriba de General information, de sólo lectura. *Patient* no se
   repite: está en la barra del paciente.
5. Sólo lectura (CON-2584): también los *Initialize…*, la dentición y los dientes.

**Lab order: lo que muestran los videos y se corrigió**

- **Dentición mixta:** Permanent / Primary sólo cambia la arcada que se ve; lo marcado en una queda al pasar a la otra
  (antes se borraba). Al lado de la arcada, las listas *Permanent* y *Primary* con los dientes marcados (red.dev dice
  *Pediatric*; acá *Primary*, como el botón): tocar uno lo elige para la rueda.
- **Rueda de cinco superficies** (`dental/RuedaSuperficies`, nueva): M a la izquierda, D a la derecha, O al centro y
  arriba / abajo según la arcada (maxilar: B / P; mandíbula: L / B), como red.dev. La `SurfaceWheel` de siete zonas sigue
  en los findings. Supuesto: en los anteriores el centro es I (incisal); el video sólo muestra molares.
- **Toggle all** marca o saca las cinco superficies del diente elegido (antes marcaba todos los dientes). *Apply to unset*
  copia las del diente elegido a los marcados sin superficies.
- **Request pregunta antes** (`PREGUNTA_LAB`): *Request lab order* con el texto de red.dev. Delete también, con su texto
  (*Delete lab order*). Antes Request se hacía al toque.
- **Edit desde la tabla** de la pestaña Lab order abre la ficha (antes: "Editing is not available"); *View order* también.
  Edit sólo en Pending. Lo hecho desde el ⋮ de la ficha se ve en la fila.

**Referral: lo que muestran los videos y se corrigió**

- *Request referral* con el texto de red.dev.
- **Requested: Complete y Reject** en el ⋮ (CON-2398, CON-2392), cada uno con su pregunta (*Complete referral* / *Reject
  referral*) y su aviso (*The referral has been successfully completed / rejected.*); la tarea sale de Pending Task. En el
  código la acción se llama `Finish` para no chocar con *Complete this task*.
- El ⋮ de la ficha no tiene Delete (red.dev lo tiene en el tacho de la lista, no en la ficha).
- **New provider con Credentials** (cuarto paso): tipo, número y vencimiento, de a varias, como New laboratory
  (`clinical/Credenciales`, compartido).

**Anomalías de red.dev / pendientes**

1. El buscador de procedimientos de Referral en red.dev muestra procedimientos *Referred*; CON-2322 dice sólo Planned. Se
   sigue Jira.
2. El PDF de Lab order de red.dev sale con una segunda hoja en blanco y no lleva dientes, procedimientos ni ASAP.
3. El ⋮ de Lab order en Pending Task sigue con Edit / Request para órdenes Requested o Delayed (red.dev sólo mostró
   Pending): falta la máquina de estados (CON-2222).
4. Firma del dentista para pasar a Requested (CON-2221, *Dentist signature required to mark as Requested*): no está; la
   historia de firmar la Lab Order (CON-2338) está cancelada. Validar con Julián.
5. Los tipos de credencial siguen siendo los de Employees (License, DEA, NPI); red.dev muestra *DEA #*.
6. La lista de Referral de red.dev (cards con referring / referred provider, Created, Last updated, Expiration date, PDF,
   tacho y ⋮) no está construida (CON-3870).

**A validar con usuarios:** si la columna de Details a la derecha se lee como "lo que va al laboratorio"; si 2/3 – 1/3
entre trabajo e indicaciones alcanza; si recepción entiende *Independent*; y si la lista de dientes elegidos se usa para
cambiar de diente o se toca siempre la arcada.

Código: `clinical/{FichaClinica,LabOrderDetail,ReferralDetail,LabOrderPanel,Credenciales,NewProviderDrawer,
NewLaboratoryDrawer}.tsx`, `clinical/dental/RuedaSuperficies.tsx`, `dashboard/tareas.tsx`, `patients/form.tsx`
(`TextArea.crecer`), `settings/primitives.tsx` (`Card.bodyClassName`); e2e en `tests/pending-tasks.e2e.ts`. Storybook sin
tocar.

## CON-2230 · CON-2354 · CON-2356 · Prescription: la lista y New / Edit prescription (2026-11-27)

**Jira:** CON-2212 (epic) · CON-2230 (New Prescription: campos, listas y validaciones) · CON-2354 (Edit: sólo Pending, al
menos una medicación) · CON-2355 (Cancel: Pending o Active) · CON-2356 (Delete: sólo Pending) · CON-2358 (Expired al
vencer) · CON-2286 (Consult: lista con filtros y detalle) · CON-2287 (PDF de una Active) · CON-2337 (Update Patient
Medications por medicación) · CON-2846 (reutilizar la medicación ya activa) · CON-2347 (valores por defecto). Dos videos
de red.dev de Julián: la lista con *Filters* (Status, Provider, Expiration From / To), ⋮ → *Edit*, y *New Prescription*
con *Medication 1 / 2*, *Medication Details*, *Directions for Use*, *Additional* y el error *Uncompleted fields*. Pedido:
"respetando el diseño de nosotros, estética y también tablas". Antes la pestaña era el placeholder *Planned*.

Código: `clinical/PrescriptionPanel.tsx` (lista, ⋮, preguntas, PDF), `clinical/PrescriptionForm.tsx` (la ficha),
`data/prescripciones.ts` (catálogos y mock), `pages/ClinicalMode.tsx`, `tests/clinical-mode.e2e.ts`.

Qué se copió del video (contenido) y cómo quedó (diseño):

1. **Lista = tabla estándar**, como Lab order: sin card alrededor, *Search prescriptions* con su botón Search, **Filter**
   (`FilterMenu` con dos grupos, Status y Provider, con cantidades) y la fecha de vencimiento con `DateFilter` (*Any
   expiration date*; atajos Next 7 / Next 30 / Last 30 / Last 90 days). red.dev arma las filas como cards con el avatar
   del provider, un chip azul con la droga y tres íconos sueltos; acá son columnas: *Medication* (la primera y "+N
   more"), *Provider* (sólo el nombre: el avatar queda para Patients y Employees), *Status*, *Created date*, *Last
   update*, *Expiration date*. La fila abre la ficha.
2. **El ⋮ según el estado** (los íconos de PDF y tacho de red.dev pasan al menú, como en toda tabla): Pending → Edit
   prescription, Activate, Cancel prescription, Delete prescription; Active → View prescription, Download PDF, Cancel
   prescription; Expired / Canceled → View prescription.
3. **Ficha con la estructura de Edit account** (`FichaClinica`), igual que Lab order y Referral: título *New
   prescription* / *Prescription* con el estado; PDF y ⋮ a la derecha en una Active; dos cards apiladas y Cancel / Save
   abajo a la derecha.
   - *General information*: **Expiration date\*** (en red.dev iba suelta en la barra del título) y **Additional
     instructions** (500 caracteres con contador). Se juntaron en la misma card: son de toda la receta y así no queda una
     card de un solo campo al final.
   - *Medications*: *New medication* en el título de la card; una pestaña por medicación (`ui/tabs`, *Medication 1*,
     *Medication 2*…) con el punto rojo si tiene errores; *Remove medication N* (sólo con más de una, CON-2354) en vez
     de la ✕ chiquita de la pestaña. Adentro, *Medication details* | *Directions for use* en dos columnas desde 1280px
     (abajo, una debajo de la otra) y los campos de a dos.
   - Valor y unidad en la misma fila (Strength, Dose, Duration): un rótulo, el número y la unidad.
   - **Casillas y no switches** para Allow generic substitution, Controlled substance y Update patient medications: se
     guardan con Save (regla de `ui/switch`; CON-2230 también dice Checkbox).
4. **Validaciones (CON-2230):** obligatorios con *This field is required.* por campo y el aviso *Uncompleted fields: All
   required fields marked with (\*) must be completed before proceeding.*; si el error está en otra medicación, se abre
   esa. Medication tiene que salir de la lista (*Select a medication from the list.*; sin coincidencias, *No results
   found.*). Números positivos (decimales en Strength y Dose) y mayores a 0. El calendario sólo deja elegir de mañana a
   seis meses; una Pending vieja que abre con la fecha vencida avisa *Date cannot be in the past* al guardar.
5. **Mensajes de Jira:** *The prescription has been successfully created / updated / canceled / deleted.* Cancel y Delete
   preguntan con los textos de CON-2355 y CON-2356. **Activate** pregunta sólo si una medicación con *Update patient
   medications* ya está activa en el paciente: *This medication is already active for the patient. Do you want to reuse
   the existing medication?* → *Reuse existing medication* / *Cancel* (CON-2846, que reemplaza el error de CON-2337).
6. **Sólo lectura** fuera de Pending: aviso *This prescription can't be edited · Only pending prescriptions can be
   edited.* y *Back to prescriptions* en lugar de Cancel / Save.
7. **Pending Task:** *Complete this task* de una Prescription abre la pestaña con su ficha (`?tab=Prescription&task=`).
   Activate, Cancel o Delete desde ahí también la sacan de Pending Task (`aplicarAccion(…, { sinAviso })`).
8. **Piezas que cambian:** `ui/date-picker` suma `min`, `max`, `disabled` y `label` (y `MonthCalendar`, `min`);
   `ui/date-filter`, `emptyLabel`. El Storybook no se tocó (se documenta al final, si se pide).

Anomalías y supuestos:

1. **Inventado para el mock:** las 14 recetas, la lista de drogas (las de uso dental), las unidades, las vías y la
   medicación activa del paciente (Ibuprofen, para ver la pregunta de CON-2846). CON-2230 deja Unit of Measure y Route
   con "etc.". El video tiene un solo provider y drogas sin unidad real ("clonazepam 1 G").
2. El video escribe **Cancelled**; Jira y el resto de la app, **Canceled**. Se sigue Jira.
3. El video pinta todas las fechas de vencimiento en rojo; acá sólo las de recetas *Expired* (el color dice algo).
4. Los placeholders del video (500, 30, 1, 7) parecían valores cargados: van como *e.g. 500*.
5. **Activate no tiene historia propia:** el cambio a Active sale de CON-2337 / CON-2846 y del ⋮ de Pending Task. No pide
   encuentro abierto (ninguna historia de Prescription lo pide; Lab order y Referral sí). **A confirmar con Julián.**
6. CON-2354 dice que en Edit "puede mantener Draft o cambiarlo a Active" desde el formulario; acá Activate queda en el ⋮
   (un solo lugar para cambiar de estado, como Lab order y Referral).
7. *Expired* es automático (CON-2358): el mock trae los estados fijos.

**A validar con usuarios:** si el odontólogo prefiere ver todas las medicaciones a la vez (filas) en vez de pestañas cuando
receta tres o más; si *Update patient medications* se entiende sin explicación; y si el filtro de vencimiento se usa más
para lo que vence pronto o para lo ya vencido.

### Prescription: el funcionamiento de red.dev (2026-11-27, 2ª vuelta)

Julián pasó acceso a red.dev para relevar cómo funciona Prescription. Se miró sin cambiar nada (sin guardar, activar,
cancelar ni borrar): la lista de *Aaa Test Aaa*, Edit de una Pending, New Prescription con Save vacío, el ⋮ de cada
estado, los filtros y Pending Tasks; los textos de las preguntas salen del código publicado de la app. Lo que cambió acá
para funcionar igual (el diseño sigue siendo el nuestro):

1. **Listas de opciones de red.dev**, no las de CON-2230 (la app real las cambió por unas odontológicas): Dosage form
   (33, de *Buccal tablet* a *Vaginal tablet*), Strength unit (g, mcg, mEq, mg, ml, mmol, %, IU, Unknown), Dose unit
   (Applications, Capsules, Drops, Puffs, Sprays, Suppository, Tablespoons, Tablets, Teaspoons, Unknown), Route (Buccal,
   Dental, Intramuscular, Intrathecal, Intravenous, Oral, Periodontal, Sublingual, Submucosal, Topical), Frequency (As
   needed, At bedtime, Every 4 to 6 hours, Four times daily, Immediately, Once daily, Three times daily, Twice daily,
   Unknown) y Duration (Days, Weeks, Months). Los códigos en mayúsculas de red.dev (MG, APPLICATIONS) se escriben como se
   leen.
2. **La indicación armada** debajo de Directions for use, como red.dev: *Take 1 tablet orally every 4-6 hours for 5 days*
   (`indicacionesDeUso`), sólo con todos los datos.
3. **La pestaña lleva el nombre de la droga** elegida (red.dev: *clonazepam*); sin droga, *Medication N*. *Remove …* usa
   el mismo nombre.
4. **Cada cambio de estado pregunta antes**, con los textos de red.dev:
   - *Activate prescription* (Pending): *…Once marked as Active, you will no longer be able to edit this prescription.* →
     *The prescription has been successfully marked as Active.*
   - *Cancel prescription* (Pending o Active) → *…successfully marked as Canceled.*
   - **Expire** (nuevo, sólo Active): *Expire prescription* → *…successfully marked as Expired.*
   - *Delete prescription* (Pending, el tacho de la fila): el texto de CON-2356, igual en red.dev.
5. **Medicación ya activa: al guardar**, no al activar. red.dev la detecta al crear o editar, cuando una medicación con
   *Update patient medications* ya está activa en el paciente: *Medication already active* · *This medication is already
   active for the patient. Do you want to reuse the existing medication?* → *Reuse existing medication* guarda
   reutilizándola; *Cancel* vuelve al formulario. El campo de red.dev se llama `activated` (CON-2854 lo renombró a
   *Update Patient Medications*).
6. **Textos:** sólo lectura *This prescription can only be edited while Pending.*; vacío *No prescriptions* · *This
   patient doesn't have any prescriptions yet.*; con filtros *No prescriptions match the current filters*.
7. Se confirmó lo que ya estaba: PDF sólo en Active y tacho sólo en Pending (en red.dev, deshabilitados en el resto);
   Expired y Cancelled sólo tienen *Edit* deshabilitado (acá, *View prescription*); New Prescription sin ⋮ ni PDF; los
   campos numéricos vacíos con placeholder; Refills opcional; error *Uncompleted fields*.

Diferencias que se dejan como están (a confirmar con Julián):

1. **Expiration date:** red.dev deja elegir desde hoy y sin tope; CON-2230 pide posterior a hoy y hasta 6 meses. Se sigue
   Jira.
2. **Strength** en red.dev sólo acepta enteros; acá admite decimales (clonazepam 0.5 mg no se podría recetar).
3. red.dev escribe **Cancelled** y agrega una "s" de más en la indicación (*applicationss*); acá *Canceled* y el plural
   bien hecho. La unidad **UI** de red.dev va como *IU*.
4. **Filters** en red.dev se aplican con *Apply Filters*; acá al tocar, como todos los filtros de la app.
5. **Pending Tasks** de red.dev marca con *Expired date* las Pending vencidas, y su ⋮ (Edit, Activate, Cancel) aparece
   deshabilitado sin encuentro abierto. No se sumó acá: es otra pantalla (dashboard.md).
6. El buscador de red.dev consulta una base de drogas real (amoxapine, AMOXICILINA, Soltamox…); acá, la lista corta del mock.

### Prescription: la ficha en dos columnas, como Lab order y Referral (2026-11-27, 3ª vuelta)

Al traer `main` (#209 a #211), Lab order y Referral ya no eran cards apiladas: pasaron a dos columnas 7:5
(`COLUMNAS_FICHA`). Prescription se alinea para que las tres fichas sean iguales:

- **Izquierda, *Medications*** (lo que define la receta): pestañas, *Medication details* y debajo *Directions for use*,
  campos de a dos. Reemplaza las dos columnas internas de la primera versión.
- **Derecha, *Details*** (lo de toda la receta): *Expiration date* y *Additional instructions*, que se lleva el alto que
  deja la columna de la izquierda (`TextArea crecer`). Reemplaza la card *General information* de arriba.
- En celular y tablet, una columna: primero las medicaciones.
- La unidad de Strength / Dose / Duration se ensancha para que entren *Applications* y *Tablespoons*.

**A confirmar con Julián:** Lab order y Referral muestran arriba *Ordering provider* y *Order date* de sólo lectura
(CON-2215). Prescription no los lleva: red.dev no los muestra en el formulario y ninguna historia los pide ahí.

## CON-2212 · CON-2214 · CON-2321 · Prescription, Lab order y Referral: el flujo completo con las mismas piezas (2026-11-27, 2ª tanda)

**Jira:** Prescription — CON-2212 (epic), CON-2230 (New), CON-2354 (Edit), CON-2355 (Cancel), CON-2356 (Delete), CON-2357
(máquina de estados), CON-2358 (Expired), CON-2286 (lista), CON-2287 (PDF), CON-2337 (Update Patient Medications). Lab
order — CON-2215 (New), CON-2218 (Edit), CON-2219 (lista), CON-2221 (Requested), CON-2222 (máquina), CON-2224 a CON-2228
(Rejected, Delivered, Delayed, Delete, Canceled), CON-2584. Referral — CON-2322 (New), CON-2323 (Edit), CON-2324
(máquina), CON-2391, CON-2392, CON-2394, CON-2398, CON-2609 (lista), CON-3436. Pedido de Julián: "armá el flujo completo
de Prescription, Lab order y Referrals, identificá los componentes que venimos usando y usá lo mismo para todo (tablas,
editar, new); adecuá el diseño al de la app, red.dev sirve de guía para el flujo real". Se recorrió red.dev con su
usuario (sólo lectura: listas, ⋮ por estado, Filters, formularios, validaciones y diálogos; no se guardó ni cambió nada).

**Una sola estructura para los tres** (`clinical/RegistrosPanel`, `clinical/registros`, `dashboard/tareas`):

1. **Lista = tabla estándar** (`DataTable`): buscador con *Search* (`SettingsSearch`), *Filter* por estado y *New …* a la
   derecha; columnas Provider, lo propio de cada uno (Laboratory / Medication en chip con *+N* / Referred provider con
   su especialidad), Status, Last update, Created date y Expiration date (en rojo si vence en una semana y sigue
   abierto). red.dev lista Prescription y Referral en cards y Lab order en tabla: acá las tres en tabla. Referral no
   lleva Expiration date (CON-2609 no la lista y la ficha no tiene ese campo).
2. **La fila abre la ficha**; el ⋮ trae *View* (si ya no se edita), *View PDF* (si hay documento) y las acciones del
   estado. En red.dev una orden que ya no se edita sólo se puede ver por el PDF (Edit apagado): acá se abre en sólo
   lectura, con su contenido.
3. **Una ficha para New, Edit y sólo lectura** (`LabOrderDetail`, `PrescriptionDetail`, `ReferralDetail`, sobre
   `FichaClinica`): flecha de vuelta a la lista, título (*New prescription* / *Prescription*), estado, PDF y ⋮; *General
   information* a la izquierda, que abre con quién lo hizo y cuándo (de sólo lectura), y *Details* a la derecha; *Cancel*
   / *Save* abajo a la derecha (*Back* si no se edita). Los avisos son los mismos (`AvisosFicha`): *Read-only mode* sin
   encuentro o fuera de Pending (*This … cannot be edited because it is not in an editable state.*, CON-2218) y, al
   guardar con faltantes, *Uncompleted fields* (el texto de Jira) arriba más *This field is required.* en cada campo.
   Antes Lab order tenía mensajes propios por campo y Referral un toast.
4. **Máquina de estados única** (`MAQUINA` en `dashboard/tareas`): Lab order Pending → Edit, Request, Cancel, Delete ·
   Requested → Deliver, Delay, Reject, Cancel · Delayed → Deliver, Reject, Cancel. Prescription Pending → Edit, Activate,
   Cancel, Delete · Active → Cancel. Referral Pending → Edit, Request, Cancel, Delete · Requested → Complete, Reject,
   Cancel. Un estado final no tiene ⋮. Vale igual en Pending Task (Dashboard y Patient Dashboard), en la tabla y en la
   ficha (la ficha no repite Edit).
5. **Toda acción pregunta antes** (`ConfirmDialog`, `PREGUNTAS`), con el título y el texto de red.dev (*Activate
   prescription*, *Deliver lab order*, *Cancel Referral*…); el botón dice lo que hace (*Mark as delivered*) y no
   *Confirm*. Los avisos siguen a Jira: *The lab order has been successfully marked as Requested.*, *The prescription has
   been successfully created / updated / canceled / deleted.* Sale el *Undo* de Request / Activate / Cancel order: ahora
   se confirma antes.
6. **Un solo almacén** (`clinical/registros`): cada registro es la tarea (estado, provider, fechas, documento) más su
   contenido. Lo que se crea o edita se ve en la tabla, al reabrir la ficha, en Pending Task y en el PDF
   (`documentoRegistro`). La tarea que abre *Complete this task* entra a su tabla con el mismo contenido que su PDF.
   New laboratory / New provider quedan para los registros siguientes.
7. **Sin encuentro abierto**: *New …* y las acciones se ven apagadas con el tooltip de siempre; la ficha abre en sólo
   lectura. En sólo lectura se siguen recorriendo las medicaciones y los dientes (quedan fuera del `fieldset`).
8. **PDF** cuando el documento existe, como red.dev: Lab order desde Requested (cancelada desde Pending no tiene,
   CON-2584), Prescription sólo Active (CON-2287), Referral sólo Requested.

**Prescription (nueva)**

- Campos y listas de red.dev: Expiration date\*; por medicación *Medication\** (buscador), *Strength\** + unidad,
  *Dosage form\**, *Quantity to dispense\**, *Refills*, *Update patient medications*, *Allow generic substitution* (sí por
  defecto), *Controlled substance*; *Directions for use*: *Dose\** + unidad, *Route\**, *Frequency\**, *Duration\** +
  unidad; *Additional instructions* (500). Debajo de Directions, la indicación en una frase (*Take 1 tablet orally three
  times daily for 5 days*), como red.dev.
- **Varias medicaciones en pestañas** (`ui/tabs`, aparecen desde la segunda) con el nombre de cada una (*Ibuprofen 400
  mg*; red.dev dice *Medication 1*) y el punto rojo en la que tiene faltantes; *Add medication* y *Remove medication*
  (queda al menos una).
- **Details = Summary + Additional instructions**: todas las medicaciones a la vista con su frase, cantidad y refills, y
  las marcas (controlled, sin genérico, actualiza las medicaciones del paciente); tocar una lleva a su pestaña. Es
  contenido derivado de los mismos campos: red.dev muestra la frase sólo de la medicación abierta. La columna queda fija
  arriba mientras se recorre el formulario.
- Campos cortos de a tres en desktop ancho, de a dos y de a uno en tablet y celular.
- Vencimiento: no se eligen días pasados ni más allá de 6 meses (CON-2230; `DatePicker` suma `min` / `max`). Números sin
  negativos ni letras.
- Los tres interruptores de red.dev son **casillas**: se guardan con Save (regla de `ui/switch`).

**Lab order (lo que se sumó)**: *New lab order*; Deliver, Delay y Reject; contador 500 en los dos textos (CON-2215);
vencimiento sin días pasados; vincular un procedimiento con diente lo trae marcado en *Teeth & surface* (CON-2215); la
tabla cambia *Patient* por *Laboratory* (estaba dentro de un paciente) y pierde *View history* y el *New prescription*
que venía del Figma (anomalía 85).

**Referral (lo que se sumó)**: la lista (no existía: la pestaña decía *Planned*), *New referral*, *Referring provider* y
*Referral date* arriba, Delete en la ficha como las otras dos.

**Anomalías de red.dev / decisiones a validar con Julián**

1. Unidades como enum crudo (*MG*, *APPLICATIONS*, *PERCENT*) y dos campos llamados *Unit*: acá *mg*, *Applications*, *%*
   y *Strength unit* / *Dose unit* / *Duration unit*. La frase de red.dev dice *applicationss*.
2. red.dev usa *Cancelled*; la app y Jira, *Canceled*.
3. Delayed → Deliver / Reject / Cancel es un supuesto (CON-2222 es una imagen y red.dev no tenía una orden Delayed).
4. Una Referral Completed o Rejected no tiene PDF en red.dev (el ícono queda apagado): se respetó, pero el documento
   existió. A confirmar.
5. **CON-2337**: la casilla *Update patient medications* se guarda, pero activar la receta todavía no escribe en las
   Medications del paciente (los estados de ese mock son los del Figma de Medical History, sin *Active* / *Prescribed*).
6. **CON-2398 / CON-2392**: Complete y Reject de una Referral con findings vinculados piden revisar esos findings en el
   mismo modal; hoy sólo preguntan.
7. **CON-2358**: Expired es automático por fecha; acá es un estado de los datos de ejemplo.
8. CON-2221 (firma del dentista para Requested) sigue sin implementarse: su historia (CON-2338) está cancelada.
9. Los filtros de red.dev también filtran por laboratorio, provider y rango de fechas; acá Filter es por estado y el
   buscador cubre provider, laboratorio, medicación y derivado. Si hace falta el rango, va con `DateFilter`.
10. El `SelectField` compartido no asocia su rótulo al botón (se nombra por el placeholder): en Prescription cada lista
    lleva un placeholder propio. Arreglarlo en el componente cambia el nombre accesible de todos los selects de la app.

**A validar con usuarios:** si el odontólogo prefiere pestañas o las medicaciones apiladas cuando son dos o tres; si el
resumen de la derecha alcanza para revisar antes de activar; si recepción distingue *View* de *Edit* en el ⋮; y si
*Deliver* / *Delay* se entienden como "el laboratorio entregó / avisó demora".

Código: `clinical/{RegistrosPanel,registros,PrescriptionDetail,LabOrderDetail,ReferralDetail,FichaClinica,LabOrderPanel}`,
`data/recetas.ts`, `dashboard/{tareas,documentoTarea}`, `ui/date-picker` (`min`, `max`, `ariaLabel`), `pages/ClinicalMode`.
e2e: `tests/registros-clinicos.e2e.ts` (nuevo), `tests/pending-tasks.e2e.ts`, `tests/clinical-mode.e2e.ts`. Storybook sin
tocar (la story de `LabOrderPanel` describe la tabla anterior; se rehace al documentar).

### Una sola Prescription: se une con la de #214 según red.dev (2026-11-27, 3ª vuelta)

Mientras se armaba la tanda de arriba, otra sesión publicó una Prescription propia (#214: `PrescriptionPanel`,
`PrescriptionForm`, `data/prescripciones.ts`, la sección *Prescription: la lista y New / Edit prescription*). Julián: "fijate
cómo está en red". Queda **una sola**, la del panel compartido (`RegistrosPanel` + `PrescriptionDetail` + `data/recetas`),
con lo que #214 había relevado de red.dev y esta no tenía; los tres archivos de #214 se borran.

- **Filtros como red.dev en las tres tablas** (`FilterMenu` con grupos + `DateFilter`): Prescription → Status, Provider y
  vencimiento; Lab order → Status, Laboratory, Provider y vencimiento; Referral → Status y fecha de la derivación
  (confirmado en red.dev). Reemplaza el punto 9 de la lista de arriba.
- **Expire** en una Prescription Active (*Expire prescription* → *…successfully marked as Expired.*), además de Cancel.
- **Reuse existing medication** (CON-2846, reemplaza el error de CON-2337): al guardar una receta con una medicación en
  *Update patient medications* que el paciente ya tiene activa (Ibuprofen en el mock) pregunta *Medication already
  active*. Activar sigue sin escribir en las Medications del paciente.
- **Validaciones de #214:** la medicación sale de la lista (*Select a medication from the list.*), números mayores a 0
  (*Enter a number greater than 0.*), vencimiento de mañana a seis meses (*Date cannot be in the past* en una Pending
  vieja) y placeholders *e.g. 500*.
- **Avisos como red.dev** en Lab order y Prescription: *…successfully marked as Canceled / Rejected.*; Referral conserva
  *…successfully canceled / completed / rejected.*
- **Lo que queda de esta tanda y no de #214:** Activate, Cancel, Expire y Delete piden encuentro abierto (como Lab order
  y Referral; #214 no lo pedía y lo dejó "a confirmar"); la ficha es *General information* (con las medicaciones) |
  *Details* (resumen e indicaciones), no *Medications* | *Details*; número y unidad son dos campos con su rótulo; el ⋮
  dice *Edit / View / View PDF* (no *Edit prescription / Download PDF*); el vencimiento va en rojo si vence en una
  semana y sigue abierta (no sólo las Expired); los datos de ejemplo son los 7 de `registros` (no los 14 de #214).
- `ui/date-picker` queda con la firma de #214 (`min`, `max`, `disabled`, `label`); `aplicarAccion` pierde `sinAviso`.

## CON-2214 · CON-2212 · CON-2321 · Teeth & surface de red.dev, datos en el título, fichas apiladas y el PDF nuevo (2026-11-27, 4ª vuelta)

**Jira:** CON-2215 (Lab order), CON-2230 / CON-2287 (Prescription y su PDF), CON-2322 / CON-2609 (Referral), CON-4115
(PDFs). Pedido de Julián sobre lo publicado en #216, con dos links de red.dev (una Prescription Active y la lista de
Referral), que se recorrieron otra vez sin cambiar nada.

1. **Teeth & surface como está armado en red.dev** (`dental/ArcadaAnatomica`, reemplaza a `DentalArch`, que se borra): el
   dibujo de las dos arcadas con la anatomía de cada diente, su número afuera y *Maxillary* / *Mandibular* adentro, para
   Permanent y Primary. Sale del SVG de red.dev (`dental/arcadasRed.ts`, generado: un trazo por diente; los colores son
   los tokens de la app). Cada diente es un botón (`aria-pressed`, teclado). La dentición va debajo del rótulo
   (`ui/tabs`), el dibujo a la izquierda y, a la derecha, *Permanent* / *Primary* con los dientes marcados, la rueda y
   *Toggle all* / *Apply to unset*. La **rueda** usa las cinco formas de red.dev (`RuedaSuperficies`).
2. **Quién y cuándo, en el título** (`EncabezadoFicha` suma `datos` y `campo`): pares rótulo / valor separados por una
   línea, a la derecha del título y junto al PDF y el ⋮; en celular bajan a su fila. Lab order: *Ordering provider* y
   *Order date*. Prescription: *Prescribing provider*, *Prescription date* y **Expiration date\*** (el `DatePicker`,
   como red.dev, con su error debajo). Referral: *Referring provider*, *Referral date* y *Expiration date*. Salen de
   *General information*.
3. **New siempre activo**: *New lab order / prescription / referral* no piden encuentro abierto (en red.dev se crean con
   el paciente en *Pending Signature*) y la ficha nueva se carga y se guarda. Lo ya cargado sigue pidiendo encuentro para
   editar y para las acciones del ⋮ (CON-2643). **A confirmar con Julián** si eso también se saca.
4. **Prescription y Referral, una card debajo de la otra**, como los formularios de la app (Lab order sigue en dos
   columnas). Prescription: *Medications* (*Add medication* en el título de la card, pestañas, y *Medication details* |
   *Directions for use* lado a lado desde 1280 px con los campos de a dos, como red.dev) y *Details* con *Additional
   instructions*. **Sale el *Summary***. Referral: *General information* (provider + *New provider* | ASAP y Mandatory,
   Procedures) y *Details* (Referral note | Attachments).
5. **Prescription Active como red.dev**: campos apagados, Save apagado, PDF en el título y ⋮ con *Expire* y *Cancel*.
6. **El documento sale de las plantillas de PDF** (`src/pdfs/plantillas`, las que recibe el backend), completadas con lo
   cargado en la ficha (`hojaDeRegistro` + `completar`) y abiertas en una pestaña (`abrirHoja`): Lab order, Prescription
   y Referral. La Clinical note sigue con el PDF de la tarea. Se va `documentoRegistro`.
7. **PDF en la fila** de las tres tablas (columna *PDF*, el ícono de red.dev): se abre cuando el documento existe y se ve
   apagado cuando todavía no. Sale *View PDF* del ⋮.
8. **Referral con Expiration date** en la tabla (y en el título), en rojo cuando vence en una semana o ya venció y sigue
   abierta, como Lab order y Prescription (`urge`).

Anomalías y supuestos:

- La ficha de Referral de red.dev no tiene campo de vencimiento y su lista muestra la misma fecha que *Created*. Acá una
  derivación nueva vence a los 30 días (supuesto, no hay regla en Jira): **a confirmar**.
- La plantilla de Lab order no tiene *Special instructions*, *ASAP* ni procedimientos: van dentro de *Dental Work
  Request*. Dibuja una sola dentición; con dientes de las dos, la permanente (los temporarios quedan en la lista).
- El PDF de red.dev de Prescription trae *Prescription ID*, *Valid From* y una tabla de medicación; el nuestro es el de
  `pdfs.md` (sin ID, una medicación por bloque).
- El documento se abre como hoja HTML (la plantilla), no como archivo .pdf: el PDF lo arma el backend. Desde la pestaña
  se imprime o se guarda como PDF.
- El dibujo de las arcadas pesa unos 85 KB en el módulo de Clinical Mode.

**A validar con usuarios:** si el vencimiento en el título se ve como un campo obligatorio (queda lejos del resto); y si
el dibujo anatómico se toca bien en celular (los dientes anteriores son chicos).

Código: `clinical/dental/{ArcadaAnatomica,arcadasRed,RuedaSuperficies}`, `clinical/{FichaClinica,LabOrderDetail,
PrescriptionDetail,ReferralDetail,RegistrosPanel,registros}`, `dashboard/{tareas,documentoTarea}`, `data/recetas`;
`tests/{registros-clinicos,pending-tasks}.e2e.ts`.

### Fichas apiladas en las tres, fechas y "+N" con las piezas de la app (2026-11-27, 5ª vuelta)

**CON-2214 · CON-2212 · CON-2321.** Pedido de Julián sobre el link de prueba; corrige la 4ª vuelta donde la contradice.

- **Lab order con la misma diagramación que Prescription y Referral**: una card debajo de la otra (*General information*
  con Teeth & surface, y *Details* con *Dental work requested* | *Special instructions* y los adjuntos). Ya no hay
  ficha en dos columnas: salen `COLUMNAS_FICHA`, `DatoFicha`, `TextArea.crecer` y `Card.bodyClassName`.
- **Prescription:** el rótulo *Expiration date\** va arriba del campo, en el título.
- **Referral:** *Referral note* a todo el ancho y *Attachments* debajo.
- **Fechas con los componentes de la app:** el `DatePicker` de las fichas no apaga días (igual que en el resto de los
  formularios); que el vencimiento no quede en el pasado (*Date cannot be in the past*) ni a más de seis meses en una
  receta se revisa al guardar, con el aviso arriba y debajo del campo. Una Lab order Pending ya vencida pide una fecha
  nueva para guardarse. CON-2230 pide bloquear la selección en el calendario: se cambió por pedido de Julián. El filtro
  de las tablas es el `DateFilter` de toda la app (*All dates*, Today, Last 7 / 30 / 90 days); en Lab order y
  Prescription también deja elegir días que vienen, y abre en el mes actual. Sale `emptyLabel`.
- **"+N" de Medication** (`ui/chip` › `ChipMas`, el mismo "+N" de Working hours, sin la ✕): despliega el resto de las
  medicaciones en la fila, sin abrir la ficha.
- **Corregido en la revisión:** *New* después de entrar por una tarea de Pending Task tomaba el id y el estado de esa
  tarea y la pisaba al guardar; ahora crea un registro nuevo en Pending. El documento de una tarea pedida desde el
  Dashboard firmaba con la fecha de creación. El foco de un diente se distingue del diente elegido (trazo negro).

### Sin encuentro, la fecha del Dashboard y Lab order a lo ancho (2026-11-27, 6ª vuelta)

**CON-2214 · CON-2212 · CON-2321.** Pedido de Julián sobre el link de prueba; reemplaza lo que la 4ª y la 5ª vuelta dicen
del encuentro y del filtro de fecha.

- **Nada pide un encuentro abierto en estas tres pestañas**: ni *New*, ni editar una Pending, ni las acciones del ⋮
  ("no tengo que poner siempre Start encounter para iniciar algo"). La ficha sólo queda en *Read-only mode* cuando el
  registro ya no está en Pending. `RegistrosPanel` y las fichas pierden `encuentroAbierto` / `abierto`; `AvisosFicha`,
  el aviso de *no open encounter*. **Pending Task del Dashboard y del Patient Dashboard no cambia**: su ⋮ sigue apagado
  sin encuentro (CON-2643), pero *Complete this task* abre la ficha y desde ahí sí se edita. A unificar si Julián lo
  pide.
- **El filtro de fecha de las tablas es el bloque del Dashboard** (`ui/date-nav`: ‹ Today › + calendario), por mes:
  filtra por el mes del vencimiento (Lab order, Prescription) o de la derivación (Referral). Para servir de filtro,
  `DateNav` admite `value: null` con `vacio` (*All dates*) y `onClear` (la ✕ al final del bloque). Sale `DateFilter` de
  estas tablas.
- **Lab order sin aire a los costados**: dentro de *General information*, desde 1280 px, los campos (laboratorio, fecha,
  ASAP, procedimientos) van a la izquierda y *Teeth & surface* (dentición, arcadas, dientes marcados, rueda y sus botones)
  a la derecha. Más angosto, uno debajo del otro. La lógica no cambia.
- **Details de Lab order**: *Dental work requested* y, debajo, *Special instructions*, los dos a todo el ancho.
- **Expiration date de Prescription en el título**: los tres datos comparten grilla (rótulo arriba a 8 px y el valor a la
  altura del campo, 36 px), separados por una línea; antes el rótulo quedaba pegado al campo porque los otros dos eran
  texto chico (`EncabezadoFicha`: con `campo`, `datos` toma la grilla de formulario).

**A validar con usuarios:** si filtrar por mes alcanza o piden un rango libre; y si *Today* se entiende como "este mes"
en una tabla.

## CON-4157 · CON-4156 · End Encounter: sin rótulo y Edit / historial dentro del mismo drawer (2026-11-27)

**Jira:** CON-4157 (HU 4, el drawer End Encounter), CON-4156 (HU 3: *Edit* "respeta las reglas existentes", o sea el Edit
procedure de siempre), CON-4158 (HU 5, el historial), CON-4211 y CON-2529 (el estimado dentro de Edit procedure). Pedido
de Julián sobre el drawer: "el título *appointment procedure* aparece expandido, no debe ser así, sacalo" y "cuando pongo
edit procedure el flujo es el de la tabla de Procedures; no me gusta cómo se superpone en el drawer, buscaría otra idea
pero que no se superponga".

**El problema.** *Edit* y *View execution history* abrían un segundo drawer encima de End Encounter. El de Edit es más
angosto (480 px contra 560), así que a su izquierda quedaba asomando una franja del de atrás con los nombres cortados:
dos paneles, dos X y dos pies a la vista.

**Decisiones**

1. **Sin el rótulo *APPOINTMENT PROCEDURES · N*.** El drawer tiene una sola lista y el título ya dice qué es; el rótulo
   en versalitas repetía. `ListGroup` va sin `title`, con `label` para el lector de pantalla (ahora nombra la sección
   también sin título).
2. **Un solo drawer con tres vistas** (`EndEncounterDrawer`): la lista, *Edit procedure* y *Execution history*. Lo que se
   abre desde el ⋮ de una fila **reemplaza** el contenido del drawer (título, pestañas, contenido y pie) en vez de apilar
   otro: entra desde la derecha (`paso-entra`, la animación de los pasos) y al volver la lista entra desde la izquierda.
   Mismo ancho (`lg`) en las tres, para que el panel no salte.
3. **Cómo se vuelve:** en Edit procedure, *Cancel* y *Save* (con el aviso `D3330 updated.`); en el historial, *Back*. La X
   y Escape vuelven **un paso** (a la lista), no cierran End Encounter: es lo que hacía antes la X del drawer de arriba, y
   evita perder el cierre del encuentro por querer salir de la edición. Al volver, el foco queda en el ⋮ de la fila de la
   que se salió y esa fila queda a la vista.
4. **Edit es el Edit procedure de las tablas** (cierra el "a confirmar" del 2026-11-25): General information, Findings,
   Diagnostic y Estimate, con un solo Save. `EditProcedureDrawer` expone sus partes con `useEdicionProcedimiento` (título,
   pestañas, pie y contenido) para mostrarse en un drawer que ya está abierto; el componente sigue igual para el resto.
   Se guarda nota, proveedor, vínculos y estimado en el procedimiento del turno (`guardarEdicionCita`, reemplaza a
   `guardarNotaCita`); no toca el estado ni las fases.
5. **El estimado se ve bloqueado** (*Estimate locked*): un procedimiento del turno ya está en un caso aceptado, y el
   estimado sólo se edita en Planning (CON-2529). El texto es el de `bloqueoEstimadoDe`, con "This treatment case" en
   lugar del nombre del caso.
6. Las preguntas sí/no (*Complete procedure?*, Refer, Discard, Discontinue) siguen como `ConfirmDialog`, y *View clinical
   note* del historial sigue abriendo el visor de documentos a pantalla completa: no son drawers apilados.

**Alternativas descartadas:** Edit al costado del drawer (el `aside` de New Appointment): no se superpone y deja la lista
a la vista, pero necesita más de 1000 px y en tablet y celular habría que caer igual en el reemplazo, o sea dos
comportamientos. Edit desplegado dentro de la fila: cuatro pestañas no entran en una fila compacta. Cerrar End Encounter
y abrir Edit como drawer aparte: parpadea el fondo y el panel vuelve a entrar.

**Anomalías y pendientes**

1. **Inventado para el mock:** la *Creation date* de cada procedimiento del turno (`fecha` en `data/ejecucion.ts`). El
   proveedor es el del turno hasta que se cambia en Edit; el fee, el UCR del código.
2. Los procedimientos del turno no dicen de qué caso son (el mock no los une con `treatment-plan.ts`, pendiente desde el
   2026-11-25): por eso el aviso del estimado no nombra el caso.
3. `DialogoEditar` (el drawer que sólo editaba la nota) ya no se usa en la app: queda en `accionesProcedimiento` y en su
   story hasta que se limpie.
4. Al cambiar de vista el título del drawer cambia pero el lector de pantalla no lo anuncia solo (el foco queda en el
   panel). A revisar si se documenta el patrón para otros drawers.

**A validar con usuarios:** si queda claro que *Edit procedure* es un paso dentro de End Encounter y no otra pantalla (se
vuelve con Cancel, Save o la X); si esperan que la X cierre todo; y si en el cierre del encuentro alguien necesita ver la
lista mientras edita (ahí pesaría la opción del costado).

Código: `clinical/EndEncounterDrawer.tsx` (`HistorialEjecucion` reemplaza a `ExecutionHistoryDrawer`),
`clinical/dental/EditProcedureDrawer.tsx`, `ui/list-group.tsx`, `lib/ejecucion.ts`, `data/ejecucion.ts`,
`tests/clinical-mode.e2e.ts`. Storybook sin tocar.

## CON-2214 · CON-2212 · CON-2321 · Recorrido de QA de Lab order y sus arreglos (2026-11-28)

Julián pidió recorrer la app para ver si lo nuevo está bien. Un agente recorrió Lab order de punta a punta sobre el link
de prueba (tabla, filtros, New, Teeth & surface, acciones por estado, documento) y lo que sigue se confirmó en el código y
en pantalla antes de corregirlo. Los arreglos de formulario se aplican igual a Prescription y Referral.

1. **Request / Activate desde la ficha con cambios sin guardar perdía esos cambios.** El ⋮ de la ficha cambiaba el estado
   sin guardar el formulario: la orden quedaba Requested (ya no se edita) con el contenido viejo, y la ficha seguía
   mostrando lo nuevo como si se hubiera guardado. Ahora, si hay cambios, *Request* (Lab order, Referral) y *Activate*
   (Prescription) validan y guardan antes de preguntar; con errores, los muestra y no pregunta. Sin cambios, pasa como
   desde la tabla. Además la ficha se vuelve a armar cuando cambia el estado (`key` con el estado): después de *Cancel* no
   queda a la vista lo que no se guardó.
2. **El documento de una orden nueva salía a nombre de otra paciente.** `ClinicalMode` buscaba al paciente en `PATIENTS`
   y, si no estaba (la ficha de prueba `john-smith`), tomaba el primero de la lista. Ahora sólo pasa el nombre si el
   paciente existe; si no, queda el de la ficha de prueba, igual que los registros de ejemplo.
3. **Los procedimientos vinculados no salían en el documento** aunque la 4ª vuelta decía que van dentro de *Dental Work
   Request*. Salen debajo del trabajo y las indicaciones, uno por renglón con su código y su diente. El texto libre de los
   PDF conserva los saltos de línea (`.texto { white-space: pre-line }` en `pdfs/marco`).
4. **Lo creado con New no aparecía en Pending task del paciente.** Ahora entra al Patient Dashboard mientras siga
   pendiente (`creadosDe`), y *Complete this task* abre su ficha (`ClinicalMode` busca la tarea también entre los
   registros). El Dashboard de la clínica no cambia: sus tareas son las del día de ejemplo.
5. **Formulario:** el error de un campo se va al corregirlo, sin esperar al próximo *Save*; un laboratorio o un provider
   escrito a mano vale si coincide con uno de la lista (sin distinguir mayúsculas) y, si no coincide, el mensaje dice
   *Select a laboratory from the list.* / *Select a provider from the list.* en vez de *This field is required.*; *New
   laboratory* y *New provider* quedan alineados con su campo también cuando hay error.
6. **Rueda de superficies:** la letra de arriba y la de abajo caían sobre la línea que separa las dos franjas de su
   zona; van en la franja de adentro.

**Segunda pasada: Prescription y Referral** (mismo día, recorrido acotado de dos agentes, confirmado acá antes de tocar):

7. **Activate con la medicación ya activa no activaba.** Desde el ⋮ de la ficha con cambios, la pregunta de CON-2846
   (*Medication already active*) guardaba y volvía a la tabla sin seguir con *Activate*. Ahora *Reuse existing medication*
   guarda y sigue con la pregunta de *Activate*.
8. **La pregunta de CON-2846 se repetía en cada Save.** *Reuse existing medication* deja *Update patient medications* sin
   tildar en esas medicaciones: el paciente ya la tiene, no hay que volver a sumarla. Si se vuelve a tildar, pregunta otra vez.
9. **Vencimiento de la receta en el día de hoy:** decía *Date cannot be in the past*. CON-2230 pide de mañana a seis
   meses; ahora dice *The expiration date must be after today.* y lo pasado sigue con *Date cannot be in the past*.
10. **New provider no validaba el formato** (sí lo hacía New laboratory): mail (*Enter a valid email.*), ZIP sólo números,
    *Area code* de 3 y *Number* de 7 dígitos, con los mismos mensajes. Y **sus datos no llegaban al documento**: *Referred
    to* decía *Phone: - · Email: - · Address: -*; ahora lleva teléfono, mail y dirección del provider creado (los de
    ejemplo no tienen esos datos y siguen con *-*).
11. **El documento de la receta decía *Additional indications*** y la ficha *Additional instructions*: queda el de la ficha.
12. **El título para lector de pantalla de Clinical Mode** decía *Mara Otero* en la ficha de prueba (mismo origen que el
    punto 2); dice *John Smith*.
13. **Tablet (768 px):** el buscador de las tres tablas se achicaba hasta mostrar *Sea*; con un ancho mínimo, la barra
    baja de renglón.

**Anotado y sin tocar** (detalles, no rompen el flujo): al pasar a Expired o Canceled, el PDF de la fila se apaga (es la
regla de `conPdf`, a confirmar si el documento de una receta vencida tiene que seguir a mano); la tabla no se reordena cuando cambia *Last update*; volver de
una ficha abierta desde la página 2 deja la tabla en la 1; cambiar de pestaña con una ficha nueva cargada la descarta sin
avisar; el contador 0/500 se oculta mientras el campo muestra un error (es así en toda la app).

## CON-2731 · CON-2727 · CON-2728 · CON-2730 · Patient Summary: el flujo completo (2026-11-27)

**Jira:** epic CON-2724 *Nota Clinica*. CON-2731 (la lista), CON-2728 y CON-2816 (la nota se genera al abrirla),
CON-2937 (la que se genera sola a las 48 h), CON-2726 y CON-2727 (firma), CON-2730 (addendum), CON-3508 (quién ve y
quién firma), CON-4158 (los textos *No clinical note* y *Access restricted*) y los bugs que fijan el comportamiento de la
lista: CON-3016 (la pestaña se llama *Patient Summary*), CON-3773 (al volver se conserva la página), CON-3166 (el estado
se actualiza sin recargar), CON-3023 (*Download started*), CON-3012 y CON-3539 (el tilde verde).

Pedido de Julián: armar el flujo de `red.dev/…/clinical-mode/treatment-history` alineado a la app, sin piezas nuevas. La
pestaña era el placeholder *Planned*. **red.dev pide login y no se pudo entrar desde la sesión**: la lista sale de la
réplica que ya había en `clinical/panels.tsx` (hecha mirando red.dev), de sus rutas públicas
(`/treatment-history` y `/treatment-history/:clinicalNoteId`) y de Jira; la nota y su PDF, de los videos del 2026-11-20
(dashboard.md). Lo que no se pudo ver está en *A validar*.

Código: `clinical/PatientSummaryPanel` (la tabla), `clinical/PatientSummaryNote` (lo que abre el ojo), `data/historial`
(los encuentros de ejemplo, con las variables de la plantilla *Clinical note*), `lib/historial` (firmar, addendum y la
hoja de cada encuentro) y `ui/document-html` (la hoja de una plantilla dentro del visor). Se borra la réplica de
`panels.tsx` y `TREATMENT_HISTORY` de `data/mock`.

### La lista

- **Mismas columnas que red.dev**, con `ui/data-table`: *Date* (con *Latest* en el más nuevo y la zona horaria debajo),
  *Status*, *Clinical note*, *Reason for appt*, *Provider*, *Procedures*, *Exams*, *Ref*, *Lab*, *Prescription* y
  *Actions* (el ojo). Pie estándar: *Showing 1 to 10 of N results*, *Rows per page* y paginador; 10 por página.
- **Pills con los tonos de la app:** el encuentro, con los de los turnos (Fulfilled verde, Cancelled rojo) más In
  progress azul, On hold ámbar, Completed verde (violeta hasta el 2026-12-29) y Discharged gris (`TONO_ENCUENTRO`); la nota, *Signed* verde y
  *Unsigned* ámbar, como en el historial de un procedimiento (End Encounter). Sin nota, *No clinical note*; sin permiso,
  el candado y *Access restricted* (CON-4158).
- **Procedures:** el primer código en un chip y el resto detrás de "+N", que los despliega en la fila (`ChipMas`, como
  las medicaciones de una receta). El nombre, el diente y el estado, al pasar el mouse. Chip gris: el celeste se pierde
  sobre la fila elegida.
- **Exams, Ref, Lab y Prescription:** tilde verde si en el encuentro hubo (CON-3012, CON-3539) y cruz roja si no, como
  red.dev. Las reglas son las de los eventos del encuentro: un examen con hallazgos (CON-3668), una orden o derivación
  que salió de Pending, una receta que pasó a Active (CON-2614 a CON-2616).
- **Barra:** *Filter* (Status y Provider, CON-2731), la fecha y *Download*.
- **Selección y Download:** casilla por fila y en el encabezado. *Download* junta las notas elegidas, con sus addenda, y
  avisa *Download started* (CON-3023). El archivo lo arma el backend con la plantilla; en el prototipo se abren en una
  pestaña con ese diseño, una nota por página (`hojasJuntas`). Sin nada elegido avisa *Select at least one clinical note
  to download.*, como Documents.
- **Sin nota o sin permiso** (encuentro cancelado; nota de otro provider sin *Read Clinical Note*): la fila se ve
  atenuada, sin ojo ni casilla (`isRowDisabled`).
- **El encuentro de hoy** entra a la lista cuando se toca *Start encounter* y toma su estado de la barra: In progress,
  On hold y, al cerrarlo, Completed o Discharged (`cerrarEncuentroHoy`). *Review and sign* del diálogo de cierre lo deja
  Fulfilled y Signed. Antes de empezar no aparece: Planned no se lista.

### El ojo

Abre la Clinical Note del encuentro en `ui/document-viewer`, a pantalla completa, **sin salir de la pestaña**: al volver,
la página, los filtros y lo elegido siguen como estaban (CON-3773). La nota abierta va en la URL (`?note=<id>`), como la
ruta de red.dev: se puede compartir y el Atrás del navegador la cierra. Tocar la fila hace lo mismo que el ojo.

Siempre: *Back to history*, *Clinical note - <paciente>*, la pill de la nota, *View PDF* y *Preparing document...* un
momento, como red.dev. Lo demás depende del encuentro y de la nota; el aviso aparece sólo cuando no se puede firmar:

| Encuentro · nota | Aviso | Acción |
|---|---|---|
| In progress, On hold o Discharged · Unsigned | *The clinical note can only be signed when the encounter is completed.* (CON-2727) | Ninguna |
| Completed o Fulfilled · Unsigned, propia | Ninguno | *Sign clinical note* |
| Completed o Fulfilled · Unsigned, de otro provider | *Only <provider>, the provider of this encounter, can sign this clinical note.* (CON-3508) | Ninguna |
| Signed | Ninguno | *Add addendum* |

- **Firmar** pide el usuario y la contraseña otra vez (*Login to sign document*, el mismo diálogo de la nota de Pending
  Task). Firmada, la nota no cambia más, el encuentro Completed pasa a Fulfilled y la lista lo muestra sin recargar
  (CON-2727, CON-3166).
- **Add addendum** (CON-2730, CON-3008): en toda nota firmada. Drawer de un solo campo y *Sign and save*, que también
  pide el login. Queda en *Addenda*, después de la firma, a nombre de quien lo escribe; no se edita ni se borra. Se
  pueden sumar varios.
- "Propia" es la del provider de la sesión (`PROVIDER_SESION`, el de la barra de la app). No hay permiso de firma: firma
  quien atendió (CON-3306, cancelada, lo decía así; CON-3508 lo mantiene).
- La nota que se generó sola a las 48 h lo dice adentro del documento (el aviso de la plantilla) y no trae *Workflows*
  (CON-2937).

### La nota y el PDF

- **El documento es la plantilla *Clinical note* de `src/pdfs`** (el diseño nuevo de los PDF, el que recibe el backend),
  completada con los eventos del encuentro (`datosNota`, `hojaNota`). **La misma hoja se ve en el visor y abre *View
  PDF***: lo que se lee es lo que se imprime. `ui/document-html` la muestra en un iframe que toma el alto del contenido;
  en el celular la hoja se acomoda al ancho.
- **Contenido, el de la plantilla y en su orden, sólo lo que se hizo** (CON-2975): *Vital Signs*; *Medical History*
  (condiciones, medicación, alergias, cirugías, *Chief Complaint* y *Triage* del encuentro, y *Patient History* con
  Family, Oral y Social, CON-3081 y CON-3605); *Exams* (CON-3668); *Treatment Plan* con el *Consent Summary*;
  *Operative Report*; *Workflows*; *Prescriptions*; *Lab Orders*; *Referrals*; *Additional Notes*; la firma del
  provider con fecha y hash (CON-2727) y, después, *Addenda*. Sin firma del paciente.
- *View PDF* abre la hoja en una pestaña nueva, titulada *Dental Clinical Note — <paciente>*, como los documentos de Lab
  order, Prescription y Referral (`abrirHoja`).
- La historia médica es del paciente (`HISTORIA_PACIENTE`): va igual en todas sus notas.

### Decisiones

1. **La fecha se filtra con el bloque del Dashboard, por mes** (`ui/date-nav`), como Lab order, Prescription y Referral
   desde la 6ª vuelta del mismo día. red.dev y CON-2731 piden un rango: queda en *A validar*, junto con el de las otras
   tres tablas.
2. **Filter con Status y Provider**: red.dev sólo tiene la fecha; CON-2731 pide los tres. Se usa el `FilterMenu` de las
   tablas hermanas.
3. **Tilde verde y cruz roja, como red.dev** (`CircleCheck` y `CircleX`). La primera versión ponía una raya en lugar de
   la cruz; Julián pidió la cruz (2026-11-28).
4. **El ojo queda a la vista**, no dentro de un ⋮: es la única acción de la fila y la que se usa siempre.
5. **La columna se llama *Clinical note***, como en el resto de la app; red.dev dice *Clinic note* (anomalía).
6. **Download habilitado siempre**: red.dev lo apaga sin selección, sin decir por qué. Acá avisa qué falta, como
   Documents. El botón lleva la cantidad elegida.
7. **El aviso del visor sólo cuando algo impide firmar.** La primera versión avisaba en todos los casos (firmada, a la
   espera de firma, generada sola): era ruido que red.dev no tiene.

### Anomalías y límites

1. CON-2731 nombra la columna de recetas *Active*; red.dev, *Prescription*. Se deja la de red.dev.
2. CON-3058 (bug): "al seleccionar *Date* deben marcarse todos los encounters de esa fecha". No queda claro qué control
   es; la casilla del encabezado elige toda la página.
3. *Review and sign* del cierre del encuentro firma sin mostrar la nota (Figma 4540:27072); CON-2726 dice que la muestra
   y que firmar es otro paso. No se tocó: se propone aparte que abra esta misma nota con *Sign clinical note*.
4. Cerrar el encuentro desde la ficha del paciente (no desde Clinical Mode) no deja la fila en la lista: sólo la barra de
   Clinical Mode llama a `cerrarEncuentroHoy`.
5. Los encuentros de la lista y los del historial de un procedimiento (`data/ejecucion`) son datos de ejemplo distintos.
6. Las credenciales del login no se validan (CON-3648 pide que sean las del provider que firma).
7. El paciente es el de la barra de Clinical Mode (Julio Perez), con cualquier id de la ruta.

**A validar (con red.dev abierto y con usuarios):**

- Qué hace el ojo de red.dev en un encuentro cancelado y en uno In progress, y si el detalle muestra algo más que *Back
  to history*, *View PDF* y *Sign clinical note*.
- Dónde está *Add addendum* en red.dev y cómo se ve el addendum en su PDF (acá sale de CON-2730).
- Si *Download* de varias notas baja un archivo por nota, un ZIP o un PDF combinado.
- Si el provider necesita ver el motivo de *Access restricted* o pedir el acceso desde la fila.
- Si el filtro por mes alcanza para buscar una visita vieja o hace falta el rango (también en las otras tres tablas).
- Que el texto de la nota coincida con el de red.dev sección por sección: sale de la plantilla de `src/pdfs`, no de
  mirar la nota real.

### Segunda vuelta (2026-11-28): devolución de Julián

Sobre el link de prueba: *"faltan las cruces rojas"*, *"el pdf no está alineado al nuevo diseño de pdf y el documento no
dice lo mismo… le falta información, le falta el add addendum… le sumaste cosas que no van"*. Lo de arriba ya está
corregido con esto:

1. Vuelve la cruz roja en Exams, Ref, Lab y Prescription.
2. La nota deja de dibujarse con `VistaDocumento` y `pdfDeDocumento` (el formato de una página de la nota de Pending
   Task, con secciones numeradas) y pasa a la plantilla *Clinical note* de `src/pdfs`, en pantalla y en el PDF. Con eso
   entra lo que faltaba: Chief Complaint, Triage, Patient History, Treatment Plan y Consent Summary, el detalle de cada
   orden y el hash de la firma.
3. *Add addendum* aparece en toda nota firmada (antes sólo en las propias).
4. Se van los avisos informativos del visor y el subtítulo con fecha y provider.
5. Se vuelve atrás lo que la primera versión le había sumado a `documentoTarea` (páginas, `aviso`, `adendas`,
   `descargarDocumento`) y a `ui/document-sheet` (`appendix`): ya no hace falta.

**Queda distinto:** la Clinical note de Pending Task (`pages/ClinicalNote`) sigue con el formato anterior. Pasarla a la
misma plantilla es un cambio chico; espera el ok.

### Tercera vuelta (2026-11-28): el contenido de las notas de red.dev

Julián pasó dos Clinical Notes de red.dev en PDF (la más completa, del 08/20/2026, y una con sólo el peso, del
08/13/2026) y los links a esas notas (`/treatment-history/<encounter>?page=2`). Los links piden login y no se pudieron
abrir; los PDF sí. Con eso:

1. **La plantilla *Clinical note* de `src/pdfs` pasa al contenido de red.dev**, con el diseño nuevo de los PDF (ver
   `pdfs.md`). Orden de red.dev: *Medical History*; *Exams* con *Review of Systems (ROS)* (tabla System / Negative /
   Positive), *Vital Signs* (tabla Measurement / Value; antes era una lista y una sección aparte), *Physical
   Examination* (*Positive for …* / *Negative for …* por zona), *Extraoral Examination* (*The extraoral examination
   revealed:* … *All other extraoral structures appeared normal.*) e *Intraoral Examination* (igual, con *identified*);
   *Prescription* (*The following medication(s) was prescribed to the patient:*, la droga, *Take … for …*, *Dosage
   form*, *Documents sent*); *Lab Order* (*Lab order sent to …*, *Lab work requested*, *Case* con sus procedimientos,
   *Special instructions*, *Documents sent*, *Expected return*); *Additional Notes*; *Provider* con nombre y fecha.
   *Prescription* y *Lab Order* en singular, como red.dev.
2. **Sale lo que red.dev no imprime:** Chief Complaint, Triage, Patient History, Treatment Plan y Consent Summary,
   Operative Report, Workflows y el hash de la firma. Dental Assessment, Radiographic, Periodontal y Referral quedan en la
   plantilla porque los pide Jira (CON-2975), y sólo salen si el encuentro los tiene.
3. ~~La columna *Exams* no cuenta los signos vitales~~ — corregido en la cuarta vuelta: en red.dev sí cuentan. Se suma
   un encuentro con sólo el peso (08/12/2026, Andy Davis).
4. **La columna *Procedures* no sale de la nota:** en la de red.dev el D2140 de la fila aparece dentro de la orden de
   laboratorio (*Case*), no como un *Operative Report*. Cada encuentro tiene sus procedimientos aparte (`procedimientos`).
5. Los encuentros de ejemplo (`data/historial`) usan los campos nuevos (`ros`, `vitals`, `physical`,
   `extraoral_findings`, `intraoral_findings`…).

**Anomalías de red.dev** (se copian donde aplica, se anotan):

- La fecha de la nota de Andy Davis dice 08/13 y la fila de la lista, 08/12: es el corrimiento de zona horaria de
  CON-3038.
- En la lista de red.dev la fila del 08/20 tiene tilde en *Ref*, pero la nota no trae ninguna derivación.
- *Take 1.0 applications as needed* y *Expected return: 2026-09-30* (fecha ISO, no MM/DD/YYYY): se copia el formato.
- La firma de red.dev dice *Date:* vacío aunque la nota esté firmada.

**Todavía sin ver en red.dev:** qué hace el ojo en una fila cancelada (red.dev muestra *Unsigned* también ahí), cómo
se ven *Add addendum* y los addenda, y el *Download* de varias.

### Cuarta vuelta (2026-11-28): recorrido en red.dev

Julián pasó un usuario de red.dev y se recorrió Patient Summary (página 2 del paciente *AAA test AAA*) sin guardar ni
firmar nada. Pidió además: *"el add addendum no funciona así, fijalo bien como está en red"* y *"el mensaje 'the clinical
note…' eso no va"*.

**Cómo se comporta red.dev:**

| Qué | red.dev |
|---|---|
| Barra | *Filter by date range* (dos meses, *Clear Filter*) y *Download*, apagado hasta elegir; con elegidas, *2 Selected · Clear*. Sin buscador ni Filter. |
| Filas | Todas con casilla y ojo, también la cancelada (que dice *Unsigned*). *Procedures* abre un desplegable *Procedures (1)* con código y nombre. |
| Exams, Ref, Lab, Prescription | Tilde verde o cruz roja. Los signos vitales solos marcan *Exams*. |
| Ojo · firmada | *Back to History*, *Clinical Note - <paciente>*, *View PDF*, la nota y, abajo al centro, *Add Addendum*. Sin aviso. |
| Ojo · sin firmar | Igual, con *Sign Clinical Note* abajo; también en la nota de otro provider. Sin aviso. |
| Ojo · cancelada | *Clinical note can only be rendered for an active or finished encounter* y *Return*; *View PDF* apagado. |
| Add Addendum | Pop up centrado *Add Clinical Note Addendum*: *Authentication required to sign this addendum*, *Addendum Content* (*Type your addendum here...*), una línea, otra vez *Authentication required…*, *Email* y *Password* lado a lado y *Save Addendum*, apagado hasta completar. |
| Sign Clinical Note | *Login to Sign Document* (el mismo de Pending Task). |
| Download | Un PDF por nota elegida (`document-<id>.pdf`). La firmada dice *Date: <fecha>*; los signos vitales fuera de rango, *(Out of range)*. |

**Lo que cambia en la app:**

1. **Add addendum como red.dev:** un solo pop up con el texto y el login, y *Save addendum*. Es el mismo diálogo de la
   firma (`FirmarDialog` con `addendum`); se va el drawer. Botón primario, como *Sign clinical note*.
2. **Sin avisos arriba de la nota:** se va *The clinical note can only be signed…* (y cualquier otro).
3. **Cancelada:** se abre con el error de red.dev (`EmptyState` con *Return*) y *View PDF* apagado; en la lista dice
   *Unsigned*, como red.dev. *Download* no baja nada de un encuentro cancelado.
4. **Firmar una nota ajena:** *Sign clinical note* aparece en toda nota sin firmar de un encuentro cerrado; el login dice
   quién firma (CON-3648). Con el encuentro abierto, sigue sin aparecer.
5. **Exams cuenta los signos vitales.**
6. **Download apagado** hasta elegir alguna fila.

**Se mantiene distinto de red.dev, a propósito:** la fecha con el bloque de mes (`ui/date-nav`, como las otras tres
pestañas, decisión de Julián del 2026-11-27) en lugar del rango; *Filter* (Status y Provider, CON-2731); los
procedimientos con chip y "+N" (como Medication); la pill de la nota en la barra del visor; *Download* abre las notas
juntas en una pestaña, una por página, porque el PDF de cada una lo genera el backend.


## CON-2214 · CON-2212 · CON-2321 · Lab order, Prescription y Referral como red.dev: ⋮, Confirm en azul, sólo Filter y fichas (2026-11-28)

Devolución de Julián con cuatro videos de red.dev y los links a las tres pestañas. Se relevó red.dev en sólo lectura
(menús por estado, los 12 diálogos, las fichas, New y los PDF reales) además de los videos; nada de esto está en una
historia nueva: son correcciones sobre CON-2214, CON-2212 y CON-2321 (y CON-2584, CON-2356, CON-2220).

### Qué cambió

1. **El ⋮ de las tablas, como red.dev.** Encabezado *Options* y, fuera de Pending, **Edit sigue primero pero apagado**,
   con el tooltip de red.dev ("This lab order can only be edited while Pending."). Un estado final muestra sólo ese Edit.
   Sale *View*: la fila abre la ficha. Orden e íconos de red.dev (lucide):
   - Lab order · Pending: Edit (pencil), Request (send), Cancel (ban), Delete (trash-2). Requested: Edit apagado, Reject
     (circle-x), Deliver (package-check), Delay (clock), Cancel. Delayed (red.dev no tiene ninguna): Edit apagado, Reject,
     Deliver, Cancel.
   - Prescription · Pending: Edit, Activate (power), Cancel. Active: Edit apagado, Cancel, Expire (timer-off).
   - Referral · Pending: Edit, Request, Cancel. Requested: Edit apagado, Complete (check-check), Reject, Cancel.
   `ItemsTarea` / `MenuTarea` suman `editarApagado`; el ⋮ de la ficha y el de Pending Task siguen como estaban.
2. **Delete de Prescription y Referral es el tacho de la fila** (columna *Delete*, entre el PDF y el ⋮, como red.dev), con
   `ICONO_TACHO`; sólo en Pending (CON-2356), apagado en el resto. En Lab order sigue en el ⋮, como red.dev.
3. **Toda pregunta se contesta con *Cancel* / *Confirm*, y el Confirm va en azul**, también en Reject, Cancel y Delete
   ("pasamos todos los botones en vez de rojo azul"). Ícono de aviso en el título, como red.dev. Los textos no cambian.
   Vale para las tres pestañas, sus fichas y Pending Task (comparten `PREGUNTAS`). El rojo queda en las opciones del ⋮.
4. **La barra de la tabla trae sólo *Filter*** (a la izquierda, donde estaba) y *New …* a la derecha: salen el buscador y
   el filtro de fecha. En las tres, como red.dev.
5. **El documento, sin cambios** (ya seguía a red.dev): Lab order desde que se pide; Prescription mientras está Active;
   Referral mientras está Requested (el código de red.dev: `documentId: "REQUESTED" === status ? … : undefined`). En
   el resto, el ícono se ve apagado.
6. **Fichas.**
   - *New*: sin quién ni cuándo en el título (todavía no existe), en las tres.
   - Lab order: *Delivery expiration date* sube al título, como en Prescription y en red.dev; *ASAP* queda debajo del
     laboratorio.
   - Prescription: los tres checks pasan a switch con Yes / No (`settings/primitives` › `Toggle`, que suma `disabled`);
     *Add medication* pasa a **New medication**, botón azul; quitar una medicación es el tacho de sólo ícono al lado de
     las pestañas.
   - Referral: *ASAP* y *Mandatory to continue treatment* van debajo de *Procedures*; salen "Only planned procedures can
     be referred." y "No procedures linked." (este último también en Lab order: es el mismo bloque).

### Anomalías y supuestos

1. **"El ícono del trash acomodalo como hicimos en waiting room"**: no encontré un tacho en Waiting Room. Se tomó como el
   formato único del tacho (`ICONO_TACHO`, el de *Set working hours*): en la fila de la tabla y al lado de las pestañas
   de medicación. A confirmar con Julián.
2. **El documento de la Referral sólo existe en Requested** en red.dev (se apaga al completarla o rechazarla). Julián:
   "el pdf sólo se puede ver si pasó del estado request": se leyó como esa misma regla. Si quiere que siga a la vista
   después, es un cambio de una línea (`conPdf`).
3. **Delete en red.dev dice *Continue*** en Prescription; acá, *Confirm* como el resto.
4. **Estados:** red.dev escribe *Cancelled*; la app, *Canceled* (decisión anterior). No se tocó.
5. **Filter de red.dev** trae además un rango de fechas adentro; Julián pidió sacar el filtro de fecha y no se sumó.
6. El primer Escape sobre el Edit apagado cierra su tooltip y el segundo, el menú (igual que las opciones apagadas de
   Pending Task).

### Para validar

- Con odontólogos: si alcanza con Edit apagado + abrir la fila para ver una orden que ya no se edita, o hace falta un
  *View* explícito.
- Con recepción: Confirm en azul para Cancel y Delete (acciones que no se deshacen): que no se confirme sin leer.

### Revisión (2026-11-28, misma tanda)

- *Medication already active* (CON-2846) también se contesta con *Confirm*, como el resto de las preguntas.
- Lab order: el error de la fecha se borra al cambiarla (ya lo resolvió #220: los errores se derivan de los valores).
- La tira de medicaciones no baja de renglón en celular: el tacho queda al lado y las pestañas scrollean.
- Vacío con filtros: "Try different filters." (Referral no filtra por provider).
- Clinical Mode con un paciente que no está en la lista (`john-smith`): los registros nuevos quedan a nombre de John
  Smith y no del primero de la lista.
- Pendientes (baja): el foco se pierde después de borrar con el tacho de la fila; el tacho y el PDF apagados explican el
  motivo sólo con `title` (no por teclado); `ui/date-nav` conserva `vacio` / `onClear` sin uso.

## CON-2214 · CON-2212 · CON-2321 · Lo que faltaba para coincidir con red.dev (2026-11-28, segunda pasada)

Julián pidió navegar red.dev y que el flujo coincida "perfectamente". Se recorrió en sólo lectura (sin crear, cambiar ni
borrar nada): las tres tablas con su *Filter* y el ⋮ por estado, *New* de cada una con *Save* vacío, la ficha de una
Pending y de una cerrada, el tacho de Referral y Pending Task del Dashboard. Casi todo ya coincidía después de la sección
anterior; esto es lo que quedaba:

1. **Teeth & surface arranca con el dibujo a la vista**, en *Permanent*, sin los botones *Initialize permanent / primary
   dentition*: red.dev ya no los tiene. Vincular un procedimiento con un diente temporario pasa a *Primary*.
2. **La lista de dientes temporarios se llama *Pediatric***, como en red.dev (las pestañas siguen *Permanent* / *Primary*,
   también como red.dev).
3. **Prescription muestra la pestaña desde la primera medicación** (*Medication 1*), como red.dev; el tacho para quitar
   una aparece desde la segunda.
4. **El estado *Cancelled*** se escribe como en red.dev y en el resto de la app (Scheduling). Los textos de las preguntas y
   los avisos no cambian ("…mark this lab order as Canceled?", "…marked as Canceled."): son los de red.dev.

**Distinto de red.dev a propósito** (ya decidido, se deja igual):
- *Pending Task* no pide encuentro abierto (red.dev apaga el ⋮ con el tooltip *…no open encounter…*; Julián, 2026-11-27).
- *Delete* de una Prescription Pending: red.dev no lo ofrece, CON-2356 sí; va en el ⋮ (#227).
- *Save* vacío en Referral muestra el aviso *Uncompleted fields* (red.dev sólo pinta los campos), igual que Lab order y
  Prescription; y debajo de cada campo, *This field is required.* (red.dev sólo lo pinta de rojo).
- Pending Task de red.dev lista también Lab orders *Cancelled* y *Rejected*; acá sólo las pendientes (CON-2641, CON-2643).
- El pie de la tabla dice *results* en las tres (red.dev dice *lab orders* en Lab order): es el pie de todas las tablas.

## CON-2212 · CON-2214 · CON-2321 · Delete de Prescription en el ⋮ y el documento siempre en la ficha (2026-11-28, 2ª vuelta)

Julián: "en prescription el delete lo pondría dentro del elipsis" y "fijate en red que el documento cuando pongo editar
alguna fila se muestra dentro del archivo, mismo caso para referral".

1. **Delete vuelve al ⋮ en Prescription y en Referral** (Pending: Edit, Activate/Request, Cancel, Delete), como Lab
   order; sale la columna del tacho de la tabla (Julián: "sí, pasalo al elipsis"). red.dev lo tiene en la fila.
2. **El documento siempre en la ficha** (`FichaClinica` › `BotonDocumento`), en las tres: en red.dev la ficha de Lab order
   y la de Prescription muestran el botón del documento en todos los estados, apagado cuando no hay; la de Referral no lo
   tiene y Julián lo pide igual. Prendido cuando el documento existe (la misma regla que la tabla); apagado, con el
   motivo en un tooltip ("The document is generated when the referral is requested."). En New no va.

3. **Igual que red.dev** (Julián: "no debe haber diferencias con red"): la ficha de una Prescription prende el
   documento en Active, Expired y Canceled, y la tabla sólo en Active (`DOCUMENTO_EN_FICHA`). Lab order y Referral, la
   misma regla en ficha y tabla.

### Quinta vuelta (2026-11-28): casi todas las notas van sin firmar, como red.dev

Julián: *"en red no todo tiene el add addendum, es más, en casi todo lo que vi está el botón de sign"*. Se recorrieron
las cuatro páginas de Patient Summary en red.dev (unas 35 notas del paciente *AAA test AAA*), sin firmar ni guardar:

| Encuentro · nota | Botón | Cuántas |
|---|---|---|
| Fulfilled · Unsigned (de cualquier provider) | *Sign Clinical Note* | casi todas |
| Fulfilled · Signed | *Add Addendum* | 2 |
| Cancelled · Unsigned | Error *Clinical note can only be rendered…* y *Return* | 8 |
| Discharged · Unsigned | Ninguno | 1 |

La regla de la app ya era esa (cuarta vuelta); lo que no se parecía eran los datos de ejemplo: las visitas anteriores
(`control` en `data/historial`) salían firmadas, así que casi todas mostraban *Add addendum*. Ahora salen sin firmar y
sólo dos quedan firmadas (10/06/2026, con su addendum, y 08/05/2026).

**Anomalía de red.dev:** dos notas Fulfilled sin firmar no muestran *Sign*: la de *Abel Dentist* abre con *Return* y la
de *Candy Candy*, sin botón. Parecen errores de datos de esos providers; no se replican.

### Sexta vuelta (2026-11-28): Procedures como texto

Julián: *"las pills de las procedures no me gustan, hacé algo más simple como está lo de provider"*. La columna
*Procedures* deja el chip y el "+N" y pasa a texto como *Provider*: los códigos separados por coma (`D2950, D2750,
D0220`), cortados con "…" si no entran y con el código, el nombre, la zona y el estado de cada uno al pasar el mouse.
Sin procedimientos, *No procedures* en gris. red.dev usa un desplegable (*Procedures (1)*); queda anotado como
diferencia.

## CON-2212 · CON-2214 · CON-2321 · El paginador en las tres tablas (2026-11-28, 3ª vuelta)

Julián: "las tablas de prescription, referral y lab order les falta el paginado que usamos en todas las tablas".

- **Ya era el mismo pie** (`PieTabla` de `ui/data-table`), pero el paginador sólo aparece con más de una página (regla de
  *Tablas estandarizadas v2*, figma/README.md) y las tablas tenían 9, 7 y 7 registros. Se dejó la regla como está y se
  sumaron registros viejos, todos cerrados (Delivered, Rejected, Canceled, Expired, Completed), hasta las cantidades del
  paciente de red.dev: **15 lab orders, 20 prescriptions y 14 referrals**. Así se ve `‹ 1 2 ›`, como en red.dev.
- No cambian Pending Task ni los filtros probados (no hay registros abiertos nuevos).
- Si Julián prefiere el paginador también con una sola página, es un cambio de la regla para todas las tablas.

### Séptima vuelta (2026-11-28): varios procedimientos

Julián: *"cuando tenés varios debería ver cómo mostramos varios procedures; hacé varios escenarios"*. El texto con comas
de la sexta vuelta se cortaba con "…" y no dejaba ver el resto. Ahora:

| Procedimientos | Celda |
|---|---|
| Ninguno | *No procedures*, en gris |
| Uno | El código como texto, igual que Provider (el nombre al pasar el mouse) |
| Varios | El primer código y "+N" en azul (texto, sin pill). "+N" abre *Procedures (N)*: cada uno con código, nombre y zona · estado; con muchos, la lista scrollea adentro |

Es el desplegable *Procedures (N)* de red.dev con `ui/popover`, sin abrir la nota (no dispara el clic de la fila).
Escenarios en `data/historial`: 1 (09/14, 09/01…), 2 (11/03, 08/25), 3 (10/06) y 6 (08/05/2026, la limpieza con
radiografías y selladores).

**A validar:** si "+N" se entiende como "ver todos"; en red.dev la flecha aparece aunque haya uno solo.

### Octava vuelta (2026-11-28): a la ficha se entra sólo desde el ⋮

Julián: *"para acceder al interior de cada lista, tanto en Patient Summary como en Lab order, Prescription y Referral,
sólo entrás desde el ellipsis, de acuerdo a las acciones que ya armamos"*. En red.dev, la fila de Lab order no abre nada
y el ⋮ de una Pending trae *Edit, Request, Cancel, Delete*.

- **Las cuatro tablas pierden el clic en la fila** (`onRowClick`). Lo que sí queda en la fila: la casilla, el "+N" de
  Procedures y el PDF.
- **Lab order, Prescription y Referral:** en Pending se entra con *Edit*. Fuera de Pending, *Edit* sigue apagado (con
  su tooltip, como red.dev) y se suma *View* arriba, que abre la ficha en sólo lectura; sin él, una orden entregada o una
  receta vencida no tendrían cómo abrirse, y la ficha es donde está su documento siempre.
- **Patient Summary:** el ojo pasa a un ⋮ con *View clinical note*. Una nota ajena sin permiso no tiene menú.

**Regla para las tablas de Clinical Mode:** el contenido de una fila se abre desde su ⋮, nunca tocando la fila.

## Barra y botonera en una card (2026-11-28)

Sin historia de Jira: pedido de diseño de Julián. Se le mostraron cuatro propuestas con la misma información (ficha
del paciente en una card, barra liviana en grupos, banda de modo clínico y botonera lateral) y eligió la **A**, con
dos cambios suyos: Exit y Overview quedan como estaban y la botonera conserva sus pestañas.

- **Una sola card** (`TARJETA_PANEL`) con dos filas: la barra arriba y la botonera abajo, separadas por una línea.
- **Barra**: Exit y Overview (íconos que se abren con su texto, igual que antes) · las constantes con su rótulo
  (Age / Sex / Height / Weight) · los contadores **con su nombre** y el número en una pastilla; el 0 va en gris ·
  al final CC y TR, el profesional y el botón del encuentro.
- **Botón del encuentro igual al del Patient Dashboard**: el mismo verde (`bg-green`), radio de 8, texto de 13/600 y
  chevron separado. Los estilos viven en `lib/encuentro` (`BOTON_ENCUENTRO`) y los usan las dos pantallas.
- **Switch Exams / Records** en lugar del desplegable "Exams" (resuelve la anomalía 79). Cada lado vuelve al último
  examen o registro abierto (por defecto Vitals y Treatment plan). Las pestañas no cambian.
- **Anchos**: en una fila desde 1440px (era 1420 antes de dejar Exit siempre visible). Más angosto, los contadores bajan a su propia línea: la fila completa más el
  hover de Exit no entraba (a 1440 queda justa). En tablet el grupo del encuentro también envuelve; en el teléfono
  todo envuelve y el botón del encuentro ocupa el ancho entero.
- e2e: los que abrían el menú "Exams" ahora usan el switch Records.

### Ajustes de Julián sobre la card (2026-11-28)

- **Sombra**: la card ya usaba `shadow-panel`, la misma de Treatment plan, el odontograma y las cards del Patient
  Dashboard (medido con los estilos calculados).
- **Contadores más chicos, con el hover de la app**: son el botón secundario `sm` (28 px) en pill, con `ui/count`; el
  0 en gris y el abierto en `surface-muted`. **Overview** inactivo tiene el mismo hover gris que Exit; activo sigue azul.
- **Paciente junto a sus constantes**: avatar y nombre con el mismo rótulo y valor (Patient / Age / Sex / Height /
  Weight). Ahora es el nombre real del paciente (`John Smith` en `/patients/1`). **Anomalía:** el "Julio Perez" del
  Figma era el profesional (es un proveedor en los datos, "Dr. Julio Perez"); Julián lo leyó como el paciente. El
  profesional dejó de verse en la barra.
- **Un solo verde**: el CC completo usa `bg-green`, el de Start encounter y la ficha del paciente (antes
  `status-ok`, #28c563). `ClinicalBadge` sólo se usa en esta barra.
- **El popover de los contadores con el lenguaje de la app** (`ClinicalPopover`, también en el Patient Dashboard):
  fondo blanco con el borde y la sombra de los menús, filas con hover gris en vez del azul, estado con `ui/pill`,
  editar con el botón ghost y "Add …" como botón secundario a lo ancho. El de Referrals y CC/TR, igual.

### Avatar fuera y todo con piezas de la app (2026-11-28)

- **Sin avatar del paciente.** Su cuadrado azul quedaba al lado del de Overview y se leían como dos botones iguales.
  Se descartaron achicarlo (seguía siendo un cuadrado azul junto a otro) y separarlo (costaba ancho en una fila que
  ya entra justa). El nombre queda como un dato más: rótulo Patient y valor, igual que Age o Sex. El avatar sigue
  siendo uno solo para toda la app (azul): no se inventó una variante gris.
- **Contador abierto en azul**, con `Count active`: el mismo lenguaje que las cards clínicas del Patient Dashboard
  (Medication, Allergies) cuando están abiertas. Cerrado, hover del botón secundario (`surface-subtle`), el de Cancel,
  Export o Filter.
- **Switch Exams / Records = `ui/tabs`** (sm): el segmentado de la app, con la activa en azul. Es `role=tab`; los e2e
  lo buscan así.

### Globo, Exit visible y aire (2026-11-28)

- Los contadores llevan el **`Globo`** de la app (`dashboard/primitives`, "el único contador"): azul con número
  blanco; abierto, invertido. Con 0 no se muestra, como en toda la app (Referrals queda sólo con su nombre).
- **Exit Clinical Mode siempre con su texto**, a pedido de Julián; Overview sigue abriéndose al pasar el mouse.
- Más aire entre el bloque del paciente y los contadores (8 px más a cada lado de la regla).
- La fila entra en una línea desde **1440px** (medido con el hover de Overview: 1294 de 1304).

## Patient Summary: Exams, Ref, Lab y Prescription alineados (2026-11-28)

Sin historia de Jira; pedido de Julián: el ícono de *Prescription* no quedaba alineado como los otros y dejaba mucho
espacio. Las cuatro columnas de tilde y cruz medían distinto (52, 40, 40 y 84 px, la última por el título más largo) y el
ícono iba a la izquierda: el de Prescription quedaba corrido y con un hueco antes de *Actions*. Ahora las cuatro miden
72 px y van centradas (título e ícono), así quedan a la misma distancia una de otra. Para que la tabla no crezca a 1440,
*Date* pasa de 172 a 156, *Provider* de 144 a 132 y *Procedures* de 132 a 124. Debajo de ~1400 px la tabla ya
scrolleaba de costado y sigue igual.


### Overview dentro del switch (2026-11-28)

- **Overview pasa al switch de la botonera**: `Overview · Exams · Records` (`ui/tabs`), a pedido de Julián, para
  despejar la barra. Sale el botón de Overview de arriba y la barra queda con Exit, paciente, contadores, CC/TR y el
  encuentro. Con Overview elegido, la tira muestra las pestañas del último juego (exámenes o registros), sin ninguna
  marcada, para entrar directo a una.
- Sin nada que se abra con el hover, la fila entra en una línea desde **1320px** (mide ~1180 de contenido).
- El switch se llama "Clinical sections" para el lector; el e2e del Overview lo toca como `tab`.

### Lienzo de los charts en blanco (2026-11-28)

- Julián marcó en una grabación que el fondo alrededor del Dental chart del Overview se veía **transparente**: era el
  punteado sobre `#fafbfe`, el mismo gris de la página. Pasa a **blanco** con el punteado suave.
- Normalizado en una sola clase, `LIENZO_CHART` (`lib/estilos`), con tokens (`bg-surface` y `--color-line`) en vez de
  los `style` con hex: Overview, Dental assessment (tenía el mismo gris) e Intra/Extra oral (ya era blanco).

### Switch y pestañas del mismo tamaño (2026-11-28)

- Julián: las pestañas quedaban muy grandes al lado del switch (switch 28 px y 12 px de texto; pestañas 34 px,
  padding de 21 px). Probamos las pestañas en el botón `sm` (28 px) y las vio chicas y desalineadas: la tira terminaba
  antes del borde de la card.
- Quedó todo del **mismo tamaño**: las pestañas con el botón **md** de la app (`buttonClasses`, secondary y primary la
  activa) y las opciones del switch (`ui/tabs` md, caja sin padding) miden **32 px, radio 8 y letra de 12 px / 500**,
  sobre la misma línea. Antes la caja del switch medía 40 (se veía más grande) y, con `p-0.5`, las opciones quedaban
  en 28 (se veían más chicas que las pestañas).
- En desktop las pestañas se reparten el ancho (`lg:grow`) y la tira termina en el mismo borde que Start encounter;
  en angosto scrollean. La fila de la botonera, 12 px arriba y abajo.

## CON-3745 · CON-3746 · CON-3748 · CON-3750 · CON-1780 · CON-1781 · Dental assessment y Periodontal como red.dev (2026-11-28)

Pedido de Julián: copiar a la perfección el funcionamiento de Dental assessment y Periodontal de red.dev, con el diseño de
la app, y dejar visibles Add Procedure, Add Condition y View Problem List. Recorrido en red.dev el mismo día (sin guardar
nada allá).

**Lo que hace red.dev y quedó igual acá**

1. **Acciones visibles.** Add Procedure, Add Condition y View Problem List con su texto siempre a la vista (`ui/button`
   secondary md), ya no los íconos que se abrían con el hover. Además quedan **fijas arriba** al scrollear el chart (en
   red.dev se van con el scroll: es lo que pidió Julián con "visibles"). Vale para todos los exámenes (`ExamLayout`).
   `ProblemListFlotante` suma `conTexto`; el Overview sigue con el botón que se abre.
2. **Botonera de selección** (`BotoneraDientes`): Permanent / Primary, Upper arch / Lower arch, Q1–Q4, Mouth, Clear y
   ← →, con la ayuda "Click: one tooth · Ctrl/Cmd + click: multiple" abajo a la derecha. Se fue "All" (en red.dev es
   Mouth). En Periodontal va sin Permanent / Primary, como allá.
3. **Un examen, una vista.** Dental assessment muestra sólo el Dental chart y Periodontal sólo el sondaje: se oculta el
   switch Odontogram / Periodontal Status de la librería (`OdontogramEmbed vista`). En Dental assessment también se va
   Status / Plan, que red.dev no tiene.
4. **Selected area = lo elegido en el chart** (`dental/seleccionChart.ts`). Antes el drawer abría siempre con "Upper
   left" fijo. Ahora: piezas sueltas como chips ("3", "14"), o Mouth / Upper arch / Lower arch / Q1–Q4 si se eligió con la
   botonera. Cada chip se saca con su ✕. Sin nada elegido, el procedimiento va a la boca (Full mouth).
5. **New Condition** (`dental/NewConditionDrawer.tsx`, lista en `dental/condiciones.ts`): la lista de condiciones de cada
   examen, copiada de red.dev (15 en Dental assessment, 8 en Periodontal), con búsqueda, **Filter → Treatment Area** y los
   íconos de área a la derecha. Cada fila se valida contra las piezas elegidas: "Applies" en verde o **"Does not apply:
   Tooth 3: … requires a present tooth (slot missing)."** en rojo, y esa no se puede elegir. Las ausentes salen del
   odontograma (`getOdontogramSummary().missingList`).
6. **New Procedure** valida igual cada código (por pieza o superficie) y, si el área elegida no es la que pide el
   procedimiento (uno de arcada con un cuadrante, uno de pieza sin pieza), frena con el **Validation warning** de red.dev
   ("The current treatment area selection does not match…", sólo Cancel).
7. **Periodontal** (`PeriodontalExam.tsx`, antes "Planned"): el aviso "To record findings, a periodontal exam must
   exist…", **Exams** (selector) + **New exam**, **Summary** (Avg PD, Avg CAL, BOP%, Charted sites, Worst CAL, Max PD,
   Max furcation, PI%: los números que calcula la librería), **Maxilar / Mandibular** arriba a la derecha (`ui/tabs`,
   controla `PeriodontalTabs`), la botonera y el chart de sondaje con sus chips (None, PD, CAL, Recession… ≥6mm).
8. **Cada examen periodontal con su sondaje** (`dental/examenesPerio.ts`): al cambiar de examen se guarda el que se deja
   (`teeth[n].perio` y `mobility` del export) y se carga el elegido, sin tocar el odontograma. El de 10/13/2025 trae datos
   de ejemplo (piezas 2–5 y 30); New exam arranca en blanco con la fecha y hora de ahora.

**Decisiones**

- **Descriptors sigue en New Condition** como paso opcional (Julián, 2026-10-22), aunque red.dev guarda en un solo paso.
  Por eso el pie del primer paso dice Next Step y no Save.
- Títulos en Title Case como red.dev: "New Procedure", "New Condition".
- **Librería a 2.9.0** (de 2.5.0): trae la visibilidad de filas del perio. Se dejan las de red.dev (BOP, CAL, GM, PD,
  Furcation, Plaque, palatal/lingual, Mobility, KG, GT) y se ocultan Miller, PI, GI, mPI, mBI, CEJ y concavidad.
  `npm run odontogram:css` regeneró el CSS acotado.
- La 2.9 escribe las columnas como `repeat(16, 46px)` y rearma la grilla al cambiar qué filas se ven: `PeriodontalTabs`
  expande el `repeat` y vuelve a tomar los arcos nuevos (antes quedaban dos copias). Usa `setTimeout` en vez de
  `requestAnimationFrame`, que no corre con el pane oculto.

**Anomalías de red.dev**

- "Partial edentulism" dice "**Total acquired absence** requires a present tooth": copiado tal cual.
- Con Mouth elegido en Periodontal, el Selected area de red.dev decía "Mandibular". Acá dice "Mouth".
- El cartel "Loading chart / Syncing procedures…" de red.dev queda trabado sobre el chart (hay que recargar): acá no hay
  carga.

**Lo que no se pudo copiar**

- Las filas **SUP** y **CALC** del perio de red.dev no existen en la librería pública (ni en 2.9.0); el dato `sup` sí
  está en el export. Quedan pendientes hasta que la librería las traiga.
- En la vista periodontal no hay piezas dibujadas: elegir un cuadrante, una arcada o Mouth funciona (chip y validación
  por su rango), pero ← → y el clic por pieza no marcan columnas.

### Segunda vuelta (2026-11-28): correcciones de Julián

- **View Problem List** abierto ya no se pinta celeste con borde azul: queda con el gris del hover de `ui/button`
  secondary (`bg-surface-muted`), como Add Procedure y Add Condition.
- **Paginador en la Problem List flotante.** Es el mismo pie de todas las tablas (`PieTabla`) y sólo aparece con más de
  una página: con 6 activos no se veía. Como en Prescription / Lab order, se sumaron 8 activos que el paciente tiene en
  red.dev (Dental calculus 10 y 11, Localized moderate chronic periodontitis Upper left, los implantes de 13 y 15, Acute
  apical abscess y dos Root caries): 14 activos, `‹ 1 2 ›`.
- **Periodontal Status con los colores de red.dev**: cada chip con el borde de su medida y relleno al activarse (PD
  #3b82f6, CAL #8b5cf6, Recession #38bdf8, Cairo #0369a1, KG #a16207, BOP #dc2626, Plaque #38bdf8, PI #6366f1, GI #84cc16,
  mPI #94a3b8, mBI #78716c, ≥5mm #fb923c, ≥6mm #dc2626) y el punto de color en cada fila (`.perio-measure-dot`, lo pone
  `PeriodontalTabs`; GM #14b8a6, Furcation #f97316, Mobility #ec4899, GT #0e7490). Son colores del chart clínico, en el
  CSS del tema de la librería como el resto de su paleta.
- **Findings sin blanco abajo** (corregido en la tercera vuelta, abajo).
- **Review exam** estaba: pestaña con "+ Review Exam" (ahora en Title Case como red.dev), su diálogo con la firma y el
  historial.
- **New exam abre un borrador, como red.dev**: se van el aviso, el selector, New exam, Add Condition y la botonera; el
  chart queda en blanco y al pie van **Cancel** y **Save measures**. El examen se suma a la lista recién con Save
  measures (con la fecha y hora de ese momento). Cancel, o salir del examen con el borrador abierto, vuelve al examen que
  estaba elegido con su sondaje (`examenesPerio`: `empezarBorrador`, `guardarBorrador`, `descartarBorrador`).

### Tercera vuelta (2026-11-28): Findings del mismo alto en todos los exámenes

Julián: la idea no era que el panel se acomode al alto de cada examen, sino sumar cards y que scrolleen adentro, con el
mismo alto que en Dental assessment.

- La lista vuelve a su tope de **70vh** con scroll adentro, igual en todos los exámenes, y el panel termina donde termina
  la lista (`lg:self-start`): sin blanco abajo aunque el examen sea más alto.
- **8 findings más** (los del paciente de red.dev: calculus en 10 y 11, periodontitis Upper left, implante en 15, pieza
  16 ausente, absceso en 5, root caries en 24 y bleeding gums en 2): 13 cards, la lista scrollea.
- El chart periodontal vuelve a su scroll interno de 70vh (se saca el "entero" de la segunda vuelta).

### Cuarta vuelta (2026-11-28): Periodontal del alto de Dental assessment y Findings hasta el final

Julián, con captura de Dental assessment: el panel de Findings quedaba más corto que el chart (blanco abajo); tiene que
llegar hasta el final del examen. Y Periodontal, cortado al mismo alto que Dental assessment, con scroll adentro. Los
otros exámenes no se tocan.

- **Findings hasta el final del examen, sólo en Dental assessment y Periodontal** (`ExamLayout findingsAlAlto`): el panel
  mide lo que el examen y la lista lo llena con scroll adentro. El resto de los exámenes sigue con 70vh y el panel
  termina con la lista (tercera vuelta).
- **Periodontal mide lo mismo que Dental assessment** (`dental/altoExamen.ts`): Dental assessment guarda el alto de su
  chart al verse; Periodontal corta su grilla (`.perio-tabs-cuerpo`) a lo que sobra y scrollea adentro, también en el
  borrador de New exam. Sin medida (se entra directo a Periodontal), sale de la proporción del chart: 607 px + 14,45 % del
  ancho. Desde `lg`; mínimo 160 px de grilla.
- Para poder achicar, en Periodontal se sacan los mínimos de la librería (`.perio-inline-panel` 480 px y
  `.perio-overlay-body` 240 px).
- Medido: 1280 → 776 / 776, 1536 y 1920 → 813 / 813 (Dental assessment / Periodontal); Extraoral sin cambios.

### Quinta vuelta (2026-11-28): cards de los exámenes y tooltips como red.dev

Julián: unas cards tenían stroke y otras no (Extraoral, Intraoral, Dental assessment, Periodontal, Radiographic); todas
con el mismo estilo que el panel de Findings y la barra de Clinical Mode. Y sacar los tooltips de los botones que red.dev
no tiene.

- **Card del examen = `TARJETA_PANEL`** (sombra, sin borde, radio 8) en Dental assessment, Periodontal, Extraoral e
  Intraoral, con el punteado de `LIENZO_CHART`. Radiographic y Vitals ya lo eran.
- **Las cards de adentro** (Dental chart y Periodontal Status, `.chart` de la librería) pasan a `TARJETA_INTERNA`: sin
  borde, línea fina con `--shadow-inner-card` y radio 8. La grilla del perio mantiene su borde (es una tabla).
- **Extraoral e Intraoral**: el gráfico va centrado en el alto de la card; en Extraoral las cabezas quedaban arriba y
  el resto vacío.
- **Tooltips como red.dev** (revisado el `title` de cada botón): Add Procedure, Add Condition, View Problem List,
  Permanent / Primary y No finding **no** tienen; se sacaron. Sí tienen y quedan, con el texto de red.dev: Upper arch
  "Select upper arch", Lower arch "Select lower arch", Q1–Q4 "Quadrant N (upper right…)", Mouth "Select all visible
  teeth", Clear "Clear selection" y las flechas "Previous tooth" / "Next tooth". Los textos de la botonera ya no se
  esconden en pantallas angostas (red.dev los muestra siempre).
- El botón de View Problem List del Overview (sólo ícono) conserva su tooltip: sin él no se sabe qué hace.

### Sexta vuelta (2026-11-28): pills de Referrals, Medications, Conditions y Allergy como el Patient Dashboard

Julián: igualar esas pills a las cards clínicas del Patient Dashboard, manteniendo lo que ya tienen: el radio y el
desplegable, que se veía muy junto.

- **Radio de 8 px** (`rounded-lg`), el de las cards clínicas del dashboard, en vez de pill redonda. Mismo botón
  secondary sm, mismo Globo y mismo abierto en azul pleno (`SELECCIONADO`).
- **El desplegable mide 560 px** (`ClinicalPopover anchoMinimo`), como el que cuelga de una card del dashboard (~576 a
  1536). Con 360 px el nombre, la dosis, la fecha, el estado y las acciones quedaban apretados. Mismo separación al
  ancla (6 px) y mismo contenido. En pantallas angostas no pasa del ancho de la ventana.

## CON-3710 · CON-2529 · Estimate details con las métricas y la tabla del sistema (2026-11-29)

**CON-3710, CON-2529.** Julián: rediseñar Estimate "en base a lo que armamos en tablas"; "las métricas no están alineadas
a lo que usamos como métricas".

- **Métricas = `ui/stat-card`** (`interna enFila`), como Ledger, Billing y Edit Account: ícono, rótulo, ⓘ con qué cuenta
  y el valor en azul. Se fueron la bajada (*Presented estimate* / *Previous calculation* / *Estimated amount*) y el fondo
  celeste de *Patient portion*: la regla de StatCard es sin bajada y todas iguales. Que los montos son la foto presentada o
  el cálculo anterior lo siguen diciendo la pill, la bajada del título y el rótulo de *Procedure breakdown*. Grilla por
  contenedor: 1 → 2 → 3 → 5 columnas. Íconos: Receipt, CircleMinus, ShieldCheck, Scale, UserRound. Los ⓘ son textos
  nuevos (explican la métrica; no cambian datos).
- **Tabla**: marco `TABLA_MARCO`, texto `TABLA_TEXTO`, encabezado de 44 y filas de 44 (la densidad compact de DataTable),
  `px-4` en los bordes. La flecha de la visita es `RowChevron`. Código y nombre del procedimiento como en la tabla de las
  visitas del caso (sin el código en negrita), y la columna *Patient portion* sin el tinte celeste ni el azul: ninguna
  tabla de la app destaca una columna. Sigue siendo `<table>` (no DataTable) por las filas de visita y el total del pie.
- Figma: reemplazada la pantalla *06 · Estimate details* de *Treatment Plan — Cases* (Flows, nodo 722:4393).

Código: `clinical/EstimateDetails.tsx`.

## Relevamiento en red.dev: consentimientos del caso, del procedimiento y Estimate details (2026-11-29)

Pedido de Julián: "los pdf de esta sección no están alineados a los pdf que tenemos diseñados" y "fijate en red todo este flujo". Sin cambios todavía; esperan su ok.

## Consentimiento del caso (card arriba del caso)
- Card: ícono naranja, título "{Informed Consent for Dental Treatment | Informed Refusal of Dental Treatment} – {case}",
  "Provider: Pending/Signed • Patient: Pending/Signed", pill de estado (Accepted / Discarded), botón historial, ⋮ "Consent Actions"
  (discarded: "No consent actions available").
- Clic en el título → /clinical-mode/treatment-plan/consent/{id}?caseId= : Back | título | View PDF; "Preparing document…";
  hoja en iframe. Discarded: banner abajo naranja "Consent discarded / This consent is no longer available for signature or decisions."

## Documento (mismo para aceptación y rechazo; cambia la sección final)
1. Membrete: círculo con inicial "D", "Red Dental Studio" en azul + "TREATMENT PLAN & CONSENT"; derecha: nombre en negrita, Address:, Phone:, Email:.
2. Caja gris: "This document is part of your clinical record and outlines the agreed-upon treatment plan and informed consent."
3. Barra: "Dental Treatment Plan & Informed Consent"
4. Provider / Patient Name / Patient DOB / Treatment Plan Name / Treatment Plan Date / Treatment Plan Type (+ descripción de la categoría, ej. "Ongoing recall and preventive care after active treatment; monitor outcomes.")
5. "Treatment Plan Summary": por visita (Visit 1 $X), tabla CDT PROCEDURE | TOOTH/AREA | FINDING | DIAGNOSIS | PHASE | FEE.
   "Total Case Est $X"; (aceptación) Estimated Insurance Portion / Estimated Deductible Applied / Estimated Insurance Adjustments / Estimated Patient Portion;
   "Insurance estimates are NOT guarantees of payment. Patient responsible for all balances."
6. "Plan Discussion": Benefits and Goals, Risks, Alternatives, Indications, Consequences No Treatment (listas, dependen de la categoría del plan).
7. Purpose, Scope, and Shared Understanding · Plan Modification · Changes in Goals or Preferences · Partial Treatment / Withdrawal ·
   Patient Responsibilities · Provider Discretion and Safety (+ HIPAA) · Affirmations (3).
8. Aceptación: "Authorization and Consent" (texto). Rechazo: "Declination of Treatment / Informed Refusal" (texto largo).
9. Patient/Guardian Signature: + Date. 10. "Provider Attestation": "I, {provider}, hereby attest that:" 8 ítems; caja gris con firma,
   "Provider Signature:", "Provider Printed Name:", "Date:".

## Diferencias con nuestras plantillas (src/pdfs)
- Nuestro treatment-acceptance / treatment-refusal: secciones Accepted/Declined treatment (tabla Code|Description|Area|Fee|Insurance|Adjustment|Patient),
  Estimate, Consent (html), Patient acknowledgment (4 casillas), firmas. red.dev: un solo documento "Treatment Plan & Consent" con
  Plan Discussion por categoría, condiciones, Affirmations, Authorization o Declination y Provider Attestation; columnas Finding, Diagnosis, Phase, Fee.
- La app (ConsentBlock) muestra el consentimiento del caso pero "Open document" dice not available.
- Procedure consent de la app (ConsentDocument) sigue con el diseño viejo (grilla de 3 columnas, secciones numeradas) — la plantilla procedure-consent ya cambió el 27 y 28/11.

## Procedure consent en red.dev
- Columna Consent: tooltip "Procedure Consent - {código} {nombre}" / "Consent requested, pending patient signature."
- Hoja: arriba a la derecha "Consent created" + fecha; "INFORMED CONSENT"; título del template; cajas Patient (nombre, DOB, Patient ID),
  Provider (nombre, rol), Appointment, Procedure (código — nombre, Tooth/area), Diagnosis, Clinical findings, el texto del template,
  Patient acknowledgment (4 viñetas, no casillas), Patient/Guardian Signature (Date and time [Completed when signed]).
- Requested: pie sólo con *Patient Signature*. Menú ⋮ de la fila: Actions → Edit.

## Estimate details en red.dev (/clinical-mode/treatment-plan/estimation?caseId=)
- "Back to Case"; "Estimate details" + "Locked at presentation"; "These amounts are the estimate frozen when the treatment plan was presented."
- Métricas: Plan case total · Estimated deductible applied · Estimated insurance coverage · Estimated insurance adjustments · Patient Portion
  (cards blancas con borde, valor negro, sin ícono ni ⓘ).
- Columnas: Procedure · Amount Charged · Allowable Amount · Coverage, % (naranja) · Copayment, $ (azul) · Deductibles Applied (ⓘ:
  Deductible Type, Deductible Remaining) · Insurance Port. · Credit Adj. · Guarantor (celda verde). Fila de visita plegable; sin total.
- En la app los rótulos vienen del prototipo de Julián (2026-10-28): Insurance portion, Insurance adjustments, Patient portion, Case total.

## CON-2923 · CON-4119 · Los consentimientos de Treatment plan con las plantillas de PDF (2026-11-29)

Julián dijo "sí, todo" a la propuesta del relevamiento de arriba.

- **Consentimiento del procedimiento** (`ConsentDetail`, `VistaConsentimiento`): la hoja es la plantilla
  `procedure-consent` en `DocumentHtml`, como la nota clínica (`clinical/hojasConsentimiento.ts`). Como la hoja es un
  iframe, el paciente marca los cinco reconocimientos en la ventana *Patient signature* (Adopt and sign apagado hasta
  marcarlos); firmado, la hoja los muestra marcados. *Patient signature* ya no espera las casillas en la hoja.
- **Consentimiento del caso** (`ConsentBlock`): título con el nombre del caso, como red.dev ("Informed Consent for Dental
  Treatment – {caso}"; descartado: "Informed Refusal of Dental Treatment – {caso}", estado *Discarded* y sin firmas). El
  título y *Open document* abren el visor con la plantilla de aceptación o rechazo; abajo *Patient signature* y *Provider
  signature* (las afirmaciones se marcan en la ventana del paciente). *Sign as…* del menú abre el visor con esa firma.
  Descartado: aviso "Consent discarded. This consent is no longer available for signature or decisions." y sin pie.
- **Total de cada visita** con dos decimales, calculado de los fees como el del caso (`sumaFees`); decía "$96.000".
- **Estimate details** sigue con los rótulos del prototipo de Julián; los de red.dev quedan anotados arriba.

Anomalías: el tipo de plan de red.dev (Maintenance, Disease Control, Definitive / Rehabilitation…) no está en los datos: la
app usa las categorías Preventive, Restorative… y la hoja de ejemplo va con *Definitive / Rehabilitation*. El paciente del
consentimiento del caso es el de sus firmas (John Smith), el del procedimiento es Julio Perez y la ficha es Mara Otero: datos
de ejemplo que ya no coincidían. Sin recapturar en Figma (se hace al documentar).

Código: `clinical/{hojasConsentimiento.ts,ConsentBlock,ConsentDetail,TreatmentPlanSection}.tsx`, `data/treatment-plan.ts`,
`pdfs/plantillas.ts`, `tests/treatment-plan.e2e.ts`.

## CON-1575 · CON-1576 · CON-2806 · CON-2827 · CON-2828 · CON-2829 · CON-2830 · CON-3188 · Vitals: el flujo de red.dev y los gráficos rediseñados (2026-11-29)

Pedido de Julián: recorrer Vitals en red.dev, ver si está bien y rediseñar los gráficos. Se recorrió red.dev (valores de
prueba, sin guardar) y se propuso el rediseño; Julián eligió las cuatro opciones recomendadas.

**Lo que hace red.dev y quedó igual acá**

- Seis cards que arrancan vacías ("--"): Anthropometry (Weight / Height / BMI), Blood pressure, Temperature,
  Respiration, Heart rate y SpO2, más la card **Note** ("Observations for this vitals session") y **Save** abajo a la
  derecha, deshabilitado hasta que haya al menos una medición (CON-1575).
- Las **categorías de Jira** en la pill: presión con los dos valores juntos (Normal, Elevated, Stage 1 HTN, Stage 2 HTN,
  Crisis), Temperature (Out of range / Normal), Respiration y Heart rate (Dangerously low, Normal, Elevated, High), SpO2
  (Dangerously low, Low / Warning, Mild desaturation, Normal) y BMI (Underweight … Obesity Class II). Antes salían de
  porcentajes inventados (Heart rate 25 decía "Dangerously low" con un mínimo de 40).
- **Rangos y mensajes de Jira**: sólo números ("Only numeric values are allowed.") y dentro del rango, con el mensaje de
  cada historia ("Temperature must be between 93.0°F and 108.0°F"…); un valor inválido no se aplica.
- **Anthropometry** (CON-3188): Weight en lb o kg (convierte al cambiar), Height en ft/in (inches 0–11) o cm, y BMI
  calculado con la fórmula métrica, 2 decimales y sin -/+ (CON-2936). Con 180 lb y 5'9" da 26.58 Overweight, igual que
  red.dev. Sin datos: "Add weight and height to calculate the BMI."; con datos inválidos, "BMI calculation error".
- Arriba, sólo **Vital measures** (red.dev no tiene Add Procedure / Add Condition / View Problem List en Vitals):
  `ExamLayout` suma `acciones`.

**Los gráficos (la propuesta aprobada)**

1. **Medidor con zonas.** La pista se pinta con las zonas clínicas (tono de la zona al 20 %) y lleva marcados los bordes
   de lo normal (95 · 99.5). El arco del valor y la perilla toman el color de la pill: en red.dev la pill decía Stage 1 HTN
   en naranja y el arco iba rojo, y Normal iba verde en la pill y azul en el arco. Weight y Height no tienen categoría: azul.
   Se sigue arrastrando y anda con teclado (cada arco es un `slider`).
2. **Blood pressure con dos arcos concéntricos**: afuera la sistólica (50–250) y adentro la diastólica (30–150), cada una
   con su escala y sus zonas. En red.dev iban en un solo arco con dos perillas, aunque las escalas son distintas.
3. **Vital measures con tendencia** (nuevo, CON-1576): el historial **flota sobre la pantalla como View Problem List**
   (Julián: "la tabla no abre como drawer, como flotante como en todo el clinical mode"), con *Trend* y *Table*. Trend: una
   línea por vital con la banda normal sombreada (presión: las líneas de 120 y 80 y la diastólica punteada, con leyenda),
   cada punto del color de su estado, el último valor al final y el detalle al pasar el mouse. Table: la tabla estándar con
   el triángulo del color del estado en lo que está fuera de rango, la más reciente arriba. Save suma la medición al
   historial y el aviso trae "View".
- Colores: sólo tokens (`dash-ok-fg`, `warn-fg`, `dash-bad-fg`, `dash-blue`, `dash-count-bg`).

**Para el dev**: datos y reglas en `src/data/vitales.ts` (zonas, categorías, conversiones, historial de ejemplo);
`VitalsPanel` (Medidor, CampoVitalInput) y `VitalMeasuresFlotante` (la tabla; la tendencia se sacó en la segunda vuelta). Se van de `data/clinical-mode`
`VITALES`, `VITAL_COLOR` y `AVISO_PRESION` (el aviso con texto de otra pantalla).

**Anomalías de red.dev**: con valores cargados el Save seguía deshabilitado (no había encuentro iniciado); la tabla del
historial titula "Action" a la columna de la fecha y muestra "-/-mmHg", "- in", "-bpm" vacíos con la unidad; la pill y el
arco no coinciden en color.

**No incluido**: los rangos por edad (niño / adulto) de CON-1644 a CON-1648 se reemplazaron en CON-2806; el mensaje de
percentil para menores de 18 (BMI y presión) queda pendiente porque el paciente de prueba es adulto.

**A validar con usuarios**: si la banda normal en la pista se lee de un vistazo durante la carga, y si dos arcos en
Blood pressure se entienden sin la leyenda del pie.

### Chequeo final contra red.dev (2026-11-29)

Antes de subir, Julián preguntó si cada flujo, botón y decisión estaba chequeado con red.dev. Se volvió a recorrer:

- **Igualado**: "+" con el campo vacío arranca en el mínimo más un paso (Temperature 93.1) y "−" en el mínimo
  (Respiration 4); la pill del BMI se ve sólo en la pestaña BMI; lb → kg convierte (180 → 81.6).
- **Distinto a propósito** (gana Jira, que es la fuente de la lógica):
  - Un valor fuera de rango en red.dev **se corta solo al máximo sin avisar** (Heart rate 300 → 220): un dato clínico
    cambiado en silencio. Acá queda el mensaje de la historia y el valor no se toma.
  - En red.dev el **Save siguió deshabilitado con valores cargados** (sin encuentro iniciado, a confirmar). Acá se habilita
    con al menos una medición, como pide CON-1575.
  - Con kg, red.dev sigue diciendo "Range: 0 - 900 lb"; acá dice 0 - 408 kg (CON-3188).
- **Rediseño aprobado por Julián** (no es copia): medidor con zonas, presión con dos arcos y la tendencia en Vital
  measures; el historial flota como la Problem List en vez del modal de red.dev.
- **No verificado**: qué hace red.dev después de guardar (no se guardó nada allá). Acá se limpian las cards y el aviso
  ofrece "View".

## CON-2529 · CON-4052 · Auditoría de Treatment plan contra red.dev (2026-11-29)

Julián: "¿Todo coincide con red? Cada decisión, cada botón, cada acción, cada flujo" → "Sí, auditá todo". Se recorrió red.dev
con un caso de prueba ("Audit RDS A" de Juan Fernando Quintero, encuentro de hoy): Unassigned, Planning, Calculate,
Present, Preview, Accept, consentimiento del caso, Expire y Cancel. Start / Complete con el caso Accepted no se recorrió: la
firma del provider pide la contraseña del usuario. El caso de prueba queda en Waiting for consent y el encuentro abierto.

**Alineado hoy:**
- Present: "Present treatment" / "Are you sure you want to present this treatment to the patient?"; aviso "The treatment
  case has been successfully presented." Accept: "…This will send the corresponding consent forms to the patient.", botón
  *Accept case*, aviso "The case has been successfully accepted. The consent form has been sent." Nuevo grupo: "The case
  has been successfully created."
- Card de estado de la estimación (`EstadoEstimacion`) antes de aceptar: "Estimates not calculated / Calculate the
  insurance estimates for this plan." con *Calculate* mientras se planea, o "Estimates status / Estimates are up to date."
  Desactualizada sigue con *Ins. est. update available* (CON-2529).
- *Preview* (el ojo) en Pending y Presented: abre el consentimiento del caso sin firmas, como red.dev.
- *Treatment plan category* con las seis de red.dev: Acute / Emergency, Disease Control, Definitive / Rehabilitation,
  Maintenance, Limited Care (Focused), Comprehensive Care.
- Fila del caso en Planning: suma *Remove from case* (diálogo Remove procedure; va a Unassigned).
- Pie de las visitas fuera de Planning: "You cannot create new visits on a treatment plan that has already been
  presented, accepted, or discarded." / "New visits cannot be created for an accepted treatment case."
- Consentimiento del caso: estados *Requested · Accepted · Discarded*; primero el provider; menú *Consent actions* sólo con
  *Discard* (confirmación "Discard consent", texto inferido del aviso de red.dev); se firma desde el documento; la firma del
  paciente no pide casillas.
- Expire / Cancel con lab orders o referrals en Requested: "There are active lab orders or referrals associated with this
  treatment…", aviso "Resolve all items below before you can confirm the expiry/cancellation.", la lista y "Confirm
  (Resolve items first)" apagado (`DialogoCierreBloqueado`). Como red.dev, se listan los activos del paciente.

**Distinto, espera la decisión de Julián:**
1. red.dev no deja crear un caso sin encuentro en curso ("You cannot create a new case without an encounter in progress.");
   acá nada pide encuentro (Julián, 2026-11-25: "no tengo que poner siempre Start encounter para iniciar algo").
2. red.dev presenta desde Planning (no hay *Finish planning* ni Pending); acá Planning → Finish planning → Pending → Present
   (2026-10-05; Pending sale de CON-2529).
3. Visita: red.dev "Visit 1 - $220" como texto; acá la barra azul (Julián, 2026-10-05).
4. Estimate details al día: red.dev "Last calculated …", "No changes affecting estimates have been detected since the last
   calculation." y *Recalculate* con "Updates all treatment alternatives."; acá al día no lleva bajada (Julián, 2026-10-28)
   y los rótulos son los de su prototipo.
5. Consentimiento del procedimiento: red.dev no pide marcar los reconocimientos y sólo muestra *Patient Signature* en
   Requested; acá se marcan en la ventana de firma y firman los dos.
6. Historial: red.dev popover con versiones; acá drawer con la línea de tiempo de caso y procedimientos (2026-11-02).
7. red.dev tiene *Delete Treatment* en el menú de Planning y el lápiz para renombrar en todos los estados; acá no hay Delete
   Treatment y renombrar avisa "not available".
8. Waiting for consent: red.dev muestra *Remove from case* apagado en la fila; acá no aparece.
9. Visual: *Move to* botón primario, estados en mayúsculas, "Discarded" como acción del menú de Presented (acá *Discard*).
   Quedan con el design system.

## CON-2529 · CON-4052 · CON-4119 · Treatment plan igual a red.dev (2026-11-29, segunda vuelta)

Julián: "Alineá todo a red". Se relevaron en red.dev (caso "Audit RDS B") los diálogos que faltaban y se aplicaron las nueve
diferencias de la sección anterior:

1. **Encuentro en curso** (`useEstadoEncuentro`): sin él, New treatment group, New alternative case y Move to quedan
   apagados con "You cannot create a new case without an encounter in progress." y el ⋮ de Unassigned, bloqueado con el
   mismo motivo. Con encuentro, piden filas marcadas ("Select procedures first."). Reemplaza la decisión del 2026-11-25
   sólo para Treatment plan.
2. **Sin Finish planning**: Planning → Present (el caso c8 pasa de Pending a Presented). Present pide categoría: "The case
   status cannot be changed to presented because no Treatment Plan Category has been selected." Menú como red.dev: Planning
   *Actions case*: Delete · *Treatment actions*: Present, Expire, Cancel · Delete treatment; Presented *Actions case*:
   Accept, **Discarded** (así en red.dev) · Expire, Cancel. Discard Case: "…This will send the corresponding consent forms
   to the patient." La categoría vive por caso en la sección (`Caso.categoria`) y es el tipo de plan del consentimiento.
3. **Visitas**: "Visit 1 - $220" como texto y el turno a la derecha en todos los estados (sin barra azul).
4. **Estimate details**: métricas *Estimated deductible applied · Estimated insurance coverage · Estimated insurance
   adjustments · Patient portion*; columnas *Coverage, % · Copayment, $ · Deductibles applied (ⓘ Deductible type /
   Deductible remaining) · Insurance port. · Credit adj. · Guarantor*; sin fila de total; al día: "Last calculated …" y "No
   changes affecting estimates have been detected since the last calculation."; Recalculate con "Updates all treatment
   alternatives." Se mantienen StatCard y la tabla del sistema (pedido de Julián del mismo día).
5. **Consentimiento del procedimiento**: lo firma sólo el paciente, sin casillas previas; los cuatro reconocimientos de
   red.dev como viñetas (también en Settings › Consents). `estadoTrasFirma`: con la firma del paciente, Accepted.
6. **Consent history**: popover con las versiones (estado, "Version N", fecha), no el drawer con la línea de tiempo.
7. **Delete treatment** (Delete Treatment Plan con "Select deletion type") y **Delete del caso** con la copia de red.dev
   ("Delete {caso}", Delete apagado hasta elegir). El lápiz va al lado del nombre en todos los estados y, como en red.dev,
   no edita.
8. **Remove from case** también en Waiting for consent, apagado con "Procedures cannot be removed from an accepted treatment
   case."; su diálogo: "This procedure only appears in {visita}, so it will be removed from this case and return to
   Unassigned…". Delete de la fila: "Delete procedure" / "Are you sure you want to delete this procedure?" (sin Delete from
   Tx, que ahora es Remove from case).
9. **Move to** y **New alternative case** como botones primarios; **Status** como texto en mayúsculas debajo de Create by.
   Preview es un botón debajo de la categoría, en Presented.

Se mantienen por el design system: las pills de estado de la tabla (sentence case y colores del sistema) y "Back to case".

Código: `clinical/{TreatmentPlanSection,ConsentBlock,ConsentDetail,EstimateDetails,accionesProcedimiento,hojasConsentimiento}`,
`data/{treatment-plan,estimaciones}.ts`, `pdfs/plantillas.ts`, `settings/ConsentDocument.tsx`, `tests/treatment-plan.e2e.ts`.

## CON-4119 · El consentimiento del caso con las piezas de los consentimientos (2026-11-29, tercera vuelta)

Julián: alinear el diseño al de los consentimientos sin perder la lógica; el estado en texto en minúscula como los otros
datos; Consent history como se aplica ese componente en otros lados.

- **Status** del caso en texto normal ("Status: Presented"), como Create on y Create by.
- **Card del consentimiento del caso**: el ícono y el tono del estado son los de `CONSENT` (los consentimientos de cada
  procedimiento: Requested violeta con el reloj (ámbar hasta el 2026-12-22), Accepted verde, Discarded gris); la pill es `Pill tone`, no clases propias.
- **Consent history** como *View execution history* (EndEncounterDrawer): `ui/drawer` con la tabla del sistema (Version ·
  Date · Status · Document). La versión vigente lleva *View consent*, que abre el documento; las anteriores, *Replaced*.
  Reemplaza el popover de la vuelta anterior (el contenido sigue siendo el de red.dev: versión, estado y fecha).

## Treatment plan con el diseño de Settings › Consents y Fee schedules (2026-11-29, cuarta vuelta)

Julián: "tener el mismo diseño que hicimos en consent, en fee schedule y replicarlo en treatment plan".

- **El rail de los planes es `PanelLista` + `ItemLista`** (`settings/ListaEditor`, el patrón lista + editor de Consents y
  Fee schedules): card con título *Treatment plans*, buscador *Search cases* y la lista en cards (nombre, pill de estado,
  cantidad de procedimientos y ⋮), la elegida con `TARJETA_SELECCIONADA`. *Unassigned items* es la primera card (sin ⋮,
  con los procedimientos sueltos). Los casos siguen agrupados por la fecha del plan (alternativas), ahora con un rótulo
  (fecha y estado del grupo) en lugar del árbol desplegable. El ⋮ de cada caso tiene las mismas acciones que el menú del
  caso y las abre sobre ese caso.
- `ItemLista` suma `etiqueta` (nombre accesible: "caso, estado"), `sinMenu` e `icono` (el marcador del caso).
- La lógica no cambia: estados, menús, encuentro, consentimientos y Estimate details siguen como la vuelta anterior.

## Treatment plan: fechas plegables, consentimiento como fila de documento y propuesta de la card del caso (2026-11-30)

Pedido de Julián sobre el link de prueba:

- **Fechas del rail plegables** con `RowChevron` (son muchas): cada rótulo (fecha, estado del grupo, cantidad de casos) abre y
  cierra sus casos; arranca abierta la del caso elegido y, al buscar, se abren todas.
- **Card del consentimiento del caso**: la barra de color y los íconos verde / ámbar no se usaban así en el resto de la app.
  Pasa a la fila de documento de `TaskRow` (Dashboard): `TARJETA_PANEL`, caja de ícono celeste (`bg-info-bg`), nombre con
  su pill (tono de `CONSENT`) y una línea de datos en gris ("Provider: … · Pending   Patient: … · Signed …").
- **Propuesta de la card del caso**: `EncabezadoFicha` (el encabezado de Lab order y Prescription) con `datosAbajo` (nuevo):
  nombre y pill de estado, a la derecha favorito, New alternative case, Move to, ⋮ y plegar; debajo los datos rótulo /
  valor separados por líneas (Created on · Created by · Total amount, que abre Estimate details). Después, campos de a dos:
  Treatment plan category y Additional discussion notes; Preview y el aviso de CON-2529 en su fila. Sale el lápiz que no
  editaba y el texto "Status: …" (el estado es la pill, como en las fichas).
- **Visitas**: "Visit 1 - $468.00" y el turno encabezan su tabla, dentro de la caja (marca cada tabla como la barra azul de
  antes, con los colores del sistema).

### Segunda vuelta (2026-11-29): sin Trend, tabla estándar y stepper nuevo

Julián: "no te salgas de lo que hay acá, le sumaste eso en la tabla de trend que no va"; los + y − "poco lindos"; la tabla
"le falta alinear la paginación a como está estandarizada".

- **Sin Trend**: Vital measures es sólo la tabla, como el modal de red.dev (se van *Trend/Table*, el selector de vital y
  `TendenciaVital`). Queda flotando como View Problem List, con la misma card: título, `DataTable` compacta y el pie
  estándar (Showing…, Rows per page y el paginado). La columna de la hora se llama **Taken at** como en red.dev; la de la
  fecha, *Date* (red.dev la titula "Action", anomalía ya anotada).
- **Paginado visible**: el historial de ejemplo pasa a 14 registros (2025–2026) para que se vea `‹ 1 2 ›`, como en
  Problem List y Lab order; el paginado sólo aparece con más de una página.
- **Stepper rediseñado**: un solo campo de 36 px como los del formulario (borde `line`, foco `dash-blue`, error
  `field-error`) con − y + adentro como botones fantasma de 28 px; el valor al centro en semibold y la unidad al lado.
  En el mínimo el − se apaga y en el máximo el +. Antes eran dos botones redondos sueltos a los costados del input.

### Tercera vuelta (2026-11-29): sólo los textos de red.dev en las cards

Julián: "los textos en las cards, si están en red ponelos de otra manera así queda todo alineado; si no está, sacalo".
En red.dev cada card lleva título, subtítulo y una línea "Range: …" (BMI, ninguna).

- **Fuera** (no están en red.dev): "Outer arc systolic · inner arc diastolic · Normal: below 120/80 mmHg", "Normal: 95 – 99.5
  °F" y sus pares, "Calculated from weight and height.", "Normal weight: 18.5 – 24.9", "Add weight and height to calculate
  the BMI." y los números de los bordes normales sobre la pista del medidor. Las zonas siguen pintadas en el arco.
- **Mismo texto, otra forma**: el rango es el pie de la card, separado por una línea, con "Range" a la izquierda y el valor
  a la derecha (Weight dice "lb" como red.dev, no "lbs"). Campos y pie van abajo de todo, así en cada fila de cards quedan
  a la misma altura aunque una tenga pestañas o rótulos de más. BMI no lleva pie, como en red.dev.
- Quedan los mensajes de error de Jira (no son textos fijos de la card).

### Cuarta vuelta (2026-11-29): los switches de Anthropometry arriba

Julián: "para que quede todo igual, los switch ponelos arriba a la izquierda".

- El switch de unidad (lb / kg en Weight, ft / in / cm en Height) sube a la fila de Weight / Height / BMI, a la derecha de
  esas pestañas. Así la card queda como las demás: switches, medidor, campo y pie, sin un switch entre el medidor y el
  campo. BMI no tiene unidad, así que en esa pestaña no aparece el segundo switch.
- BMI se probó: con 180 lb y 5'9" da 26.58 Overweight, igual que red.dev. Sin peso y altura cargados muestra "--".

## Contadores con ícono en cuadrado celeste (2026-11-30)

Pedido de Julián junto con los bloques clínicos del Patient Dashboard (`patient-dashboard.md`, misma fecha): los
contadores de la barra (Referrals, Medications, Conditions, Allergy) llevan el ícono del bloque en el cuadrado celeste
(`CAJA_ICONO`, 20 px por el botón de 28; ícono de 14). Elegido, el cuadrado pasa a blanco translúcido sobre el azul.
Los íconos salen de `ICONO_CATEGORIA`; Referrals, que no es una categoría clínica, lleva `Link2`.

- **Ancho**: los cuatro cuadrados suman ~85 px, así que la barra entra en una fila desde **1420 px** (antes 1320). Más
  angosto, los contadores bajan a su propia línea como antes. Medido sin desborde a 1420 y 1320.

## CON-1659 · CON-1657 · Radiographic: estudios con placas y visor con puntos (2026-11-30)

Rediseño pedido por Julián, bloque 1 de la propuesta ("modelo y visor"). El flujo de red.dev se recorrió con un paciente
real y lo que red.dev bloquea sin encounter activo (marcar sobre la placa, borrar imágenes, cambiar estados) se leyó de su
código. Reemplaza lo de *El flujo de Radiography (2026-08-31)*.

**Modelo, como red.dev.** La grilla lista **estudios**, no imágenes (`ESTUDIOS_RX` en `data/clinical-mode.ts`): cada uno
con fecha, profesionales y una o más placas, del más nuevo al más viejo. Un hallazgo marcado sobre una placa es un
`Finding` común con `radiografia: { estudio, placa, x, y }` (x e y en % de la imagen), así que es el mismo que ven los
otros exámenes y la Problem List. El campo "tipo" de placa (Panoramic, Bitewing…) se fue: red.dev no lo tiene; pedirlo
al subir queda para el bloque de subida.

**Grilla** (`EstudioCard`): primera placa con la fecha, cantidad de imágenes si hay más de una, avatares y nombre de los
profesionales (+N), cantidad de findings y **Reviewed** si el estudio tiene una revisión. Búsqueda por fecha o
profesional; vacío "No exams found". El botón pasa a **Add Exam**, el nombre de red.dev (abre la misma subida de antes).

**Visor** (`RadiographyViewer`), **vista propia, no drawer** (Julián, misma fecha: "el drawer superpuesto ahí no va… tenés
que manipular más información"). Al abrir un estudio la grilla se reemplaza por una vista de trabajo con **la misma
geometría que los otros exámenes** (Julián: "debería tener la misma proporción que los exámenes extra oral"):

- A la izquierda, el panel de findings de 300 px, como `ExamLayout`.
- A la derecha, la fila de acciones (**All exams**, el estudio, los profesionales, el zoom y **Add finding**) y el lienzo
  punteado de los charts (`LIENZO_CHART`) con todo el resto: las placas del estudio en columna y la placa lo más grande
  que entra (unos 780×570 a 1440×900).
- **Cambiar de estudio** sin volver: el botón con la fecha ("05/14/2026 · Image 1 of 3") abre la lista de estudios
  (`ListaEstudios`) en un popover. Antes fue una columna a la izquierda (opción A) y después una franja arriba (opción
  B); las dos le quitaban alto a la placa.

**Fondo negro descartado** (Julián: "el background negro no va"): se probó la placa sobre un panel negro, tipo visor de
radiología, y no entraba con el resto de Clinical Mode.

New Condition abre su drawer solo, no uno encima de otro. En red.dev el visor es un drawer.

**Número en la card** (`FilaHallazgo`): va adentro del encabezado, antes del estado, en un círculo chico con el color del
estado, igual al punto de la placa (`FindingCard` suma la ranura `marca`). Se mostraron tres variantes con capturas
(A adentro del encabezado, B "#1" en texto, C pestaña de color) y Julián eligió la A. El número afuera de la card, a la
izquierda, se agrandaba al resaltar y el scroll de la lista lo recortaba; el resaltado ahora es un anillo alrededor de la
card, con aire para que no se corte.

- **Puntos numerados con el color del estado** (`STATUS_STYLE`, el de las cards). En red.dev son círculos azules iguales y
  hay que pasar el mouse por cada uno para saber qué es. Tooltip: condición, área, estado y fecha.
- **Columna de findings de la placa**, sincronizada: pasar el mouse por una card resalta su punto y al revés; tocar el
  número de la card centra y amplía el punto; tocar el punto lleva a su card. Las cards y el kebab son los de los otros
  exámenes (`FindingCard`, `FindingActionsMenu`, Edit, confirmaciones), con el hook nuevo `useGestionFindings`
  (sacado de `ExamLayout`). Antes tenían tacho y lápiz propios.
- **Zoom con arrastre**: botones (×1.5), rueda donde está el puntero, de 100 a 400 %, y arrastrar para moverse por la
  imagen ampliada. **Fit** vuelve al 100. red.dev amplía al centro y no deja moverse: lo que queda afuera no se ve.
- **El zoom va en la barra de arriba**, no sobre la placa como en el frame (abajo a la derecha): en celular los botones
  tapaban un punto. Ningún control queda encima de la radiografía.
- **Miniaturas = placas del estudio**, con la cantidad de findings de cada una; el + suma placas (por ahora abre la
  subida). Antes la tira mostraba otros estudios. Con el teclado, ←/→ cambia de placa.
- **Add finding**: modo de marcado explícito (cursor en cruz, aviso arriba de la placa, Escape sale sin cerrar el
  drawer). El clic deja un punto pendiente en ámbar y abre New Condition (el de Dental assessment, con el catálogo real);
  al guardar queda numerado, y al cancelar se borra. En red.dev cualquier clic en la placa crea un punto, también sin
  querer.
- **Review exam** por estudio, con `ReviewExamDialog` y `ReviewList`. Antes era un toast de "no disponible".
- **No finding** es el del header compartido. Antes abría New Condition.

**Active queda verde**, como en todos los exámenes de la app. En red.dev es rojo con barra roja; se usa el de la app por
consistencia.

**Pendiente** (bloques siguientes de la propuesta): elegir el área en New Condition (hoy dice "Nothing selected on the
chart" y guarda Mouth), banner de encounter, subida con pasos, borrado de placas con Undo, textos.

### Anomalías de red.dev

| # | Qué | Dónde |
|---|---|---|
| 102 | El tooltip del punto mezcla idiomas: **"Estado: ACTIVE"**, "Pendiente", "Sin condición", "Eliminar punto" | Visor |
| 103 | **"Last Update:2026-05-14 19:08hs"**: sin espacio y con formato propio | Visor |
| 104 | El drawer de subida se titula **"Uploads Files"** | Subida |
| 105 | **"No Treat. Needed"** abreviado en el menú de estados | Findings |
| 106 | Error de guardado en español: **"Error inesperado"** | Subida |

No se replican: son textos del código de red.dev, no del Figma, y la app ya los escribe bien.

### Radiographic: punto elegido, placa a todo el ancho y Review exam como red.dev (2026-11-30, segunda vuelta)

Pedido de Julián sobre lo publicado (#265), con captura marcada.

- **Punto elegido** (CON-1659): tocar un punto de la placa o el número de una card lo deja **elegido**: el detalle (la
  condición, el área, el estado y la fecha) queda abierto sobre la placa sin tener que dejar el mouse encima, y la card va
  con borde azul. Tocar la card también la elige. Se suelta con Escape, al tocar la placa fuera de un punto o al cambiar de
  placa. Pasar el mouse sigue mostrando el detalle como antes.
- **La placa ocupa todo el lienzo**: se fue el tope de ancho según el alto de la ventana, que dejaba franjas vacías a
  los costados (marcadas en rojo en la captura). Ahora la vista scrollea un poco a 1440×900, como Extraoral.
- **El panel de findings mide lo mismo que el bloque de la placa** (en verde en la captura), como Dental assessment
  (`findingsAlAlto`): la lista scrollea adentro.
- **Más findings de ejemplo** en la primera placa del 05/14/2026 (siete), para ver la lista llena: dientes 8, 11, 25 y 28,
  que no usan los e2e.
- **Review exam vacío como red.dev**: "No reviews" / "No reviews registered for this exam." con `ui/empty-state`, en todos
  los exámenes (`ReviewList`). Antes decía "This exam hasn't been reviewed yet. / Use Review exam to sign it off.", que
  venía de Confidentally 2.0, no de red.dev. El vacío de findings del visor usa la misma pieza ("No findings").

### CON-2069 · CON-2999 · Radiographic: elegir el área del finding (2026-11-30, tercera vuelta)

Bloque 3 de la propuesta. Antes, el finding marcado sobre la placa se guardaba siempre en "Mouth" porque New Condition
esperaba el área del chart y la placa no tiene chart.

- **Paso nuevo "Area"** antes de Condition, sólo en Radiographic (`NewConditionDrawer elegirArea`; los otros exámenes no
  cambian). Pasos: **Area · Condition · Descriptors**.
- **Teeth** (CON-2069 "Select teeth", uno o más): el selector gráfico de Lab order, `ArcadaAnatomica`, como pide CON-2999,
  con Permanent / Primary y los dientes marcados como chips.
- **Other areas** (CON-2069 "Other treatment areas", una opción a la vez): Arch (Maxillary / Mandibular), Mouth, Quadrant
  (Upper right…Lower right) o **Anatomical landmarks**: los 38 de red.dev (`LANDMARKS`, de su código), con buscador.
- **Sin nada elegido** va a toda la boca, con el aviso en el paso. CON-2069 dice "se muestra un mensaje informando al
  usuario que si no selecciona nada," y se corta; el resto es inferido: anotado para confirmar.
- **Compatibilidad** (etapa 3 de CON-2069): la condición tiene que admitir el área (`motivoArea`). Teeth pide Tooth o
  Surface, Quadrant pide Quadrant, Arch y Mouth piden Mouth, un landmark pide Landmark. Las que no van quedan en rojo con
  "Does not apply: it can't be recorded on …" y, en este paso, **las que aplican van primero**.
- **Catálogo de Radiographic** (`CONDICIONES_RX`, mock): las dos condiciones que se vieron en red.dev (Impacted tooth,
  Ameloblastoma of jaw), las de los findings de ejemplo y las de Dental assessment que se leen en una placa. `AreaCondicion`
  suma `Landmark`, con el ícono de Extraoral.
- **Cómo se guarda**: un diente → Tooth (con `tooth`); varios → Range ("Teeth 3, 4"), un solo finding como en Dental
  assessment; Quadrant y Arch con su valor; landmark → Extraoral (el backend tiene un único INTRA_EXTRA_ORAL); nada → Mouth.
  El finding de ejemplo de Maxillary sinus pasa de Intraoral a Extraoral para que coincida.
- **Pendiente**: superficies por diente (red.dev las pide para Tooth; acá no hay rueda en este paso) y la "visualización
  dinámica de campos" de la etapa 4, que la historia no detalla.

### Radiographic: aviso de encuentro y marcar tocando la placa (2026-11-30, cuarta vuelta)

Bloque 5 de la propuesta, más dos pedidos de Julián: "cuando toque abra el add finding también" y "que todo se alinee al
flujo de red".

**Qué pide encuentro en curso, como red.dev** (leído de su código: cada control mira `lastPatientEncounter`; el texto, el
que muestra red.dev en el tooltip: "You cannot perform actions without an active encounter."):

| Acción | red.dev | Acá |
|---|---|---|
| Add Exam | apagado sin encuentro | igual |
| Marcar un finding (Add finding o tocar la placa) | el formulario se abre apagado | no se abre: avisa el motivo en un toast |
| Menú de estados del finding (Edit, Monitoring…, Delete) | todo apagado, motivo en tooltip | todo apagado, motivo arriba del menú; *View full record* sigue (sólo lectura) |
| Review exam | no pide encuentro | igual |
| Sumar placas a un estudio (+) | sólo permiso, no encuentro | igual |

- **Un solo aviso** (`AvisoEncuentro`, `ui/alert` warning) arriba de la grilla y del visor, en vez de un tooltip por control:
  "No active encounter" o, en pausa, "The encounter is paused", con el mismo botón de la barra (*Start encounter* /
  *Resume encounter*, `BOTON_ENCUENTRO`). Al arrancarlo desde ahí, la barra pasa a *Complete encounter*. Usa el estado
  compartido `useEstadoEncuentro` (en curso = `enCurso`), como Treatment plan.
- `FindingActionsMenu` suma `bloqueo` (el motivo); `useGestionFindings().menu(f, bloqueo)`.
- **Tocar la placa marca** (`EscenaPlaca marcarConClic`): un clic sin arrastrar pone el marcador pendiente y abre New
  Condition, como red.dev, sin pasar por *Add finding* (que queda como atajo con la ayuda "Click on the image…"). Tocar un
  punto lo elige; tocarlo de nuevo lo suelta; Escape también.
- **Pendiente, fuera de Radiographic**: Add Procedure y Add Condition de la fila de acciones de todos los exámenes
  (`ExamLayout`) también piden encuentro en red.dev y acá no.

### CON-1657 · CON-1658 · Radiographic: la subida con la lógica de red.dev (2026-11-30, quinta vuelta)

Julián pidió el bloque "subida en pasos" **sólo si está en red.dev**: no está. red.dev sube en una sola pantalla (drawer
"Create exam" / "Uploads Files": arrastre, URL, lista con avance y *Continue*), sin tipo de placa, fecha ni área. Así que
no hay pasos. Pidió después "alineá la lógica pero el diseño no": **la pantalla queda como el Figma (4106:201810)** y
cambia lo que hace.

- **La lista arranca vacía** (antes, cuatro "Report name_T1.pdf" de ejemplo congelados).
- **Formatos y tope de red.dev**: PDF, JPG y PNG de hasta 10 MB; el texto de la zona lo dice ("PDF, JPG, and PNG formats,
  up to 10MB"; reemplaza la anomalía 89, "JPEG, PND, PDF, and MP4 formats, up to 50MB", que no coincidía con lo que se
  acepta). Varios archivos a la vez, arrastrados o elegidos.
- **Avance real**: el navegador lee el archivo (como el base64 de red.dev) y la barra sigue esa lectura; *Uploading* con el
  spinner y después *Completed*. Se fue el "37 sec left" fijo.
- **Validaciones de Jira**: "Invalid file type or size." (CON-1658) y "This image already exists." (CON-1657/1658; mismo
  nombre y peso, en la cola o en el estudio al que se suman). Save pide al menos una imagen lista y espera a las que se
  están leyendo (CON-1657: "no se permite crear un examen sin al menos una imagen válida").
- **URL**: baja el archivo de verdad; si el sitio no lo permite, el mismo error de red.dev ("Network error or CORS block…").
- **Al guardar**, "Success: The exam has been successfully saved." (CON-1657) y:
  - desde **Add Exam**: crea el estudio (hoy, profesional de la sesión) y queda primero en la grilla;
  - desde el **+ del visor**: suma las placas a ese estudio y vuelve al visor (CON-1658).
- Las placas subidas se ven con su imagen (`PLACAS_SUBIDAS`); un PDF, como documento.
- Normalizado: Cancel pasa a `ui/button` (se ve igual).
- **Pendiente** de CON-1658: reordenar las placas (drag & drop) y borrar una (CON-1541), que es el bloque siguiente.

### CON-1541 · Radiographic: borrar una placa (2026-11-30, sexta vuelta)

Julián pidió el bloque "borrado de placas" **sólo si está en red.dev**: está (CON-1541 y el código de red.dev). Se arma como
allá, **sin Undo**: red.dev dice que no se puede deshacer, y la regla de la app (toda eliminación con Undo) queda a un lado
acá por esa decisión.

- **Tacho** abajo a la derecha de cada miniatura, sólo al pasar el mouse (o con foco de teclado), como red.dev.
- **Con findings**: "This image cannot be deleted" / "It has associated clinical findings. Please remove all associated
  conditions before deleting the image.", con una sola salida, *Cancel* (`ConfirmDialog hideCancel`).
- **Sin findings**: "Do you want to delete this image?" / "This action can’t be undone. The image will be permanently
  removed from the patient’s medical record.", *Cancel* y *Confirm* en rojo. Al confirmar, "The image has been
  successfully deleted.".
- **La última placa** se lleva el estudio: sale de la grilla y se vuelve a ella (red.dev: `removeRadiographicCard`).
- No pide encuentro: en red.dev depende sólo del permiso de manejar imágenes.
- Pendiente de CON-1658: reordenar las placas (drag & drop).

### CON-1612 · El botón del encuentro igual a red.dev (2026-11-30, séptima vuelta)

Julián: "es raro que esté el botón en dos lados… y lo que no coincide, que coincida". Se leyó el botón de red.dev en su
código (en la ubicación Abril no hay paciente con encuentro para capturarlo) y se alineó:

- **Un solo componente** (`BotonEncuentro`, en `ClinicalTopBar.tsx`) para la barra de Clinical Mode y la ficha
  (`EncounterButton`); antes eran dos copias.
- **Estados** (`lib/encuentro`): suma *sin encuentro* (`sinEncuentro`) y *completado*.
  | Estado | Botón | Menú |
  |---|---|---|
  | sin encuentro creado, cancelado o con alta | no hay botón | — |
  | Planned | *Start encounter* (verde) | *Cancel encounter* (pide motivo) |
  | In progress | *Complete encounter* (verde) | *Pause encounter* · *Discharge patient* |
  | On hold | *Resume encounter* (ámbar; antes *Pending encounter*) | *Discharge patient* (se fue *Complete*) |
  | Completed | *Completed* apagado | — |
- **Cancel encounter**: pregunta con el motivo obligatorio ("Please select the reason for cancelling this encounter."),
  los 21 de red.dev (`MOTIVOS_CANCELACION`, de su enum).
- **Avisos** como red.dev: "The encounter has been updated to In progress / On hold / Completed / Discharged / Cancelled."
- **Al completar**: "Encounter completed" / "The encounter has been completed successfully. Would you like to review and
  sign the Clinical Note now?" con *Remind me later* / *Review and sign* (antes "Clinical note" y el texto del Figma
  4540:27072). Firmada la nota, el encuentro pasa a Fulfilled y no hay botón.
- **El encuentro sale del turno**: desde el Dashboard, un paciente con check-in abre en Planned y uno sin turno, sin
  encuentro (sin botón). John Smith arranca en Planned para poder probar el flujo.
- **Sin el aviso de Radiographic**: red.dev no tiene aviso; pone el motivo en cada control. *Add Exam* y *Add finding*
  apagados llevan el tooltip "You cannot perform actions without an active encounter." (`MotivoSinEncuentro`); tocar la
  placa lo avisa en un toast y el menú de estados lo dice arriba. Se va `AvisoEncuentro` como aviso (el archivo queda con
  `useConEncuentro`, `SIN_ENCUENTRO_ACCIONES` y `MotivoSinEncuentro`).

### Radiographic: la lógica de red.dev que faltaba (2026-11-30, octava vuelta)

Julián pidió el bloque de textos sólo si está en red.dev y después "avanzá con lo que veas de flujo y lógica que no
tengamos en nuestra app que sí en red". Leído del código de red.dev:

- **Review Exam** (todos los exámenes, `ExamPanelHeader review`): un review por profesional por día; después el botón dice
  *Reviewed* y queda apagado con "You have already reviewed this exam."; sin findings en el examen no se puede revisar
  ("This exam cannot be reviewed because no conditions are registered."). La nota tiene tope de 250 caracteres (con
  contador) y al guardar avisa "Exam has been successfully reviewed.".
- **No Finding** (todos los exámenes, `ExamPanelHeader noFinding`): era un botón muerto. Ahora pregunta "Mark as No
  Findings" / "Are you sure you want to mark this exam as No Findings?" y deja el finding *No Findings* (Mouth). Apagado,
  con su motivo, si el examen ya tiene condiciones ("…because conditions are already present.") o si ya se marcó hoy
  ("You have already marked this exam as No Findings."). En Radiographic el finding es del estudio entero
  (`Finding.estudioRx`) y va arriba de la lista, sin punto. Las reglas miran los findings de ese examen
  (`reglasReview`, `reglasNoFinding` en `ExamLayout`).
- **Profesionales del estudio** (CON-1659, "providers que colaboraron"): quien carga un finding, un review, No Findings o
  placas pasa a figurar en el estudio.
- **Grilla sin estudios**: "There are no results for this exam" (el vacío de red.dev).
- **Aviso al guardar un finding** sobre la placa: "The condition has been successfully saved to the exam." (CON-2069).
- **Textos que no se tocaron** (el md de Julián no se pudo leer: es una sesión compartida): *Select File*/*Continue* de la
  subida (el diseño queda), mayúsculas del menú de estados (regla de la app, commit d8e1fb8) y el título del diálogo de
  review.

## Findings, avisos y área elegida, con las piezas del sistema (2026-11-30)

Pedido de Julián sobre Radiographic y los drawers de findings, con capturas. Sin historia de Jira: es normalización
visual del design system (README, *Seleccionado* y *Globos y hovers*).

- **Estado del finding = `ui/pill`** (`TONO_ESTADO` de `DatosHallazgo`, `size="sm"`), el mismo de Edit Finding y de
  toda la app. Se va la píldora a mano sin borde con tilde / cruz (`FindingCard`, `OpcionFinding` de los buscadores) y el
  punto con texto de `LinkedFindingCard`. `STATUS_STYLE` queda sólo con la barra y el punto de la placa (se fue el
  `bg-[#fef2f2]` suelto).
- **Card de finding en Radiographic**: elegida con `TARJETA_SELECCIONADA` y hover gris (`surface-muted`), como
  ConfirmProcedureDialog y el resto de las cards; antes, anillo azul (elegida) y anillo azul tenue (hover).
  `LinkedDiagnosisCard` pasa de borde azul a `TARJETA_INTERNA` + `TARJETA_SELECCIONADA`.
- **Avisos = `ui/alert`**: "With nothing selected…" (paso Area), "The review is signed…" (Review exam), el aviso del
  visor de documentos (`DocumentViewer notice`, ahora texto o `{ title, detail }`; el de firmar un procedimiento lleva
  título y detalle) y el "required fields" del editor de Consents (`Uncompleted fields`, como Roles y Carriers).
- **Lo elegido de sólo lectura = fila de dato, no chips** (Julián eligió entre fila, Pill neutral y texto): *Selected
  surface* de Edit finding es un `FilaDato` con el ícono de superficie en el cuadrado azul (`CuadradoArea`, nuevo export
  de `DatosHallazgo`) y "None" sin superficies; *Selected area* del paso Condition (Radiographic) es `FilaArea` con el
  área que se guarda (`tratamientoDe`). Los chips con ✕ (lo elegido en el chart, que se puede sacar) siguen siendo `Chip`.
- **Mouth se lee "Entire oral cavity"** en el valor del área (Radiographic, No finding), como ya lo hacían los
  procedimientos: la fila decía "Mouth · Mouth".

## Fecha junto a la pill e iconografía dental (2026-11-30)

Pedido de Julián con captura del panel de Findings y un video de New Condition. Sin historia de Jira: es diseño.

- **`ui/fecha` (nuevo)**: la fecha de un registro al lado de su pill, en `FindingCard`, `OpcionFinding`,
  `LinkedFindingCard` y la fila de condición de Treatment plan (que pasa a `Pill sm`, como toda card). Es un dato y no un
  link, así que deja el azul: gris (`ink-muted`, 12 px) con el calendario, `<time>` con `dateTime` y tooltip "Created on …".
  Se mostraron tres propuestas (dato, etiqueta gris del alto de la pill, separada con "·" sin ícono); Julián probó la
  etiqueta y se quedó con **dato**. El workflow de Treatment tiene la fecha debajo del nombre, sin pill: no
  se tocó.
- **Iconografía dental nueva** (`IconoDental` en `ScopeIcons`): diente, superficie (cinco caras), cuadrante (la boca con
  un cuarto marcado), arcada (herradura) y boca (abierta, con las dos filas de dientes), con el trazo de lucide para que
  se lean a 13-15 px. Reemplaza a `tooth.svg`, `arch.svg` y `mouth.svg` del Figma 2.0, ilustrados con líneas finas y
  rellenos `#2D2D2D` que a ese tamaño se ensuciaban (el de *Partial edentulism*).
- **Mouth lleva la boca, no la arcada**: las condiciones de toda la boca (Partial edentulism) mostraban el ícono de arcada.
- **La cara de Anatomical landmark salía negra** en New Condition (`text-current` heredaba el color del texto): ahora
  blanca, como el resto.
- **Filas de Existing / Planned (New Procedure) y de New Condition, con el diseño de las cards de la app** (pedido de
  Julián después de la fecha): card interna sin borde (`TARJETA_INTERNA`), hover gris, elegida con
  `TARJETA_SELECCIONADA` y el error en rojo suave sin stroke (`CAJA_FILA` en `ProcedureRow`, compartido con New
  Condition y `ConditionRow`). Como la card de finding: arriba el código con su área en `Pill sm` (info; neutral si está
  apagada) y los íconos a la derecha, debajo la descripción. Las etiquetas a mano del área y de los alcances del buscador
  (`OpcionProcedimiento`) pasan a `Pill`. El botón de la fila se anuncia "D0120 - descripción, área" y suma foco visible.

## Selected surface: una por línea, sin desbordar la card (2026-11-30)

Bug que marcó Julián con una grabación: con varias superficies elegidas en Edit finding, el rótulo *Selected surface* se
partía en dos líneas y el valor (todas juntas, separadas por coma) se salía de la card. Sin historia de Jira.

- **Causa:** en `FilaDato` el valor tenía `shrink-0` y el rótulo se encogía. Ahora es al revés: el rótulo no se corta
  (`shrink-0`, `whitespace-nowrap`) y el valor ocupa el resto y baja de línea adentro de la card. Arregla también
  cualquier otra fila con un valor largo (Insurance, Edit procedure).
- **Lista:** las superficies van una al lado de la otra ("DB - Disto-buccal | L - Lingual"), separadas por una línea
  (`border-line`), y bajan de renglón si no entran; la línea del final de cada renglón queda recortada. Julián descartó
  una por línea: con muchas, la card quedaba muy larga. Van en el orden de la rueda (MB, B, DB, O, ML, L, DL, y después
  M, D, I, F), no en el orden en que se hizo clic.

## Entrada a Clinical mode y Start encounter (2026-11-30)

Pedido de Julián (microanimaciones). Detalle en el README de figma, sección de movimiento, puntos 29 y 30.

1. **Al entrar**, una grilla de puntos con manchas de luz azul, *Preparing Clinical mode* / *Loading the dental chart*
   y un porcentaje (`EntradaClinica`, 2,9 s). Eligió esta entre tres (brillo en el contorno y skeleton). Anomalía: el
   porcentaje sigue el tiempo de la animación, no una carga real.
2. **Start encounter**, con el mouse encima, muestra el trazo del foco de la card del turno (2 px, separado 2 px) en
   verde. Sólo Start; Resume, Complete y Completed no se animan.

## Treatment Plan: decisión del caso en la fecha (2026-12-02)

Pedido de Julián. En el rail, cada fecha es el **caso** y lo de adentro son los **treatment groups**. Son dos estados
distintos: el del treatment group (Planning, Pending, Presented, Waiting for consent, Accepted, In progress, Discarded,
Cancelled, Expired) va en cada card; el del caso va en la pastilla de la fecha. En red.dev el caso tiene su propio enum,
`ACCEPTED | DISCARDED | UNKNOWN` (visto en el chunk público de Next, 2026-12-02). **UNKNOWN se escribe "Pending
decision"** (a Julián no le gusta Unknown).

- **Accepted** (`success`): algún treatment group se aceptó (`aceptado`, o Accepted / In progress). Waiting for consent ya
  cuenta como aceptado.
- **Discarded** (`danger`): todos cerrados (Discarded, Cancelled o Expired) sin haberse aceptado.
- **Pending decision** (`neutral`): lo demás (Planning, Pending, Presented).

La derivación es nuestra: red.dev guarda el valor en el backend y no se ve cómo lo calcula. En el detalle de un registro
(RecordDetail) la decisión sale como texto, "Case decision: …", sólo cuando no repite el estado del treatment group.

## Acciones del ⋮: mismo nombre, mismo ícono (2026-12-02)

Comentarios de Julián sobre el ⋮ del caso:

- **Discard lleva siempre el círculo con cruz** (`CircleX`): el del consentimiento del caso (`ConsentBlock`) tenía la
  caja de archivo y el del plan y los procedimientos, el círculo. **Regla:** una acción con el mismo nombre usa el mismo
  ícono en todos los menús.
- **Patient Summary: la nota clínica se ve, no se edita.** El ⋮ de cada encuentro dice *View* con el ojo (decía *Edit*
  con el lápiz); abre la misma nota que antes.

## Edit nunca gris en Unassigned items (2026-12-02)

Guía de botoneras de Julián (punto 1.2: *Edit va siempre primero, siempre habilitado y nunca gris*). Sin encuentro en
curso, el ⋮ de un procedimiento de *Unassigned items* apagaba todo, Edit incluido; ahora Edit queda habilitado y el
resto sigue gris con su motivo.

## Treatment Plan: la categoría fuera de Planning va en la fila de datos (2026-12-02)

Pedido de Julián (captura de Restorative Plan, Waiting for consent): el bloque de sólo lectura de *Treatment plan
category* quedaba con el rótulo negro y el valor suelto, lejos. Fuera de Planning la categoría pasa a ser un dato más del
encabezado (`EncabezadoFicha`): *Created on · Created by · Total amount · Treatment plan category*, con el mismo rótulo
gris y valor. En Planning sigue siendo el combo obligatorio al lado de las notas; fuera de Planning las notas quedan solas
en la primera columna, del mismo ancho.

## Treatment Plan: Collapse all / Expand all en el rail (2026-12-02)

Pedido de Julián: el mismo control del Ledger (`BotonExpandirTodo`) debajo del buscador del rail, para plegar o
desplegar todas las fechas. Misma regla que el Ledger: aparece desde que hay una fecha abierta; *Expand all* mientras
quede alguna cerrada. Buscando no se muestra (todo queda abierto).

## CON-1404 · CON-1406 · CON-1412 · CON-1452 · CON-2295 · CON-2305 · CON-2497 · CON-2810 · CON-2996 · CON-1836 · ROS, Physical y Treatment completos (2026-12-02)

Relevado en red.dev con un encuentro abierto (paciente de prueba *Aa harta Test*); capturas y textos en
`design-reference/red-dev/clinical-ros-physical-treatment/`. Las cuatro dudas del comparativo las aprobó Julián tal como
se recomendaron.

### ROS y Physical (`CondicionesExam`, datos en `src/data/examenesCondiciones.ts`)

1. **El mismo formulario para los dos**, con las categorías y condiciones de red.dev (ROS 12, Physical 10). Categorías en
   `ui/tabs` (una fila con scroll, CON-1836); tabla Conditions · Results · Description con las clases de tabla propia
   (`TABLA_*`), condiciones en orden alfabético (CON-1747).
2. **Results**: Negative / Positive con los chips de las opciones de Treatment (`CHIP_OPCION`, la elegida con
   `SELECCIONADO`). **Decisión:** red.dev pinta Negative en rojo y Positive en verde; acá van en el azul de lo elegido,
   como cualquier respuesta: un síntoma negativo no es un error y un positivo no es "bien" (era la anomalía 7 del Figma).
   A validar con odontólogos si extrañan el color.
3. **Description** hasta 300 caracteres (CON-1404). Al salir del campo con texto y sin resultado, la condición queda en
   Positive (red.dev). Cada condición guarda la suya (CON-1768).
4. **Mark Category as Negative** y **Negative All Categories** (CON-2996) en **casilla**, no switch: se guardan con Save
   (regla de `ui/switch`). Se ven marcadas cuando todo está en Negative, así que se desmarcan solas al pasar algo a
   Positive (CON-2305); desmarcarlas vuelve a lo guardado, como red.dev.
5. **Save** abajo, apagado sin encuentro en curso ("Start an encounter for this patient before saving the exam.") o sin
   cambios. Aviso: *The condition has been successfully saved to the exam.* Positive deja un finding Active; Negative uno
   Discarded; Positive sobre uno descartado o tratado crea uno nuevo (CON-1406, CON-1452). In treatment y Externally
   treated no se tocan desde el formulario (se ven sin resultado, como red.dev).
6. **La misma condición en ROS y Physical es un solo finding** con `examen: 'ROS, Physical'` y las notas una debajo de la
   otra (CON-2295, CON-2497; red.dev hace exactamente eso). `esDelExamen` (ExamLayout) lo lee de los dos lados.
7. **Panel**: sólo los findings del examen (`soloDelExamen`, decisión de Julián: en ROS una caries no tiene sentido), con
   el vacío *No findings · No findings registered for this exam.* Sin **No finding** (CON-2810) ni **Add Condition**
   (`sinNoFinding`, `sinCondicion`), como red.dev. Los Discarded se ven en el panel: red.dev los muestra aunque CON-1404
   diga lo contrario; se sigue a red.dev.
8. **FindingCard** sin lugar (ROS, Physical): el título es la condición y abajo *Exam:* y *Note:* (con sus saltos de
   línea), como la card de red.dev.
9. **Mock**: Abnormal weight gain (ROS), Generally unwell (Physical), Diplopia descartada (ROS) y Headache compartido,
   los mismos de la Problem List (p3, p4, p13).

### Problem List

- La columna *Exam* pasa a dos renglones en vez de cortarse ("ROS, Physical", "Dental assessment").
- **Límite que ya existía:** la Problem List es un mock propio (`PROBLEMAS`), no lee los findings de los exámenes. Lo que
  se guarda en ROS o Physical aparece en el panel del examen, no en la tabla. Conectarlas es un cambio aparte.

### Treatment

1. **Sin encuentro en curso** se ve y se contesta, pero no se guarda: `ui/alert` *Encounter required · Start an encounter
   for this patient before saving workflow answers.* y Save Step apagado con el mismo texto (decisión de Julián; red.dev
   tapa la pantalla con *No Active Encounter Found*).
2. **Textos de red.dev**: *Save Step*, aviso *Step Saved*, *Search a section by Name*, *No workflows found*.
3. **Create Narrative / Review Narrative** arriba a la derecha, como red.dev; apagado sin pasos guardados con *You must save
   at least one workflow step to generate the narrative.*
4. **Tipos de pregunta de red.dev que faltaban**: Number (`ui/input`), Range number (los chips de las opciones, uno por
   valor — **decisión**: no hay slider en el sistema y una escala de dolor 0–10 se toca de una), Date (`ui/date-picker`),
   Check (casilla al lado de la pregunta, como red.dev), One teeth selection y Multiple tooth selection
   (`dental/DientesSuperficies`).
5. **`DientesSuperficies`** sale del *Teeth & surface* de Lab order (mismo dibujo, Permanent / Primary, rueda de
   superficies, Toggle all y Apply to unset) y lo usan los dos. En una sola pieza no hay Apply to unset.
6. **Mock** (red.dev no muestra preguntas clínicas de estos tipos; las vistas son workflows de QA): Chief Complaint › HPI
   suma la escala de dolor 0–10 y *Which tooth hurts?*; Dental and Oral Health History, la fecha de la última limpieza y la
   casilla de cepillado; Prophylaxis › Tooth and Location, *Teeth with calculus* y *Sites bleeding on probing*.

### Workflows, Progress y Treatment plans con las piezas de la app (Julián: "no lo veo alineado", dos vueltas)

- Las tres cards son `Panel` (dashboard/primitives): el encabezado de 15 px y el cuerpo de Appointments, Waiting Room o
  Billing. El filtro de Workflows va en `controls` (sm, como en el Dashboard).
- **Filtro de Workflows sin íconos** en las opciones: ningún otro filtro de la app los lleva.
- **Workflows**: fila con la barra de color de su estado, como los findings, las preguntas y los procedimientos del módulo
  (`TARJETA_CON_BARRA` + `BARRA_TONOS`): gris sin empezar, azul en curso, verde completo. La elegida, en celeste
  (`CAJA_FILA`). Lista con `ShowMore` (ver abajo); sin resultados, `EmptyState` *No workflows found*.
- **Progress** (rediseño con lo que hay): título del panel con la Pill del estado del workflow; el nombre, la barra de avance
  de la card de plan (`BarraAvance`, ahora compartida) y "N of M steps completed"; los pasos con la `Insignia` de los
  drawers (tilde verde guardado, azul el abierto, gris pendiente). `Insignia` con `label=""` va sin el renglón del rótulo.
- **Treatment plans** (rediseño con lo que hay): la card de plan del Overview (`PlanCard`), sólo los planes aceptados o en
  curso, como red.dev (*No active treatment plans · Please ensure the patient has an accepted plan to view it here.* si no
  hay). La card abre el caso en Treatment plan y el Total amount, Estimate details; *All
  treatment ›* arriba, como en el Overview. Antes mostraba los procedimientos de tres planes cualquiera.

### Título pegado a las cards (Julián: "que no quede tanto espacio")

- Los paneles de Treatment (Workflows, Progress, Treatment plans) y el de Treatment plan del Overview usan la regla de los
  paneles laterales de lista (Today appointments, Recent patients, Billing): encabezado de 40 px (`TITULO_PEGADO`) y cuerpo
  sin padding arriba (`pt-0`). `TITULO_PEGADO` pasa a `dashboard/primitives` y lo usan también Billing, Patients y Recent
  patients (antes cada uno lo escribía a mano).

### Show more como en los paneles laterales (Julián: "el show more no lo mostramos de esa manera")

- Workflows y Treatment plans son paneles apilados en una columna lateral, como Today appointments y Recent patients de
  Patients: título con la cuenta (`Globo`), los primeros a la vista (4 workflows, 2 planes) y `ShowMore enCaja`, que al
  abrir scrollea adentro sin estirar el panel. Antes iban con `ListGroup`, que crecía al abrir.
- Revisado en la app: las listas de cards ya usan `ShowMore` con la variante de su lugar (columna lateral `enCaja`,
  columnas del Dashboard `alPie`, listas de una card de Settings sin variante). Los "+N" de celdas y detalles (`MasItems`,
  `ChipMas`) son otro patrón y no cambian.

### Auditoría del módulo (mismos detalles)

- Filtros: los de Problem List, Procedures, Lab order, Patient summary, registros y New procedure / New condition no
  llevan íconos ni tamaños distintos; el único con íconos era Workflows.
- El panel de Treatment plan del Overview pasa a `Panel` con `AllTreatment` (era un título y un link a mano).
- Las cards de panel sueltas del módulo (Problem List, odontograma del Overview, Treatment Plan, panel de Findings, Treatment,
  Clinical Mode) usan `TARJETA_PANEL` en vez de repetir sus clases.

### Para validar

- Negative / Positive en azul en vez de rojo y verde (punto 2 de ROS).
- Si en Treatment se entiende que se puede contestar sin encuentro y guardar recién al empezarlo.

## Treatment plan: el favorito del caso en amarillo (2026-12-02)

- El botón de favorito del encabezado del caso, marcado, iba en el azul de "seleccionado" (`SELECCIONADO`), mientras la
  marca del caso en la lista de la izquierda es amarilla (`bg-warning`). Julián pidió un solo color: el amarillo. Ahora
  usa los tokens `warning` (fondo, hover, active y borde); sin marcar sigue como ícono suelto.

## Treatment y ROS / Physical: los campos de los formularios de la app (2026-12-02)

- Julián: el campo de fecha no estaba alineado con los de la app. Las respuestas de Treatment y la descripción de ROS y
  Physical usaban medidas propias (fecha de barra h-8 y ancho al texto, número h-8 a 12 px, texto con `CAMPO_TEXTO_LARGO`
  a 12 px). Ahora son los campos de los formularios: `control()` de `patients/form` (13 px, borde `line`, foco azul),
  alto h-9, la fecha con el `DatePicker` de formulario (`h-9 w-full`, como Lab order o New appointment) y el número con
  `TextField` (`hideLabel`, `numero`). Número y fecha a 300 px (como red.dev); el texto a todo el ancho. Sale
  `CAMPO_TEXTO_LARGO` de `lib/estilos`.
- Treatment plan, caso abierto (Julián: "también cuando entrás a un treatment"): *Additional discussion notes* tenía el
  rótulo y el textarea a mano (sin fondo ni sombra, padding propio). Pasa a `FieldLabel` + `control()`, como el `TextArea`
  de los formularios, con el guardar adentro; queda parejo con *Treatment plan category* (mismo rótulo, misma altura).

## Extraoral e Intraoral: la página scrolleaba de más (2026-12-02)

- Julián (grabación): en Extraoral e Intraoral la página bajaba bastante más allá del lienzo y dejaba una franja blanca.
- Causa: la lista de findings que scrollea (70vh) no era `relative`. El `sr-only` de la fecha de cada `FindingCard` es
  `absolute`, así que tomaba como referencia el contenedor de afuera, escapaba del recorte y estiraba el documento hasta
  ~3300 px. Dental assessment y Periodontal no lo tenían porque ahí la lista ya es `absolute`.
- Arreglo: `relative` en la lista (`ExamLayout`). Cubre también ROS, Physical y los exámenes en construcción.

## Treatment plan: el turno de la visita con la forma del selector de fecha (2026-12-02)

- Julián: el botón del turno de cada visita ("09/02/2026 · 10:00 AM" / "No appointment") no estaba alineado. Era un botón a
  mano (h-7, 12 px, texto azul o gris). Pasa a `fechaTriggerClasses('toolbar')` + `PartesFecha`, como el selector de fecha
  del Dashboard: 32 px, 13 px, calendario azul y texto oscuro; con turno lleva ⌄ (abre el detalle) y "No appointment"
  va sin flecha, con `CalendarX2`, porque sólo avisa. Ver también "Campo de fecha" en `figma/README.md`.
- El desplegable del turno (Julián: "que se alinee a lo que usamos en appointment") pasa a la ficha de turno de la app
  (`ui/ficha-turno`, la de Scheduling y el Dashboard): card flotante con la barra del estado (`BARRA_TONOS.info`, Booked),
  cabecera con *Appointment* y la pill, y filas `FichaFila` (Date, Time, Provider) con ícono, rótulo y valor. Mismos
  datos que antes; sin avatar ni acciones, que la visita no tiene. Sin ✕ (Julián): se abre y se cierra desde el campo
  de la fecha, o tocando afuera.
- Segunda vuelta (Julián: "la card no está igualada a la de appointment"): la ficha de la visita es ahora la de Scheduling
  entera, sin Edit ni ✕: `FichaCabecera` con el paciente (avatar, nombre que lleva a su ficha, edad), el estado con el color
  del calendario (`BLOCK_STYLE.Booked`, también en la barra), el bloque gris con la hora y la fecha larga, y la fila del
  profesional (`FichaFila`, ícono `User`). 336 px, como la de Scheduling. Sin fin ni duración: la visita no los tiene.
- **La ficha de turno pierde la ✕** (Julián: redundante) en Scheduling y el Dashboard: `FichaCabecera` ya no la dibuja.
  Se cierra con Escape, tocando afuera (o el velo en el celular) o desde lo que la abrió.

## Feedback de Abril: Save siempre activo y sin íconos (2026-12-03)

Aplicación en Clinical Mode de la regla de `figma/README.md` ("Feedback de Abril", 2026-12-03):

- New Condition, New Procedure y la condición por región: Next step / Save avisan qué falta ("Select a condition.",
  "Select a procedure.", "Select at least one surface.", "Select at least one area on the chart.").
- Review exam (Confirm), Cancel encounter (Confirm, "A reason is required."), Vitals ("Enter at least one measurement to
  save."), subida de radiografías ("Add at least one image to save the exam."), firma del paciente y del proveedor, Login
  to sign y Add addendum: el botón ya no se deshabilita; al tocarlo, el aviso dice qué falta.
- Treatment: **Save** (antes "Save Step") avisa "Answer the required questions to save this step."; sin encuentro sigue
  deshabilitado con su motivo (precondición, no validación). ROS/Physical: sin cambios, "No changes to save.".
- Textos: *Save* en vez de "Save measures" (Periodontal), "Save Step", "Save addendum" y "Save notes". **Anomalía con
  red.dev:** red dice "Save measures" y "Save addendum"; se unifica por pedido de diseño.
- Sin íconos en los pies: Cancel, Close, Save, Edit, Sign clinical note, Patient signature, Download, Apply changes y
  Regenerate.

## Treatment: Workflows con scroll adentro y Treatment plans sin tope (2026-12-03)

Regla de figma/README.md, "Listas largas con scroll interno". Reemplaza el `ShowMore enCaja` de 2026-12-02.

- **Workflows:** sin "Show N more". Caja de 4 cards con scroll adentro y el degradé (`ShowMore limit={4}`). Con el
  buscador o el filtro, se achica a lo que queda.
- **Treatment plans:** se ven todos los activos (hoy 3; antes 2 y "Show 1 more").

## Permisos en Lab order, Prescription, Referral y Add Procedure (2026-12-09)

**CON-4218, CON-4131.** Regla en README, "Regla: permisos". *New lab order / prescription / referral* se apaga sin el grant
de crear; el ⋮ de las tres tablas pide los permisos al abrir (spinner) y, sin `update`, deja *Edit* y apaga el resto con
*You do not have permission to request this referral.* (y así cada acción). En la ficha, sin permiso: *Update permission
denied* (o *Access denied* al crear) arriba, Save apagado con el motivo y *Back*. En los exámenes, *Add Procedure* se apaga
sin `create.patientProcedure`. Para verlo: Location → Riverside Care.

## Tablet: cabecera compacta, barra de selección y odontograma con el dedo (2026-12-09)

Sin historia de Jira: es de layout y de toque (pedido de Julián con el video del iPad; tercera tanda de la propuesta,
"seguí con Clinical Mode y el odontograma"). Mismos datos y acciones. Regla general en `figma/README.md` (Responsive ·
Tablet táctil). No se pudo recorrer red.dev: la sesión no tenía `RED_DEV_EMAIL` / `RED_DEV_PASSWORD`.

- **Cabecera en tablet (768–1279):** Exit pasa a un botón de ícono (44px con el dedo, `aria-label` *Exit Clinical
  Mode*); el paciente va en dos líneas (nombre y `34 yrs · Male · 1.68 m · 85 kg`) y CC, TR y el botón del encuentro
  quedan en esa misma fila. Los contadores, en la fila de abajo, con **Allergy primero** (como en la ficha del
  paciente). De tres filas a dos: el examen empieza ~40px más arriba. Desde 1280, sin cambios.
  - La propuesta mostraba Allergy en rojo: **no se hizo**, cambia el color de una pieza que ya existe; espera el ok.
- **Barra de selección** (`ui/barra-seleccion`, pieza nueva aprobada en la propuesta): hasta 1279px, con algo elegido
  aparece al pie una barra con cuántos y cuáles (*2 regions selected · Soft palate, Tongue*; *3 teeth selected · Teeth
  3, 4, 5*; con un grupo, *Upper arch selected · 16 teeth*), Clear y Add Procedure / Add Condition a 44px. Abren los
  mismos drawers. Sin nada elegido no aparece y las acciones de arriba siguen como siempre. La arma `ExamLayout` para
  Extraoral, Intraoral, Dental assessment y Periodontal.
- **Extraoral e Intraoral:** arriba del gráfico, las regiones elegidas como `ui/chip` (la X la saca) o la ayuda *Tap a
  region to select it.*
- **Odontograma, tocar suma:** con el dedo la librería abría una lupa por pieza con Select / Deselect (dos toques por
  diente). Ahora el toque resuelve esa lupa ahí mismo (`BotoneraDientes`, listener de `touchend`): tocar suma la pieza y
  volver a tocarla la saca. El toque largo sigue abriendo el menú de la librería. Con mouse, igual que antes
  (Ctrl/Cmd + clic). La ayuda dice *Tap teeth to select them. Tap again to remove one.* y la de la librería se oculta.
- **Menú Select** (hasta 1279px): arcadas, cuadrantes y Mouth entran en un desplegable con el nombre completo
  (*Q1 · Upper right*…), que antes sólo explicaba un tooltip. Con un grupo elegido, el botón muestra su nombre en azul.
- **Menú View** (hasta 1279px, Dental assessment): los cuatro interruptores de vista de la librería (Occlusal view,
  Wisdom teeth, Bone, Pulp; el nombre es el `title` de la librería sin "visibility") pasan a un menú con tilde. El
  quinto ícono era *Clear selection*, que ya está en la botonera. **Pendiente:** confirmar esos nombres contra red.dev.
- El grupo elegido en la botonera pasó de estado local a un store (`seleccionChart`: `useGrupoChart`,
  `useAreaElegida`), para que la barra y la botonera digan lo mismo.
- Con el dedo, los segmentos de la botonera miden 40px y los chips 32 (la X, 24).

## Tablet: mismas reglas en la cabecera, el Overview y todos los exámenes (2026-12-10)

Pedido de Julián mirando el iPad (820 px): "el header está como partido", el botón de tabla del Overview "debe estar
arriba de los treatments", ROS "lo veo mal", Extraoral "lo veo chico y no alineado a como mostrás el intraoral", y "las
mismas reglas para todos: botones arriba, mismo tamaño, tablas que se comporten igual, Treatment igual". Es posición,
alineación y consistencia: sale del design system, sin comparativo de red.dev. Escritorio (1280 en adelante) no cambia.

1. **Cabecera en dos filas con cada cosa en su fila** (hasta 1419 px, donde la barra ya se partía): arriba, salir + datos
   del paciente y, a la derecha, el botón del encuentro; abajo, los contadores (Allergy, Medications, Conditions,
   Referrals) y, a la derecha, CC y TR. Antes CC y TR iban arriba, pegados al botón, y la fila de contadores quedaba
   coja. Desde 1420 sigue en una sola fila.
2. **Overview apilado (debajo de 1024): View Problem List primero**, arriba de Treatment plan, como en los exámenes; y
   hasta 1279 el botón lleva su texto (antes era sólo el ícono, suelto entre Treatment plan y el chart). En escritorio
   sigue el ícono solo.
3. **Extraoral en grilla de 2 × 2** hasta 1279, con el gráfico limitado a 560 px: cada cabeza mide como el dibujo de
   Intraoral (antes las cuatro iban en una fila de ~130 px de alto). Corrección de Julián el mismo día: "que las imágenes
   queden una abajo de la otra perfectamente y un poco separadas". Cada vista es su propio `RegionDiagram` (mismo PNG,
   otro `viewBox`; `VISTAS`), en dos columnas proporcionales al dibujo (660 : 1172): los perfiles en la primera y frente
   y nuca en la segunda, que miden lo mismo de a pares, así cada vista cae justo debajo de la otra; 32 px entre columnas
   y 40 px entre filas. Por eso la segunda fila va perfil izquierdo + nuca (en la fila única de escritorio el orden sigue
   siendo perfil, frente, nuca, perfil). Regiones y colores, los mismos; cada forma va sólo en su vista y una región que
   está en dos vistas (Left posterior head) se marca en ambas.
4. **ROS y Physical:** Description crece con el texto (`field-sizing: content`) y debajo de 1024 arranca en dos
   renglones: antes el texto guardado y el placeholder se cortaban a la mitad. Negative / Positive (`CHIP_OPCION`, también
   las respuestas de Treatment) pasan a 36 px con el dedo. **Save a la derecha y `md`**, como el pie de Periodontal (era
   `lg` y centrado).
5. **Botones de acción arriba y todos `md`** (40 px con el dedo): Add Exam de Radiographic (era `lg`) y New treatment
   group / New alternative case / Move to de Treatment plan (eran `lg` por defecto). Con el dedo, Filter (`ui/filter-menu`),
   el buscador (`ui/search-input`) y el selector de fechas (`ui/date-nav`) miden lo mismo que el botón de al lado.
6. **La tabla de procedimientos de Treatment plan se comporta como `ui/data-table`:** si no entra, Actions queda fija a
   la derecha con su línea y el resto se desliza por debajo. Antes Status y Actions quedaban cortados en el borde.

Sin cambios: Vitals, Intraoral, Dental assessment, Periodontal, Treatment, Patient summary, Lab order, Prescription y
Referral ya seguían estas reglas (acciones arriba, tabla con Actions fija).

**A validar con odontólogos:** si en Extraoral horizontal (1180 px) prefieren las cuatro vistas en una fila aunque queden
más chicas.

## Selección en los exámenes: una sola barra, arriba, en todos los anchos (2026-12-10)

Pedido de Julián sobre la tanda de tablet: "en modo tablet me gusta cómo pusiste el tema de la selección, lo sumaría a la
parte de desktop, pero armaría nuevo diseño de eso; sacaría la barra de tarea que aparece abajo cuando selecciona una
location porque puede tender a confundir, dejemos sólo la de arriba". Es de layout: sale del design system, sin
comparativo de red.dev. Reemplaza la *Barra de selección* al pie del 2026-12-09.

1. **Se va la barra flotante del pie** (hasta 1279 px repetía Add Procedure / Add Condition con otro tamaño y en otro
   lugar). Las acciones quedan sólo en la barra del examen, arriba, que ya queda fija al scrollear.
2. **Extraoral e Intraoral: `ui/barra-seleccion` pasa a ser una bandeja arriba del gráfico, en todos los anchos**
   (antes los chips sueltos se veían sólo hasta 1279 px). Blanca, con línea y sombra como los controles de la botonera
   de dientes: *2 regions selected*, las regiones como `ui/chip` (la ✕ saca una) y **Clear** a la derecha (`ui/button`
   ghost `sm`). Sin nada elegido, la misma bandeja con la ayuda *Click a region to select it.* (*Tap* con el dedo), así
   el gráfico no salta al elegir. 40 px de alto, 48 con el dedo.
3. **Dental assessment y Periodontal:** la botonera ya está arriba y trae Clear. La línea de ayuda de la botonera pasa a
   decir lo elegido cuando hay algo (*2 teeth selected · Teeth 3, 4*; con un grupo, *Upper arch selected · 16 teeth*),
   que era lo único que la barra del pie agregaba; sin nada elegido, la ayuda de siempre. Sin cambio de alto.
4. `ExamLayout` ya no recibe `elegido` ni arma la barra; `limpiarArea` se fue de `seleccionChart`.

**A validar con odontólogos:** si en Dental assessment hace falta ver las piezas elegidas como chips, igual que las
regiones, o alcanza con la línea de texto y el resaltado del chart.

## Tablet: menos scroll en Clinical Mode (2026-12-11)

Pedido de Julián mirando el iPad: "haría que las cards estén una al lado de la otra, dos por fila, así no hacemos tanto
scroll"; "la parte de treatment plan buscaría la manera de que se esconda… más integrado, sin perder funcionalidad";
"lab order, prescription, que la data no quede abajo sino alineada al texto, como hiciste en referral"; "el overview, las
cards una al lado de la otra". Es de layout: sale del design system, sin comparativo de red.dev. Desde 1024 (el panel de
Findings y la lista de planes ya van al costado) nada cambia, salvo el punto 4, que llega hasta 1279.

1. **Findings de los exámenes, de a dos por fila** (640 a 1023, donde el panel va debajo del gráfico). Intraoral pasó de
   ~3900 a ~2450 px de alto. Review exam sigue en una columna. El visor de Radiographic arma su propio panel
   (`RadiographyViewer`) y había quedado afuera: sumado el mismo día a pedido de Julián.
2. **Overview: las cards de Treatment plan de a dos** (640 a 1023) y la caja baja a 340 px: se ve una fila entera y el
   asomo de la siguiente, con el scroll adentro. El Dental chart sube ~300 px.
3. **Treatment plan: la lista de planes se pliega** (debajo de 1024). Queda una barra con lo elegido (*Unassigned items ·
   Unassigned · 15 procedures*, o el caso con su estado) y, a la derecha, *Treatment plans · 11* con el chevron. Tocarla
   abre la lista de siempre (buscador, Collapse / Expand all, fechas, el ⋮ de cada caso); elegir un caso o Unassigned la
   vuelve a plegar. La tabla de procedimientos queda a la vista sin scrollear (la página pasó de ~1630 a 1180 px).
4. **Lab order y Prescription: los datos en la fila del título**, como Referral (desde 800 px; antes caían debajo, a la
   derecha). `EncabezadoFicha` con `campo` no parte la fila: hasta 1279 achica separaciones, el campo de fecha mide 144 px
   y el botón PDF muestra sólo el ícono (`BotonDocumento compacto`, con `title` y el texto para lector de pantalla). Si un
   nombre no entra, se corta el valor con puntos suspensivos (el `title` lo muestra entero). Referral, sin cambios.

**A validar con odontólogos:** si la lista de planes plegada se encuentra sin ayuda, y si en Prescription alcanza el
ícono del PDF sin el texto.

## Tablet: recorrido con el dedo (2026-12-11)

Recorrido de tablet con Julián, a 820 y 1180 con toque, las quince pestañas. Sin historia de Jira: es de layout y de
toque. Regla general en `figma/README.md` (*Tablet táctil*). Con mouse nada cambia, salvo los puntos 3 y 4.

1. **Periodontal: el dibujo ya no carga valores con el dedo.** Arrastrar sobre el gráfico carga *PD* de un trazo
   (`PerioPdArrastre`); con el dedo, tocar o deslizar el dibujo para ver más piezas escribía una profundidad sin querer
   (medido: un toque dejó un 6 y un deslizamiento un 1). Ahora el arrastre es sólo del mouse; con el dedo o el lápiz el
   dibujo desliza la grilla y los valores se cargan tocando la celda (el foco sigue saltando solo al sitio siguiente).
2. **Periodontal: celdas para el dedo** (`@media (pointer: coarse)` en `odontogram-theme.css`). Las de sondaje pasan de
   15 × 23 a 28 × 32 px, las casillas de BOP de 12 a 22, las de placa de 13 a 22, furcación de 17 a 26 y la ⓘ de cada
   fila suma área de toque. Para eso cada arcada mide 1500 px: se ven unas seis piezas y el resto se desliza de costado
   con el rótulo de la fila fijo. En horizontal la grilla quedaba además en una caja de ~280 px con scroll propio: con el
   dedo scrollea la página, como en vertical (`PeriodontalExam`). Julián lo confirmó el mismo día ("Celdas grandes").
   **A validar con odontólogos:** si prefieren ver las 16 piezas juntas aunque las celdas queden chicas.
3. **Overview: el chart entra en el iPad horizontal.** A 1180 la pieza 16 quedaba cortada (708 px de caja, 752 de
   chart) y, ampliado a 820, se cortaban la 14, 15 y 16 (pedía 900 px). El mínimo del chart pasa a 676 px en los dos
   estados; ampliado sigue llegando a 1100. **Pendiente:** entre 1024 y 1179 px (iPad de 9,7" y 10,2" en horizontal) el
   chart sigue cortado al lado de Treatment plan; la salida es apilar hasta 1180, como debajo de 1024.
4. **Problem list flotante: fechas enteras.** A 820 las fechas salían como *08/20/20…*: el panel entra con una escala y
   las columnas se medían un 4 % más chicas (`lib/columnasParejas`, vale para toda tabla dentro de un panel animado).
5. **Áreas de toque** (36 px o más, sin mover nada): CC y TR, el desplegable de *Start encounter*, *All treatment*,
   *Expand chart*, los − / + de Vitals, *Mark Category as Negative* y *Negative All Categories*, la flecha y la casilla
   de las filas de Treatment plan, el *+N* de procedimientos de Patient summary y el de medicaciones de Prescription
   (`ChipMas`), y la flecha de detalle de `ui/data-table`.

Funciona con el dedo sin cambios: la cabecera (contadores, CC, TR, *Start / Complete encounter*), las tres pestañas y la
tira de exámenes (se desliza), Problem list, *Show details*, Vitals, ROS y Physical, las regiones de Extraoral e
Intraoral, el odontograma (tocar suma, tocar de nuevo saca; menús *Select* y *View*), Add Procedure / Add Condition, el
visor de Radiographic, la barra plegada de Treatment plan, las filas que se despliegan y los ⋮.

Queda como está: las tablas de Treatment plan (Fee y Status), Patient summary (de Provider en adelante) y Lab order,
Prescription y Referral (Expiration date y PDF) se deslizan de costado con Actions fija, que es la regla del 2026-12-10.
Sin probar: reordenar procedimientos entre visitas arrastrando (HTML5 `draggable`, pide un iPad real) y el selector de
piezas de *New lab order*, cuyas piezas miden unos 20 px.


## Treatment plan: la lista plegada es una tira de casos (2026-12-11)

Pedido de Julián el mismo día ("el treatment en el clinical mode quedó mal y poco intuitivo, arreglalo"). Reemplaza el
punto 3 de *Tablet: menos scroll*: la barra con lo elegido y *Treatment plans · 11* no decía que ahí se cambiaba de
caso, y cambiar eran tres toques (abrir, buscar la fecha, elegir).

- Plegada, la lista es **una tira con todos los casos** (`PanelLista` plegado, `settings/ListaEditor`; regla en el
  README, *Tablet táctil*): *Unassigned items* primero y después cada caso con su marcador y su estado, agrupados por
  la fecha, que va como rótulo entre ellos. Se desliza de costado, el elegido queda centrado y resaltado, y un toque
  cambia de caso sin abrir nada.
- El botón *List*, a la izquierda, abre la lista de siempre (buscador, Collapse / Expand all, fechas con su decisión,
  el ⋮ de cada caso). Debajo de 1024 elegir un caso la vuelve a plegar.
- **Desde 1024 también se puede plegar** (botón al lado del buscador): la tabla de procedimientos pasa de 728 a
  1084 px a 1180 y la columna Fee deja de cortarse. Arranca abierta; lo elegido se recuerda mientras dure la sesión.
- En la tira no van la decisión de la fecha (*Accepted*, *Pending decision*), la cantidad de procedimientos ni el ⋮:
  están en la lista abierta.

**A validar con odontólogos:** si con muchos casos (11 en el mock) la tira alcanza o terminan abriendo siempre la lista.

## Treatment: Workflows arriba, en una tira (2026-12-11)

Pedido de Julián ("el treatment en el clinical mode quedó mal y poco intuitivo, arreglalo"). Debajo de 1024 la columna
de la derecha (Workflows, Progress, Treatment plans) caía debajo del formulario: con Triage abierto, la lista de
workflows quedaba a ~1500 px y no había forma de saber que existían otros ni de cambiar sin bajar hasta el fondo.

- Debajo de 1024, **Workflows va arriba del formulario, plegado en una tira** (`TiraLista` + `ChipLista` de
  `settings/ListaEditor`, la misma de Treatment plan): un chip por workflow con su estado (*Not started*, *In
  progress*, *Completed*, los de Progress). El elegido queda resaltado; tocar otro cambia el formulario.
- *List* abre el panel de siempre en ese lugar (Filter, la categoría, la fecha y el ⋮ de cada workflow); elegir uno, o
  el botón al lado de Filter, lo vuelve a plegar.
- La tira muestra siempre los seis: el filtro sólo vale para la lista abierta, donde se ve aplicado.
- Progress y Treatment plans siguen debajo del formulario. Desde 1024 no cambia nada.

## Celular: Clinical Mode pensado para el teléfono (2026-12-11)

Pedido de Julián con un video del iPhone en Treatment plan ("se ve todo mal; buscaría hacer algo como estamos
haciendo en patient portal, un diseño pensado para celular"). Es de layout: sale del design system y de los patrones
que ya aprobó en el portal (`patient-portal/design-reference/celular-propuesta.md`: barra de abajo, hojas desde
abajo, sin tablas que se deslizan). Sin historia de Jira. Vale por debajo de 768 px; tablet y escritorio no cambian.

Medido a 390 × 844 antes del cambio: la cabecera ocupaba 383 px (el contenido arrancaba al 45 % de la pantalla); la
tira de exámenes o registros compartía la fila con Overview / Exams / Records y se veía una sola pestaña, cortada; la
lista de Medications tapaba el contenido y la de Referrals se montaba sobre los otros contadores; la tabla de
procedimientos pedía 860 px en 358 y dejaba Procedure, Fee y Status fuera de la vista.

1. **Cabecera compacta.** Una fila con la flecha de salir (ícono), el nombre (hasta dos líneas) y el botón del
   encuentro; debajo, las constantes en un renglón con CC y TR a la derecha; y los contadores (Allergy primero, como en
   tablet) en una tira que se desliza. El contenido arranca a 248 px (antes 383).
2. **Overview / Exams / Records, en una barra fija al pie** (`ClinicalToolbar`), al alcance del pulgar: ícono, nombre y
   la activa en negrita con un punto, como la del portal. Arriba queda sólo la tira de exámenes o registros, a todo el
   ancho y **pegada arriba al bajar** (en Periodontal la página mide 5200 px y había que volver al principio para
   cambiar de examen). Los avisos (`ui/toaster`) suben por encima de la barra.
3. **Lo que colgaba de un botón sube desde abajo como hoja** (`HOJA_CELULAR` + `ui/agarre-hoja`): Allergy, Medications,
   Conditions, Referrals, CC y TR. Con título, fondo oscurecido y manija; se cierra arrastrando para abajo, tocando
   afuera o con Escape.
4. **Treatment plan: un procedimiento, una card** (`TablaProcedimientos`). Nombre y código arriba (dos líneas si hace
   falta), Tooth, Surface, Location, Provider, Created date y Fee de a tres con su rótulo, y abajo el estado, el
   consentimiento, el ⋮ y los íconos de la fila. Mismos datos y mismas acciones que la tabla; la casilla, *Select all* y
   el detalle que se despliega siguen igual. Sin la manija de arrastre: con el dedo no arrastra, y mover a otra visita
   está en *Move to*.
5. **Encabezado del caso** (`EncabezadoFicha datosAbajo`): favorito, ⋮ y plegar en la fila del título; *New alternative
   case* y *Move to* en su fila, de a dos y del mismo ancho; los datos de a tres y la categoría debajo, sin la sangría
   que le quedaba al bajar de renglón.

**Queda para la próxima vuelta (propuesta, sin hacer):** las tablas de `ui/data-table` en el celular (Patient summary,
Lab order, Prescription, Referral y las del resto de la app) siguen deslizándose de costado con la columna Actions
fija; la salida es la misma card por fila, resuelta una vez en `DataTable`. Y el resto de la app fuera de Clinical
Mode (Dashboard, Patients, la ficha, Scheduling) no se tocó.

**A validar con odontólogos:** si en el teléfono usan Clinical Mode para cargar o sólo para consultar; de eso depende
cuánto conviene simplificar los exámenes (odontograma, periodontal) en este ancho.

## Celular: detalles afinados (2026-12-12)

Segunda pasada tras el "me gusta" de Julián (README, *Celular*):

- La barra del pie es la pieza compartida `ui/barra-inferior`.
- **Condiciones de los exámenes** (`CondicionesExam`: ROS, Physical, Intraoral…): cada condición apilada (nombre,
  Negative / Positive y la descripción a todo el ancho), sin encabezado ni scroll de costado.
- **Radiographic:** el buscador comparte el renglón con *Add Exam* sin cortarse.
- Patient summary, Lab order, Prescription y Referral salen como cards por fila (vienen de `ui/data-table`).
- Menús, drawers y confirmaciones abren como hoja desde abajo.

## Accesibilidad en tablet y celular (2026-12-12)

Auditoría de toda la app en tablet y celular (`accesibilidad.md`, 21 a 24). En Clinical Mode:

- **Odontograma:** su `<main>` propio pasa a `role="presentation"`, como el de la grilla periodontal.
- **Radiographic:** la tira de placas es un grupo de botones (`aria-pressed`), no un `listbox`. En pantallas táctiles
  el tacho de cada placa queda a la vista: sólo aparecía con el mouse encima y con el dedo no se podía borrar.
- **Add Procedure / Add Condition:** los cuadrados de alcance (tooth, surface, quadrant, arch) medían 23 px; con el
  dedo su área es de 31 px.
- **Barra clínica:** al abrir Chief Complaint, Triage, Allergy, Medications, Conditions o Referrals el foco entra al
  panel y al cerrar vuelve al botón. Las respuestas de Chief Complaint, que tienen scroll, se alcanzan con Tab.
- **Patient summary** (celular): la tira de *Select all* queda fuera de la lista.
- **Treatment › Workflows:** el botón de cada paso ocupa todo el alto de la fila (36 px; medía 20) y muestra el foco.

## Celular: orden visual (2026-12-12)

Recorrido de Julián en su iPhone, con capturas. Detalle transversal en `figma/README.md`, *Orden visual*.

- **Treatment plan, Unassigned:** el título se encimaba con *New treatment group*. Ahora *Move to* queda en el renglón
  del título y los dos *New…* debajo, de a dos y del mismo ancho. El orden del DOM no cambia.
- **Encabezado de Lab order, Prescription y Referral** (`EncabezadoFicha`): el PDF y el ⋮ suben al renglón del título;
  debajo, quién y cuándo de a dos (rótulo gris arriba, valor abajo, sin línea divisoria) y el vencimiento a todo el
  ancho. Antes cada parte caía en un renglón propio y con otra alineación.
- **Patient summary:** Exams, Ref, Lab y Prescription en un renglón (columnas de ícono, de a cuatro).
- **Buscadores** (procedimientos, medicación, laboratorio): suben como hoja (`ui/hoja-busqueda`).


## Voice mode para el TV (2026-12-12)

**Jira:** no hay historia (buscado en `CON` el 2026-12-12); avisado a Julián. red.dev no tiene nada equivalente, así
que no hubo comparativo. Es un **prototipo navegable**: la voz está simulada, no hay reconocimiento real.

**Para qué:** el odontólogo atiende con las manos ocupadas y el examen en un TV. Con la voz recorre los findings,
cambia su estado y carga uno nuevo, en Radiographic, Extraoral e Intraoral. Julián eligió la propuesta A (controles
chicos flotando sobre la imagen, tipografía chica) entre tres del tablero de diseño.

**Dónde está:** `src/components/clinical/voz/` (`comandos.ts` interpreta, `useVoz.ts` aplica sobre los findings de la
app, `ModoVoz.tsx` es la pantalla, `BotonVoz.tsx` la entrada). Se abre con el botón *Voice mode* de cada uno de los
tres exámenes (desde tablet; en celular no aparece) o con `?voice=radiographic|intraoral|extraoral`. Sale con
"Exit voice mode", el botón de arriba a la derecha o Escape, y queda en el examen que se estaba viendo.

**Decisiones:**

1. **Pantalla de 1920×1080 escalada al visor.** Todo se mide para un TV visto a distancia y se achica entero en
   pantallas menores. Escala nueva, sólo de este modo: textos de 16 a 28 px, puntos de 40 px. No está en el design
   system; queda propuesta hasta que Julián la apruebe (los colores, sombras y radios sí son los tokens de siempre).
2. ~~Fondo negro sólo en Radiographic~~: desde el 2026-12-13 los tres van sobre el lienzo punteado (ver
   *Radiographic a pantalla completa*).
3. **Escucha siempre, sin frase de activación** (pedido de Julián, 2026-12-12: "que hable y sea automático"). Entrar
   al modo ya es prender el micrófono. "Stop listening" lo pausa y "Start listening" lo reanuda; pausado no hace
   nada más. Micrófono cercano: el modo no cambia de pantalla según quién hable.
4. **Comandos en inglés**, como los textos de la app. Cada respuesta muestra qué se puede decir ahora.
5. **Lo que se toca es lo de la app:** los findings son los del examen (`useFindingsPaciente`), no una copia. Lo
   guardado por voz aparece en el examen al salir y viceversa.
6. **Las reglas son las de la app:** sin encuentro activo no se agrega ni se cambia nada (mismo texto que el examen);
   los estados que se pueden decir son las acciones manuales de `accionesCondicion`; el área y la condición de una
   placa se validan con `motivoArea`; en un gráfico hace falta elegir una región antes (mismo texto).
7. **Marcar un punto sin mouse:** "Add finding" abre una grilla de 8×5 ("F four") y después una de 3×3 dentro del
   cuadro ("Five"). New Condition sigue los pasos del drawer (Area · Condition · Descriptors) en una tira.
8. **Si hay varias condiciones posibles**, se numeran (hasta cuatro) y se elige con el número.
9. **Los cambios de estado no piden confirmación**; se deshacen con "Undo", que dice qué deshizo. Lo que no es
   una orden se deja pasar sin aviso (en la consulta se habla con el paciente); sólo avisa cuando el modo hizo una
   pregunta (área, condición, cuadro) y la respuesta no sirve.
10. **Regiones con número:** en los gráficos cada región lleva su número y se elige por nombre o por número.

**Comandos:** Stop listening · Start listening · Exit voice mode · Help · Undo · Cancel · Radiographic / Intraoral /
Extraoral. En la placa: Go to finding N · Next / Previous finding · Next / Previous image · Image N · Zoom in / out ·
Fit · Add finding · Mark as treated · Monitor · Refer · Reactivate (y el resto de las acciones manuales). En los
gráficos: Select / Deselect <región o número> · Clear · Add condition · Show / Hide findings. Al cargar: el área
("Tooth 19", "Lower left", "Maxillary sinus"), la condición, los descriptores ("Red", "Bleeding absent") y Save.

**Anomalías y pendientes:**

1. El prototipo decía "Change status to in treatment"; en la app ese estado no se pone a mano (sale de aceptar un
   Treatment Case, CON-2835). La demo usa "Mark as treated" y, si se pide In treatment, responde que no se puede.
2. Usa el primer estudio de ejemplo: una placa subida en la sesión no se ve en este modo.
3. No registra al profesional como colaborador del estudio, como sí hace el visor.
4. Los procedimientos no se cargan por voz ("Procedures can’t be added by voice yet.") y borrar tampoco.
5. ~~La barra de abajo (*Simulated voice*)~~: se sacó el 2026-12-13 (ver *Voice mode: micrófono real*).
6. En un celular en vertical la pantalla queda muy chica: el modo es para TV, tablet o el teléfono acostado.

**A validar con odontólogos:** si al escuchar siempre alguna frase de la charla con el paciente dispara una orden
sin querer (las órdenes son frases exactas; un número suelto en un gráfico elige esa región); si la grilla en
dos pasos alcanza para marcar con precisión; si los tamaños se leen a la distancia real del sillón al TV; y si
cambiar un estado sin confirmación (con Undo) da confianza.

## Voice mode en todos los exámenes (2026-12-13)

**Jira:** sigue sin historia. Pedido de Julián (2026-12-13): "sería para todos los exámenes". Se suma a Radiographic,
Extraoral e Intraoral lo que faltaba: **Vitals, ROS, Physical, Dental assessment y Periodontal**. Mismo esquema (A),
misma voz simulada.

**Dónde está:** cada examen nuevo es un *módulo* (`voz/modulos.ts`: su estado, qué hace cada orden, qué sugerir) con
su pantalla al lado: `vozVitals.tsx`, `vozCondiciones.tsx` (ROS y Physical), `vozDental.tsx`, `vozPerio.tsx`.
`voz/piezas.tsx` tiene lo que comparten las pantallas. El botón *Voice mode* está en los ocho exámenes y
`?voice=` acepta los ocho (`vitals`, `ros`, `physical`, `extraoral`, `intraoral`, `dental`, `perio`, `radiographic`).
Se pasa de uno a otro diciendo su nombre.

**Decisiones:**

1. **Cada pantalla es el examen, no una versión nueva:** las cards de Vitals con su medidor y su categoría; las
   categorías y condiciones de ROS/Physical con su resultado; el Dental chart y el chart periodontal de la librería.
2. **Las reglas de cada Save son las del examen.** Vitals valida con los rangos de `data/vitales` (mismos textos de
   error), pide al menos una medición y se guarda sin encuentro. ROS/Physical dejan lo dicho *pendiente* (marcado en
   la lista y contado arriba) hasta "Save", que pide encuentro y algo cambiado; una categoría entera o todas sólo en
   Negative (CON-2305); una descripción sin resultado marca Positive. Dental y Periodontal: New Condition pide
   encuentro y valida la condición contra el área y las piezas ausentes (`motivoCondicion`).
3. **Vitals se dicta con el nombre de la medición:** "Blood pressure 128 over 84", "Temperature 98.6", "Weight 182
   pounds", "Height 5 feet 9". La respuesta repite el valor con su categoría; la card recién dictada queda marcada.
4. **ROS/Physical:** "Chest pain positive", "No palpitations", "Musculoskeletal negative", "All negative", "Note …"
   (va a la última condición nombrada). Un nombre que no es una condición se deja pasar, como cualquier charla.
5. **Dental assessment:** "Tooth 19", "Add tooth 20", "Teeth 3 to 6", "Upper arch", "Upper right" / "Quadrant 1",
   "Mouth", "Next tooth", "Clear"; después "Add condition", la condición, descriptores y "Save".
6. **Periodontal:** "New exam" abre el borrador (Save / Cancel, como en el examen). Se dice la pieza y después tres
   profundidades por cara, **en el orden en que el chart las dibuja**; pasa sola de vestibular a palatino/lingual y a
   la pieza que sigue. "Bleeding" (o "Bleeding 1 and 3") y "Mobility 2" van a la cara recién dictada. Al lado del
   chart, la pieza actual en grande y el Summary del examen. Salir con el borrador abierto lo descarta.
7. **El chart no se toca en este modo** (`inert`): lo elegido se dice. La barra y la cabecera de la librería (vistas,
   resaltados) no se muestran.
8. **"Undo"** deshace lo último dicho en cualquiera de los exámenes (una medición, un resultado, un guardado). Al
   guardar o cambiar de examen periodontal ya no hay nada que deshacer.

**Comandos nuevos:** Vitals · ROS · Physical · Dental assessment · Periodontal (y sus atajos "dental", "perio").
Vitals: Blood pressure A over B · Heart rate / Pulse N · Respiration N · Temperature N · SpO2 / Oxygen N · Weight N
pounds|kilos · Height A feet B | N centimeters · Note … · Clear · Save. ROS/Physical: <condición> positive|negative ·
No <condición> · <categoría> negative · All negative · Note … · Clear · Save. Dental: lo del punto 5. Periodontal:
New exam · Save · Cancel · Previous / Next / Latest exam · Maxillary / Mandibular · Tooth N · Next / Previous tooth ·
Buccal / Palatal / Lingual · tres números · Bleeding [sitios] · No bleeding · Mobility N · Add condition.

**Anomalías y pendientes:**

1. La librería del odontograma no admite dos montadas: **con el modo voz abierto el examen de atrás no se dibuja**
   (`ClinicalMode`). Lo tipeado sin guardar en ese examen (valores de Vitals, respuestas de ROS, un borrador
   periodontal) se pierde al entrar al modo.
2. Los findings de Vitals no existen (son registros de *Vital measures*); en ROS/Physical la lista ya es la
   pantalla. "Show findings" queda en Extraoral, Intraoral, Dental assessment y Periodontal.
3. Periodontal por voz carga profundidad, sangrado y movilidad. Margen gingival, furca, placa, KG y GT no se dictan
   todavía. El chart entero entra en la pantalla pero queda chico: lo que se lee a distancia es la pieza actual.
4. En Dental assessment no se eligen superficies por voz (la condición se guarda a nivel pieza o grupo) y no se
   cambia el estado de un finding existente; tampoco se cargan procedimientos.
5. La prueba `notifications.e2e.ts` ("Today acota la lista…") falla si se corre apenas pasada la medianoche: los
   datos de ejemplo se arman con la hora. No es de esta tanda.

**A validar con odontólogos:** el orden en que dictan las profundidades (acá, el del chart; hay quien dicta
distal → mesial según el cuadrante); si prefieren avanzar solos de cara y de pieza o decirlo cada vez; si en ROS
alcanza con decir la condición o hace falta recorrerlas por categoría ("Next category"); y si en Periodontal conviene
ver el chart entero o sólo la cara que se está dictando, más grande.

## Voice mode: micrófono real, sin barra de prueba (2026-12-13)

**Pedido de Julián (2026-12-13):** "El start encounter y toda la barra de abajo no va porque sería hablado por voz."

1. **Se sacó la barra *Simulated voice*** (campo para tipear, Say, Start encounter y el guion "Next"). En la pantalla
   no queda ningún control de demo.
2. **Escucha de verdad:** `voz/useMicrofono.ts` usa el reconocimiento del navegador (Web Speech API, `en-US`,
   continuo). Lo que va oyendo se ve en vivo en el dock; cada frase entera se ejecuta. El navegador pide permiso de
   micrófono la primera vez; si corta por silencio, se vuelve a prender solo.
3. **Lo que no es una orden no queda escrito:** se ve mientras se habla y, si no era una orden, el dock vuelve a
   "Listening…". Pausado, ni siquiera se muestra.
4. **"Start encounter" (y "Resume encounter") se dicen.** Responde con el aviso del botón de la cabecera ("The
   encounter has been updated to In progress."). Cuando una orden falla por falta de encuentro, la primera sugerencia
   es "Start encounter". Vale de corrido: "Start encounter. Save".
5. **Sin micrófono:** el dock dice "Microphone blocked · allow it in the browser" (permiso negado) o "Voice
   recognition isn’t available in this browser" (Firefox, o sin red). No hay forma alternativa de operar el modo.
6. **Pruebas automáticas:** `?typed` suma un campo para escribir lo dicho (sólo así; lo usan los e2e).

**Anomalías y pendientes:**

1. El reconocimiento es el dictado genérico del navegador, sin vocabulario dental: nombres largos de condiciones o
   "SpO2" pueden salir mal transcriptos. Acepta "128/84", "98.6°" y "323" por "three two three".
2. **Privacidad:** en Chrome el audio se manda a los servidores de Google para transcribirlo (en Safari, a Apple).
   Sirve para el prototipo con datos de ejemplo; con pacientes reales hace falta un servicio de voz con acuerdo de
   datos de salud. A decidir con el equipo antes de llevarlo a producción.
3. Web Speech funciona en Chrome, Edge y Safari; no en Firefox. Hay que confirmar el navegador del TV.

**A validar con odontólogos:** qué tan bien toma las órdenes con ruido de consultorio (turbina, aspiración) y con
barbijo; y si molesta ver en el TV, mientras se habla, lo que se le dice al paciente.

## Voice mode: sólo en Extraoral, Intraoral y Radiographic (2026-12-13)

**Decisión de Julián (2026-12-13), al publicar:** "pondría solo en extra oral, intra oral, radiographic". El modo voz
se publica en esos tres. Vitals, ROS, Physical, Dental assessment y Periodontal **quedan armados y apagados**: no
muestran el botón, `?voice=` no los abre y nombrarlos por voz no cambia de examen.

- La lista está en `EXAMENES_VOZ` (`voz/comandos.ts`); para prender otro se lo suma ahí. Lo de las secciones de
  arriba sobre esos cinco exámenes describe lo que está armado, no lo que se ve hoy.
- Con sólo estos tres, el examen de atrás se sigue dibujando mientras el modo está abierto (`VOZ_CON_ODONTOGRAMA`):
  no se pierde lo tipeado sin guardar.
- El micrófono real, "Start encounter" por voz y la pantalla sin barra de prueba sí se publican.

## Voice mode: Radiographic a pantalla completa, sin fondo negro (2026-12-13)

**Pedido de Julián (2026-12-13):** "en el radiographic no pongas fondo negro, que quede fondo blanco con puntos como
los otros […] la idea es que en el radiographic la imagen en una tele ocupe toda la pantalla".

1. **Mismo fondo que los otros exámenes:** el lienzo blanco punteado (`LIENZO_CHART`). Sólo se ve donde la placa no
   llega.
2. **La placa ocupa toda la pantalla:** se ajusta al alto o al ancho completos, lo que tope primero, **entera y sin
   recortar** (una placa recortada esconde anatomía). Ya no reserva lugar para el dock ni para la lista: los
   controles flotan encima.
3. **Al marcar un punto ("Add finding")** la placa se achica hasta quedar por arriba del dock, para que la grilla se
   vea completa; al terminar vuelve a pantalla completa.

**Anomalías y pendientes:**

1. La placa de ejemplo es 760×558 (más cuadrada que un TV 16:9): llena el alto y deja una franja punteada a cada
   lado. Una panorámica real (≈2:1) llena el ancho y deja franjas arriba y abajo.
2. El dock y la lista tapan parte de la placa: un finding en esa zona (el 7 del ejemplo) queda detrás hasta que se
   lo nombra, que es cuando la placa se acerca y lo centra.

**A validar con odontólogos:** si prefieren la placa entera (como está) o llenando toda la pantalla aunque se
recorte un borde; y si el dock sobre la parte baja de la placa molesta para leer la zona mandibular.

## Voice mode: armado con las piezas de la app (2026-12-13)

**Pedido de Julián (2026-12-13):** "los componentes deben ser los que usamos en toda la app; fijate que todo esté
alineado, el rounded, todo".

El modo voz tenía piezas dibujadas a mano y con medidas propias (paneles con radio de 14 px, chips, pines, una ficha
del finding). Ahora **cada control es la pieza de la app, sin cambios, vista al 150 %** (`ESCALA_TV`, con `zoom`) para
que se lea desde lejos: los radios, tipografías y espaciados son los del design system, sólo más grandes.

| En el modo voz | Pieza de la app |
| --- | --- |
| Paneles que flotan (findings, dock, New Condition) | la receta de `ui/popover`: `rounded-lg`, anillo y sombra |
| Barras de una línea (Voice mode · paciente, aviso de findings) | la caja de `BOTON_ICONO`: `rounded-md`, borde y `shadow-xs`, alto de botón |
| Salir | `ui/button` secondary, lg |
| Ficha del finding nombrado | `FindingCard`, la misma del panel Findings, sola: sin panel blanco alrededor (pedido de Julián, 2026-12-13) |
| Puntos sobre la placa y números de la lista | `PinRx` (elegido: el mismo anillo azul del visor) |
| Números de las regiones | la forma del pin (`PIN`, exportada de `RadiographyViewer`) |
| Cuenta de findings | `Globo` ("Findings · 7") |
| Fila elegida de la lista | `TARJETA_SELECCIONADA` |
| Leyenda de regiones y sugerencias ("You can say") | `ui/chip` (azul = región elegida, neutro = el resto) |
| Pasos de New Condition | `Insignia` de `ui/step-indicator` + `ROTULO_DATO` |
| Opciones numeradas | `CHIP_OPCION` |
| La placa | redondeada y con sombra, como en el visor (`rounded-lg`, `shadow-panel`) |

**Alineación:** un solo margen para todo (24 px de la app, 36 en el TV); la lista de findings va debajo del botón de
salir y con su mismo ancho; la ficha, debajo de la barra de arriba y al mismo borde; el dock, centrado.

**Anomalías y pendientes:**

1. **El micrófono del dock es la única pieza sin gemelo en la app** (círculo de color con el estado: azul escucha,
   verde hecho, ámbar aviso). Usa tokens y el alto de un botón; si se aprueba, entra al design system al documentar.
2. Las sugerencias del dock van en una línea: la que no entra, no se muestra (antes se cortaban a 2, 3 o 4 según el
   largo de la respuesta).
3. La leyenda de regiones ya no marca en verde la región que tiene un finding activo: eso se ve en el gráfico.
4. Los cinco exámenes apagados (Vitals, ROS, Physical, Dental assessment, Periodontal) siguen con sus pantallas a
   medida: al prenderlos hay que pasarlos por esta misma tabla.
5. La grilla para marcar un punto (A1…H5 y 1–9) no tiene gemelo: es texto blanco sobre la placa.

## Voice mode: micrófono que no arranca (2026-12-13)

**Aviso de Julián (2026-12-13):** "cuando hablo no reconoce la voz ni nada". El dock quedaba en "Listening…" aunque el
navegador no estuviera escuchando. No se pudo reproducir con voz real desde la sesión; se corrigieron las causas
conocidas y ahora el dock dice por qué no escucha.

1. **Si el reconocimiento no arranca en 4 s, se avisa.** "Microphone is off · allow it when the browser asks", con el
   botón **Turn on microphone** (`ui/button`): algunos navegadores sólo prenden el micrófono desde un toque (pasa al
   entrar por un link con `?voice=`). El botón también aparece con el permiso negado.
2. **iPhone y iPad fuera de Safari** (Chrome, el navegador de una app): el reconocimiento figura pero nunca arranca.
   El dock dice "Voice doesn’t work in this browser · open the page in Safari", también si ahí el navegador devuelve
   un error.
3. **Safari:** escucha de a una frase (`continuous` apagado) y se vuelve a prender sola; con `continuous` junta todo en
   una frase que no cierra.
4. **Frase que el navegador no cierra:** tras 1,5 s sin cambios se da por entera, se ejecuta y el reconocimiento se
   reinicia.
5. **Un aviso por causa:** permiso negado, dictado apagado en el dispositivo (`service-not-allowed`), sin micrófono
   (`audio-capture`), sin servicio de voz (se reintenta) y navegador sin reconocimiento. Textos en `SIN_MIC`
   (`ModoVoz.tsx`); estados en `useMicrofono.ts`.

**Anomalías y pendientes:**

1. **El botón Turn on microphone es el único control que se toca** en el modo, además de salir: es la salida cuando el
   navegador exige un toque.
2. **Probado en el Chrome de Julián (152, Mac) con audio real, el mismo día.** El permiso del micrófono ya estaba
   concedido y el reconocimiento arranca. Con cuatro órdenes grabadas pasadas directo al reconocedor
   (`start(track)` con un `MediaStreamTrackGenerator`, sin parlantes) Chrome devolvió las cuatro y la app las ejecutó:
   "next image", "go to finding three", "zoom in", "previous image". En una corrida Chrome no cerró la primera frase y
   la ejecutó el silencio de 1,5 s (decisión 4). Por los parlantes de la misma Mac llega cortado ("go to find…"): es el
   eco, no sirve como prueba. **Falta la prueba con una persona hablando** (acento, órdenes en castellano: el
   reconocedor está en `en-US`), Safari de iPad y el navegador del TV.
3. Android sin probar: ahí `continuous` repite resultados y sin `continuous` suena un pitido en cada reinicio.
4. Un TV con su navegador propio (Tizen, webOS) no trae reconocimiento de voz ni micrófono: el modo necesita una
   computadora o tablet conectada al TV, o un servicio de voz propio.

## Voice mode: voz con acento, barra de dictado y placas distintas (2026-12-13)

**Avisos de Julián (2026-12-13):** probando en Chrome de la Mac y hablando en inglés, "no funciona bien". Después, con
dos videos del dictado de Gemini y de ChatGPT: la barra con ese estilo, más sencilla y "sin esos atajos rápidos";
mientras escucha, "el stroke del color de la app como pasando por todo el contenedor"; la radiografía "se ve cortada en
los costados" y tiene que ocupar toda la pantalla; y "radiografías nuevas random de todas las cards".

1. **Órdenes dichas con acento.** Reproducido en su Chrome con voces en castellano leyendo las órdenes en inglés: el
   reconocedor (`en-US`) devuelve "next emoji", "swimming" o "go to finding tree" y antes no pasaba nada. Ahora:
   - se piden cuatro versiones de lo oído (`maxAlternatives`) y se prueba cada una (`decir(texto, otras)` en `useVoz.ts`);
     si la primera sólo da un aviso, antes se prueban las otras;
   - `parecida()` (`comandos.ts`) lleva lo oído a la orden a la que se parece, escrita ("next images") o por sonido
     ("next emoji" → "next image", "swimming" → "zoom in", "go to Indian tree" → "go to finding three"): sin vocales,
     `d` y `t` iguales, igual si es corta y con una o dos letras de diferencia si es larga, nunca cambiando las dos
     primeras. En Radiographic también valen "go to finding N" e "image N" del momento. Dictando un finding no se adivina;
   - números mal oídos (`SUENA`): "tree" y "free" son 3, "to" es 2, "for" es 4…; también "finding number 3" y "go to image 2".
2. **Aviso de lo que no se entendió.** Dos a cuatro palabras que no son una orden: "Didn’t catch “…” · say it again"
   (tono de aviso). Más largo se toma como charla y no se muestra, como antes.
3. **Barra de dictado** (reemplaza el dock de dos líneas): una píldora de una línea (`PANEL` con `rounded-full`), con el
   micrófono, lo que se oye o "Listening…", una onda (`Onda`: puntos en reposo, barras mientras llegan palabras) y, a la
   derecha, la respuesta con el color de su tono. **Sin sugerencias** ("You can say" y sus chips ya no se muestran;
   `tips` sigue en `useVoz` por si vuelven). Mientras escucha, un trazo recorre el borde (`Trazo` + `voz-borde`).
   **Trazo en degradé con resplandor** (pedido de Julián, 2026-12-13: "en degradé y con sombra del mismo color que la
   línea", sumando "el color que tiene el Clinical Mode el botón"): la cola arranca en el celeste del botón Clinical
   Mode (`tonal`: `info-line`), pasa por `dash-blue-glow` y termina en `dash-blue` en la punta. Son 30 `rect` SVG con
   `pathLength`, uno dentro del otro, cada uno más corto y más azul (un `stroke` no admite degradé a lo largo del
   recorrido). **Se desvanece en las dos puntas** (pedido de Julián, 2026-12-13: "que no corte tan brusco… más en
   degradé al final y al principio"): cola larga (`COLA`) y frente más corto (`PUNTA`), sin extremo redondeado; una copia más gruesa y desenfocada detrás de la barra hace de sombra del mismo color. Con movimiento
   reducido no hay trazo: queda un anillo `dash-blue` quieto.
4. **Placas distintas, enteras y a 16:9.** Cada placa de ejemplo tiene su imagen (`src/assets/rx/<id>.jpg` y
   `chicas/`): seis panorámicas, dos bitewing, tres periapicales, una cefalométrica y una oclusal. `ASPECTO` pasa de
   760/558 a 16/9: el visor de la app y el modo voz muestran la placa entera, sin recortar los costados, y en un TV
   16:9 el modo voz la muestra a pantalla completa. Los puntos de los findings de ejemplo se reubicaron sobre las
   imágenes nuevas (`ExamLayout.tsx`). Se fue `assets/panoramic.ts` y el filtro por id.

**Anomalías y pendientes:**

1. **El visor se aparta del Figma** (4106:202592, marco 760×558 con la panorámica recortada): ahora es 16:9.
2. **Las imágenes son sintéticas**, generadas con Magnific (cuenta de Julián, 13 imágenes): sirven de ejemplo, no son
   radiografías de pacientes ni tienen valor clínico.
3. **El parecido por sonido puede tomar charla corta por una orden** ("someone" → "zoom in", "the finding" → "add
   finding", "next time" → "next image"). Se eligió porque sin palabra de activación no hay otra forma de tolerar el
   acento con el reconocedor del navegador. A validar con odontólogos hablando durante una consulta real.
4. **El aviso "Didn’t catch"** es texto nuevo en la app y muestra charla corta en la pantalla: espera el ok de Julián.
5. La onda no mide el volumen del micrófono: se mueve cuando llegan palabras del reconocedor. Medirlo pide abrir el
   micrófono por segunda vez, que en iPhone corta el reconocimiento.
6. Sin probar con una persona: las voces de prueba son sintéticas (dos con acento ejecutaron la mayoría de las órdenes,
   una tercera muy distorsionada casi ninguna). Mejor salida a futuro: reconocimiento en el dispositivo con frases
   esperadas (`processLocally` + `phrases`, Chrome 140+ de escritorio; pide bajar un paquete de idioma) o un servicio
   de voz propio.
7. El build de una sola página (Artifact) ahora embebe 3,6 MB de placas.

## Voice mode: ejemplo en estilo píldora (2026-12-13)

**Pedido de Julián (2026-12-13):** con la captura de una barra flotante de un visor 3D (píldora blanca, un círculo
oscuro a la izquierda, un tramo gris adentro): "fijate la barra blanca cómo está diseñada y si hacemos un ejemplo con
ese estilo de todos los componentes". Es un **ejemplo** en la rama `claude/voice-mode-pildoras`; espera su ok.

1. **Tres piezas** (`voz/piezas.tsx`): `PILDORA` (barra blanca `rounded-full`, 44 px, 4 px de aire, sombra), `BOLA`
   (círculo de 36 px a la izquierda) y `TRAMO` (grupo gris `surface-muted` adentro). Lo que tiene más de una línea usa
   `CAJA` (mismo blanco y sombra, radio de 22 px). Sólo tokens que ya existen.
2. **Cabecera:** círculo `ink` con el micrófono, "Voice mode", el paciente y, en un tramo, el examen (en Radiographic,
   con la fecha y "Image 1 of 3").
3. **Salir:** píldora con la ✕ en un círculo gris. **Avisos** ("Findings · N · say…"): píldoras.
4. **Lista de findings:** `CAJA`; cada fila es una píldora con su pin de 28 px y la elegida queda pintada entera.
5. **Finding elegido:** deja de ser la `FindingCard` y pasa a una píldora de una línea (`PildoraFinding`): pin, área,
   condición y, en un tramo, el estado (`Pill`) con la fecha.
6. **New Condition:** una píldora de 56 px con el título en un tramo y los tres pasos al lado. **Opciones numeradas:**
   píldoras con el número en un círculo `ink`.
7. **Barra de dictado:** el micrófono pasa a 44 px y queda a 6 px del borde, como el círculo de la referencia.
8. **Todo un poco más chico** (Julián, 2026-12-13: "haría todo un poco más chico"): `ESCALA_TV` baja de 1,5 a 1,3
   (el texto de 13 px se ve a 17 px en un TV de 1080). `ALTO_DOCK` y `ARRIBA` se ajustan y el gráfico de regiones gana
   el lugar que quedó. A validar a tres metros del TV: es el límite de lo que se lee cómodo.

**Anomalías y pendientes:**

1. **Se aparta de las piezas de la app** (decisión del 2026-12-13, "piezas de la app"): la barra, el panel y la
   `FindingCard` dejan de ser los de la app. Si se aprueba, es un estilo propio del modo voz y hay que decidir si entra
   al design system.
2. La píldora del finding no muestra descriptores ni notas, que la `FindingCard` sí.
3. Sólo Extraoral, Intraoral y Radiographic; los cinco exámenes apagados siguen con `PANEL` y `BARRA`.
4. Ya pasaba antes: al marcar un finding, la lista tapa los cuadros H1 a H3 de la grilla.

## Voice mode (ejemplo píldora): sin "Say Exit" ni "Voice mode", información a la izquierda (2026-12-14)

**Pedido de Julián (2026-12-14):** "el Say to exit sacalo, está al pedo, el Voice mode también (sí dejá el nombre de la
radiografía); en Intraoral y Extraoral usá el lado izquierdo para poner información, abajo que sólo quede la barra".

1. **Se fue "Say “Exit voice mode”"** y, de la cabecera, el círculo del micrófono y "Voice mode". La cabecera queda con
   el paciente y, en un tramo, el examen (en Radiographic: "Radiographic · fecha · Image N of M").
2. **Información a la izquierda, en una columna** (`COLUMNA`): cabecera, regiones numeradas (`ListaRegiones`, reemplaza
   los chips de debajo del gráfico), New Condition con los pasos apilados y las opciones numeradas adentro
   (`PasosCondicion`, reemplaza `TiraCondicion`). En Radiographic, la misma columna lleva el finding elegido y New
   Condition. A la derecha quedan los findings.
3. **Abajo, sólo la barra de dictado.** `ALTO_DOCK` baja a 116. El gráfico ocupa desde la columna hasta el borde derecho
   (o hasta la lista de findings, si está abierta) y gana alto: Intraoral crece, Extraoral queda algo más angosto.

**Anomalías y pendientes:**

1. **Salir sin botón:** se sale diciendo "Exit voice mode" o con Esc. Si el micrófono no anda (bloqueado, sin soporte,
   sin red) no habría forma de salir en una tablet: **sólo en ese caso** la barra muestra una ✕ ("Exit voice mode").
   Decisión propia, a confirmar con Julián.
2. Se mantuvo el nombre del paciente en la cabecera: no lo nombró y es lo que dice de quién es lo que está en el TV.
3. Sin el rótulo "Voice mode" nada en la pantalla dice cómo se sale: lo sabe quien lo usa. A validar con odontólogos.
4. Con siete regiones, New Condition y cuatro opciones, la columna llega justo al alto de 1080: la lista de regiones
   tiene scroll interno por si no entra.


## Voice mode: sin blanco a los costados, ícono de salida y detalle en los números (2026-12-14)

**Pedido de Julián (2026-12-14):** "se sigue viendo el espacio blanco en los costados y me gustaría que esté el ícono
para salir, que sea igual al que está en el Clinical Mode" y "ponele los detalles de cada finding en los números, si no
el profesional no ve a simple vista nada".

1. **Sin blanco a los costados.** La placa sigue entera y a 16:9; lo que sobra del visor (una ventana que no es 16:9, o
   la placa achicada mientras se marca un punto) ya no muestra el lienzo blanco: detrás va la misma placa, desenfocada
   sobre negro. No se recorta la placa para llenar: en una radiografía el recorte saca anatomía.
2. **Ícono de salida.** La cabecera arranca con un botón redondo con el `ChevronLeft` de "Exit Clinical Mode"
   (`aria-label="Exit voice mode"`). Reemplaza la ✕ que aparecía en la barra sólo cuando el micrófono no andaba: ahora
   la salida está siempre, también al toque. "Exit voice mode" y Esc siguen andando.
3. **Detalle en los números.** Cada punto de la placa lleva su etiqueta: el área en negrita y la condición debajo. El
   estado lo sigue diciendo el color del punto. Va hacia afuera de los dientes (arriba en el maxilar, abajo en la
   mandíbula) y, si pisa otro punto u otra etiqueta, a un costado (`ladosDe`). La lista de la derecha suma la condición
   debajo del área.
4. Mientras se marca o se carga un finding nuevo (grilla, cuadro, New Condition) quedan sólo los números, para no tapar
   la placa.

**Anomalías y pendientes:**

1. Las etiquetas tapan parte de la placa, justo al lado del hallazgo. Hoy no hay una orden para ocultarlas; si molesta
   al leer la placa, la salida es un "Hide labels" (a proponer, no está hecho).
2. `ladosDe` calcula con el tamaño máximo de la etiqueta: con muchos findings muy juntos puede no encontrar lugar libre
   y deja la etiqueta en su lado preferido, aunque pise.
3. Una etiqueta cerca del borde derecho queda debajo de la lista de findings, igual que ya pasaba con el punto.
4. El fondo desenfocado sólo está en Radiographic: Intraoral y Extraoral siguen sobre el lienzo de puntos.

## Procedimientos en celular: estado junto al nombre (2026-12-14)

Pedido de Julián. Sin historia de Jira. La card de cada procedimiento (`TablaProcedimientos`, debajo de 768 px) lleva
el estado y el del consentimiento en línea con el nombre, el ⋮ en el encabezado y los seis datos en dos renglones:
Tooth, Surface, Location y Fee de a cuatro; Provider y Created date de a dos. Con los atajos de ícono (Complete,
Imaging, Link) las acciones siguen en su renglón. Regla general en `figma/README.md` (Celular, 2026-12-14).

## Voice mode: reconocimiento por sonido y detalle sólo del diente elegido (2026-12-14)

Pedido de Julián: que entienda todo lo que dice, también con acento, y que en la placa el detalle no aparezca todo junto.

**Cómo se midió.** 219 frases (órdenes, cuadros, números, áreas, regiones, condiciones y descriptores) leídas por voces
del sistema, una nativa de control y una en castellano leyendo el inglés "como suena", y pasadas por el reconocedor de
Chrome (`en-US`, 4 alternativas). Además, 208 frases de charla de consulta para contar falsos positivos. Es voz
sintética: sirve para comparar antes y después, no reemplaza la prueba con la voz de un odontólogo.

1. **Dos pasadas** (`decir` en `useVoz.ts`): primero todas las versiones de lo oído tal cual; recién después, por cómo
   suena (`cual` en `comandos.ts`) contra lo que se puede decir en ese momento (`ordenesDe`). Si lo entendido por sonido
   es un aviso ("This exam has 3 images."), se muestra ese aviso y no "Didn’t catch".
2. **Clave de sonido** (`suena`): consonantes por familia y una "a" por grupo de vocales; distancia con cambios baratos
   entre consonantes de la misma familia (b/p/f/v, k/g, s/x/j, m/n, l/r). Lo más cercano gana sólo si es único y entra en
   el margen según el largo; claves de menos de 5 letras no se adivinan ("undo", "save" se tienen que oír tal cual).
3. **Lo que el navegador escribe distinto y ahora se entiende** (medido): "previous email" → Previous image, "next
   emoji" → Next image, "mixed finding" → Next finding, "swimming" → Zoom in, "extraordinary"/"extra oral" → Extraoral,
   "intro oral" → Intraoral.
4. **"Tooth N" llega como número**, también con voz nativa: "tooth nineteen" → "219", "2:19", "2019"; "tooth three" →
   "23". En el paso Area y en la placa se toma como el diente N. "Tuesday" es "tooth eight".
5. **El paso Area contesta el área que entendió** ("Tooth 19 · which condition?"), para que un diente mal oído se vea
   antes de seguir. Antes de decir la condición se corrige diciendo el área otra vez ("Tooth 18") o con "Back"; no
   hace falta cancelar y marcar de nuevo.
6. **Condiciones por palabras enteras**: "no" ya no elige "No Findings" ni "tooth" una condición que lo contiene a
   medias; con menos de 4 letras tiene que ser el nombre entero.
7. **Cuadros de la grilla**: se acepta la letra escrita como suena ("see two" → C2). Lo ambiguo no se adivina: "before"
   salió por D4 y E4, y "83" por A3 y D3.
8. **Placa: al inicio, sólo los números.** El detalle aparece al elegir un finding ("Tooth 30", "Go to finding 3",
   "Next finding" o el lugar, "Maxillary sinus"): quedan sólo los números de ese diente, cada uno con todo lo de su card
   (estado, fecha, lugar, condición y descriptores; `DetalleFinding`). "Show all" o "Fit image" vuelve al inicio. Reemplaza
   el punto 3 de la sección anterior (detalle en todos los números) y la píldora del finding elegido de la izquierda.
9. **`?voicelog`** (como `?typed`, sólo para ajustar): guarda en `localStorage['voz-log']` lo oído con sus alternativas,
   lo entendido, el examen y el paso (últimas 500). Sin el parámetro no se guarda nada.

**Resultado** (entendidas, antes → ahora): órdenes fijas con acento 11 → 19 de 27 (nativa 22 → 25); findings con acento
2 → 7 de 11; cambios de estado 1 → 6 de 9; áreas con acento 6 → 19 de 31 y nativa 0 → 23 de 28; cuadros nativa
27 → 31–38 de 40 y con acento 3 → 8 de 40; descriptores 19 → 27 de 44; condiciones 3 → 10 de 31. Falsos positivos sobre
208 frases de charla: 0 en órdenes, regiones, cuadros y áreas.

**Anomalías y pendientes.**

- Los cuadros por letra son lo más flojo: B, C, D, E y G riman y el navegador las cruza (una voz nativa diciendo "E1"
  dio "A1" como mejor opción). Dicho por número ("Square 12") la voz nativa acertó 37 de 38 en la primera opción.
  Numerar los cuadros es un cambio de la grilla: propuesto a Julián, sin implementar.
- Palabras sueltas muy cortas ("red", "save", "nine") a veces no llegan al reconocedor en la medición; puede ser de los
  audios sintéticos. A validar con voz real.
- Términos clínicos largos con acento ("periodontitis", "subgingival") siguen sin entenderse: el navegador escribe
  cualquier cosa. La salida es darle el vocabulario al reconocedor (`phrases`, disponible en Chrome 152 sólo con el
  reconocimiento en el dispositivo), a evaluar aparte.
- Un número suelto con dos lecturas ("2:30" es "tooth thirty" y también salió por "tooth eight" con acento) se toma por
  la más probable; el paso Area lo muestra y se corrige diciéndolo de nuevo (punto 5).

## Voice mode: escucha sin huecos (2026-12-14)

Aviso de Julián tras #394: "no escucha bien lo que digo o no lo interpreta bien". No había registro de su voz
(`?voicelog` sin usar), así que se probó una sesión continua: 18 órdenes seguidas, con pausas de 1 a 20 s, pasadas como
audio al micrófono de la app en Chrome, con una voz nativa y con una en castellano leyendo el inglés.

**Lo que se encontró.**

- Con voz nativa se entendieron las 18. El problema es de acento, no del flujo.
- Con acento, Chrome muestra lo que va oyendo pero a veces **no cierra la frase**: no llega el resultado final y la
  descarta cuando empieza la siguiente. La app esperaba 1,5 s y **cortaba el micrófono** (`abort`) para tomarla: se
  perdía lo que se decía mientras volvía a prender (0,3 a 1 s) y, si ya venía la orden siguiente, también esa.
- Cuando el navegador corta solo tras un silencio largo, la app tardaba 0,3 s en volver a prender (1 s con la pestaña en
  segundo plano).

**Qué cambia** (`voz/useMicrofono.ts`).

1. **La frase que no cierra se toma sin cortar el micrófono.** Tras 1,5 s sin novedades se da por entera y el
   reconocedor sigue escuchando.
2. **Sin órdenes repetidas.** Si de una frase abierta ya se ejecutó algo (`dado`), lo que llegue después de esa misma
   frase sólo cuenta por lo que agrega: "next image" tomada y después "next image zoom in" ejecuta sólo "zoom in"; si
   llega cerrada igual o corregida ("Next email."), no se repite. Si no se había entendido, la versión cerrada se prueba
   entera con sus alternativas.
3. **Vuelve a prender en el acto** cuando el navegador corta; sólo espera tras un error, o 0,3 s si se cortó apenas
   prendió (para no entrar en bucle).

**Pendiente.** Lo que el navegador oye mal con acento no se arregla desde acá: se ajustó todo lo que se puede después del
reconocedor. Las salidas reales son del lado del reconocimiento: darle el vocabulario al reconocedor (`phrases`, que en
Chrome pide el reconocimiento en el dispositivo y bajar su modelo), aceptar órdenes en castellano con el reconocedor en
castellano, o un servicio de reconocimiento propio. Propuestas a Julián, sin implementar.

## Voice mode: lo que mostró el video de Julián (2026-12-14)

Julián grabó la pantalla (17 s, sin audio): en Intraoral, con *Soft palate* elegido, dijo "Add finding"; el navegador
escribió "at finding" y la app contestó *Findings hidden*. Después, en Radiographic, "add finding" se entendió pero el
aviso salió cortado: *You cannot perform actions without an active en…*

- **"Add finding" vale en cualquier examen.** En los gráficos sólo existía "Add condition"; "Add finding", "New finding"
  y "New condition" abren lo mismo que ese examen carga (`AGREGAR`, en `useVoz.ts`).
- **"at finding" es "add finding".** Con acento castellano el navegador lo escribe así (también las dos voces de
  prueba), por eso va como otra forma de la orden, no por sonido: por sonido "hide finding" y "add finding" dan la misma
  clave, y de ahí salió *Findings hidden*. "Hide finding" y "Show finding" en singular también valen tal cual; lo que
  queda igual de cerca de las dos no se adivina y se avisa *Didn’t catch…*.
- **Una frase con dos órdenes** ("Select right forehead. At finding"): si la primera se entendía tal cual, la segunda no
  llegaba a probarse por sonido. Ahora cada orden de la frase se prueba tal cual y después por sonido.
- **Sin encuentro, la barra dice cómo seguir:** *No active encounter · say “Start encounter”*. El texto de la app
  (*You cannot perform actions without an active encounter.*) no entraba y no decía la salida; el de los botones y el
  módulo dental no cambian.
- **La barra se ensancha** (640 → 800 px) cuando la respuesta pasa de 40 letras, y la respuesta ocupa hasta el 72 %:
  ningún aviso de hoy queda cortado.

Pendiente de validar con su voz: correr una sesión con `&voicelog=1` para ver qué más escribe el navegador.

## Radiographic: tipo de imagen (2026-12-14)

Pedido de Julián: al subir una imagen, poder decir qué es, con los tipos que existen para no tener que escribir y la
opción de escribirlo; y que la placa lo diga. No está en red.dev ni en CON-1657 / CON-1658 (su subida sólo pide el
archivo): es un agregado nuestro.

- **Los tipos que se ofrecen** (`TIPOS_RX`, en `data/clinical-mode.ts`): *Panoramic, Bitewing, Periapical, Occlusal, Full
  mouth series, Cephalometric, CBCT*. Son las radiografías dentales de uso corriente, intraorales y extraorales, con el
  nombre de sus códigos CDT (D0330, D0270–D0277, D0220, D0240, D0210, D0340, D0367).
- **Subida** (`RadiographyUpload`): cada archivo de la lista suma el campo *Image type* (`TextField`, hasta 40 letras) y,
  debajo, los siete tipos como `CHIP_OPCION`. Tocar uno llena el campo (y volver a tocarlo lo vacía); escribir otra cosa
  vale igual. Es opcional: sin tipo, la imagen se guarda como hasta ahora y no lleva rótulo.
- **Dato:** `PlacaRx.clase` (`tipo` ya era el formato del archivo). Las placas de muestra lo traen (`CLASES`), según lo
  que es cada imagen.
- **Dónde se lee** (`RotuloPlaca`, el mismo recuadro de la fecha de la grilla): arriba a la izquierda de la placa en el
  visor, fijo aunque se haga zoom; abajo a la izquierda de cada miniatura (y en su `aria-label`: "Image 2, Bitewing");
  en la card del estudio, el de su primera imagen; y en la cabecera del voice mode ("… Image 2 of 3 · Bitewing").
- **Pendiente, a proponer:** cambiar el tipo de una imagen ya subida (hoy sólo se elige al subirla) y buscar estudios
  por tipo en la grilla.

## CON-2215 · CON-2976 · Procedures en las tablas y el PDF en el ⋮ (2026-12-22)

Pedido de Julián con una captura de Prescription. Relevado en red.dev en sólo lectura (`red-dev/clinical-records/`) y
aprobado el comparativo antes de programar.

1. **Columna *Procedures*** en Lab order (después de *Laboratory*) y Referral (después de *Referred provider*): el código
   y el nombre del primer procedimiento en un `Chip`, igual que en Pending task (corrección de Abril: son pocos por orden y
   el nombre dice más que el código solo; antes iba en el tooltip), y el resto detrás de "+N" (`ChipMas`), como
   *Medication* en Prescription. Sin procedimientos, "—". red.dev no la tiene; los datos son los vinculados a la orden
   (CON-2215) o a la derivación (CON-2976). `ChipsCelda` reemplaza a `MedicacionesCelda` y sirve a las dos.
2. **Los chips no se apilan si hay lugar:** el "+N" abierto los deja en una línea y la columna crece; si de verdad no
   entran, bajan de renglón (y uno solo muy largo se corta con "…"). Hacía falta que la tabla los mida enteros:
   `columnasParejas` › `anchoContenido` cuenta la caja de un chip (`data-slot="chip"`, como las pills) y, en una fila de
   chips (`data-chips`), su ancho completo aunque esté cortada. El estado del "+N" pasó al panel (`ChipsAbiertos`) para
   que la tabla vuelva a medir al abrirlo. La medida lleva 2 px de margen: por el redondeo el "+N" bajaba de renglón.
3. **Las fechas (*Last update*, *Created date*, *Expiration date*)** no se achicaron a mano: miden 120/130 px y lo que se
   veía era el sobrante que la regla de tablas parejas reparte en los huecos. Con la columna nueva y los chips enteros
   ese sobrante se ocupa y quedan más juntas. Si igual sobra aire, la alternativa es que la columna de chips tome el
   sobrante: es un cambio de `ui/data-table` y espera el ok de Julián.
4. **El PDF pasa al ⋮** como *View PDF*, en el bloque de *Edit* (`row-actions-menu` › `ACCESO`), sólo cuando el registro
   ya tiene documento; sale la columna *PDF*. En las tres pestañas, por consistencia (Julián pidió Referral; red.dev lo
   deja como ícono suelto). La ficha sigue con su botón *PDF* en el título.
5. **New referral no pide *Expiration date*.** Se había sumado a pedido de Julián y se sacó antes de publicar, con su ok: ni
   red.dev ni CON-2322 tienen el campo y el backend no lo guarda. Queda pendiente de una historia; la tabla sigue
   mostrando 30 días desde que se crea.
6. **Datos de ejemplo:** algunas órdenes y derivaciones suman un segundo procedimiento y otras no tienen, para ver el
   "+N" y el vacío.

**A validar:** código y nombre o sólo el código: Abril lo quiere consultar con Juan. En tablet el nombre completo deja
*Status* detrás del scroll horizontal de la tabla; con el código solo se veía.

## Requested pasa a violeta (2026-12-22)

CON-2643. Aprobado por Julián: un solo color para Requested en tareas, órdenes, derivaciones y consentimientos
(`TONO_ESTADO` y `CONSENT`). El porqué, en `dashboard.md` (2026-12-22).

## View en vez de Edit fuera de Pending (2026-12-26)

Pedido de Abril (Teams). Sin historia de Jira; toca CON-2218, CON-2354 y CON-2323. En Lab order, Prescription y Referral el ⋮ dice *View* en todo
estado posterior a Pending, y la ficha se titula *View …*, sin *Save*. La regla y la tabla de menús, en el
[README](../README.md) ("View en vez de Edit cuando ya no se puede modificar"). Abril habla de "drawer o modal": acá
sigue siendo la ficha dentro de la pestaña.

**Celular:** con el título más largo, *PDF* y ⋮ quedaban solos en una fila. Ahora el título va en la suya y el estado comparte
la de abajo con las acciones (`EncabezadoFicha`, menos de 640 px).
**iPad vertical** (800 a 900 px): el título baja a 18 px, el rótulo de los datos a 11 y las separaciones a 8 (también junto a las líneas), para que el nombre del
profesional se lea entero en *View prescription*. Hasta 1280 px el campo de fecha mide 150 px en vez de 144: con 144 se cortaba el año.

## Remove from visit y Remove from case, sólo en Planning (2026-12-26)

CON-4052 no los nombra; la regla es la guía de botoneras ([README](../README.md), "Las 15 entidades contra la guía"). Con el caso en
Presented seguían en el ⋮, porque `accionesDe` los ataba a *planificando* (Planning, Pending o Presented). Ahora el tercer parámetro es
`casoEnPlanning`. e2e en `tests/treatment-plan.e2e.ts`.

## Finding: acción Discard y estado Discarded en el ⋮ (2026-12-28)

CON-1451. Corrección de Abril (Teams, 2026-12-28) sobre la página *Action menus*. Reemplaza "salen *Discard*…" del 2026-12-01.

- *Discard* sale de Active, In treatment y Monitoring, en rojo y en el bloque Cerrar; pregunta antes (*Discard finding*).
- En Discarded queda sólo *Edit*: sin *Delete* ni otra transición.
- La guía la llama sólo *Finding* (antes *Finding / Condition*). Definición única en `clinical/accionesCondicion.ts`.
- No se sumó "discard" al Voice mode: no está pedido.

## Voz en toda la app y Treatment por voz (2026-12-30, CON-4317)

**Pedido de Julián:** controlar la app entera con voz asistida y, sobre todo, contestar Treatment, con hasta 40 preguntas
encadenadas. Sutil. En red.dev no existe. **Aprobado y publicado el 2026-12-31**, con el panel y la barra de más abajo.

**Dónde:** `src/components/voz/` — `AsistenteVoz.tsx` (la barra y lo que vale en toda la app), `contexto.ts` (cómo una
pantalla suma sus órdenes), `cuestionario.ts` (de lo dicho a la respuesta, por tipo de pregunta) y `useVozTreatment.ts`
(el recorrido). Reutiliza el micrófono y el reconocimiento por sonido del Voice mode del TV.

**Decisiones**

1. **Una barra, no otra pantalla.** El modo del TV se queda con la pantalla porque se mira de lejos; Treatment se lee de
   cerca y ya funciona. La barra va abajo, al centro, y se prende con el micrófono del Topbar o con *Voice* en Treatment.
2. **La pregunta activa** lleva `TARJETA_SELECCIONADA`, dice al lado de su tipo qué se le puede decir y numera sus
   opciones. Queda siempre al centro.
3. **Contestada, pasa sola** a la próxima sin contestar, también a las que abre la respuesta. Con varias opciones, piezas
   o texto espera "Next".
4. **Varias de un tirón:** "yes, no, no" y "No to the rest" (sólo Yes / No, y pide "Confirm").
5. **Nada se guarda solo:** hay que decir "Save", con encuentro en curso y sin obligatorias pendientes, igual que el botón.
6. **La charla no contesta:** la frase tiene que ser la respuesta entera. Con el paso listo ninguna pregunta escucha y
   con una ventana abierta sólo se acepta "Close".
7. **Dos micrófonos nunca:** al abrir el Voice mode del TV, la barra se retira y vuelve al salir.

**Anomalías y pendientes**

1. ~~El "yes" o "no" suelto del paciente~~: definido, ver abajo. A validar con odontólogos.
2. En las preguntas de texto se escribe todo lo que se oye hasta "Next".
3. *Health History* (40 preguntas) es mock de ejemplo: no sale de red.dev ni lo revisó un clínico.
4. El micrófono es el del navegador (Web Speech API), que en Chrome manda el audio a un servidor por defecto: no va a
   producción con pacientes sin resolverlo. `ManejadorVoz.frases()` ya entrega lo que se puede decir en cada momento, que
   es la lista de frases que admite Vosk.
5. CON-4317 habla de **crear** workflows por voz en Admin; esto es **contestarlos**. Son **dos historias** (Julián, 2026-12-30): esta no tiene la suya todavía.

### Definiciones de Julián, cuando la voz falla y animación de inicio (2026-12-30)

1. **Contestan los dos**, odontólogo y paciente, y la barra **escucha siempre**. Por eso repite la respuesta con su
   pregunta y muestra **Undo** al lado.
2. **Cuando no entiende**, primero dice qué oyó. Al segundo intento seguido, o si se parece a algo, aparece una línea de
   40 px arriba de la barra con las respuestas posibles para tocar (o "Did you mean") y **Type**. Se va al contestar o a los 12 s. Más de cuatro
   palabras, o una muletilla, es charla y no la abre.
3. **Sin micrófono**, la línea ofrece **Try again** y **Type**. Al escribir, el campo reemplaza a la barra: no ocupa más.
4. **Referencias:** Google Conversation Design (errores por niveles, tope de tres), Control por voz de Apple (Show hints)
   y Copilot Studio ("Did you mean").
5. **Animación de inicio** (`OlaInicio.tsx`, referencia en video de Julián): una ola de luz cruza la barra una sola vez,
   1,3 s, con los colores de la app. Con menos movimiento pedido, no se anima. Nace también al volver de escribir.

**A validar:** si con los dos hablando se cuelan respuestas; si pasa, probar una palabra de activación. La ola se probó en
Chrome; falta Safari.

## Voz: botón, panel y ola a pantalla completa (2026-12-31)

Pedido de Julián, sobre lo anterior. **Reemplaza** el micrófono del Topbar, el botón *Voice* de Treatment y la ola dentro de
la barra.

1. **Botón flotante** al pie, al centro, en toda la app (también Clinical Mode; no en el login). Ahí no pisa a Confibot, a
   Patients ni al botón de Scheduling, y se despliega en la barra en el mismo lugar. Con el mouse encima dice qué es.
2. **Ola a pantalla completa** (`OlaInicio.tsx`): nace en el botón y cruza todo una vez, 1,7 s. Es una capa que no recibe
   clics. Safari no deforma el fondo: muestra la luz sola. Con menos movimiento pedido, no aparece.
3. **La barra es la forma principal.** Lo que se va diciendo se lee grande arriba, palabra por palabra, y la pantalla hace
   lo pedido. Vale como sale hablando: "I want to see the treatment", también desde la ficha.
4. **El panel es la otra forma** (`PanelVoz.tsx`): se cambia desde la barra y se recuerda en el navegador. Redondeado, a la
   derecha, con la conversación, la pregunta actual con sus respuestas, órdenes sugeridas y el campo para escribir.
5. **Le hace lugar a la pantalla:** 332 px desde 1280 y 372 desde 1440 (`--voz-lado`). Más chico va abajo, al 46 % del
   alto (`--voz-abajo`). Lo que flota al borde derecho usa la misma medida.
6. La conversación guarda sólo lo entendido, nunca la charla, y se borra al apagar la voz o al cambiar de paciente.

**Pendiente:** las pantallas miden la ventana y no el lugar que les queda. Entre 1280 y 1400 con el panel abierto, los
nombres del Dashboard se cortan y la tabla de Patients se desliza.

## Voz: sólo el panel, en vidrio, desde una pestaña (2026-12-31)

Julián eligió el **panel** ("opción dos, definitivamente"). **Reemplaza** la barra de abajo, el botón flotante del pie y el
texto grande de lo que se va diciendo: eso ya se lee en la conversación.

1. **Botón:** una pestaña más del borde derecho, debajo de Patients y Confibot (`PestanaVoz.tsx`), porque abajo tapaba
   contenido. En Clinical Mode, que no tiene esa columna, va sola en el mismo borde. En celular va en el header. Con el
   panel abierto no se dibuja: se cierra desde el panel.
2. **El panel nace del botón** y al cerrarlo vuelve a él. La ola también sale de ahí.
3. **Vidrio** (`vidrio`, index.css) sólo en los controles que flotan sobre la conversación: respuestas, órdenes, el campo,
   el título y el cierre. Es la regla de Apple para Liquid Glass. Las burbujas son sólidas.
4. **La respuesta elegida se convierte en la burbuja**, tocada o dicha, y las de la pregunta nueva entran de a una.
5. Con alto contraste o transparencia reducida el vidrio pasa a sólido; con menos movimiento no hay transformaciones.
6. Entre 1280 y 1440 con el panel abierto, Dashboard y Patients se reacomodan (`voz-angosta`, index.css): resuelve lo que
   había quedado pendiente.

### Pastillas planas y sin azul de fondo (2026-12-31)

Julián, sobre el panel: las pastillas "no me gusta cómo quedaron" y el azul del chat "no debería ir".

1. **Fondo liso** (`--color-surface`, el de Confibot): salen las luces celeste y lila de atrás y el borde celeste de adentro del vidrio.
2. **Las respuestas** son como los botones de respuesta de Treatment: blancas, con línea gris y sin sombra. **Las órdenes**
   (Next, Back…) van en gris y sin línea. Las que no entran se desvanecen a la derecha.
3. **La pregunta actual** va en el mismo gris que las anteriores. En azul quedan lo que dice la persona, igual que en
   Confibot, y el micrófono con su trazo mientras escucha.
4. La conversación se desvanece antes del título: las burbujas azules ya no asoman cortadas por atrás.
5. El vidrio queda en el título, el cierre, el aviso y el campo. La respuesta elegida se sigue convirtiendo en la burbuja.

### Sin ticks, tablet y 40 opciones (2026-12-31)

Julián: el tick verde "no tiene sentido", en tablet la voz no puede quitar pantalla y tiene que soportar 40 opciones de treatment.

1. **Sin ticks ni verde.** Si la app hizo lo mismo que se dijo ("Good"), no se repite. Si aporta algo (la fecha entendida,
   el paso guardado) va en gris. En ámbar quedan sólo los avisos. *Undo* sigue en lo último.
2. **Tablet y celular (menos de 1280): una barra de 64 px** abajo, al centro (`BarraVoz.tsx`), en vez del panel de medio alto.
   La pregunta activa y sus opciones numeradas ya están en Treatment, así que la barra muestra sólo lo último que entendió,
   *Undo*, escribir, ver la conversación y apagar. En celular se escribe desde la conversación.
3. **La conversación** se abre desde la barra y se vuelve a plegar. La página reserva abajo sólo lo que mide cada forma (`--voz-abajo`).
4. **Con el dedo:** botones de 40 px o más en la barra y de 36 en el panel; el campo va a 16 px para que el iPad no haga zoom.
5. **40 opciones:** en la pantalla se ven todas, numeradas. En el panel van en una caja con scroll y degradé, con cuántas son
   y cuántas hay marcadas, y lo que se escribe las filtra. Se dicen por nombre, por número ("thirty seven") o varias juntas
   ("post and core and sealants").
6. **Si lo dicho coincide con varias** ("crown"), no elige: las ofrece para tocar o decir cuál.
7. **Una pregunta de varias respuestas espera "Next"**, también si se contesta con el dedo. Antes, la primera del paso saltaba
   a la siguiente con la primera marca. Si es más alta que la pantalla, se muestra desde arriba.

*Treatment Performed* es mock, para ver cuánto aguanta: la lista de 40 no sale de red.dev ni la revisó un clínico.

**Falta probar** en un iPad de verdad: el teclado sobre la barra y el micrófono en Safari.

## Menú de tablet y voz que no tapa la pantalla (2026-12-31)

Julián: la tablet la usa el dentista mientras ve al paciente; preguntó si el menú va como en el celular, y marcó que fuera de
Clinical Mode la voz quita espacio y no se ve la pantalla. Siguió la recomendación.

1. **El menú abajo, sólo en Clinical Mode y con la tablet vertical** (`useMenuAbajo`): Overview, Exams, Records y Voice. Antes
   desaparecían al bajar y la tira se cortaba en *Dental assessment*; ahora entran los ocho exámenes.
2. **Acostada, las secciones siguen arriba:** los ocho exámenes ya entraban y la pantalla es baja.
3. **La tira queda fija al bajar** en toda tablet. Es la misma card, que se pega corrida lo que mide la cabecera. Las acciones
   del examen (*Add Procedure*…) se pegan debajo; en celular van sueltas, porque en dos renglones quitaban lugar.
4. **El resto de la app conserva el menú angosto al costado** (58 px): es lo que recomienda Android para tablet, y con ocho
   destinos no entra en una barra de abajo.
5. **Voz con el dedo: siempre la barra**, también en la tablet de 13" acostada (1366), donde aparecía el panel de escritorio y
   quitaba 340 px.
6. **La barra se achica a los botones** (206 px) a los 4 s sin novedades, y crece al hablar o al avisar. Contestando Treatment
   queda entera, porque muestra qué entendió.
7. **La conversación en tablet** es una card de 400 px abajo a la derecha, no todo el ancho.
8. **En escritorio** el panel se puede plegar a la barra. Arranca abierto, como estaba.

**A validar con dentistas:** si sostienen la tablet en la mano o la dejan apoyada. Apoyada, el menú de abajo suma menos.

## Una sola barra de voz (2026-12-31)

Julián: en el celular tiene que poder escribirse, y que el sistema diga qué decir o qué se quiso decir; la forma, como
Skydive (OpenAI, 14 de diciembre de 2026), más "algunas palabras de sugerencias".

1. **De Skydive** (página oficial) se tomó la forma: una pastilla con el texto de lo que hace, la onda y un botón redondo que
   corta. No existe en celular, y no se encontró que muestre sugerencias ni "quisiste decir": eso es nuestro. Los colores
   son los de la app, no el negro.
2. **La pastilla es el campo** (`BarraVoz`): tocar el texto abre el teclado. Antes, en el celular no se podía escribir sin
   abrir la conversación.
3. **Dos renglones:** lo que se oyó (*You said "…"*) y lo que se hizo. A los 4 s vuelve a *Say it or type it here*, salvo en
   Treatment.
4. **Las palabras de arriba** (`sugerencias.ts`): en reposo, las de la pantalla; hablando o escribiendo, las que coinciden;
   si no se entendió, hasta tres parecidas, en azul. Si nada se parece lo dice y ofrece las de la pantalla.
5. **Fondo que se desvanece** detrás: flotando sobre las respuestas de Treatment, *Next* y *Back* parecían una opción más.
6. **Lo escrito siempre se contesta.** Hablando, más de cuatro palabras que no son una orden siguen siendo charla con el
   paciente y no hacen nada.
7. **En celular no se achica sola** como en tablet: tiene que verse qué decir. Ocupa unos 120 px sobre el menú.
8. Con el teclado abierto se sube por `visualViewport`. **Sin probar en un iPhone.**
9. **También en escritorio y tablet** (Julián, el mismo día). Reemplaza al panel de 340/372 px que se abría solo en escritorio
   —queda a un toque, en *Conversation*— y a la barra de botones de tablet. Desde 768 las palabras van en una caja propia, en
   un renglón; sólo "quisiste decir" puede ocupar dos.
10. **Tablet en reposo:** a los 4 s se achica a 300 px y esconde las palabras; vuelven al hablar o al tocarla. En escritorio
    quedan a la vista.
11. **Con teclado físico** el foco se queda en el campo después de enviar, y la respuesta se sigue leyendo.

## Hablar y mandar (2026-12-31)

Julián: al abrir la conversación, sólo el micrófono; se habla, se manda con *Send* y responde. Sin otra barra de texto, "porque
ocupa mucho espacio y la idea es que toda la magia ocurra en la pantalla, no en el chat". Vio una versión con burbujas y la
corrigió: como en Claude, y "yo no debería ver lo que escribí".

1. **Una sola fila** (`DictadoVoz`): micrófono, onda y *Send*. Mide y va donde la barra, y no corre la pantalla. Reemplaza al
   panel de vidrio. La forma del dictado de Claude se tomó de conocerla, sin una captura de referencia.
2. **Lo dicho no se muestra.** Que hay algo para mandar se ve en la onda, en *Send* que se habilita y en la cruz para borrarlo.
3. **Arriba, sólo lo que contesta la app.** Se va al volver a hablar o a los 4 s, salvo que se pueda deshacer.
4. **Se manda tocando *Send* o diciendo "Send"**, para no soltar los instrumentos. "Stop listening", "Turn off voice" y "Hide
   conversation" no esperan.
5. **En la barra sigue siendo directo:** decirlo lo hace.
6. **Si no se entendió,** contesta con lo parecido para tocar. Sin micrófono, dice por qué y ofrece *Type instead*.
7. Leer las preguntas en voz alta se prende diciendo "Read aloud": el botón estaba en el panel.

## Despegada del fondo (2026-12-31)

Julián: "la barra debe despegarse del fondo, si no puede confundir". Era blanca, con borde gris y la sombra de los pop ups, sobre
cards también blancas.

1. **Halo del color de la página + borde `info-line-strong` + sombra más alta** (`shadow-voz`), en la barra, el dictado, la caja
   de sugerencias y las respuestas. El halo recorta lo que pasa por debajo.
2. **En celular los chips llevan el borde azul y la sombra común:** van sueltos y con la alta se ensuciaban entre sí.
3. **Descartado:** oscurecer el pie de la pantalla (apaga lo que se está completando y la barra de navegación) y teñir la barra de
   celeste (se confunde con la pregunta activa de Treatment, que ya es celeste).
4. En la conversación, la repregunta se va al volver a hablar: mostraba lo que se iba diciendo.
