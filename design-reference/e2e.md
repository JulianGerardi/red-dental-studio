# Tests end-to-end (e2e de TesterArmy)

Instalado el 2026-10-05: `e2e` 0.17 y `@e2e-dev/web` 0.12 (Playwright por dentro). Docs:
https://e2e.tester.army/docs, y offline en `node_modules/e2e/docs`.

## Correr

```bash
npm run test:e2e
```

Si el dev server ya está en :5182 lo reusa; si no, lo levanta (`e2e.config.ts`) y lo apaga al terminar. El
reporte queda en `.e2e/report.json` (ignorado en git, como el resto de `.e2e/`).

## Qué hay

- `e2e.config.ts`: un target web a 1440 × 900 contra `http://localhost:5182` (o `APP_URL`).
- `tests/clinical-mode.e2e.ts`: la app abre, y Add Procedure carga un D0120 desde DentAssmt recorriendo los tres
  pasos del drawer hasta el aviso de guardado.
  Desde el 2026-10-08 también Lab Order: Filter por Requested deja 2 de 9, y Cancel order desde el menú de la fila se
  deshace con Undo.
- `tests/consents.e2e.ts` (2026-10-07): en Settings → Consents, Preview abre la hoja en un drawer (Patient View saca
  Diagnosis) y Save desde el preview lo cierra y deja los faltantes a la vista en el editor.
- `tests/billing-settings.e2e.ts` (2026-10-09, rehecho desde red.dev): New Carrier pide lo obligatorio y el buscador
  completa el Payer ID; un plan nuevo se arma en cuatro pasos y sigue en su Coverage Table (Copy from + Save); cambiar de
  pestaña del plan con cambios pide confirmación; Bulk Edit +10% crea una versión nueva; una excepción se arma en cuatro
  pasos; Assignments muestra el desglose y la lista; Compare fees compara contra UCR - Red; Bulk Edit con filas tildadas
  cambia sólo esas.
- `tests/locations-rooms.e2e.ts` (2026-11-06): New Room pide Name y Type y avisa el nombre repetido; desactivar una
  sala con turnos muestra los afectados y los pasa a la lista de espera; una sin turnos se desactiva directo; desde el
  aviso, Edit appointment pasa un turno a otra sala y lo saca de los afectados.
- `tests/locations-working-hours.e2e.ts` (2026-11-06, CON-1546): activar un día cerrado abre *Set working hours* y
  Cancel lo deja Closed; Save pide horas, avisa Start ≥ End y guarda las franjas en todos los días elegidos.
  Desde 2026-11-16: el día de origen no se saca; pisar días abiertos con otro horario pregunta *Replace working hours?*
  (Cancel no guarda; un día Closed no entra) y los turnos afectados se resuelven antes (No Show + Waiting List).
- `tests/breadcrumb-titulo.e2e.ts` (2026-11-27): en cada pantalla con rastro el H1 es el último tramo; en la ficha de
  una locación y de un empleado el título no cambia con la pestaña; el editor de Consents y de Fee schedules se titula con
  el ítem elegido. Ver README.md, *Regla: breadcrumb y título van de la mano*.
- `tests/claims.e2e.ts` (2026-12-11, CON-4056): Create claim agrupa lo elegido en dos borradores y vuelve al listado; un
  borrador de otra Location se genera y abre su PDF; con algo sin resolver Generate claim queda apagado y Delete draft lo
  saca del listado; el Claims Manager se abre desde Billing, busca y abre el claim de otro paciente; en Roles, Manage Claim
  tilda Read Claim.
- `tests/roles.e2e.ts` (2026-11-25, CON-3130 / CON-3131 / CON-3181 / CON-4065): New role pide Name, Description y un
  permiso y no acepta un nombre repetido; un rol del sistema se abre en sólo lectura; uno con empleados no se desactiva.
- `tests/billing-settings.e2e.ts` suma (2026-11-25): irse de un fee schedule con cambios pregunta *Are you sure you want
  to leave?* y buscar sin resultados muestra *No procedures available*.
- `tests/billing-settings.e2e.ts` suma (2026-12-30, CON-4325 / CON-3935): Import fees sólo está en versiones editables;
  rechaza un archivo que no cumple, deja corregir o quitar las filas con error, no aplica sin cambios, reintenta si falla la
  validación y carga los fees en el formulario sin perder lo que ya tenía.
- `tests/ledger.e2e.ts` (2026-11-19): Patient Payment abre con el total abierto repartido del más viejo al más nuevo y un
  importe menor se queda en el cargo más viejo; una línea que pasa el saldo del guarantor muestra el error; un pago de más
  queda como crédito sin aplicar y Apply to recarga los cargos; Credit y Charge Adjustment piden el monto y guardan.
- `tests/billing.e2e.ts` (2026-10-09): elegir un paciente en Find Patient abre su vista (sólo sus movimientos, los
  botones de pago, Guarantor View con todo su garante) y la X vuelve al resumen; una fila del resumen abre la vista de
  ese paciente en Patient View; el círculo de info de Overdue Balance muestra su texto al pasar el mouse.

- `tests/notifications.e2e.ts` (2026-10-12): el atajo *Last 7 days* acota la lista y la ✕ vuelve a *All dates*; dos
  clics en el calendario arman un rango y, en Unread sin nada en esas fechas, el vacío ofrece *Clear dates*. Las
  fechas se calculan desde hoy, como los datos.
  Desde el 2026-10-13 también: sólo hay *Inbox* y *Unread*, y el ojo de una fila la marca leída o sin leer (Unread de
  8 a 7 y de vuelta).

- `tests/dashboard.e2e.ts` (2026-10-12): el selector de fecha se lee "Feb 28, 2026"; elegir un día cierra el calendario
  y lo cambia; Today vuelve a hoy y se va.
  Con `?day=busy` (35 turnos) se ven cinco; *Show 30 more* abre el resto en una región con scroll y *Show less* la
  cierra (`ui/show-more`).
  (2026-10-13) *Check In* avisa "checked in" y el escudo de al lado de Today lleva a Help.
  (2026-10-19) Tocar un turno abre la ficha flotante del paciente y Check In no. Las salas son acordeones: tocar una
  despliega su día y no filtra la Waiting Room, que se filtra con su propio Filter (Operatory 4 deja 1 de 6). Con
  `?day=busy` no hay "Show more" en las tres columnas de arriba a 1440px (los 35 turnos están en la columna, que scrollea
  adentro); sólo Pending Task, abajo, lo lleva.
  (2026-10-19) La tira de salas va en una fila con scroll (sin Show more); elegir una sala filtra la Waiting Room y
  una sala sin gente (Operatory 5) la deja vacía.
- `tests/clinical-mode.e2e.ts`: la app abre, y Add Procedure carga un D0120 desde DentAssmt recorriendo los tres
  pasos del drawer hasta el aviso de guardado.
  Desde el 2026-10-08 también Lab Order: Filter por Requested deja 2 de 9, y Cancel order desde el menú de la fila se
  deshace con Undo.
- `tests/consents.e2e.ts` (2026-10-07): en Settings → Consents, Preview abre la hoja en un drawer (Patient View saca
  Diagnosis) y Save desde el preview lo cierra y deja los faltantes a la vista en el editor.
- `tests/billing-settings.e2e.ts` (2026-10-09, rehecho desde red.dev): New Carrier pide lo obligatorio y el buscador
  completa el Payer ID; un plan nuevo se arma en cuatro pasos y sigue en su Coverage Table (Copy from + Save); cambiar de
  pestaña del plan con cambios pide confirmación; Bulk Edit +10% crea una versión nueva; una excepción se arma en cuatro
  pasos; Assignments muestra el desglose y la lista; Compare fees compara contra UCR - Red; Bulk Edit con filas tildadas
  cambia sólo esas.
- `tests/billing.e2e.ts` (2026-10-09): elegir un paciente en Find Patient abre su vista (sólo sus movimientos, los
  botones de pago, Guarantor View con todo su garante) y la X vuelve al resumen; una fila del resumen abre la vista de
  ese paciente en Patient View; el círculo de info de Overdue Balance muestra su texto al pasar el mouse.

- `tests/notifications.e2e.ts` (2026-10-12): el atajo *Last 7 days* acota la lista y la ✕ vuelve a *All dates*; dos
  clics en el calendario arman un rango y, en Unread sin nada en esas fechas, el vacío ofrece *Clear dates*. Las
  fechas se calculan desde hoy, como los datos.
  Desde el 2026-10-13 también: sólo hay *Inbox* y *Unread*, y el ojo de una fila la marca leída o sin leer (Unread de
  8 a 7 y de vuelta).

- `tests/dashboard.e2e.ts` (2026-10-12): el selector de fecha se lee "Feb 28, 2026"; elegir un día cierra el calendario
  y lo cambia; Today vuelve a hoy y se va.
  Con `?day=busy` (35 turnos, 7 en la sala elegida) se ven cinco; *Show 2 more* abre el resto en una región con scroll y *Show less* la
  cierra (`ui/show-more`).
  (2026-10-13) La tira de salas de arriba abre el resto con *Show N more* (el número depende del ancho); *Check In*
  avisa "checked in" y el escudo de al lado de Today lleva a Help.
  (2026-10-17) Tocar una sala filtra la sala de espera (Operatory 1 trae a los suyos, Operatory 5 queda vacía) y la ✕
  del chip junto al título vuelve a mostrar a todos.
- `tests/clinical-mode.e2e.ts` (2026-10-13): en DentAssmt, *View full record* del menú del finding Tooth 3 abre su
  registro (Source exam) y el link a D2391 cambia el drawer a ese procedimiento.
  (2026-10-18) El Overview arranca con *Last Condition: Caries* (20/06/2025); Show details lleva a DentAssmt, Add
  Condition carga un D2740 y al volver con Overwiev el aviso dice *Last Condition: Crown…*.
- `tests/ledger.e2e.ts` (2026-10-14): el detalle de D4341 muestra su caso, Northgate Clinic y Outstanding transaction
  balance $170; con la búsqueda puesta, el link del pago abre su registro. El de un pago muestra Scope, Payment methods,
  a qué cargos fue y Apply credit. View procedure abre Procedures en Clinical Mode con la fila abierta.
  `tests/billing.e2e.ts` suma: con Maria Abril Viola, la fila del pago dice cómo se pagó y a qué cargo fue, y el link
  abre su registro.
  Desde el 2026-11-19 (CON-4142): ya no hay pestañas; Patient Payment (-) abre el drawer de Billing y lo guardado avisa
  y entra a la tabla; Charge Adjustment (+) abre *Enter Charge (+) Adjustment* y pide el monto. Sin buscador, las filas
  se abren por nombre (la de Check payment, en la página 2). `scheduling-edit.e2e.ts` suma: el nombre del paciente en el
  detalle del turno abre su ficha.
- `tests/treatment-plan.e2e.ts` (2026-10-13): una fila de Unassigned se despliega (No treatment linked, Collapse all), y
  la fila D2391 de Restorative Plan muestra Procedure consent; su hallazgo se abre en el drawer sin salir de Treatment
  Plan.

- `tests/confibot.e2e.ts` (2026-10-13): el botón flotante abre el chat y se esconde mientras está abierto; la flechita
  lo recoge en una pestaña que sigue ahí al cambiar de pantalla y lo trae de vuelta. En Scheduling queda centrado
  arriba del botón de Appointment requests, sin tocarlo.

- `tests/patient-dashboard.e2e.ts` (2026-10-13): en Ledger el rastro es Patients › John Smith › Ledger (el último sin
  link); John Smith vuelve al Overview, donde termina el rastro, y Patients a la lista, que no lleva. Billing tampoco.
  Edit Patient cuelga del paciente.
  Desde el 2026-11-10 también Pending Signature: aparece en la ficha al dejar la Clinical Note sin firmar (End encounter
  → Remind me later en Clinical Mode), sin desplegable, y se va con Review and sign.

- `tests/scheduling-linked-visit.e2e.ts` (2026-10-17): en New Appointment, Visit 2 muestra el turno donde ya está
  linkeada; Save pregunta *Move treatment visit?* y Cancel deja el drawer como estaba; *Move visit* guarda y avisa que
  la visita se movió; una visita sin otro turno se guarda sin preguntar.
- `tests/scheduling-delete.e2e.ts` (2026-11-10, CON-2990): un turno Proposed se borra desde su detalle con
  confirmación (Cancel lo deja como estaba); en uno que no está Proposed, Delete se ve apagado y dice por qué.

Los tests usan locators (`screen.getByRole(...)`, `expect(...)`): no llaman a ningún modelo.

## Pendiente: el modelo para los pasos en lenguaje natural

`agent.act('...')` y `agent.assert('...')` necesitan un modelo. Todavía no hay ninguno configurado: se elige uno
(una API key de Gemini, Anthropic u OpenAI, una suscripción de ChatGPT o Copilot, o un modelo local) y se agrega en
`agents.default` de `e2e.config.ts`. La clave va en una variable de entorno, nunca en el repo.

## Notas

- Sin acceso a `cdn.playwright.dev` (sesiones en la nube), el runner no puede bajar su Chromium. Se corre con el que
  ya está instalado apuntando `PLAYWRIGHT_BROWSERS_PATH` a una carpeta con enlaces `chromium-<versión>` y
  `chromium_headless_shell-<versión>` hacia el binario de `/opt/pw-browsers`.

- El CLI manda telemetría anónima de uso (comandos y errores, sin contenido de los tests). Se apaga con
  `npx e2e telemetry disable` o `E2E_TELEMETRY_DISABLED=1`.
- En una sesión en la nube sin salida a `cdn.playwright.dev`, el runner no puede bajar su Chromium (pide la versión
  de su `playwright-core`). Se puede apuntar `PLAYWRIGHT_BROWSERS_PATH` a una carpeta del scratchpad con
  `chromium-<versión>/chrome-linux64` y `chromium_headless_shell-<versión>/chrome-headless-shell-linux64` enlazados
  al Chromium que trae la máquina (`/opt/pw-browsers`).
- No se instalaron la skill de e2e para agentes (`.claude/skills/e2e`) ni su servidor MCP (`.mcp.json`), que
  `npx e2e init` agrega por defecto.
- `tests/patient-summary.e2e.ts` (2026-11-27, CON-2731 / CON-2727 / CON-2728 / CON-2730): Patient Summary pagina de a 10,
  filtra por estado y un encuentro sin nota no se abre ni se elige; el ojo abre la nota y al volver siguen la página y lo
  elegido; una nota de un encuentro Completed se firma con el login, el encuentro pasa a Fulfilled y se le suma un
  addendum; con el encuentro en curso o de otro provider no hay *Sign clinical note*; Download pide elegir y avisa
  *Download started*.
