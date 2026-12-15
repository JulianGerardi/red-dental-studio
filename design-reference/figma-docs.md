# Documentación en Figma: Screens & Flows

Además del Storybook, todo lo que se diseña en `red-clone` queda documentado en Figma, para que diseño y los devs lo
recorran sin levantar la app. El modelo es la página **🧍 Patients** que armó Julián en *Platform Design*
(`9fYLxX9hlTj5unFthG4bBg`, nodo `4476:138875`): una página por módulo, una sección por flujo y las pantallas del flujo
una al lado de la otra.

- **Archivo:** [Confidentally — Red Dental Studio · Flows](https://www.figma.com/design/TPh6NE9d4skn0BdId26UTR)
  (`TPh6NE9d4skn0BdId26UTR`, equipo *CONFI UI KIT-DS*). Creado el 2026-11-14.
- **Se documenta al final**, junto con el Storybook (paso 7 de *Cómo se trabaja una tanda* en `CLAUDE.md`): cuando la
  app está aprobada y Julián pide documentar.
- **No se dibuja a mano.** Las pantallas se capturan de la app andando y se importan a Figma: así el Figma dice lo
  mismo que el código.

## Parámetros

1. **Una página por módulo**, con emoji y el nombre del módulo, en el orden del menú de la app (tabla de abajo). Si un
   módulo nuevo no entra en ninguna, lleva página propia.
2. **Arriba de la página, el encabezado del módulo** (`Module · <página>`): nombre, resumen en una línea, historias de
   Jira, de dónde se capturó (commit y fecha) y el índice de flujos.
3. **Una sección por flujo**, con el nombre `Módulo — Flujo` ("Patients — New Patient (adulto)"). Un flujo es un
   recorrido completo que alguien hace de principio a fin; las alternativas (menor con guardián, guardián nuevo) van en
   su propia sección.
4. **Cada flujo lleva su guía de happy path**: título, resumen, quién lo usa (chip gris), las historias de Jira con la
   regla de negocio (chips azules; ámbar si no hay historia) y la lista de pasos numerados con lo que hace el usuario y
   lo que responde la app. Está escrita para el dev, en castellano.
5. **Las pantallas van en fila**, de izquierda a derecha, cada una con su número, su nombre, la ruta de la app y una
   nota debajo. Ancho 1512 px (el de la referencia); el alto es el de la pantalla, o el de la página entera cuando
   scrollea.
6. **Auto layout en todo, con Fill container.** Cada frame sale del `flex` o `grid` real de la app; la documentación
   alrededor también. Nada se posiciona a mano salvo lo que en la app es `fixed` (drawers, toasts, flotantes). Lo que en la
   app ocupa todo el ancho o el alto de su contenedor, o el espacio que sobra (`flex-1`, `w-full`, el `mx-auto` con `max-w`),
   está en **Fill container** (con ancho máximo si lo tenía): al quitar un elemento el resto se acomoda y al achicar la
   pantalla el contenido la acompaña. Lo absoluto se ancla a su borde (el dock, los drawers). Lo hace
   `scripts/figma/arreglar.figma.js` (paso 6 de *Cómo se actualiza una página*).
7. **Capas con nombre.** La capa se llama como el componente de React (`Topbar`, `DataTable`, `StepIndicator`); si un
   componente de la pantalla envuelve a uno del design system, los dos: `PatientsTable / DataTable`. Los controles
   llevan rol y texto (`Button - New Patient`, `Text Input - First Name`) y los íconos, su nombre de Lucide
   (`Icon - plus`). Lo que no es un componente queda como `Row`, `Column` o `Grid`. Lo que empieza con `Doc /` es
   documentación, no producto.
8. **El contenido es el de la app**: mismos datos de prueba, mismos textos (incluidas las anomalías anotadas en cada
   `.md`). No se inventan pantallas ni estados que la app no tenga.
9. **Cubrir los estados del flujo**: vacío, error de validación, deshabilitado y confirmaciones, además del camino
   feliz.

## Páginas

| Página | Id | Flujos (`scripts/figma/flujos/`) | Decisiones (`figma/modulos/`) |
|---|---|---|---|
| 📕 Cover | `0:1` | `portada.mjs` | este archivo |
| 🔐 Login | `7:3` | `login.mjs` | `login.md` |
| 🧭 Header & Sidebar | `7:4` | `header-sidebar.mjs` | `header-sidebar.md`, `help.md` |
| 🩺 Dashboard | `7:5` | `dashboard.mjs` | `dashboard.md` |
| 🧍 Patients | `7:6` | `patients.mjs` | `patients.md` |
| 💊 Patient record — Overview | `7:7` | `patient-overview.mjs` | `patient-dashboard.md` |
| 🔗 Patient record — Relationships & Billing | `7:8` | `relationships.mjs` | `relationships.md` |
| 🛡️ Patient record — Insurance | `7:9` | `insurance.mjs` | `insurance.md` |
| 💵 Patient record — Ledger | `7:10` | `ledger.mjs` | `ledger.md` |
| 🩹 Patient record — Treatments & Documents | `7:11` | `treatments.mjs` | `treatments.md` |
| 🦷 Clinical Mode | `7:12` | `clinical-mode.mjs` | `clinical-mode.md`, `consents.md` |
| 📅 Scheduling | `7:13` | `scheduling.mjs` | `scheduling.md` |
| 💳 Billing | `7:14` | `billing.mjs` | `billing.md` |
| ⚙️ Settings — Accounts | `7:15` | `settings-accounts.mjs` | `settings-accounts.md` |
| ⚙️ Settings — Locations | `7:16` | `settings-locations.mjs` | `locations.md`, `billing-profile.md`, `insurance-defaults.md` |
| ⚙️ Settings — Employees | `7:17` | `settings-employees.mjs` | `employees.md`, `billing-profile.md` |
| ✍️ Settings — Consent Templates | `7:18` | `settings-consents.mjs` | `consents.md` |
| ⚙️ Settings — Billing & Ledger | `7:19` | `settings-billing.mjs` | `settings-billing.md`, `settings-ledger.md` |
| 🔔 Notifications | `7:20` | `notifications.mjs` | `notifications.md` |
| ❓ Help | `7:21` | `help.mjs` | `help.md` |
| 🔒 Permissions | `1073:4` | `permissions.mjs` | `figma/README.md` ("Regla: permisos") |
| 📧 Email | `138:4` | `emails.mjs` | `emails.md` |
| 📄 PDFs | `597:4` | `pdfs.mjs` | `pdfs.md` |

Al 2026-11-15: 19 páginas de módulo, 63 flujos y 281 pantallas. Relationships & Billing se completó ese día: Add
Relationship con sus tres pasos (con y sin Contact, persona nueva), Edit, Delete y el garante en Ledger y Billing.
Al 2026-11-16: 64 flujos y 288 pantallas. Settings — Locations suma *Set working hours: other days & affected
appointments* (7 pantallas, CON-1546 y CON-2890). La portada del archivo es una tapa de diseño sin cantidades: no
hace falta regenerarla con `figma:portada` cuando cambian los totales; se actualizan acá.
Más tarde ese día, Settings — Locations suma *Delete hours & close a day* (9 pantallas, CON-4165, CON-4166 y CON-4167):
la página queda con 6 flujos y 37 pantallas. Los totales del archivo cambiaron también con Clinical Mode (PR #145) y no
se recontaron.

2026-11-18 (PR #156, avisos con `ui/alert`): en vez de recapturar, se cambiaron en el lugar las pantallas que mostraban
los avisos viejos, porque el cambio era sólo ese bloque. **Patients:** 6 franjas de Guardian pasan a instancias de
*Alert* Warning (título *This patient is under 18.* y el texto como Body) y se borran las 3 del aviso de Demography, en
New Patient (adulto, menor con guardián, guardián nuevo) y Edit. **Scheduling › Appointment details:** las 3 franjas de
*Guarantor not assigned* pasan a *Alert* Warning sólo con título (Body oculto, alto Hug) y la card del turno crece con su
contenido. Settings — Employees y Clinical Mode no tenían pantallas con esos avisos (el drawer Assign Role, New Hours y
el aviso de Vitals no están capturados). Pendiente de antes: en la card del turno capturada, Check In y Delete quedan
apilados y de distinto ancho; en la app van de a dos y del mismo ancho. Edit sigue mostrando el drawer viejo: Edit
Patient como pantalla (PR #155) todavía no se documentó.

2026-11-19 (PR #160, New/Edit Patient y tablas de Settings; CON-1328, CON-1329): se recapturaron enteras 🧍 Patients
(7 flujos, 25 pantallas: suma *New Patient (ya registrado)* y *Edit* pasa a la pantalla con cards), ⚙️ Settings —
Employees (12), Locations (37) y Accounts (9), y se reconectaron a la library. Dos cosas nuevas del proceso:

- **`html_to_figma` puede responder 504 y terminar igual**: antes de reintentar, mirar la página. Si se reintenta, entran
  frames duplicados (pasó en Patients) y hay que borrar un juego antes de ordenar.
- **`motor` y `chipcount` ya no corren**: buscan la página 🎨 Design System, que ya no está en este archivo. Quedan
  `motorLib` y `chipcountLib`, iguales pero con los componentes de la library (`importComponentSetByKeyAsync` con las
  claves de `biblio`) y el Button con su propiedad *Icon position* (Leading o Trailing según dónde esté el ícono).
  `arreglar` también quedó guardado en el archivo (`rds.ds` → `arreglar`, recibe `PAGE_IDS`). Después de los motores,
  los botones con el texto cortado (el pie Cancel / Save de 60 px, filtros) pasan a ancho por contenido.

2026-11-20 (mails de la plataforma, CON-3325): la página **📧 Email** (`138:4`, entre Onboarding y Scheduling) suma 6
flujos y 19 pantallas: *Template & preview* (escritorio, celular y variables) y los 16 mails por categoría. Se capturan
de la página aparte `/emails/`, no de la app. Tres cosas del proceso:

- **El mail va en un iframe y la captura no entra ahí:** el flujo (`sinIframe` en `flujos/emails.mjs`) lo reemplaza por
  su contenido antes de serializar, con los estilos del mail pasados a cada elemento (los de celular si la caja mide
  menos de 620 px) y el tamaño real de las imágenes, que el preflight de Tailwind pisaba. La ruta de la pantalla ahora
  incluye el hash (`/emails/#appointment-request`).
- **Las chips de variables salen en Liberation Mono**, que Figma no tiene, y `ordenar` falla al mover el frame. Se
  cambiaron a Roboto Mono antes de ordenar.
- **Los diseños originales** (*Welcome email* y *Email onboarding*, con textos en Arial) quedan al pie de la página sin
  tocar: el orden se corrió salteando esas dos secciones. Motores de la library corridos: 152 Pill y 19 Button, 0 instancias
  locales; otros 19 botones (fuera de la escala 28/32/36) quedaron como capas.

2026-12-15 (mails, CON-4272): se recapturó **📧 Email** (`138:4`) con los nombres de las historias de Abril (19 pantallas, un lote).
Se vació la página y se importó de nuevo; `html_to_figma` respondió bien, `ordenar` y `arreglar` con `use_figma` (0 pendientes),
Roboto Mono en las chips. Los motores de la library no se corrieron. Ojo: `verMail` espera el título del iframe con el asunto
completado con los datos de ejemplo.

2026-11-26 (PDFs de la plataforma, CON-4115): la página **📄 PDFs** (`597:4`, entre 📧 Email y Scheduling) suma 4 flujos y 13
pantallas: *Template & preview* (con datos de ejemplo, sin firmar y con variables) y los 10 documentos por categoría. Se
capturan de la página aparte `/pdfs/`. Como en los mails, la hoja va en un iframe y `sinIframe` (`flujos/pdfs.mjs`) la
reemplaza por su contenido con las reglas pasadas a cada elemento, **de la última a la primera** (el `<style>` que pinta los
dientes de la Lab order llega después y tiene que ganar). Dos cosas del proceso: las chips salen en Liberation Mono y se
cambiaron a Roboto Mono antes de importar, y la firma escrita sale en Times New Roman Italic, que Figma no tiene: después de
`arreglar` pasó a Playfair Display Italic (13 textos). La pestaña PDF no se captura (el navegador no dibuja PDF). `html_to_figma`
respondió 504 y terminó igual; no se reintentó. Los motores de la library no se corrieron en esta página.

2026-11-29 (todo el archivo, después de la auditoría y del Storybook como Atlassian): se **recapturaron las 21 páginas**
(86 flujos, 374 pantallas)
de módulo con el commit de `main` del día; todas eran del 14 o del 18/11. Cambios en los flujos (`scripts/figma/flujos/`):
- **`_util.mjs`**: los nombres con regex ya no distinguen mayúsculas (`sinMayus`). El pase a sentence case del 20/11 había
  roto 108 pantallas (`/New Patient/` contra "New patient").
- **Clinical Mode**: la botonera es Overview · Exams · Records; `registro()` abre la pestaña Records y el botón del registro.
  `clinical-mode-4.mjs` se reescribió: Lab order, Prescription, Referral (lista, Filter, ⋮, New y obligatorios) y Patient
  summary con la nota, como están en la app (antes documentaba los placeholders con el diseño de Platform Design).
  Periodontal deja de ser placeholder; New condition elige de la lista.
- **Flujos que ya no existían en la app**: la lista de cuentas (Settings — Accounts queda con Edit Account y suma
  Preferences), el login que validaba vacío (ahora *Signed in*), el filtro y el buscador del Ledger, Patient View y
  Deactivate template del Consent preview (Deactivate va por el ⋮), Pending Signature del encuentro (End encounter).
- **Nuevos**: Roles (lista, ⋮, página del rol y New role) en Settings — Employees, Preferences en Settings — Accounts y la
  pestaña Assignments del fee schedule.
- **Proceso**: falta el paquete `playwright` (está `playwright-core`, misma API): `ln -s playwright-core
  node_modules/playwright` antes de `figma:capturar`. Los motores de la library (`motorLib`, `chipcountLib`…) se guardaron
  con el plugin de `use_figma` y el Desktop Bridge no los ve: `ordenar` y `arreglar` se guardaron también para el bridge
  (`figma.root.getPluginData('rds.arreglar')`, se corre con `new AsyncFunction('PAGE_IDS', código)`). `html_to_figma`
  respondió 504 en la mitad de las subidas y **todas terminaron igual**, tarde: antes de reintentar, mirar la página. Mientras
  Figma procesa una importación grande, el bridge queda ocupado varios minutos: vaciar las páginas antes de subir.

2026-11-30 (PR #252, regla corregida de breadcrumb): en vez de recapturar, se cambió en el lugar. ✍️ Settings — Consent
Templates y ⚙️ Settings — Billing & Ledger: se borró el `Heading 2` de las 13 `PanelLista` (Templates, Fee schedules,
Coverage tables). ⚙️ Settings — Employees: las 8 pestañas *Employee* de la ficha pasan a *Information* (texto y capa
`Tab - Information`). 🦷 Clinical Mode no se tocó: su rail es anterior al #250 y espera la recaptura de Treatment plan.

**Recapturar una página ya conectada a la library** (Locations, 2026-11-16): después de ordenar y arreglar, correr los
motores guardados en el archivo, en este orden y con `PAGES` = el nombre de la página: `motorLib`, `chipcountLib`, `binder`,
`reconectarRun`, `rebindRun` y `estilosRun`. Se corren con `new AsyncFunction('PAGES', 't0', 'LIM', código)(PAGES,
Date.now(), 45000)`. `rebindRun` puede pasarse de los 60 s de la herramienta; marca cada pantalla terminada, así que se
vuelve a correr y sigue. Al final, verificar en la sección: 0 instancias locales y los rellenos ligados a variables.

## Cómo se actualiza una página

Con el dev server andando (`npm run dev`, `:5182`) y el conector de Figma.

1. **Definir el flujo** en `scripts/figma/flujos/<módulo>.mjs`: `pagina`, `orden`, `resumen`, `jira` y los `flujos`,
   cada uno con `nombre`, `rol`, `jira`, `resumen` y sus `pantallas`. Una pantalla tiene `nombre`, `nota` (qué hace el
   usuario y qué responde la app), `ruta` si arranca de una URL (sin ella sigue desde la pantalla anterior) y `hacer`,
   los clics para llegar a ese estado (atajos en `flujos/_util.mjs`: `clic`, `escribir`, `llenar`, `menuFila`,
   `pasos`). `alto: 'fijo'` deja la pantalla al alto de la ventana (drawers, calendario, Clinical Mode).
2. **Capturar:** `npm run figma:capturar -- <módulo>` deja en `.figma-capturas/<módulo>/` un HTML por lote
   (`lote-N.html`) y el `manifiesto.json`. El script avisa con ✗ el paso que no pudo dar: se corrige el flujo, no se
   saltea. Sin argumentos captura todos los módulos.
3. **Vaciar la página** del módulo en Figma (borrar sus secciones y su encabezado) con `use_figma`.
4. **Importar** cada lote con `html_to_figma` (`cssSelector: ".fx-frame"`, `nodeId`: el id de la página) y hacer el
   `POST` del HTML a la URL que devuelve. Los lotes de una página se suben en orden.
5. **Ordenar** con `use_figma` y el código de `scripts/figma/ordenar.figma.js` (cambiando `PAGE_ID`): arma las
   secciones y apila todo.
6. **Arreglar** con `use_figma` y el código de `scripts/figma/arreglar.figma.js` (cambiando `PAGE_IDS`): pasa lo que
   llena su contenedor a Fill container, ancla lo absoluto a su borde y sube los íconos que el input tapaba (el ícono del
   buscador). Verifica cada contenedor: si algún hijo cambiara de tamaño, lo deja como estaba. Se puede repetir.
7. **Mirar** una sección con `get_screenshot` y, si cambiaron las cantidades, regenerar la portada
   (`npm run figma:portada`, importar `.figma-capturas/_portada/lote-1.html` en `0:1` y ordenar).
8. **Anotar** en esta tabla la página nueva, si la hay.

## Cómo funciona la captura

- `scripts/figma/capturar.mjs` abre la app con Playwright a 1512 × 1008, da los pasos de cada pantalla y la serializa
  (`scripts/figma/serializar.mjs`) a HTML autocontenido. Alrededor arma la documentación (encabezado, happy path,
  pasos y notas), también en HTML: el importador convierte todo a frames con auto layout.
- **Nombres de capa:** el importador nombra cada frame con su `aria-label`. Antes de serializar, a cada elemento se le
  pone el del componente de React que lo dibuja (leído del árbol de React; sólo componentes de `src/`, sin Radix, el
  router ni los providers).
- **CSS:** las media queries se resuelven al capturar y `vh`/`vw` pasan a variables por pantalla, porque el importador
  tiene otro tamaño de ventana. Lo que no se ve (`display: none`) se quita y lo `sticky` va en su lugar del flujo.
- **Alto:** si la que scrollea es la página, el frame toma su alto completo; si es un panel interno, la ventana crece
  hasta mostrarlo. Con un drawer o un diálogo abierto queda al alto de la ventana.
- **Dibujos pesados** (cada diente del odontograma, los gráficos de Extraoral e Intraoral) van como imagen: en vectores
  serían miles de capas por pantalla.
- **Orden de capas:** en CSS lo posicionado pinta arriba de lo que está en el flujo y en Figma manda el orden de las capas.
  El importador deja el ícono de un buscador *debajo* del input blanco, por eso no se veía: `arreglar.figma.js` lo sube.
- **Prueba de Fill container:** se copia una pantalla, se achica a 1100 px y se mira que nada se salga ni se tape. En
  Patients quedó sin nada fuera de los bordes; a ese ancho la tabla no entra (se cortan Status y Actions) porque no hay
  lugar, igual que en la app.
- Las imágenes van embebidas: el importador no baja recursos externos. `.figma-capturas/` no se versiona.

## Pendiente

- Fill container es una inferencia por geometría (un hijo que ocupa todo el ancho del padre, o el espacio que sobra): no
  lee el CSS. Figma sólo reparte el espacio por partes iguales, así que las columnas de una tabla no conservan sus
  proporciones al achicar (la más ancha absorbe). Para algo más fino habría que medir la app a dos anchos al capturar.

- Las piezas de documentación (`Doc / Step header`, `Doc / Chip · Jira`…) son frames con auto layout, no componentes
  de Figma con instancias. Si el archivo va a editarse a mano, conviene pasarlas a componentes.
- **El design system está en la página 🎨 Design System** (`design-reference/figma-design-system.md`): variables, estilos
  y componentes con variantes. Las pantallas ya usan sus instancias, variables y estilos; lo que no coincide con una
  variante exacta (botones fuera de la escala 28/32/36, colores sin token) queda como capas y está listado ahí.
- Las pantallas viven en este archivo, no en una library publicada: para usarlas desde otro archivo hay que publicar el
  design system como library.
- En celular y tablet la app cambia de layout; el archivo documenta el escritorio (1512). Los otros anchos están en el
  Storybook (*Devices*).

2026-11-30 (Vitals, #248 · #249 · #251): 🦷 Clinical Mode suma la sección *Clinical Mode — Vitals* (7 pantallas, `flujos/clinical-mode-6.mjs`):
vacío, mediciones cargadas, Height, BMI, error de validación, Saved y Vital measures. Se importó sólo ese lote; el encabezado
duplicado que trae cada captura se borró y su fila pasó al índice del encabezado de la página (09). `ordenar` y `arreglar`
corridos con el bridge; los motores de la library no. La pantalla Vitals de *Clinical Mode — Exams* sigue siendo la del 29/11.

2026-11-30 (PR #256, íconos en cuadrado celeste): en vez de recapturar, se cambió en el lugar con el Desktop Bridge.
💊 Patient record — Overview: las 64 cards clínicas (16 pantallas × 4) llevan el ícono en `CajaIcono / Icon - …` (32 px,
`color/brand/info-bg`, `radius/lg`, ícono en `color/status/dash-busy-fg`), el botón pasa a padding 8 arriba y abajo y las
filas de la grilla de 43.5 a 48. 🦷 Clinical Mode: los 400 contadores (100 barras × 4) llevan el cuadrado de 20 px con el
ícono de 14 (Link2 para Referrals, desde su SVG) y padding izquierdo 6; el elegido (Medications abierto), blanco al 20 %
con el ícono blanco. Ninguna barra se desborda a 1512. Pending documents quedó con los cuadrados de color de antes del
#254 hasta la recaptura de abajo. Ojo: no buscar en todo el archivo con `loadAllPagesAsync` (colgó el bridge
varios minutos); ir página por página.

2026-11-30 (recaptura de 💊 Patient record — Overview, después de #254 y #256): se recapturó la página entera con el
commit de `main` del día (4 flujos, 19 pantallas, un lote): Pending documents con el cuadrado celeste, el rótulo gris con
`Globo` y la acción primaria; las cards clínicas con `CAJA_ICONO`. `html_to_figma` respondió 504 y terminó igual (no se
reintentó). `ordenar` y `arreglar` con el bridge; motores de la library con `use_figma` (`motorLib` en dos tandas,
`chipcountLib`, `binder`, `reconectarRun`, `rebindRun`, `estilosRun`): 1132 instancias de la library, 0 locales. Ojo: el
bridge tarda en ver lo que hace `use_figma` (contó 0 instancias justo después); verificar con `use_figma`.

2026-11-30 (recaptura de 🧭 Header & Sidebar, después de #264): se recapturó la página entera desde la rama
`claude/saludo-docs` (2 flujos, 12 pantallas, un lote): el saludo en dos renglones con el calendario en `CAJA_ICONO`, el
logo como botón de colapsar y el Topbar alineado con el contenido. *Sidebar & header* suma *Expand from the logo* y
*Collapse from the logo*. `html_to_figma` respondió 504 y terminó igual (no se reintentó). `ordenar` y `arreglar` con el
bridge; motores de la library con `use_figma` (`motorLib`, `chipcountLib`, `binder`, `reconectarRun`, `rebindRun` en dos
tandas, `estilosRun`): 671 instancias de la library, 0 locales. **El `:hover` no se captura** (la serialización copia los
estilos sin el mouse; el tooltip sí entra porque es un elemento aparte): en esas dos pantallas el botón del logo se
desacopló y se le puso a mano el cuadrado blanco al 15% y el ícono de Lucide (`panel-left-open` / `panel-left-close`).
Las demás páginas siguen con el Topbar y el logo de antes hasta su próxima recaptura.

2026-11-30 (recaptura con el header nuevo, después de #264 y #267): se recapturaron las **16 páginas que usan el app shell**
con el commit de `main` del día (56 flujos, 235 pantallas): Dashboard, Patients, las cinco de Patient record, Scheduling,
Billing, las cinco de Settings, Notifications y Help. Quedan como estaban las que no tienen Topbar ni Sidebar: 📕 Cover,
🔐 Login, 🦷 Clinical Mode (su propio layout), 📧 Email y 📄 PDFs; 🧭 Header & Sidebar ya se había recapturado ese día.
- **Flujo corregido:** `settings-employees.mjs` › *Unsaved changes* cambiaba a la pestaña *Employee*, que desde #252 es
  *Information*; la captura fallaba en ese paso.
- **Subida en tres colas en paralelo:** 6 de los 17 lotes respondieron 504 y 5 de ellos quedaron a medias (entraron
  algunos flujos y otros no; el bridge, además, veía la página atrasada respecto del servidor: verificar con `use_figma`).
  En vez de reimportar la página entera, se armó un lote reducido (`faltan.html`) con los flujos que faltaban, pasando la
  clase de los que ya estaban de `fx-frame` a `fx-skip`, y después se reordenaron las secciones como estaban.
- `settings-locations-2` (Insurance Defaults) entró en la misma página: se descartó su encabezado y se sumó la fila 06 al
  índice del encabezado de Locations.
- Ledger (16 textos) y Billing (5) trajeron Liberation Mono: pasaron a Roboto Mono antes de ordenar.
- `ordenar`, `arreglar` (la copia de `rds.ds`) y los motores de la library con `use_figma`: 9.390 instancias de la
  library en las 16 páginas, 0 locales.
- 🧍 Patients se volvió a recapturar ese mismo día, después de #269 (ver abajo).

2026-11-30 (recaptura de 🧍 Patients, después de #269): la página entera con el commit de `main` (7 flujos, 25
pantallas): *Recent Patients* con 4 cards y "Show 6 more", terminando en el borde de la tabla. `html_to_figma` respondió
504 y los 8 frames terminaron de entrar ~4 minutos después: antes de reimportar, esperar y mirar la página con
`use_figma`. La primera captura falló al abrir pantallas porque Vite estaba reoptimizando dependencias y recargaba al
escribir en `.figma-capturas/`: con el server ya estable entró 25/25. `ordenar`, `arreglar` y los motores de la library
con `use_figma`: 1.987 instancias de la library, 0 locales.


2026-12-01 (recaptura de todo lo que cambió desde #255, hasta #306): se recapturaron **18 páginas** con el commit de `main`
`3b900b3` (76 flujos, 347 pantallas): las 16 del app shell, 🧭 Header & Sidebar y 🦷 Clinical Mode (que no se recapturaba
entera desde el 29/11). Quedan como estaban 📕 Cover, 🔐 Login, 📧 Email y 📄 PDFs (sin cambios desde su captura).
- **Flujos corregidos** (la app cambió debajo de ellos): `clinical-mode.mjs` (*Case actions* → ⋮ *Actions for this case*;
  *Start with consent* firma sólo el paciente, #250; se va `firmaProvider`), `clinical-mode-2.mjs` (*Radiography* rehecho con
  la lógica de red.dev, 7 pantallas: galería, Add Exam, visor, finding elegido, Add finding, Delete image y sin encuentro),
  `clinical-mode-3.mjs` (⋮ de una condición activa en bloques; se van *View full record* y *Discard*), `clinical-mode-4.mjs`
  (el ⋮ del encuentro dice *Edit*), `help.mjs` (sin buscador desde #276) y `settings-locations.mjs` (*No-show*).
- **Subida:** 6 de 25 lotes respondieron 504 y quedaron a medias, y algunos reintentos dieron 409 (*Upload has already been
  submitted*) o 500 (*Failed to generate Figma design*) sin haber entrado: se armaron lotes reducidos (`faltan-*.html`, la
  clase de lo que ya estaba pasa a `fx-skip`) hasta que entraron los 76 flujos. Después, en Clinical Mode y Locations se
  juntaron los encabezados de cada captura en uno solo (las filas del índice pasan al encabezado de la página y se
  renumeran) y se reordenaron las secciones en el orden de los flujos.
- Billing (5 textos) y Ledger (16) trajeron Liberation Mono: pasaron a Roboto Mono antes de ordenar.
- `ordenar`, `arreglar` y los motores de la library con `use_figma` (el Desktop Bridge no estaba abierto). Los motores se
  corrieron con un ejecutor que guarda en qué paso quedó cada página (`figma.root.getSharedPluginData('rds.run', 'etapas')`) y
  se vuelve a llamar hasta terminar; `rebindRun` de Clinical Mode necesitó cuatro vueltas. Verificado: 0 instancias locales.
- Las capturas de Clinical Mode no muestran la entrada animada (`EntradaClinica`): la captura corre con movimiento reducido.

2026-12-02 (#307): sin cambios en el archivo. Lo que quedó de #307 (cabecera del Dental chart en dos renglones, Forgot
password sin panel) es de celular y tablet; a 1512 px las pantallas son las mismas. Esos anchos están en el Storybook.

2026-12-02 (switches en dos formas, #310): en vez de recapturar, se cambió en el lugar con el Desktop Bridge (21 pantallas).
🛡️ Patient record — Insurance: en las 11 *Label - Switch* el switch pasa después de *Show plan history*. ⚙️ Settings —
Employees › *Employee detail*: *Is clinical practitioner* y después el switch, sin el *Yes* (el switch se llama
`Switch - Switch · Is clinical practitioner`). ⚙️ Settings — Locations: el `Toggle` de *Use this location as a billing
provider* (5 pantallas) y el de *Warn when the selected provider is not contracted* (4) pierde el *Yes / No*. El *Design
System* de Figma sólo tiene el `Switch` sin rótulo: no cambia. Las tablas en el celular (#311) no se ven acá (se documenta a
1512).

### Recorte de `CapaActiva` (2026-12-02)

`CapaActiva` (`lib/movimiento`, la usan `ui/tabs` y `ClinicalToolbar`) es una capa azul del ancho de toda la lista,
recortada con `clip-path: inset()` a la pestaña elegida para que se deslice. El importador no entiende el recorte y la
pintaba entera: todas las pestañas salían azules.

- **En la captura:** `serializar.mjs` pasa todo `clip-path: inset(<px>)` a una caja del tamaño del recorte, con su radio y
  `overflow: hidden`, y corre los hijos lo mismo. En Figma queda la capa `CapaActiva` del tamaño de la pestaña elegida,
  con *Clip content* y el texto blanco de esa pestaña adentro. Los `inset()` con `%` (`sr-only`) no se tocan. Probado
  importando Notifications en una página aparte: cada lista muestra sólo la elegida en azul, sin arreglo a mano.
- **En las páginas ya capturadas** se corrigió en el lugar, con el mismo resultado: 445 capas en 13 páginas (🦷 Clinical
  Mode 254, 💊 Overview 50, ⚙️ Locations 32, ⚙️ Billing & Ledger 21, 📅 Scheduling 20, 💳 Billing 15, 🩺 Dashboard 12,
  ⚙️ Employees 10, 🧭 Header & Sidebar 9, 💵 Ledger 8, ✍️ Consent Templates 6, 🔗 Relationships 4, ⚙️ Accounts 4). Cada
  módulo se recapturó con el serializador nuevo para saber qué pestaña estaba elegida en cada pantalla (flujo →
  `Step NN · …` → orden de la capa), y la capa se achicó a esa pestaña (la hermana `Tab - …` con la misma x y ancho),
  con *Clip content* y radio 6. Página por página con `page.loadAsync()`, nunca `loadAllPagesAsync`.
- Casos aparte: las capas que en la app están transparentes (lista sin pestaña elegida) no llegan a Figma y corren el
  orden, así que se ignoran al contar; la del *Gallery* de Clinical Mode sí llegó y quedó con opacidad 0. Las tres
  pantallas que no salieron en la recaptura (*Workflow selected*, *Generate Narrative*, *Clinical note*) usan la pestaña
  de las otras pantallas de su flujo, que es la misma. Las listas de una sola pestaña (*Medications*) ya se veían bien.
- 🔔 Notifications se había corregido antes de otra forma: la pestaña elegida tomó el relleno y los textos de la capa, y
  la capa se borró. Se ve igual. La próxima recaptura la deja como las demás.

2026-12-09 (permisos, #366; CON-4218, CON-4131): página nueva **🔒 Permissions** (`1073:4`, después de ❓ Help), porque la
regla cruza módulos. 5 flujos y 10 pantallas (`flujos/permissions.mjs`): Referral (New, el ⋮ y la ficha de sólo lectura),
Add Procedure, el Ledger del paciente, Export CSV de Billing y Settings (Account de sólo lectura y los switches del Ledger,
con *Insurance Write-off* del sistema). Dos cosas del proceso:

- **Los permisos dependen de la Location y recargar vuelve a Abril:** cada flujo abre `/`, elige la Location desde el
  selector (`sede()`) y navega sin recargar (`ir()`, `pushState`). El motivo se captura con `hover` sobre lo apagado: el
  tooltip entra porque es un elemento aparte.
- Capturado contra el worktree (`APP_URL=http://localhost:5213`), Liberation Mono pasado a Roboto Mono antes de subir.
