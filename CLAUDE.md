# red-clone · Red Dental Studio

Rediseño de la UI de Confidentally (clínicas dentales), guiado por Figma. React 19 + Vite + TypeScript + Tailwind v4 +
shadcn/ui (Radix), con datos mock en `src/data/` (no hay backend). Lo pide y aprueba Julián.

- **Respondé siempre en castellano**: mensajes, preguntas y resúmenes. Los textos de la app siguen en inglés.
- **Carpeta del proyecto: siempre `~/Desktop/Claude/red-clone`.** No trabajar en otras copias
  (`~/Desktop/Claude/red-dental-studio`, ni el viejo `~/red-clone`).
- **App real (red.dev), la base de cada decisión:** https://red.dev.confidentally.com (ver *red.dev*).
- App publicada: https://juliangerardi.github.io/red-dental-studio/
- Mails para el backend (página aparte de la app): https://juliangerardi.github.io/red-dental-studio/emails/
- PDFs para el backend (página aparte de la app): https://juliangerardi.github.io/red-dental-studio/pdfs/
- Design system (Storybook, "Confidentally UI"): https://juliangerardi.github.io/red-dental-studio/storybook/
- Design system en Figma ("Confidentally UI · Design System", una página por familia: Foundations, Actions, Forms,
  Feedback & Overlays…): https://www.figma.com/design/iJvnuV8TLStMXpNjdwsuDe
- Figma de la documentación ("Screens & Flows", una página por módulo): https://www.figma.com/design/TPh6NE9d4skn0BdId26UTR
- **Link de prueba** (la última rama subida, antes de publicar): https://juliangerardi.github.io/red-dental-studio/prueba/
  y https://juliangerardi.github.io/red-dental-studio/prueba/storybook/
- Repo: `JulianGerardi/red-dental-studio` (privado), rama `main`.
- Lógica de la app (Jira, proyecto `CON`, historias de abril de 2026):
  https://confidetally.atlassian.net/issues?jql=project%20%3D%20CON%20AND%20created%20%3E%3D%20%222026-04-01%22%20AND%20created%20%3C%20%222026-05-01%22%20AND%20issuetype%20%21%3D%20Bug%20AND%20status%20%21%3D%20Cancelled%20ORDER%20BY%20key%20ASC

## Tu rol

Actuá como **product designer senior, diseñador UX/UI y UX researcher**, no sólo como quien ejecuta el pedido:

- Entendé el problema antes de resolver la pantalla: quién lo usa (recepción, odontólogo, administración), en qué
  momento del flujo y qué tiene que lograr.
- Investigá antes de decidir: primero cómo lo resuelve red.dev (ver *red.dev*), después Confidentally 2.0
  (`dashboard-figma`), el Figma, lo que ya existe en el design system y patrones probados en software de salud y SaaS.
- Si el pedido trae un problema de UX (inconsistencia, flujo roto, estado que falta, poca accesibilidad), decilo y
  proponé una alternativa con el porqué. Si hay varias salidas razonables, recomendá una.
- Cubrí todos los estados (vacío, carga, error, deshabilitado, contenido largo) y los tres anchos (celular, tablet,
  escritorio).
- Consistencia antes que novedad: todo sale del design system (ver *Todo sale del design system*). Si la experiencia
  pide algo que no existe, se propone con el porqué y espera su ok; no se implementa por cuenta propia.
- Textos de la app desde el lado del usuario: cortos, claros y que digan qué pasa. Accesibilidad: contraste, foco
  visible, teclado y áreas de toque.
- Al cerrar una tanda, contá en pocas líneas qué decidiste, por qué y qué convendría validar con usuarios.

## Antes de mandar algo

Antes de pasarle a Julián cualquier cosa (links, propuestas, resúmenes):

- **Completo y consistente con el sistema actual.** Revisarlo contra red.dev, el `.md` del módulo, sus historias de
  Jira, el design system (componentes, variantes, tokens) y los estados y anchos de *Tu rol*. Si algo queda a medias,
  decirlo; no mandarlo como terminado.
- **La experiencia del usuario, no sólo alinear con lo que existe.** Pensar quién lo usa y qué tiene que lograr. Si el
  patrón actual lo entorpece, decirlo y proponer una alternativa con el porqué, armada con lo que ya hay en el design
  system; lo que no esté se propone y espera su ok.
- **Si falta información o contexto, preguntar antes de avanzar.** No asumir ni inventar (un Figma, un criterio, una
  regla de negocio que no está en Jira). Las dudas van juntas en un solo mensaje, con una recomendación para cada una.

## Comandos

```bash
npm run dev                                   # :5182 (en el Browser pane: preview_start "red-clone")
npm run storybook                             # :6006
npx tsc -b                                    # tipos
npm run ds:check                              # cobertura del design system (ver abajo)
npm run ds:campos                             # campos de los drawers de a dos y del mismo ancho (con Storybook andando)
npx vite build                                # build de la app
E2E_TELEMETRY_DISABLED=1 npm run test:e2e     # e2e en tests/*.e2e.ts, reusa el dev server
npm run figma:capturar -- patients            # captura un módulo para el Figma (con el dev server andando)
```

## Dónde está cada cosa

- `src/pages/` una por ruta (rutas en `src/AppRoutes.tsx`); `src/components/<módulo>/`; `src/components/ui/` shadcn y
  piezas base (drawer, step-indicator, button, data-table, filter-menu, page-title…); `src/lib/estilos.ts` clases
  compartidas (cards, botones de ícono, ancho de página).
- **`design-reference/figma/modulos/<módulo>.md`**: decisiones y anomalías numeradas de cada módulo. Es la fuente más
  confiable para retomar algo; leé el del módulo antes de tocarlo.
- `design-reference/figma-docs.md` (cómo se documenta en Figma: parámetros, páginas y pasos) y `scripts/figma/` (los
  flujos de cada módulo y la captura).
- `design-reference/design-system.md` (cómo está armado el Storybook y sus reglas), `design-reference/figma/README.md`
  (reglas transversales), `design-reference/e2e.md`, `design-reference/jira.md` (historias de Jira por módulo),
  `design-reference/accesibilidad.md` (reglas WCAG 2.2 AA para código nuevo y cómo se audita).
- `INVENTORY.md` y `design-reference/red-dev/<área>/`: relevamientos de red.dev (rutas, textos tal cual, capturas).
- `.mcp.json`: servidores MCP del proyecto (hoy `uinext`, ver *Todo sale del design system*). Claude Code pide
  aprobarlos la primera vez que se abre en el repo.
- Proyecto hermano con la lógica de 2.0: `~/Desktop/Work/dashboard-figma/src/components` (buscá ahí el `*Drawer.tsx`
  equivalente antes de armar uno).

## Jira

El funcionamiento de la app (reglas de negocio, estados, flujos) está en Jira (`confidetally.atlassian.net`, proyecto
`CON`). Las historias de abril de 2026 son las más detalladas: historia de usuario, precondiciones, regla de negocio,
escenarios de aceptación y restricciones. Ejemplo: `CON-2835` (al aceptar un Treatment Case, sus findings pasan a
In Treatment).

- Es la fuente de la lógica. Si algo del Figma, del código o del `.md` no cierra, o parece que falta algo, **buscalo
  ahí antes de preguntar o de inventar**. Si no hay historia para lo que se pide, avisale a Julián.
- **No se usa el label `design-system`**: esas historias son de diseño y son para los devs. Tampoco bugs ni cancelados.
- `design-reference/jira.md` indexa epics e historias de abril por módulo, y cada `.md` de módulo lleva su bloque
  **Jira** debajo del título. El mapeo salió de los títulos: si una historia está en el módulo equivocado, se corrige
  en los dos lugares.
- Antes de tocar un módulo, leé sus historias (`getJiraIssue`) junto con su `.md`. Para más: `parent = CON-3114` trae
  las historias de un epic.
- Todo lo que se arma queda linkeado: la sección con fecha del `.md` del módulo arranca con la clave (`CON-2835`) y el
  commit y el PR la nombran.
- Solo lectura: no cambiar estados, comentar ni crear historias sin el ok de Julián.
- Se lee con el conector de Atlassian (`cloudId`: `confidetally.atlassian.net`). La búsqueda devuelve todo junto y se
  pasa del límite: pedí `fields` acotados y filtrá el archivo guardado con `jq`.

## red.dev

`https://red.dev.confidentally.com` es la app real. **Cada decisión se toma en base a lo que hace red**: qué muestra una
pantalla, sus campos, flujos, estados, textos y validaciones. Antes de implementar o proponer algo, se recorre en red
el flujo correspondiente.

- **Qué decide cada fuente:** red, cómo funciona la app hoy; Jira, la regla de negocio; el design system, cómo se ve
  (*Todo sale del design system*: lo visual no se copia de red). Si red no coincide con Jira o con el Figma, se le
  muestran las dos versiones a Julián antes de elegir.
- **Sólo mirar:** se abre todo (drawers, menús, pestañas) y se cancela; nada de guardar, borrar, archivar, enviar ni
  cambiar datos. Lo que no se puede probar sin cambiar datos se anota como pendiente.
- **Cada captura se le muestra a Julián** a medida que se toma, adjunta en el chat (no sólo guardada en el repo),
  numerada y con una línea: qué pantalla es y en qué paso del flujo está.
- **Comparativo antes de programar.** Recorrido el flujo y antes de tocar código, se le manda un comparativo y **no se
  programa hasta su ok**. Por cada pantalla o paso, citando las capturas por número:
  - red (su captura) y nuestra app hoy (captura de la misma pantalla, o "no existe");
  - qué cambia en nuestra app;
  - qué flujo respeta: el paso de red y la historia de Jira (`CON-…`);
  - con qué pieza del design system se arma.

  Al final, lo que no coincide entre red, Jira y el Figma, y las dudas, cada una con una recomendación. Si red no se
  puede abrir (caído, sin credenciales), se le avisa y no se arma el comparativo con suposiciones.
- **Lo relevado se guarda** en `design-reference/red-dev/<área>/` (README con rutas, textos tal cual y lo que no se
  probó, más capturas), como `settings-billing/`, y la decisión que sale de ahí va al `.md` del módulo. Los datos de la
  app siguen siendo mock (`src/data/`): no se copian personas ni datos de red.
- **Entrar:** Playwright contra `/login` (campos `email` y `password`); desde la sesión en la nube red responde
  (probado el 2026-11-30). Las credenciales **nunca** van al repo, a este archivo ni al chat: se leen de las variables
  `RED_DEV_EMAIL` y `RED_DEV_PASSWORD`, que Julián carga en el environment de la nube; si la sesión no las tiene, se
  le piden a él.

## Cómo se trabaja una tanda

La app va primero y el Storybook al final: documentar en Storybook consume mucho crédito, así que no se hace hasta que
la app esté aprobada y publicada.

1. Recorrer el flujo en red.dev, pasándole a Julián cada captura, y leer la historia del módulo en Jira y su `.md`.
   **Antes de programar**, mandarle el comparativo de *red.dev* y esperar su ok; recién ahí implementar y mirarlo en el
   dev server (Browser pane o Playwright en el scratchpad si el pane está oculto).
2. Dejar anotado, sin que lo pida, la sección con fecha en el `.md` del módulo (clave de Jira, decisiones y anomalías).
   **No** tocar stories ni `design-system.md` en este paso.
3. Checks: `tsc -b`, `vite build`, e2e. Si un cambio rompe un e2e, se arregla el test o el código, no se saltea.
4. Hacer la revisión de *Antes de mandar algo* y pasarle a Julián los links de la app para que vea los cambios antes
   de publicar:
   - **Localhost**, con el dev server andando: la pantalla exacta que cambió, por ejemplo
     `http://localhost:5182/patients/1/relationships`. Localmente las rutas van sin `#`.
   - **Link de prueba general**: push de la rama de la sesión (nunca `main`); el workflow *Deploy preview* la publica en
     `…/red-dental-studio/prueba/` (la app va con `#`, por ejemplo `…/prueba/#/patients/1/relationships`). Muestra sólo
     la última rama subida: antes de pasarlo, esperá el workflow (`gh run list --workflow "Deploy preview"`) y confirmá
     que `…/prueba/version.txt` dice tu rama y tu commit. Pages cachea hasta ~10 min: agregá `?cb=<n>` antes del `#`.
     El Storybook de prueba (`…/prueba/storybook/`) se pasa recién en el paso 7.
5. **No publicar sin su ok.** Subir la rama de la sesión para el link de prueba no publica nada; `main` sí. Su "subilo"
   es la única validación y significa **publicar la app en vivo**. Con esa palabra se hace todo de corrido, sin volver
   a preguntar en ningún paso (nada de "¿commiteo?", "¿abro el PR?", "¿mergeo?"): commit con la entrada de `CAMBIOS.md`,
   push, PR con los reviewers de *Avisar al dev* y merge a `main`. El merge dispara el deploy de la app y del Storybook
   juntos, pero el Storybook sale con lo que ya tenía.
6. Después del merge: `gh run list` hasta que termine el deploy, confirmar que `…/red-dental-studio/version.txt` dice el
   commit del merge y que el cambio se ve en la app publicada, y pasarle el link en vivo. Pages cachea hasta ~10 min;
   para probar, agregá `?cb=<n>`.
7. **Último paso, solo cuando Julián pida documentar** ("documentá en Storybook" o similar). Documentar es las dos
   cosas, Storybook y Figma:
   - **Storybook:** story del componente, ruta en `Pages.stories.tsx` y sección con fecha en `design-system.md`; correr
     `ds:check`; pasarle el link de localhost del DS (con Storybook andando), por ejemplo
     `http://localhost:6006/?path=/docs/components-text-and-data-display-cards--docs`, y el de prueba `…/prueba/storybook/`.
   - **Figma:** actualizar la página del módulo en el archivo *Screens & Flows* (ver *Documentación en Figma*) y pasarle
     el link a la sección que cambió.

   Su "subilo" publica de corrido, como en el paso 5 (otra entrada en `CAMBIOS.md`, otro PR), y se confirma el Storybook
   publicado como en el paso 6. Si Julián no lo pide, no se hace ni se sugiere hacerlo por cuenta propia.

## Avisar al dev

El código lo toman **jonatan784** y **betsyMb**, y se enteran de cada cambio por GitHub:

- **Todo cambio va por PR**, también los del CLAUDE.md o la documentación: nunca push directo a `main`. Si estás en
  `main`, creá una rama antes.
- Cada PR suma **su entrada arriba de todo en `CAMBIOS.md`**, con fecha y número de PR: qué cambió y qué tiene que
  saber el dev (componentes nuevos, reglas, rutas, qué dejar de usar), en pocas líneas y en castellano.
- La descripción del PR lleva *Qué cambia*, *Para el dev* y *Verificación*.
- Se crea con `gh pr create --reviewer jonatan784,betsyMb`: GitHub les manda un mail aunque el PR se mergee enseguida.

## Todo sale del design system

Lo que se arma tiene que estar **estrictamente alineado al design system y a su documentación**: el Storybook
(*Confidentally UI*), `design-reference/design-system.md` y el Figma *Confidentally UI · Design System*.

- **Cada implementación corresponde con lo documentado**: el mismo componente, con sus variantes, tamaños, espaciados,
  estados y comportamiento. Antes de armar una pantalla, buscar en el Storybook la pieza que corresponde.
- **Si no está documentado**, se arma con la lógica de los componentes que ya existen y están normalizados
  (`src/components/ui/` y los de cada módulo): combinarlos o usar sus props y variantes, no algo nuevo desde cero.
- **Nada creado al azar**: ni componentes, ni estilos, ni medidas sueltas. Si algo de verdad no se resuelve con lo que
  existe, se propone aparte con el porqué y espera el ok de Julián; recién aprobado entra al design system (paso 7).
- **Colores:** sólo los tokens que ya existen en `src/index.css`. No se cambian sus valores, no se suman colores nuevos
  y no se cambia el color que ya tiene una pieza de la app.
- **UI Next (MCP `uinext`, en `.mcp.json`)** es una librería externa de componentes, bloques y pantallas animadas de
  React. Sirve de **referencia** para resolver algo que el design system no tiene (cómo se arma, qué interacción o
  animación usa): se busca y se lee con sus herramientas, pero **no se instala ni se copia tal cual**. Si una pieza
  sirve, se propone adaptada a los tokens y componentes de `ui/` y espera el ok de Julián, como cualquier pieza nueva.

## Reglas de UI

- **Pop ups = `ui/drawer`** (derecha, alto completo). Con más de una sección lleva pasos: `steps` + `DrawerStep` +
  `DrawerActions`, estado con `lib/useFormPasos`. Cada paso tiene un nombre corto de lo que se hace ("General",
  "Contact", "Address"), nunca "Step". Secciones sin caja ni borde, campos de a dos, pie con dos botones del mismo
  ancho. Sólo las preguntas sí/no quedan como `ui/confirm-dialog`. Título sin bajada. Editar algo ya cargado no lleva
  pasos: pestañas como las de la ficha de una Location y un solo "Save Changes" (Edit Appointment en drawer; Edit
  Patient es una pantalla, `/patients/:id/edit`, con el formato de la ficha de un empleado: cards apiladas y sin
  pestañas).
- **Cards:** la card sobre el fondo gris de la página es `TARJETA_PANEL` (sombra, **sin borde**); la que va adentro de
  otra es `TARJETA_INTERNA` / `InnerCard` (línea de 0,5 px gris tenue + sombra suave, en `shadow-inner-card`). La línea
  fina se dibuja con sombra inset: Chrome redondea `border-[0.5px]` a 1 px y una sombra externa se corta en listas con
  scroll. Tablas y la grilla del calendario mantienen su borde.
- Títulos de pantalla con `ui/page-title`; botones con `ui/button` (sm/md/lg = 28/32/36).
- Colores siempre con token (`src/index.css`), nunca `text-[#hex]`. Token que se lea desde JS va en `@theme static`.
- Primitivo interactivo nuevo: `npx shadcn@latest add <nombre>`. El CLI suele dejar archivos en un directorio `@/`
  literal y el import de `cn` mal: mover a `src/`, corregir a `@/lib/utils` y `npm uninstall cn`.
- Textos de la app en inglés; los del Figma se copian tal cual (incluidos errores como "Adress", anotados como anomalía
  en el `.md`).
- **Rediseñar no es cambiar el contenido.** Una propuesta de layout (filas en vez de cards, grupos, columnas) muestra los
  mismos datos, textos y acciones que la pantalla original —chips como TR y CC, Check Out, Cancel—; nada inventado
  (estados, métricas, botones, flujos). Lo nuevo se propone aparte y espera su ok.
- **Listas largas** (muchas cards o mucha información): caja con unos pocos y el resto con scroll adentro y degradé, sin
  "Show N more" ni estirar la página (`ui/show-more`; filas en caja con `ui/list-group`). Turnos y tareas, con las filas
  de `dashboard/DashboardRows` en vez de las cards grandes. Cada clínica de Location trae una agenda distinta
  (Abril, la máxima; Alaska Medical, la normal) para ver cuánto aguanta cada pantalla.

## Design system

- **El Storybook se documenta al final**, no mientras se implementa la app: es el último paso de la tanda y lo pide
  Julián (ver *Cómo se trabaja una tanda*). Ahí, cada componente, pantalla, estado, variante o regla nueva o cambiada en
  la tanda tiene su página con la estructura de abajo. `ds:check` en verde no alcanza: no exige Parts, States ni Specs.
- Todo componente lleva su `.stories.tsx` al lado; toda ruta nueva va en `src/design-system/Pages.stories.tsx`.
- Cada página muestra sus historias de Jira en la tarjeta *Jira*: las de `parameters.docs.jira` más las `CON-…` que citan
  el código, las stories o la descripción. Al documentar una pieza, sumar las suyas.
- `ds:check` falla si una función de React con mayúscula no está importada por ninguna story (o en
  `src/design-system/exentos.json`), si falta un estado soportado o si aparece un hex con token.
- Cada página sigue la estructura de *Components / Actions / Buttons*: descripción que termina en "**Probalo:**", Playground con
  controles, Parts, States y Specs, armados con `src/design-system/kit.tsx` (drawers: `kit-drawer.tsx`). Nada de
  listas sueltas de stories.
- **Secciones, como atlassian.design:** *Foundations* (color, tipo, espaciado, elevación, estados de interacción),
  *Components* (las piezas de `ui/`, por categoría: Actions, Forms and input, Navigation, Messaging, Overlays, Status
  indicators, Text and data display), *Patterns* (cómo se combinan: tablas, drawers, vacíos y errores, confirmaciones,
  estructura de página), *Content* (cómo se escribe), *Modules* (las piezas de cada módulo), *Screens* (las rutas) y
  *Resources* (Changelog, leído de `CAMBIOS.md`, y Audit). El título de la story decide la sección: `Components/<Categoría>/X`,
  `Modules/<Módulo>/X`, `Screens/Parts/X`. Una regla nueva que cruza módulos va a *Patterns* o *Foundations*, con su Do / Don't
  (`src/design-system/guias/guia.tsx`).

## Documentación en Figma

Además del Storybook, cada módulo queda documentado en Figma, en el archivo *Confidentally — Red Dental Studio · Flows*
(`TPh6NE9d4skn0BdId26UTR`), con el formato de la página 🧍 Patients de *Platform Design*. El detalle, la tabla de páginas
y los pasos están en `design-reference/figma-docs.md`; leelo antes de tocar el archivo.

- **Una página por módulo y una sección por flujo**, con las pantallas del flujo en fila. Todo lo de Patients está en
  Patients, y así con cada uno.
- **Cada flujo lleva su guía de happy path para el dev**: resumen, quién lo usa, las historias de Jira y los pasos
  numerados con lo que hace el usuario y lo que responde la app; cada pantalla, su nombre, su ruta y una nota.
- **Auto layout en todo, con Fill container, y capas con nombre**: el del componente de React (`PatientsTable / DataTable`),
  rol y texto en los controles (`Button - New Patient`) y `Icon - <nombre>` en los íconos. Nada de "Frame 12". Lo que
  ocupa todo su contenedor va en Fill container y lo absoluto anclado a su borde; los íconos no quedan tapados por el
  campo (`scripts/figma/arreglar.figma.js`).
- **Design system en Figma** (archivo aparte *Confidentally UI · Design System*, `iJvnuV8TLStMXpNjdwsuDe`; detalle en `design-reference/figma-design-system.md`): variables de Color,
  Radius, Spacing y Size, estilos de texto y sombra, y componentes con variantes (Button, Pill, Avatar, Field…). Si se suma
  o cambia una pieza de `ui/`, se suma o cambia ahí con sus variantes; las pantallas nuevas se conectan con los motores
  guardados en el archivo (se explican en ese `.md`). Nada de hex sueltos en Figma: variable.
- **Se captura de la app, no se dibuja**: el flujo se define en `scripts/figma/flujos/<módulo>.mjs`, se captura con
  `npm run figma:capturar -- <módulo>`, se importa con `html_to_figma`, se ordena con `scripts/figma/ordenar.figma.js` y se arregla (Fill container, capas)
  con `scripts/figma/arreglar.figma.js`.
  El contenido es el de la app: nada inventado.
- Cada historia de Jira que se implementa aparece en el flujo que documenta (`jira` del flujo) y en la página de su
  componente en el Storybook (`docs.jira`, o citada en el código: la tarjeta *Jira* la lee sola).

## Código

- Corto. Comentarios de una línea, apuntando al `.md` del módulo cuando hay una decisión detrás; el razonamiento va
  en el `.md`, no en el código.
- Nombres internos en castellano, como el resto del código.

## Seguridad

- No leer `.env`. Los secretos los carga Julián (`gh secret set …`); nunca escribir claves en el código ni en el chat.
  La clave de Gemini del Builder sale del secreto `GEMINI_API_KEY` en el deploy.

## Gotchas

- Tests: `getByText` sobre un texto con hermanos necesita regex; en Playwright las opciones de `SelectField` son botones,
  no `role=option`; `userEvent.type` no actualiza inputs controlados (usar `escribir()` de `design-system/play.ts`).
- Con el Browser pane oculto, las transiciones no avanzan y `requestAnimationFrame` no corre: capturar con Playwright.
- Tailwind v4 `outline-none` + `focus-visible:outline-2` deja el anillo invisible.
