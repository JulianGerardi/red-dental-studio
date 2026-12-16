# Login

**Jira:** sin epics ni historias de funcionamiento (revisado el 2026-10-24).

Figma 3749:72258 ("Log in"). El frame trae dos variantes que comparten la
misma card de la derecha y cambian el panel de la izquierda: una con un
degradé azul liso y otra con una foto de la clínica.

## Estructura del frame

Card partida en dos: panel izquierdo a sangre y formulario a la derecha con
logo en círculo, "Welcome! Dentist Salud", bajada, Email, Password con ojo,
botón Login, "Don't have an account? Sign up" y el pie "© 2025 ALL RIGHTS
RESERVED | CONFIDENTALLY".

## Anomalía: "Forgot your password?" dos veces

El frame lo pone **dos veces seguidas**: como texto a la derecha del label
"Password" y otra vez como link azul debajo del campo. Son el mismo destino,
pegados. Va una sola vez, en la fila del label -que es donde el usuario lo
busca-; el de abajo se descarta. Anomalía del mismo tipo que "Charge
Adjustment (+)" abriendo un modal titulado "New Credit (+) Adjustment", ver
`ledger.md`.

## El panel de la izquierda muestra la app, no un campo liso

> Historia: estas vitrinas salieron el 2026-12-02. Lo vigente está en *Decisión final*, al pie.

Pedido de Julián: el mismo tipo de login que el del proyecto hermano
-que usa el panel para mostrar pantallas reales animadas- pero con la
estética de acá. Se toma el azul del Figma
(`linear-gradient(150deg,#1d56bc,#2f74f5,#0043c7)`, los mismos tres azules
del botón de Confibot) y encima van tres vitrinas que rotan cada 5,2s,
armadas con **datos reales del proyecto**, no con dibujos:

1. **Agenda** — los turnos de `EVENTS`, el mismo array que dibuja el
   calendario de Scheduling.
2. **Ledger** — las últimas líneas de `MOVIMIENTOS` con `conSaldo()`, así el
   "Balance due" que se ve es el saldo verdadero ($13.123,00), no un número
   inventado.
3. **Odontograma** — la arcada de `MANDIBULAR`, con tres piezas marcadas.

Las piezas marcadas del panel 3 sí son fijas: es una vitrina, no el
odontograma real, y hacerla depender de `makeMockExam()` la volvería
distinta en cada carga sin ganar nada.

Cada vitrina se remonta al cambiar de slide (`key={slide}`) para que su
animación arranque de cero; si no, el panel queda congelado en el último
cuadro. Los puntos de abajo son botones de verdad, se puede saltar de slide.

## Lo demás

- El formulario usa los tokens de la app -`dash-blue`, bordes `#e4e4e7`,
  label 12px / control 13px- en vez de los genéricos del login anterior.
- Submit entra al Dashboard (`navigate('/')`). No hay auth real: es la misma
  ficción que el resto del prototipo.
- Abajo de `lg` el panel se esconde y queda sólo el formulario, centrado
  (medido: 327px de ancho a 375 de viewport, sin desborde).

## Video: tres direcciones (2026-12-02)

Julián vio que las vitrinas del panel azul no son componentes de la app (`Fila` es una imitación hecha para el login) y
pidió investigar antes de aplicar. Relevamiento: 38 logins y 30 portadas de producto; casi ningún login muestra el
producto, y los que mejor lo animan (Stripe Billing, Linear, Oryx, NexHealth, Jane, Dub) comparten cinco reglas: un
marco y no tarjetas sueltas, un evento por vez, componentes reales sin agrandar, entradas cortas y datos con nombre y
número. Salieron tres prototipos, todos con piezas reales. Se eligen con `/login?video=<id>` (selector abajo a la
derecha); sin el parámetro queda el actual. Código en `src/pages/LoginVideo.tsx`.

1. **A · Día y aviso** (`aviso`): el Dashboard quieto (`StatStrip` + `AppointmentRow` en un `Panel`), con la parte de
   abajo esfumada, y en cada slide entra un solo aviso (`TarjetaAviso`, el dibujo de `ui/toaster`).
2. **B · Un paciente** (`paciente`): un panel que sigue a John Smith: `WaitingRoomList`, `OdontogramaLectura` con la
   pieza 19 y `DetalleMovimiento` de su corona (m6), en fundido.
3. **C · Piezas** (`piezas`): cuatro piezas reales flotando (`StatCard`, `AppointmentRow`, `OdontogramaLectura`,
   `StatCard` del saldo); en cada slide una cambia de estado y pasa adelante.

En los tres, el orden de los slides pasa a día → diente → cobro (la historia de una visita) y los puntos se vuelven
barras que se llenan con el tiempo del slide, como en Dub. `TarjetaAviso` se separó de `aviso` en `ui/toaster` para que
el login muestre el mismo toast sin sonner. Con `prefers-reduced-motion` no corre nada nuevo.

### A: ritmo y fondos (2026-12-02)

Julián eligió seguir con A: más rápido y con menos azul, como el costado pastel del login de monday.com, sin salir de
la línea de la app.

- **Ritmo:** cada slide dura 3,8s (antes 5,2s). El texto cambia en 300ms (antes 700ms) y el aviso hace un ciclo por
  slide (`login-aviso-ciclo`): entra en ~340ms, se queda y sale en los últimos ~340ms, así nunca se corta de golpe.
- **Fondos** (`?video=aviso&fondo=<id>`), sólo con tokens existentes, sin colores nuevos:
  - `azul`: el degradé del Figma, como hasta ahora.
  - `nube`: `page-background` con tres manchas esfumadas que se mueven muy lento: `info-line` arriba a la derecha,
    `dash-ok-fg` al 15% abajo a la izquierda y `purple-fg` al 12% a la derecha. Es la más cercana a monday.
  - `celeste`: degradé de `info-subtle` a `info-strong-bg` con un brillo de `dash-blue-glow` detrás del Dashboard.
  - `lienzo`: `page-background` con la grilla de puntos de los charts (`line-strong`) esfumada hacia los bordes.
- En los claros el título va en `ink` con la segunda línea en `dash-blue`, la bajada en `ink-muted`, las barras en
  `dash-blue` y el Dashboard pierde la sombra oscura (sombra azul suave y borde `line-soft`).

## Decisión final (2026-12-02)

Julián eligió **A con fondo `celeste`** y pidió que en desktop el Dashboard no quede tan grande.

- Queda una sola versión: sin `?video` ni `?fondo`. Salen `LoginVideo.tsx` (B, C y los otros fondos), las vitrinas
  viejas (`PanelAgenda`, `PanelLedger`, `PanelOdontograma`, `Fila`) y sus keyframes.
- `DiaEnVivo` (en `Login.tsx`) arma el Dashboard a su ancho real, 600px, y lo achica con `scale`: 0,62 en `lg`, 0,78
  en `xl` y 0,82 en `2xl` (372, 468 y 492px). Con `max-w` la tira de métricas no entraba y cortaba *Open encounters*;
  con escala entra entera y se lee como una captura del producto. Muestra 4 turnos.
- El aviso va pegado al borde esfumado del Dashboard (`top: calc(50% + …)` por breakpoint), centrado, a tamaño real.
- `TarjetaAviso` tiene su story en *Toast → Tarjeta*; el panel, en *Screens/Parts/Login* (Parts y un story por slide).
- Ajuste (2026-12-02): el texto, el Dashboard y las barras van juntos y centrados en el panel; el Dashboard se achica
  desde arriba (`origin-top`) a 28px de la bajada. El aviso también se achica: `scale` 0,7 / 0,8 / 0,82 (252, 288 y
  295px), así no compite con el Dashboard.
- Una pantalla por slide (2026-12-02): Julián vio que al cambiar de slide sólo cambiaba el aviso. Ahora cada slide
  muestra una pantalla de la app, en fundido, y el aviso confirma lo que pasó en ella:
  1. **Dashboard:** las cards de Appointments entran en cascada; en cada ronda la de arriba se resalta, su *Check in*
     late y se va, la lista sube y entra otro turno abajo. El aviso nombra a quien hizo check in.
  2. **Odontograma:** `ArcadaAnatomica` (la de Lab order) con la pieza 19 marcándose y, abajo, el detalle de su cargo
     (`DetalleMovimiento` de la corona, m6).
  3. **Ledger:** `StatStrip apilada` (Balance due, Last payment, Pending charges, de `MOVIMIENTOS`) y el detalle del
     pago con tarjeta (m5), que entra. El aviso pasa a $100,00, el monto real de ese pago.


## Logo de Confidentally debajo de la animación (2026-12-03)

Pedido de Julián: el logo de Confidentally "en la parte donde está la animación, por ahí abajo, en color negro". Se le
mostraron dos opciones (A: centrado debajo de las barras del slide; B: anclado abajo a la izquierda) y queda la **A**, en el
mismo eje que el texto y la animación.

- `MarcaConfidentally` (en `Login.tsx`): la "C" y el nombre oficial ("CONFIDENT**ALLY**", sacado del logo gris que pasó
  Julián, `src/assets/nombre-confidentally.png`) en `bg-ink` con las imágenes como máscara, así el color es el token y no un
  PNG negro aparte. 24 px la "C", 12 px de alto el nombre.
- Se descartó usar el logo gris que se desvanece como marca de agua: sobre el celeste el nombre (blanco) casi no se lee.
- El círculo azul con el ícono genérico arriba del formulario no se tocó.

### Corrección: logo oficial y más abajo (2026-12-03)

Julián: "chequeá bien los logos porque en algunos casos inventaste tipografías" (pasó el logo en todas sus versiones) y "me
gusta la opción del Confidentally en negro en la animación, pero ponelo un poco más abajo".

- `MarcaConfidentally` es ahora el archivo oficial tal cual: el horizontal en gris oscuro (`src/assets/logo-horizontal-negro.png`,
  #303030 como viene, no el `ink`), 56 px de alto. Se dejó de armar la "C" y el nombre por separado: la proporción entre los
  dos no era la del logo. `nombre-confidentally.png` se borró.
- Va al pie del panel, en el flujo (el contenido queda centrado arriba): a 900 px de alto baja ~70 px respecto de antes y en
  pantallas bajas no pisa las barras (anclado con `absolute` las pisaba a 700 px).

### Logo horizontal a color (2026-12-03)

Julián pasó el logo horizontal a color ("C" con degradé azul y el nombre en gris oscuro) para "abajo del video del login,
un poco más grande apenas". `MarcaConfidentally` usa `src/assets/logo-horizontal-color.png` tal cual, a 40 px de alto (212 px
de ancho; el nombre pasa de 126 a 174 px), en el mismo lugar al pie del panel.

## Áreas de toque (2026-12-12)

Auditoría de tablet y celular (`accesibilidad.md`, 9). Sin mover nada de lugar: *Forgot your password?* (16 → 28 px
de alto), el ojo de la contraseña (16 → 36 px, con anillo de foco), las barras del carrusel (4 → 24 px de alto, la
barra se sigue viendo de 4) y *Back to login* (20 → 28 px).

## El panel sólo muestra lo que existe en la app (2026-12-14)

Julián: "ver qué mostramos en la pantalla inicial, datos que no existen". Revisados los tres slides contra la app:

- **Dashboard:** el aviso decía "… checked in · Operatory 2"; el de la app es "… checked in." Queda ése.
- **Odontograma:** debajo de la arcada iba el detalle de un cargo del Ledger (D2740) y el aviso "Crown charted on tooth
  19 · John Smith", que no existen así en ninguna pantalla. Ahora va la card de un finding real del paciente
  (`INITIAL_FINDINGS`, Tooth 20) con su pieza marcada y el aviso real al guardar una condición. El titular "Chart a tooth
  in one click" prometía algo que la app no hace: pasa a "Every finding, on its tooth."
- **Ledger:** las métricas "Balance due / Last payment / Pending charges" no son las del Ledger. Ahora son las cuatro
  reales (*Patient balance, Patient responsibility, Unapplied credits, Open charges*), calculadas con la misma función
  que usa la pantalla (`ledger/metricas.ts`). El aviso usa el texto real de un pago ("… of $100.00 posted for John Smith.").
