# Billing

**Jira** (funcionamiento de la app; índice en [jira.md](../../jira.md)):

- Epics: CON-1060 Billing
  ([historias](https://confidetally.atlassian.net/issues?jql=parent%20in%20%28CON-1060%29%20AND%20issuetype%20%21%3D%20Bug%20AND%20status%20%21%3D%20Cancelled%20AND%20%28labels%20is%20EMPTY%20OR%20labels%20%21%3D%20%22design-system%22%29%20ORDER%20BY%20created%20DESC))

Figma 4481:9881, sección "Billing" con 4 pantallas hijas (todas nombradas
"Billing" a secas -hay que mirar el contenido, no el nombre de capa). No es
el mismo frame que "Relationships & Billing" de `modulos/relationships.md`
-ese es el tab de un paciente puntual; este es un módulo nuevo, de nivel
superior (`/billing`, ítem propio del rail), con vista de toda la clínica.

## Cómo se relacionan las 4 pantallas

No son pasos de un flujo ni pantallas separadas: son **estados de una sola
vista** "Billing Overview".

| Nodo | Qué muestra | En la app |
|---|---|---|
| `4481:9886` | Vacía: sin actividad, sin resultados | `actividad.length === 0` |
| `4481:10770` | Poblada, sin selección | estado por defecto |
| `4481:10051` | Poblada + modal "Post payment" (`4481:10480`) encima | `modal !== null` |
| `4481:11185` | Poblada + "Selected patient" (clic en una fila) | `seleccionado !== null` |

## La pantalla

Título "Billing" + tres botones de acción (Patient Payment (-) / Credit
Adjustment (-) / Charge Adjustment (+)) + exportar, cinco stat cards (Total
A/R, Patient A/R, Insurance A/R, Overdue Balance, Patients with Open
Balance), y dos columnas: **Recent Billing Activity** (tabla Date / Patient
/ Type / Description / Provider / Amount / Balance, con una tira de filtros
All / Pt Payment / Charge Adj / Credit Adj) a la izquierda, **Find Patient**
(buscador + resultados con avatar, "Last payment" y Balance) y **Today**
(Payments Posted Today / Adjustments created / Unapplied credits) a la
derecha. Clickear una fila de la tabla o un resultado de Find Patient abre
el panel "Selected patient" arriba de la tabla, con dos cards (Guarantor
Unapplied Credits / Guarantor Open Balance).

El Type de cada fila reusa el mismo vocabulario y los mismos tonos que la
columna Type del Ledger de paciente (`Ledger.tsx`, `detalleTipo`): Charge
muestra su código en vez de una pastilla genérica, Payment es "Pt Payment"
azul, Insurance es "Ins Payment" violeta, y Adjustment es "Charge Adj" rojo
o "Credit Adj" verde según el signo del monto (gris hasta el 2026-12-29).

## El modal "Post payment"

Se abre desde cualquiera de los tres botones de acción, con el campo Type
precargado según cuál se apretó. Estructura: buscador de paciente arriba
("Search Patients, guarantors,phone...."), fila de cuatro campos
(Transaction date* / Amount* / Type* / Apply to*), Notes, y la tabla
**Ledger Transactions** con los cargos abiertos del paciente elegido.

Reusa piezas que ya existían para el Ledger de un paciente puntual en vez de
reinventarlas: `ModalShell` + `FormFooter` -el mismo contenedor de modal que
usa el resto de la app, no un Dialog de shadcn ni un Drawer/Sheet- y
**`LedgerAllocationTable`** tal cual, el mismo componente que arma "Ledger
Transactions" en `PatientPaymentPanel` / `CreditAdjustmentPanel` del Ledger
de paciente. Lo único nuevo es el buscador de paciente de arriba, porque acá
no hay un paciente ya elegido de antes como en el Ledger de un paciente
puntual.

## Cómo se armaron los datos (`src/data/billing.ts`)

El Figma arma "Recent Billing Activity" y "Ledger Transactions" duplicando
una sola fila de relleno 8 y 10 veces -ver anomalías 77 y 82. Reproducir
eso tal cual habría dejado una tabla que no sirve para probar nada (todo el
mismo paciente, mismo balance, mismo cargo). En cambio, siguiendo el mismo
criterio que ya se usó en Accounts/Ledger/Ledger Options: el **copy
estático se replica tal cual** (labels, placeholders, typos), pero los
**datos de fila son originales**, variados y con saldo corrido real
(`conSaldo`, importado de `data/ledger.ts`) por paciente. Los nombres
"John Hayes", "Maria Abril Viola" y "Brent Crosby" se mantuvieron porque son
los que ya aparecen en el frame; "Diego Molina" y "Sophie Tran" son nuevos,
para tener más de tres cuentas distintas en "Find Patient".

## Anomalías del frame (75-90)

1. **(75)** La pantalla vacía no tiene título "Billing" ni los tres botones
   de acción que sí tienen las otras tres. **Corregido**: quedan siempre
   visibles -sin ellos no habría forma de postear el primer pago.
   *2026-10-09:* Julián pidió que los botones aparezcan sólo con un paciente
   elegido; el primer pago se postea eligiendo al paciente en Find Patient.
2. **(76)** "Overdue Balance" repite el valor exacto de "Insurance A/R"
   ($9,896.66 los dos). **Corregido** a un valor propio ($1,845.20).
3. **(77)** Las 10 filas de "Recent Billing Activity" muestran el mismo
   Balance ($1,230.00) pese a que el monto cambia fila a fila. **Corregido**:
   cada paciente arrastra su propio saldo corrido (`conSaldo`).
4. **(78)** "Find Patient" repite el mismo resultado ("Maria Abril Viola",
   Balance $120.00) cinco veces. **Corregido** con resultados distintos.
5. **(79)** Typo "Las payment {n}h ago" en cada resultado de Find Patient
   -falta la "t" de "Last". Se replica tal cual.
6. **(80)** Typo/espaciado "Search Patients, guarantors,phone...." en el
   buscador del modal. Se replica tal cual.
7. **(81)** El textarea Notes usa el placeholder literal "Placeholder", sin
   redactar uno real. Se replica -es el mismo criterio que ya usan
   `PatientPaymentPanel`/`CreditAdjustmentPanel`/`ChargeAdjustmentPanel`
   para el mismo campo.
8. **(82)** Las 8 filas de "Ledger Transactions" del modal son idénticas
   byte a byte (mismo paciente Brent Crosby, mismo código D7450, mismo
   monto), y la columna Provider dice "3 Hyg" -un código de procedimiento,
   no un nombre. **Corregido**: cargos variados, providers reales.
9. **(83)** "Amount not applied" y "Amount applied" mostraban el mismo
   valor ($430 los dos), que no tiene sentido lógico. **Se arregla solo**
   al reusar `LedgerAllocationTable`, que calcula los dos números de verdad
   a partir de lo que se tipeó en "Applied".
10. **(84)** Dos íconos de la pantalla "Selected patient" están nombrados
    "Icon / DollarSign" en la capa, pero uno de los dos renderiza en
    realidad un ícono de "grupo de personas" -instancia swapeada sin
    renombrar. No afecta la implementación: se usó el ícono que corresponde
    al significado real de cada card.
11. **(85)** El ícono de "descarga" del header está nombrado "Icon /
    CircleHelp" en la capa pero el componente real es una flecha hacia
    abajo. Se implementó como el mismo botón "Export statement" que ya
    existe en el Ledger de paciente, ícono `Download` incluido.
12. **(86)** Los tres botones de acción comparten el mismo ícono genérico,
    sin distinción entre ellos. **Corregido**: cada uno con su propio ícono
    (billetera / círculo menos / círculo más), a tono con su +/-.
13. **(87)** El texto "Selected patient: John Hayes · Guarantor" vive en una
    capa nombrada "Recent Billing Activity" en el dump de `get_metadata`.
    Sólo se ve el texto real pidiendo `get_design_context` de ese nodo
    puntual -mismo aviso que ya deja `figma_design_system_quirks`: no
    confiar en el nombre de capa de la metadata.
14. **(88)** La tira de filtros de tipo (All / Pt Payment / Charge Adj /
    Credit Adj) no cubre todos los tipos que aparecen en la tabla (Ins
    Payment, o un cargo mostrado con su código). Se replica tal cual: son
    los cuatro filtros que el propio Figma ofrece: el resto sólo se ve bajo
    "All".
15. **(89)** El campo "Amount" del modal se ve con una flechita de
    dropdown en el Figma, aunque es texto libre -mismo patrón de componente
    genérico reusado que la anomalía 86. Se implementó como campo de texto
    simple, sin dropdown.
16. **(90)** Un control "Month / Day / Week" aparece en el `get_metadata`
    de la pantalla vacía pero no se ve en ningún screenshot renderizado de
    ninguna de las 4 pantallas. Se interpreta como un nodo oculto/sin uso
    del archivo y no se implementa.

## Cards con sombra, sin borde (2026-10-06)

Julián pidió que en toda la app las cards generales lleven la sombra de los paneles del Dashboard en vez de stroke.
En Billing: las cinco tarjetas de números, Recent Billing Activity, Find Patient y Today. Las cards de adentro siguen con borde fino y sombra suave (`InnerCard`). Ver *Elements / Cards*.

## Cards como en Patients y el paciente elegido marcado (2026-10-09)

Pedido de Julián: que el paciente elegido para ver Recent Billing quede marcado con el celeste del rango nuevo de
Coverage Table; sacar los íconos de los títulos de Recent Billing Activity, Find Patient y Today; que Find Patient siga
la lógica de cards de Patients; y chequear que la tabla esté alineada con las otras.

1. **Paneles.** Los tres bloques pasan a `Panel` (`dashboard/primitives`), el mismo de Today Appointments en Patients y
   del Dashboard: título de 15px Bold **sin ícono** y encabezado de 52px. De paso, Recent Billing Activity y Find
   Patient tienen el título a la misma altura (antes las Tabs agrandaban el encabezado de la izquierda).
2. **Find Patient.** Cada resultado es una `InnerCard` como las de Today Appointments: iniciales en un cuadrado azul
   de 32px, nombre 13px Semibold, último pago 11px y el saldo a la derecha. El buscador es el del panel de Patients
   (32px, texto de 12px). Antes eran filas sueltas con hover, sin card.
3. **Números adentro de un panel.** Today y los dos saldos de Selected patient eran cards de página (sombra de panel)
   adentro de otro panel. Pasan a `InnerCard` (`Stat interna`); los cinco de arriba siguen como card de página.
4. **El elegido, marcado.** Un paciente a la vez, desde una fila o desde Find Patient. Su card (`aria-current`) queda
   en `dash-count-bg` hasta que se elige otro o se toca la X. *(Primero también se marcaban en celeste todas sus filas;
   la segunda vuelta filtra la tabla al paciente y eso se sacó.)*
5. **Celular.** Find Patient queda debajo de la tabla: elegir ahí sube hasta los saldos (scroll *nearest*, sin
   animación con movimiento reducido). En escritorio, con todo a la vista, no se mueve nada.
6. **Encabezado de Panel.** Pasa de `h-[52px] py-3` a `min-h-[52px] py-2 flex-wrap`: unas Tabs sm (36px) entran sin
   agrandarlo y en el celular bajan abajo del título en vez de pisarlo. En Dashboard y Patients no cambia ningún pixel
   (comparado con capturas antes y después).
7. **La tabla.** Es la misma `DataTable` que Patients, Team, Accounts y Lab Order (encabezado de 44px en banda gris con
   11px, filas de 13px, pie con paginación), compacta (44px) por ir adentro de un panel y alineada con el cuerpo del
   panel (16px). Lo único distinto es el peso: Patient en negrita negra y Amount y Balance en semibold. Eso ya lo
   corrige el PR #18 (patrón único de tablas); acá no se duplicó para no pisarlo.

**Para validar con usuarios:** si recepción lee el celeste como "elegido" (el Dashboard marca la card elegida con un
anillo azul); si marcar todas las filas del paciente ayuda o conviene, en cambio, filtrar la tabla por ese paciente; y
si el salto hacia arriba en el celular se entiende o desorienta.

## Segunda vuelta (2026-10-09): la vista de un paciente

Julián, con capturas de red.dev (`red.dev.confidentally.com/billing`, que desde la sesión en la nube no se pudo abrir):
la pantalla sin paciente queda como está; al elegir uno, Billing pasa a ser la vista de ese paciente.

1. **Dos modos, una pantalla.** *Resumen* (sin paciente): igual que antes. *Paciente*: se entra tocando una fila del
   resumen o un resultado de Find Patient, y se sale con la X de su card, que vuelve al resumen tal como estaba (con el
   filtro de tipo que tenía).
2. **Sólo lo suyo.** La tabla muestra únicamente los movimientos del paciente. Las filas ya no eligen (están todas
   las de él); en el resumen sí.
3. **Patient View / Guarantor View.** Con paciente, las Tabs del encabezado cambian de tipo (All, Pt Payment…) a
   *Patient View* (sus movimientos) y *Guarantor View* (todo lo que paga su garante, con la columna Patient para
   distinguir a cada uno), como red.dev. Cada paciente nuevo arranca en Patient View. Para eso los datos suman
   `garante` a cada paciente: Maria Abril Viola → John Hayes, Diego Molina → Sophie Tran; John, Brent y Sophie son
   garantes. Unapplied Credits y Open Balance pasan a sumar todo el grupo del garante (lo dicen sus títulos:
   *Guarantor …*).
4. **El paciente, arriba de Find Patient.** Una franja de borde a borde arriba del título (`Panel` suma `top`), en
   `dash-count-bg`, con sus iniciales, el nombre en azul, el rol (y su garante si es Patient) y la X. Antes el
   paciente se nombraba en una línea de texto arriba de la tabla; ahora lo dice el título del panel
   (*Maria Abril Viola — Recent Billing Activity*) y la franja, y esa línea se sacó.
5. **Microanimación.** La franja baja 6px y aparece en 220ms (`paciente-entra`) y las iniciales hacen un pop
   (`tab-in`); los saldos del garante y los botones entran igual. Cambiar de paciente la repite. Con movimiento
   reducido aparece sin animar. La franja está en una región `aria-live`: el lector de pantalla dice el nombre.
6. **Botones sólo con paciente.** Patient Payment, Credit Adjustment, Charge Adjustment y Export statement aparecen
   recién con un paciente: siempre postean para él. El encabezado reserva el alto (36px) para que la página no salte.
7. **Mensajes de cada card.** red.dev tiene un ícono de info con un mensaje en cada número. Se sumó en la tercera
   vuelta (abajo).

**Para validar con usuarios:** si recepción encuentra cómo postear un pago sin los botones a la vista en el resumen
(hay que elegir un paciente primero); si Guarantor View se entiende sin explicación; y si la X de la franja se
encuentra para volver al resumen o hace falta un "Back to all activity" con texto.

## Tercera vuelta (2026-10-09): círculos de info y animación más sutil

1. **Círculo de info en cada número** (`ui/info-tip`, nuevo en el design system). Arriba a la derecha de los cinco
   números y de los tres de Today; al pasar el mouse, tocar o llegar con Tab abre una card blanca con el título y qué
   cuenta. Es un `HoverCard` y no un `Tooltip`: la regla del design system dice que el Tooltip oscuro sólo nombra y lo
   que explica en una o dos líneas va en HoverCard, que es además lo que muestra red.dev. Gris como la etiqueta y azul
   al abrirse. El HoverCard solo no abre con el dedo: `InfoTip` lo abre y cierra tocando.
2. **Textos.** Los cinco de arriba y *Payments Posted Today* son los de red.dev (capturas de Julián). *Adjustments
   created* y *Unapplied credits* no tenían captura: los textos son una **propuesta a validar** ("Credit and charge
   adjustments created today (practice timezone)." y "Payments and credits received that are not applied to a charge
   yet."). Los saldos del garante (con paciente) no llevan círculo: red.dev no les da texto.
3. **Etiquetas como red.dev.** *Patient A/R* pasa a **Guarantor A/R** y *Patients with Open Balance* a **Guarantors
   with Open Charges**, para que el título del mensaje sea el mismo que el de la card (y porque el saldo es del
   garante, como en Guarantor View). Las bajadas acompañan: "Outstanding guarantor responsibility" y "Guarantors with a
   remaining balance". Se apartan del Figma, que decía Patient.
4. **Las iniciales de la card del paciente, sin borde.** Se sacó el anillo blanco (`ring-2`).
5. **Animación más sutil, estilo Apple.** Antes bajaba 6px en 220ms y las iniciales hacían un pop. Ahora la card del
   paciente, los saldos del garante y los botones aparecen con 2px, un desenfoque de 2px que se aclara y opacidad, en
   360ms con `cubic-bezier(0.32, 0.72, 0, 1)` (arranca rápido y frena largo). Sin pop.

## Post payment: campos parejos y la tabla entera (2026-10-10)

Regla de Julián (2026-10-10, sobre una captura de Post payment con campos de anchos distintos): en los drawers los
campos van de a dos y del mismo ancho, y vale para todo. Está en *Components / UI / Drawer → Specs → Fields* y se
controla con `npm run ds:campos`.

1. **Payment**: Transaction date | Amount y Type | Apply to, en `grid gap-4 sm:grid-cols-2`. Antes eran cuatro anchos fijos
   (180, 160, 200 y 200px) en un `flex-wrap`, que dejaban la fila corta y a Apply to suelto. El buscador de paciente usa
   `control()`, el mismo borde y sombra que los demás campos.
2. **Allocation**: el drawer pasa a **2xl (1000px)**, un tamaño nuevo de `ui/drawer`, para que las 12 columnas de Ledger
   Transactions entren enteras con sus anchos base (a 760px pedía scroll de costado). Se elige por `width` en
   `ModalShell`: hasta 860px sigue siendo xl.
3. **Ledger Transactions** sin el ícono de la tarjeta en el título (pedido de Julián), como el resto de los paneles: el
   título de un panel no lleva ícono.

## Bento y botones dentro del panel (2026-10-13)

Julián, con dos capturas armadas sobre la app: el bento organizado de otra manera, "todo prolijamente armado", la
lista hasta abajo sin espacios en blanco, y con un paciente los botones arriba del título de su actividad.

1. **Bento.** Izquierda: los cinco números y Recent Billing Activity. Derecha (280px): **Find Patient arriba, a la altura
   de los números**, y Today abajo. Antes los números ocupaban todo el ancho y la columna derecha empezaba más abajo.
2. **Las dos columnas terminan juntas.** El alto lo fija la columna izquierda; la derecha va absoluta desde 1024px y
   toma ese alto: Today entero y Find Patient con scroll propio (el mismo criterio que la barra de Patients, "la altura
   de la barra la fija la tabla"). La tabla pasa a **15 filas por página**, así la lista llega hasta abajo del panel.
   Mínimo de 780px para que Today y Find Patient entren cuando la tabla es corta (actividad vacía).
3. **Con un paciente el bento no se achica.** Se guarda el alto del resumen (ResizeObserver) y se usa de mínimo: la tabla
   del paciente es corta y queda aire abajo, como en la captura, pero Find Patient y Today no saltan al entrar y salir.
4. **Botones dentro del panel.** Patient Payment, Credit Adjustment, Charge Adjustment y Export statement van arriba del
   título de la actividad, a la izquierda y alineados con la tabla (en `top` del Panel), ya no en el encabezado de la
   página. Pasan a `ui/button` md (32px) y secondary sólo ícono para exportar, como pide el design system. En el
   celular, elegir en Find Patient sube hasta los botones (antes hasta los saldos, y los botones quedaban fuera de
   vista).
5. **Números prolijos.** Cinco en fila desde 1280px, 3 + 2 del mismo ancho por fila entre 1024 y 1279 (y en tablet), 2 +
   2 + 1 en el celular. La etiqueta y la bajada ya no se cortan con "…" (bajan a dos líneas como mucho) y con subgrid
   la etiqueta, el número y la bajada quedan a la misma altura en las cinco cards aunque una etiqueta use dos líneas.
6. **Datos.** Tres pacientes más (Nadia Duarte, garante de Tomás Rivas, y Lucía Paz) con dos movimientos cada uno: con
   cinco, Find Patient no llenaba su columna. La actividad pasa de 15 a 21 movimientos (dos páginas de 15).

**Para validar con usuarios:** si 15 filas por página se leen bien en pantallas de 768px de alto (la tabla queda más
larga que la ventana); y si Find Patient con scroll propio se descubre (el último resultado queda cortado a propósito,
como pista).

## Con un paciente, cada fila se despliega (2026-10-14)

Julián: lo del cobro (Clinic location, Financial details y Applied transactions) va en Billing cuando se entra en un
paciente, y en el Ledger.

1. Con un paciente elegido, cada fila de **Recent Billing Activity** se despliega (`rowDetail` de la tabla: chevron,
   clic en la fila, Collapse all / Expand all) con el **mismo detalle del Ledger** (`DetalleMovimiento`), según el tipo
   (ver `ledger.md`, 2026-10-14). Una transacción se lee igual en los dos lados. La acción del pie y el link de una
   transacción relacionada abren el registro de sólo lectura del Ledger (la tabla de Billing no salta a otra fila). Sin
   Apply credit: Billing no tiene ese flujo.
2. En el resumen (sin paciente) la fila sigue eligiendo al paciente: no se despliega.
3. **Datos:** `APLICACIONES_BILLING` en `data/billing.ts` dice a qué cargo fue cada pago o ajuste de la actividad. Cierra
   con el Balance de cada paciente (John Hayes $120, Maria $30, Brent $220, Diego $860, Sophie $2,140). Cada movimiento
   suma `ref` (TX-2000…) y los pagos, `metodos`. El Charge Adjustment de John Hayes es el ejemplo de ese tipo en la app.
4. *Guarantor Unapplied Credits* sale de `creditosNoAplicados`, otro dato de prueba: con las aplicaciones de arriba no
   queda crédito sin aplicar en los movimientos, y el número de arriba dice $210. Queda anotado para cuando haya datos
   reales.

## Sin saldos de la cuenta en la tabla (2026-10-19)

Julián: los dos saldos del garante y la columna Balance salen de Billing. Esta pantalla filtra las transacciones por
location, pero esos números son de la cuenta del paciente en **todas** las locations: al lado de una tabla filtrada no
eran precisos.

1. Con un paciente elegido se van *Guarantor Unapplied Credits* y *Guarantor Open Balance*; el panel va del título y las
   Tabs directo a la tabla.
2. Sale la columna **Balance** (el saldo corrido de la cuenta) de la tabla, en el resumen y con paciente, y el campo
   Balance del detalle de la fila y de *View full record*.
3. Queda lo que sí es de la transacción: el Original charge, lo aplicado y el Outstanding transaction balance del
   detalle de cada fila.
4. **Para decidir:** *Find Patient* sigue mostrando el Balance de cada paciente y es el mismo tipo de número (de la
   cuenta, no de la location). No se tocó porque no estaba marcado; si corresponde, se rotula como "all locations" o se
   saca igual. `creditosNoAplicados` y `saldoDe` quedan en los datos, sin uso en la tabla.

## Todo a la vista sin scroll (2026-10-19)

Julián: ver toda la pantalla de un vistazo, sin scroll. Tres cambios sobre el bento de 2026-10-13:

1. **Find Patient muestra tres** pacientes y *Show N more* abre el resto con el scroll de las listas largas (`ui/show-more`,
   `enCaja`: abierto mide lo mismo y scrollea adentro; es el de Patients). Al buscar vuelve a tres.
2. **Today en cards bajas** (`Stat compacta`): la etiqueta con su círculo de info y la bajada a la izquierda, el número a
   la derecha. Mismo contenido (etiqueta, número, bajada, info) en la mitad de alto. La bajada puede ir en dos líneas:
   cortarla perdía texto.
3. **Los cinco números de arriba con menos padding** (16 → 12px).
4. **Efecto en el layout:** con Find Patient en tres y Today bajo, la columna derecha ya no necesita ir absoluta ni el
   mínimo de 780px: cada columna toma su alto natural. Con un paciente elegido el alto del resumen queda de mínimo, para
   que no salte.
5. **Decisión a validar:** para que entre a 1440 × 900 la tabla pasa de **15 a 8 filas por página** (21 movimientos: tres
   páginas). Con 15 filas la pantalla medía ~1340px aun con los tres cambios. A 1440 × 900 el contenido termina en ~890px
   (queda el aire de abajo de la página y el botón de Confibot, así que puede asomar una barra de scroll sin nada
   escondido); a 1920 × 1080 entra con lugar. Si prefieren más filas con scroll, es el valor `PAGINA_ACTIVIDAD`.


## Título pegado al buscador y Today como las cards de Patients (2026-10-19)

- Pedido de Julián: había mucho aire entre el título del panel y el buscador (Find Patient en Billing; Today
  Appointments y Recent Patients en Patients). El encabezado de esos paneles baja de 52 a 40px y el cuerpo arranca sin
  padding arriba (`[&>header]:min-h-10` + `pt-0`), con 8px hasta el buscador.
- Today: las filas usan la medida de las cards compactas de Patients: `InnerCard` con `p-2.5`, 12px entre cards, nombre
  de 13px semibold y bajada de 11px `ink-muted`; el número queda a la derecha.

## Find Patient, sin hueco ni disparejo contra la actividad (2026-10-19)

Julián, con una captura de Patients: "lo mismo te pasa en Billing" -el mismo problema del lado de acá: la columna
derecha (Find Patient y Today) no terminaba a la misma altura que Recent Billing Activity, con un bloque vacío debajo.

**La causa, otra vez un número fijo que se corre.** `LIMITE_PACIENTES = 3` (del punto 1 de "Todo a la vista sin
scroll") ya se había calibrado una vez a mano -y antes de eso, "con cinco, Find Patient no llenaba su columna" llevó
a sumar tres pacientes más al mock (`PACIENTES_BILLING`) en vez de arreglar la causa. Cualquier cambio en Recent
Billing Activity (otra cantidad de filas por página, otro paciente elegido) lo desajusta de nuevo.

**El arreglo** es el mismo que en Patients (ver patients.md, 2026-10-19), reusando lo que esta pantalla ya tenía a
medias:
1. `refIzquierda` + `altoResumen` ya medían el alto de la columna de la izquierda (para que el bento no saltara al
   entrar a un paciente). Ahora ese valor se aplica siempre -no sólo con un paciente elegido- como el alto explícito
   de la columna derecha (`lg:h-[var(--billing-alto)]`), y el grid pasa a `items-start` en vez de depender del
   stretch por defecto: estirarse contra Find Patient creaba el mismo bucle que en Patients (cuántas filas muestra
   dependería de su propio alto ya estirado).
2. Adentro, **Find Patient** lleva `flex-1` y su `ShowMore` suma `llenarAlto` (`ui/show-more`): mide la fila y el alto
   disponible, y calcula cuántas entran -ya no `LIMITE_PACIENTES` fijo. **Today** se queda `shrink-0` con sus tres de
   siempre. `min-h-[220px]` en Find Patient es el piso para cuando la actividad es muy corta (un paciente con pocos
   movimientos) y Today por sí solo ya pide más alto que toda la columna.

`tests/billing.e2e.ts` tenía un test que esperaba exactamente tres pacientes visibles (buscaba "Brent Crosby" visible
y "Diego Molina" no); pasa a contar cuántos botones de resultado hay antes y después de "Show more", porque el número
ya no es fijo.

**No se deshacen** los tres pacientes de más agregados al mock en 2026-10-13: ya no hacen falta para llenar la
columna, pero tampoco está de más tener ocho para probar el scroll de Show more. **Para validar con usuarios:** igual
que en Patients, si el piso de 220px alcanza en una ventana angosta.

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

## CON-4147 · Billing alineado con red.dev (2026-11-13)

Comparativa con red.dev (`red.dev.confidentally.com/billing`), pantalla por pantalla. Se suma lo que red.dev tiene y
nosotros no; las decisiones anteriores de Julián (bento, botones del paciente en el panel, 8 filas, Today bajo, sin
saldos de la cuenta) se mantienen.

1. **Export CSV** arriba a la derecha (secondary). Con un paciente elegido queda apagado, como red.dev; el `title` dice
   por qué. Para el paciente sigue el Export statement de su panel.
2. **Filtros de red.dev:** All, Payments (paciente y seguro), Adjustments, Today. Today usa `HOY_BILLING` (el día del
   último movimiento de prueba, 05/20/2026).
3. **Columns** en el encabezado del panel, al lado de los filtros (`ColumnPicker` del Ledger). `DataTable` suma
   `hiddenColumns` para recibir las ocultas de afuera. El rótulo del menú pasa a "Visible columns" (también en el Ledger).
4. **Columnas de red.dev:** Trans. Date, Patient / Account, Type, Description, Provider, Amount, Trans. Bal., Status.
   Trans. Bal. es lo que falta del cargo (`pendienteDe`); pagos y créditos van con "—", como el Ledger (red.dev muestra
   $0.00). Status con `Pill`.
5. **Patient View con las columnas del Ledger:** CDT Code y Type con nombre completo (`nombreTipo`/`TONO_TIPO`, que
   pasan a `LedgerRowDetail` para compartirlos). Sin Ledger Bal. (2026-10-19) ni Actions: los cargos de prueba de Billing
   no tienen caso para Estimation details. Guarantor View vuelve a las del resumen, como red.dev.
6. **Credit available · $X** debajo de la descripción de un pago con crédito sin aplicar (el pago de Lucía Paz del
   05/20 suma `creditoDisponible`).
7. **Pie:** "results" y Rows per page (8, 20, 50).
8. **Today como red.dev:** Adjustments Created Today / Unapplied Credits, bajada "Charge and credit adjustments" y montos
   en plata calculados de los movimientos de hoy ($100.00, $30.00, $100.00). Antes eran números sueltos del Figma.
9. **Find Patient:** placeholder "Search by Name, Last Name, Email or DOB" (la búsqueda de prueba sigue por nombre).

**Anomalías / diferencias que quedan:** red.dev despliega cada fila del resumen con un chevron y además elige al
paciente con el clic en la fila; acá el clic elige y el detalle se despliega recién con paciente (regla del design
system: una fila que se despliega no hace otra cosa). Queda a decidir. red.dev muestra el número de paciente
(#P49698386) en la card del elegido; acá, el rol. Con el Export CSV el contenido mide 913 px a 1440 × 900 (antes ~890).

**Para validar con usuarios:** si Payments/Adjustments alcanza o extrañan filtrar Charge Adj vs Credit Adj; si "—" en
Trans. Bal. de un pago se entiende mejor que $0.00.

## CON-4147 · Los botones y sus drawers, como red.dev (2026-11-13)

Pedido de Julián: revisar qué hace cada acción y cómo se abren los drawers.

1. **Un drawer por botón.** En red.dev, Billing abre los mismos drawers que el Ledger: *New Patient Payment (-)*,
   *Credit Adjustment (-)* y *Enter Charge (+) Adjustment*. El "Post payment" único del Figma (con un Type para elegir y
   un buscador de paciente) sale: el botón ya dice qué se postea y los botones sólo aparecen con un paciente elegido.
   `PostPaymentDialog` sigue con el mismo nombre y arma el de cada tipo.
2. **Campos y listas de red.dev** (`METODOS_PAGO`, `TIPOS_AJUSTE_CREDITO`, `TIPOS_AJUSTE_CARGO`, sin las de QA):
   - Pago: Transaction date, Apply to; Amount y Payment method con + / − para sumar métodos (Check Payment pide Check y
     Bank/Branch); Notes. Guarda un movimiento por método.
   - Credit: Transaction date, Apply to, Adjustment type, Amount, Notes.
   - Charge: Transaction date, Amount, Type, Provider (`PROVIDERS_BILLING`), Apply to, Visit date, Notes. Sin tabla de
     aplicación y sin pasos, como red.dev.
3. **Lo que queda con las reglas del drawer:** Ledger Transactions va en un segundo paso (*Allocation*) en vez de debajo
   de los campos; secciones sin caja; pie de dos botones del mismo ancho (`DrawerActions`, también en Charge).
4. **Fecha** precargada con `HOY_BILLING`, como red.dev precarga hoy. **Apply to:** el paciente y los de su garante.
5. **Export CSV** descarga `billing-activity-<fecha>.csv` con las filas que se ven (filtro incluido) y avisa cuántas.

**Diferencias que quedan:** red.dev arranca el pago con el total abierto y lo reparte en Applied; acá arranca vacío
(lógica, no diseño). El error dice "This field is required." (el del sistema) y no "Amount is required.".

**Para validar con usuarios:** si separar Ledger Transactions en un segundo paso hace más lento el cobro en recepción
frente a verlo todo junto, como en red.dev.

## `Stat` pasa a `ui/stat-card` (2026-11-19)

La card de los números (`Stat`) se muda a `src/components/ui/stat-card.tsx` como `StatCard`, para que el Ledger y Edit
Account usen la misma (ledger.md, CON-4142). `Billing.tsx` la sigue exportando como `Stat`. La bajada pasa a ser
opcional. Los drawers de los tres botones ahora arrancan el pago con el saldo abierto del paciente repartido en
*Applied* (red.dev; detalle en ledger.md).

## Billing alineado con los videos de red.dev y con el Ledger (2026-11-19)

Julián mandó cuatro grabaciones de Billing de red.dev y pidió respetar las alineaciones del Ledger.

1. **Las cinco métricas van de borde a borde**, arriba de la actividad y de Find Patient, como red.dev y el Ledger.
   Revierte el bento del 2026-10-13 (números en la columna izquierda). La columna derecha deja de atarse al alto de la
   izquierda: Find Patient tiene 440px (unos cinco pacientes y *Show N more*) y Today va debajo.
2. **Con un paciente elegido, Patient Payment (-), Credit Adjustment (-) y Charge Adjustment (+) van en la fila del
   título**, a la izquierda de Export CSV (que se apaga), como red.dev y el Ledger. Antes iban arriba del título del
   panel. Sale *Export statement* de Billing: red.dev no lo tiene acá.
3. Sin cambios: Patient View / Guarantor View y Columns en el encabezado del panel, la tabla y los drawers (los mismos del
   Ledger, con "Guarantor" en Apply to).
4. **A validar:** en el celular, al elegir un paciente de Find Patient (debajo de la tabla) la pantalla sube al título,
   donde están sus botones.
5. Los drawers pasan a una sola página como red.dev (detalle en ledger.md, *Los drawers, tal cual red.dev*).

### Drawers sin íconos y con la lógica del video (2026-11-19)

Mismo cambio que `ledger.md` (misma fecha): sin íconos en los títulos de sección; sin transacciones abiertas, el pago
no muestra métodos y Save queda apagado (también en el crédito); Ledger Transactions ordenada por fecha.

### Lo que se publica (2026-11-19)

Julián: se publica todo menos la lógica de adentro de los drawers, que se arma en otra tanda. Salen en vivo la pantalla
del Ledger (botones y vista en la fila del título, `StatCard`, tabla en su card sin buscador ni filtro, `PillTipo`,
Household en las dos vistas con link) y Billing (métricas de borde a borde, pagos en la fila del título). Los tres
botones abren el `PostPaymentDialog` de `main`, con sus dos pasos y los datos de Billing: desde el Ledger, Apply to dice
John Smith y la fecha es la de Billing. **No se publica** lo de adentro de los drawers descripto arriba (una sola página,
sin íconos, Ledger Transactions con Other Credit / Guar Estimate / Applied, el garante con "(Guarantor)", sin
transacciones sin métodos y Save apagado): queda en el commit `2d8dfbd` de la rama `claude/exciting-brown-p9saph`.

## Misma lógica que el Ledger: Apply to, reparto y crédito (2026-11-19)

**Jira:** CON-3738, CON-3739 y CON-3735 (epic CON-3732; ver `ledger.md`, misma fecha). Julián: los tres formularios "tienen
la misma lógica para billing".

1. **Los drawers de Billing son los formularios del Ledger**; `PostPaymentDialog` sólo elige cuál. La
   lógica (cargos abiertos, reparto del más viejo al más nuevo, topes y mensajes, crédito sin aplicar, un movimiento por
   pago con sus métodos) está en `lib/ledgerAplicacion.ts` y se explica en `ledger.md`.
2. **Cierra la diferencia que quedaba** de *CON-4147*: el pago abre con el total abierto y ya repartido en Applied, no vacío.
3. **Apply to:** el guarantor (todo el hogar), él mismo y los pacientes a su cargo (`grupoDeGarante`). Abre en el paciente
   elegido en Patient View y en el guarantor en Guarantor View.
4. **Los cargos abiertos salen de lo posteado en la sesión** (`actividad` + `APLICACIONES_BILLING`), no del mock fijo
   (`cargosAbiertos` de `data/billing.ts` se borró). Lo que aplica cada pago se suma a las aplicaciones con
   `registrarAplicaciones` para que ese cargo deje de figurar como abierto y baje su *Trans. Bal.* (mock sin backend).
5. **Patient Payment pasa a un solo paso** (el video de red.dev lo muestra todo junto: se ve el reparto mientras se tipea el
   importe); Credit Adjustment sigue en dos (*Adjustment* → *Allocation*) y Charge en una sección.
6. Listas (`METODOS_PAGO`, `TIPOS_AJUSTE_CREDITO`, `TIPOS_AJUSTE_CARGO`) pasan a `data/ledger.ts`; `data/billing.ts` las
   reexporta. `METODOS_PAGO` ya no trae los de seguro (CON-3738).

**A validar con usuarios:** si Credit Adjustment también conviene en un solo paso, como Patient Payment.

## El tipo de actividad, en el Filter (2026-11-20)

Pedido de Julián de un solo diseño de filtro (detalle en `settings-accounts.md`, misma fecha). Las pestañas **All /
Payments / Adjustments / Today** de Recent Billing Activity pasan al `FilterMenu` chico (`sm`) del encabezado, al lado
de Columns: un grupo *Type* de una opción, cada una con su cantidad. Con un paciente elegido siguen las pestañas
Patient / Guarantor View (cambian de vista, no filtran). `ActividadReciente` suma `todas` para las cantidades. e2e en
`tests/billing.e2e.ts` (abre el Filter en vez de tocar las pestañas).

## Ajustes en secundario (2026-11-20)

Con un paciente elegido, *Patient payment* queda en primario y *Credit adjustment* / *Charge adjustment* pasan a
secundario, igual que el Ledger (ledger.md, misma fecha).

### Corrección: ajustes en azul; pestañas y Columns en una sola barra (2026-11-20)

1. Los ajustes vuelven a azul, como estaban (pedido de Julián).
2. *Patient view / Guarantor view* (o Filter, sin paciente) bajan del encabezado de *Recent billing activity* a la barra
   de la tabla, a la izquierda; *Columns* en la otra punta. Van por `DataTable` (`toolbarStart` y `actions`, prop nueva
   `toolbarStart`): con una barra propia arriba, la tabla dibujaba la suya debajo y quedaban ~25 px entre las pestañas y
   la tabla. Ahora: título, 12 px, barra, 12 px, tabla (el panel con el título pegado, como Find patient y Today).

### Filter al lado de Columns (2026-11-20)

Pedido de Julián. Sin paciente, Filter va a la derecha, al lado de *Columns* (los dos en `actions` de `DataTable`); con
paciente, *Patient view / Guarantor view* sigue a la izquierda.

## Métricas v3: una sola card para todas (2026-11-24)

Sin historia de Jira; pedido de Julián con la propuesta `metricas_unificadas_v3.html`. **De la v3 se toma la estructura,
no el estilo** (Julián: "debe tener el estilo de nuestra app, no la del html"). `ui/stat-card` es la misma card en
Billing, el Ledger y Edit Account → Subscription; el Dashboard usa su variante compacta (`StatStrip`).

- **Estructura (v3):** ícono, rótulo en sentence case, ⓘ a la derecha y el valor debajo. **Sin bajada:** lo que cuenta
  cada número va en el ⓘ, y toda métrica lleva el suyo.
- **Estilo (app):** `TARJETA_PANEL` (sombra, sin borde) sobre la página y `TARJETA_INTERNA` adentro de un panel (Today);
  sin el borde ni el acento azul de arriba del HTML. Ícono de 18px en caja `info-bg` de 36, como la tira del Dashboard;
  rótulo de 13px Medium en `ink-muted`; valor de 20px Bold en `dash-blue`, como antes. El ⓘ es `InfoTip` (card blanca),
  no el tooltip oscuro del HTML.
- **Billing:** cinco en fila desde 1280px (a 1024 los rótulos quedaban en tres o cuatro líneas); antes, 3 + 2 de borde a
  borde; en celular, una por fila. Las bajadas (*Across patient and insurance balances*…) se fueron. Info nuevos de la v3
  para Today: *Sum of adjustment transactions posted today (practice timezone).* y *Credit originated today at this
  location that is still available.* **Today** deja la fila compacta (número a la derecha) y usa la misma card, apilada.
- **Anomalía corregida (recomendación de la v3):** *Total A/R* ($2,131.86) era menor que *Guarantor A/R* + *Insurance
  A/R*. Pasa a ser la suma, con los valores de la v3: $7,411.30 + $9,886.66 = **$17,297.96** (Insurance A/R era
  $9,896.66). *Unapplied credits* de Today sigue saliendo de los movimientos del día ($100.00, el crédito de Lucía Paz que
  muestra la tabla), no del $0.00 ilustrativo de la v3.
- **Reglas de la v3 que ya se cumplen:** un solo azul para ícono y valor (`dash-blue`), sin ámbar, rótulos en sentence
  case, sin bajadas y ⓘ en todas las métricas.
- Para validar: si la columna derecha, más alta con Today en cards, molesta frente a la fila compacta de antes.

## Tablas estandarizadas v2 (2026-11-24)

Pie, alineación, fechas y avatar con las reglas comunes de todas las tablas: ver `design-reference/figma/README.md`
(*Tablas estandarizadas v2*, 2026-11-24).

## La columna derecha termina con la tabla: Find patient justo y Today adaptable (2026-11-24)

Sin historia de Jira: devolución de Julián con la referencia del Figma *Confidentally UI · Design System* (113:1042).
Find patient medía 440px fijos y sólo entraban cuatro pacientes enteros: quedaba un hueco arriba de *Show N more*. Today,
con las tres cards apiladas, bajaba unos 200px más que la tabla. En el Figma, Today termina con la tabla pero muestra una
sola card; Julián pidió mantener las tres.

1. **Desde 1024px la columna derecha mide lo mismo que la tabla.** La columna izquierda no se estira (`lg:self-start`) y
   su alto es el que se mide (`usePacientesQueEntran` en `Billing.tsx`, con ResizeObserver): Find patient muestra los
   pacientes enteros que entran dejándole a Today su mínimo, *Show N more* va pegado a la última fila y Today
   (`lg:flex-1`) se queda con el resto hasta el final de la tabla. Se recalcula al paginar, cambiar *Rows per page*,
   buscar o elegir un paciente.
2. **Today, siempre con las tres cards (solución con container query).** El cuerpo de Today es un contenedor de alto
   (`[container:hoy/size]`). Con menos de 340px, cada `StatCard` pasa a una fila (`filaSiNoEntra`: ícono de 32, rótulo de
   12px, ⓘ y el valor a la derecha) y las tres se reparten el alto; con lugar (25 filas por página, una búsqueda con
   pocos resultados), vuelven a ser las cards enteras. Mínimo de las tres en fila: 184px (`MINIMO_HOY`).
3. **Mínimo de tres pacientes en Find patient.** Con un paciente elegido la tabla queda corta: si Find patient bajara a
   uno, el elegido quedaba escondido detrás de *Show N more*. Ahí la columna derecha queda más larga que la tabla, como
   antes.
4. En el celular y la tablet no cambia nada: Find patient con tres y Today con las cards enteras, debajo de la tabla.
5. De paso (todas las tablas): el pie de `DataTable` queda fijo al ancho visible. En el celular, *Rows per page* y el
   paginador quedaban escondidos a la derecha del scroll horizontal de la tabla.

A validar con usuarios: si la fila compacta de Today se lee tan rápido como la card, y si recepción extraña ver más de
cuatro pacientes recientes a la vez.

## El tipo vuelve a pestañas, en la fila del título (2026-11-25)

Pedido de Julián con un video de red.dev. Sin paciente, el `FilterMenu` de *Recent billing activity* se reemplaza por las
pestañas **All / Payments / Adjustments / Today** (`ui/tabs` sm, sin cantidades, como el video), a la izquierda de
*Columns*. Revierte "El tipo de actividad, en el Filter" (2026-11-20) sólo en Billing; Accounts sigue con su Filter.

1. **En la fila del título.** Pestañas y *Columns* pasan de la barra de la `DataTable` al `controls` del `Panel`, como
   red.dev: la tabla arranca justo abajo del título y no queda una barra aparte. Con un paciente elegido, *Patient view /
   Guarantor view* va en el mismo lugar, así los controles no cambian de sitio entre las dos vistas.
2. **Angosto.** El encabezado ya es `flex-wrap`: en tablet entra todo en la fila; en el celular las pestañas bajan abajo
   del título y *Columns* debajo, sin scroll de costado.
3. `ActividadReciente` deja la prop `todas` (era para las cantidades del Filter). e2e: `tests/billing.e2e.ts` toca la
   pestaña (`role=tab`) en vez de abrir el Filter.

**A validar con usuarios:** si recepción usa *Today* como vista diaria; si es así, conviene que recuerde la última
pestaña elegida.

## Export CSV y posteos con permiso (2026-12-09)

**CON-4218, CON-4057.** Regla en README, "Regla: permisos". *Export CSV* se apaga sin `export.billing` (Bayside Dental y
Riverside Care) con *You don't have permission to export billing.*; el motivo de tener un paciente elegido pasó del
`title` al tooltip. Los tres botones del paciente son ahora `AccionesLedger` (la misma del Ledger), con su permiso.

## Tablet: recorrido con el dedo (2026-12-11)

Recorrido de tablet con Julián, a 820 y 1180 con toque.

- **iPad horizontal: Amount y Status a la vista.** A 1180 la tabla mostraba las ocho columnas en 720 px y Amount quedaba
  cortado (200 px de scroll). Las secundarias (`OCULTAS_TABLET`) ahora arrancan ocultas hasta 1279 px, como en el Ledger;
  *Columns* las vuelve a mostrar. Find patient y Today siguen al costado.
- **Patient view / Guarantor view tapadas (pasaba en todos los anchos).** Al elegir un paciente, la tira de pestañas
  cambia de juego en el mismo lugar y la capa de la activa quedaba con el ancho del juego anterior (286 px en una tira
  de 213): el degradé de "hay más" tapaba *Guarantor view*. `ui/tabs` se monta de nuevo cuando cambia su juego de
  pestañas.
- **Con el dedo** (README, *Tablet táctil*): los botones del paginador miden 36 px y el select de *Rows per page* 36 de
  alto; la ✕ de `ui/search-input` y la del aviso se tocan en 36 y 40 px; *Amount* de los tres drawers del Ledger abre el
  teclado decimal (`teclado="decimal"`).

Funciona con el dedo sin cambios: pestañas de tipo, ⓘ de los números (abre tocando), *Columns*, tocar una fila (elige
al paciente; con uno elegido, la despliega), Find patient y el drawer de pago. Pendiente: a 1024 px (iPad de 9,7" en
horizontal) la tabla se desliza 44 px; desde 1080 entra. Y a 1280 px exactos, ya escritorio, las ocho columnas se
deslizan 100 px (venía de antes).

