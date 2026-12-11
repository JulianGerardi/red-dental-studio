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
   error y el estado vacío van fuera de `role="table"` o dentro de su propia `row` > `cell`.
4. **Filas que se expanden.** `aria-expanded` va en un `<button>` con el chevron y nombre fijo (`Toggle details for …`), nunca en la fila ni en el `<tr>`. El nombre de
   cada fila (`rowLabel`) es único: en Billing con paciente elegido, descripción y fecha. El click en toda la fila sigue andando para el mouse.
   Se aplica en `DataTable` (`rowDetail`), Ledger y Treatment plan.
5. **Zonas con scroll propio** (Fee schedules, odontograma) llevan `tabIndex={0}`, `aria-label` y anillo de foco, para
   poder scrollearlas con el teclado (2.1.1).
6. **Menús.** Dentro de `role="menu"` sólo van ítems. Una acción en el encabezado del menú se arma con
   `DropdownMenuPrimitive.Item asChild` (ver "Mark all as read" en la campana). Un control dibujado dentro de un ítem
   (el Switch de Dark mode) va envuelto en `inert`.
7. **Popovers propios** (`role="dialog"` hecho a mano, como el selector de Location): al abrir, el foco entra al
   primer campo. Escape cierra y devuelve el foco al botón, y salir con Tab también cierra.
8. **Foco visible** (2.4.7). Todo control usa `focus-visible:outline-2 focus-visible:outline-dash-blue` o el del botón.
   Los de `.anillo` sin utilidad propia muestran su trazo entero con el teclado (`index.css`).
9. **Tamaño del objetivo** (2.5.8). Mínimo 24 × 24 px, o 24 px de separación. Por ejemplo, las flechas del stepper de
   `fields.tsx` son `size-6`.
10. **Encabezados de tabla ocultos.** Si un encabezado se oculta a un ancho, usar `sr-only` / `@…:not-sr-only` en vez
    de `hidden`, para que el lector siga leyendo los nombres de columna (`RangesTable`).
11. **Librerías externas.** La grilla periodontal trae inputs sin nombre y su propio `<main>`. `etiquetarPerio`
    (`PeriodontalExam.tsx`) les pone `aria-label` (`Probing depth Buccal, tooth 18`) y pasa el `<main>` a
    `role="presentation"`.
12. **Redimensionar columnas.** La manija (`role="separator"`) lleva `aria-valuenow` y `aria-valuemin`.

## Colores (aprobado por Julián, 2026-12-02)

13. **`ink-faint` no es color de texto.** Queda para íconos, bordes, separadores y lo deshabilitado (exento de
    contraste). Texto secundario, placeholders y horas: `ink-muted` (4.83 en claro, 5.15 en oscuro).
14. **Sobre fondo teñido** (`dash-count-bg`, `info-bg`, `surface-muted`), el texto secundario es `ink-medium`.
    `TARJETA_SELECCIONADA` ya lo hace con `[&_.text-ink-muted]:text-ink-medium`.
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
- `teclado.mjs`: recorre cada pantalla con Tab y anota los elementos sin foco visible o tapados. Revisar a mano lo que
  marca, porque los íconos hijos dan falsos "tapado".
