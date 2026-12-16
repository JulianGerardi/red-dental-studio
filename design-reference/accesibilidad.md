# Accesibilidad (WCAG 2.2 AA)

Objetivo: toda la app cumple WCAG 2.2 nivel AA. Se audita con axe-core (reglas `wcag2a`, `wcag2aa`, `wcag21a`,
`wcag21aa`, `wcag22aa` y `best-practice`) sobre las 49 rutas, en claro, en oscuro y a 390 px, más una pasada con
menús, drawers y diálogos abiertos y otra recorriendo cada pantalla con Tab. Primera pasada: 2026-12-02 (rama
`claude/wcag`).

## Reglas para código nuevo

1. **Landmarks.** Un solo `<main>` por pantalla: el de `AppShell`, o el de la página si está fuera del shell (Login,
   Forgot password, Clinical mode). Una página dentro del shell no abre otro `<main>`. Cada `<aside>` y `<nav>` lleva su
   `aria-label` propio (`App`, `Main`, `Patient`, `Patient record`, `Available times`, `Workflows`).
2. **Título de la pestaña** (2.4.2). Lo pone `useTituloDePagina` en `AppRoutes.tsx`: `<h1> · Confidentally`. Cada
   pantalla tiene que tener su `h1`.
3. **Tablas.** `DataTable` arma el patrón ARIA completo: `role="table"` > `row` > `columnheader` / `cell`. Todo hijo
   directo de una fila es una celda, también el checkbox, la manija de reordenar y las acciones. La paginación, el
   error y el estado vacío van fuera de `role="table"` o dentro de su propia `row` > `cell`. En celular la tabla es
   una lista (`role="list"` > `listitem`): la tira de *Select all* va antes, fuera de la lista.
4. **Filas que se expanden.** `aria-expanded` va en un `<button>` con el chevron y nombre fijo (`Toggle details for …`), nunca en la fila ni en el `<tr>`. El nombre de
   cada fila (`rowLabel`) es único: en Billing con paciente elegido, descripción y fecha. El click en toda la fila sigue andando para el mouse.
   Se aplica en `DataTable` (`rowDetail`), Ledger y Treatment plan.
5. **Zonas con scroll propio** (Fee schedules, odontograma) llevan `tabIndex={0}`, `aria-label` y anillo de foco, para
   poder scrollearlas con el teclado (2.1.1).
6. **Menús.** Dentro de `role="menu"` sólo van ítems. Una acción en el encabezado del menú se arma con
   `DropdownMenuPrimitive.Item asChild` (ver "Mark all as read" en la campana). Un control dibujado dentro de un ítem
   (el Switch de Dark mode) va envuelto en `inert`.
7. **Popovers propios** (`role="dialog"` hecho a mano, como el selector de Location): al abrir, el foco entra al
   primer campo. Escape cierra y devuelve el foco al botón, y salir con Tab también cierra. Los que no tienen campo
   (ficha rápida del Dashboard, detalle del turno, Allergies / Medication, contadores de la barra clínica) usan
   `useFocoEnPanel(ref)` (`lib/focoDeVuelta`): el foco entra al panel y al cerrar vuelve a quien lo abrió.
8. **Foco visible** (2.4.7). Todo control usa `focus-visible:outline-2 focus-visible:outline-dash-blue` o el del botón.
   Los de `.anillo` sin utilidad propia muestran su trazo entero con el teclado (`index.css`).
9. **Tamaño del objetivo** (2.5.8). Mínimo 24 × 24 px, o 24 px de separación. Por ejemplo, las flechas del stepper de
   `fields.tsx` son `size-6`. En pantallas táctiles (`pointer-coarse:`) el área crece sin mover nada: `AREA_TOQUE`
   para íconos, `TOQUE_LINEA` para un nombre o link suelto de una línea (nombres de paciente, encabezados que
   ordenan) y el `::after` que ya trae `Checkbox` (32 px). Lo que sólo aparece con el mouse encima (el tacho de una
   placa) queda a la vista con `pointer-coarse:opacity-100`.
10. **Encabezados de tabla ocultos.** Si un encabezado se oculta a un ancho, usar `sr-only` / `@…:not-sr-only` en vez
    de `hidden`, para que el lector siga leyendo los nombres de columna (`RangesTable`).
11. **Librerías externas.** La grilla periodontal trae inputs sin nombre y su propio `<main>`. `etiquetarPerio`
    (`PeriodontalExam.tsx`) les pone `aria-label` (`Probing depth Buccal, tooth 18`) y pasa el `<main>` a
    `role="presentation"`. El odontograma hace lo mismo con el suyo en `OdontogramEmbed`.
12. **Redimensionar columnas.** La manija (`role="separator"`) lleva `aria-valuenow` y `aria-valuemin`.

## Colores (aprobado por Julián, 2026-12-02)

13. **`ink-faint` no es color de texto.** Queda para íconos, bordes, separadores y lo deshabilitado (exento de
    contraste). Texto secundario, placeholders y horas: `ink-muted` (4.83 en claro, 5.15 en oscuro).
14. **Sobre fondo teñido** (`dash-count-bg`, `info-bg`, `surface-muted`), el texto secundario es `ink-medium`.
    `TARJETA_SELECCIONADA` ya lo hace con `[&_.text-ink-muted]:text-ink-medium`. Lo mismo sobre el color de estado
    de un turno (`TurnoCalendario`: profesional y sala). Una fila que no se puede elegir (Create claim) va en
    `ink-muted`, sin opacidad: se tiene que poder leer cuál es.
15. **Blanco sobre verde:** en claro, el fondo es `green-deep` (5.99) y en oscuro, `green` (5.05). Así se pintan
    Start / Complete encounter (`lib/encuentro.ts`) y el badge clínico `ok`.
16. **Azul de oscuro:** el token de rellenos `--color-dash-blue` pasó de `#357abd` (4.49) a `#3474b5` (4.87 con blanco
    encima). El texto azul de oscuro sigue en `dash-ring` (`#86a9d9`), y de ahí sale también `--color-appt-booked-fg`.
17. **Date picker:** los días de otro mes van en `ink-muted`, sin opacidad.
18. **Grilla periodontal:** el chip "None" de Periodontal Status usa `dash-blue` (`odontogram-theme.css`).
19. **Ítem destructivo de menú en oscuro:** el texto y el ícono van en `dash-bad-fg` (5.07). El `--destructive` de
    oscuro da 3.03 sobre el menú (`ui/dropdown-menu.tsx`).
20. **Chips de Periodontal Status activos:** las medidas claras (gr, plaque, gi, pd5, mpi) llevan texto `#1e2a3a`
    (5.66–7.34), y las demás, blanco. pd, cal y pi pasaron a un tono más oscuro (`#2563eb`, `#7c3aed`, `#4f46e5`;
    5.17–6.29), también en los puntos de `PeriodontalTabs`.

## Tablet y celular (2026-12-12)

21. **Foco al abrir un drawer.** Va al panel, no a la ✕: con teclado o con un link directo (`/…/new`) aparecía el
    cartel "Close" tapando el último paso, fuera de todo landmark. El primer Tab llega a la ✕.
22. **iOS no hace zoom al enfocar un campo.** Con letra de menos de 16 px, Safari agranda la pantalla al enfocar y la
    deja corrida. Se resuelve en `index.html`: en iPhone y iPad el `viewport` suma `maximum-scale=1` (el pellizco para
    agrandar sigue andando en iOS; en Android no se toca). La primera versión subía los campos a 16 px en celular y
    Julián la descartó el 2026-12-12: los buscadores se veían enormes. **No volver a agrandar la letra de los campos.**
23. **El foco vuelve a quien abrió.** Radix sólo lo devuelve si hay `Trigger`; los drawers y diálogos que se abren
    por estado usan `useFocoDeVuelta` (ya está en `ui/drawer` y `ui/dialog`).
24. **Grupos que no son listas.** La tira de placas del visor es `role="group"` con botones `aria-pressed`: tiene
    además el tacho y el "+", que un `listbox` no admite. En un `role="menu"` toda acción es un `DropdownMenuItem`
    (el *Reset* de Columns).
25. **Foco tapado por la barra de abajo** (2.4.11). En celular la barra fija tapaba el control al que se llegaba con
    Tab. `html` lleva `scroll-padding-bottom` con el alto de la barra (`--barra-inferior`): el navegador lo deja a
    la vista por encima.

Quedó pendiente de esta pasada, con propuesta para Julián: las zonas chicas de los diagramas Extraoral e Intraoral
(un ojo mide 22 × 12 px en celular y no hay otra forma de elegirlo) y el buscador dentro del menú de filtros
(`FilterMenu` con `search`, dos usos: un campo de texto no es hijo válido de `role="menu"`). El *Clear all* de ese
menú ya es un ítem.

26. **Celular: el control se ve en su medida y el área de toque crece sin verse** (2026-12-12). El escalón táctil
    (36/40/44) queda para tablet (`md:pointer-coarse:`); en celular los botones, pestañas y filtros miden lo mismo que
    en escritorio (28/32/36) y la clase `toque-celular` (en `index.css`, ya puesta en `ui/button`, `ui/tabs` y
    `ui/filter-menu`) les suma 4 px invisibles arriba y abajo. Un control propio que se toca lleva esa clase.

## Panel Accessibility (2026-12-13)

Sin historia de Jira (se buscó *accessibility*, *WCAG*, *contrast* y *font size* en `CON`). Lo pidió Julián con una
grabación del panel de asteroidtechs.com: las mismas ayudas, armadas con las piezas de Confidentally.

27. **El panel no reemplaza las reglas de arriba: suma ajustes de cada persona.** Botón con el ícono de acceso universal
    (`IconoAccesibilidad`: la figura de brazos abiertos en un círculo, dibujada con el trazo de lucide; el `Accessibility`
    de lucide es una silla de ruedas en movimiento y a 20 px no se reconocía, Julián 2026-12-14)
    al lado de la campana (`layout/Topbar`) y arriba a la derecha del login; abre el drawer *Accessibility*
    (`components/accesibilidad/PanelAccesibilidad.tsx`). Todo se aplica al tocarlo, sin Save, como el tema de
    Preferences; se guarda en el navegador (`preferences:accessibility`) hasta que haya backend. `lib/accesibilidad.ts`
    lee, guarda y pone las clases en `<html>`; `main.tsx` las aplica antes de pintar.
    - **Text size** (Default, Large 115 %, Extra large 130 %): crece sólo la letra. `vite.escala-texto.ts` (PostCSS)
      multiplica cada `font-size` fijo por `--escala-texto`; las medidas de los controles no cambian, así no se
      rompen los anchos. Un tamaño puesto con `style={{ fontSize }}` no escala: usar clases.
      `ui/data-table` ensancha sus columnas en la misma proporción (si no entra, scrollea dentro de su caja, como
      siempre). Una fila armada para un ancho fijo usa la variante `letra-grande:` para bajar de renglón (la barra de
      Clinical Mode). Auditado en 63 rutas a 1440, 1280, 820 y 390 px con Extra large: 0 pantallas desbordan.
      **2026-12-14:** `ui/data-table` llama a `useAjustes()` siempre, antes de mirar el ancho. Adentro del ternario
      la cantidad de hooks cambiaba al cruzar 768 px y la app quedaba en blanco (girar una tablet chica, achicar la
      ventana, zoom al 200 %). Un hook nunca va dentro de `? :`, `&&` ni `||`.
    - **High contrast** (`.contraste`): texto a 7:1, bordes sólidos, links subrayados y foco con halo amarillo. Los
      valores claros son los del portal del paciente; en oscuro suben texto y líneas con los grises que ya hay. Sin
      elegir nada sigue al "Aumentar contraste" del dispositivo (`prefers-contrast: more`).
    - **Grayscale** (`.gris`): `filter` en `<html>`, que no rompe lo `fixed`.
    - **Underline links** (`.subrayar-links`): los `a[href]` y los botones que se leen como link (`variant="link"`),
      en el contenido; no el menú ni las pestañas.
    - **Reduce motion** (`.sin-movimiento`): corta animaciones y transiciones por CSS. Las hechas en JS preguntan
      `sinMovimiento()` (dispositivo o panel) en vez de `matchMedia('(prefers-reduced-motion: reduce)')`.
    - **Text reader**: lee en voz alta (Web Speech API, sin servicio externo) lo que se señala con el mouse, se
      enfoca con el teclado o se toca; lo que está leyendo lleva `data-leyendo` (borde azul). Sin soporte en el
      navegador, la fila queda apagada con *Not available in this browser.*
      **Voz (2026-12-14, pedido de Julián: "se escucha re mal"):** elige la voz femenina más clara del dispositivo en
      el idioma de la página (Natural/Neural/Premium, después Enhanced, después Google, después la común) y lee con
      `rate` 0.85 (Julián lo eligió de oído entre 0.75, 0.85 y 0.95) y espera 120 ms después de `cancel()`: si no, Chrome
      (Google US English) se come el comienzo de la frase. Sin voz femenina queda la del navegador. En un Mac sale Samantha; antes caía una al azar (Albert, Bahh…).
    - **Reset** vuelve todo a como venía. Filas = el switch entero (patrón de *Dark mode* en el menú de cuenta);
      tamaños = cards con punto (patrón de *Theme* en Preferences, flechas con `lib/flechasRadio`).
    - **Lo que no se trajo de la referencia y por qué:** *Compatibilidad con lectores de pantalla* y *con teclado*
      (la app ya lo cumple siempre: un switch que no hace nada sería mentira), *Teclado virtual* y *Control por voz*
      (no hay pieza ni pedido), *Declaración de accesibilidad* (no existe el texto: lo tiene que dar Confidentally).
    - **A validar:** las voces del Text reader cambian según el navegador y el dispositivo; Extra large corta más
      textos largos (puntos suspensivos) en tablas y cards angostas; el foco amarillo es el único color nuevo.

## Excepción documentada: tamaño de objetivo en la grilla periodontal

Los inputs de sondaje (≈16 px de alto), los botones de placa (16 px) y los de furcación (15.7 × 20 px) no llegan a
24 px (2.5.8). Se dejan así a propósito: es un chart clínico denso, con 32 dientes × 6 sitios por arcada. Agrandarlos
obliga a sacar la grilla de una pantalla. Todos se pueden usar con el teclado y tienen nombre (`etiquetarPerio`).
Es la única excepción que acepta la auditoría.

## Cómo se audita

Los scripts viven fuera del repo. Se compila con `npx vite build --outDir <dist>`, Playwright sirve ese `dist` y axe
corre en cada ruta:

- `audit.mjs <dist> <out.json> <ancho> <Light|Dark>`: la página como carga.
- `overlays.mjs`: abre los menús (`aria-haspopup`) y los botones New, Add, Edit, Filter, etc. Audita sólo la capa
  abierta y anota si el foco entró en ella.
- Pasada de tablet y celular (2026-12-12): 64 rutas a 390 × 844, 320 × 568, 820 × 1180 y 1180 × 820 con toque
  emulado. Playwright no emula `pointer: coarse`: el script reescribe esas media queries para que valgan. Mide
  desborde de página, objetivos de menos de 24 px (con su `::after`), campos de menos de 16 px y texto cortado.
- `teclado.mjs`: recorre cada pantalla con Tab y anota los elementos sin foco visible o tapados. Revisar a mano lo que
  marca, porque los íconos hijos dan falsos "tapado".
