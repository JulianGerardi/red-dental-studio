# Claims (reclamos al seguro)

**Jira** (funcionamiento de la app; índice en [jira.md](../../jira.md)):

- Epic: CON-4056 Claim
  ([historias](https://confidetally.atlassian.net/issues?jql=parent%20%3D%20CON-4056%20AND%20issuetype%20%21%3D%20Bug%20AND%20status%20%21%3D%20Cancelled%20ORDER%20BY%20key%20ASC))
- Permisos: CON-4224 (HU-01)
- Crear: CON-4225 seleccionar procedimientos (HU-02) · CON-4226 agrupación y borradores (HU-03)
- Borrador: CON-4227 encabezado (HU-04) · CON-4228 diagnósticos y pointers (HU-05) · CON-4229 información adicional
  (HU-06) · CON-4230 validaciones (HU-07) · CON-4257 dientes faltantes (HU-12) · CON-4265 imágenes radiográficas (HU-15) ·
  CON-4266 examen periodontal (HU-16)
- Generar y PDF: CON-4231 (HU-08) · CON-4242 (HU-09)
- Listados: CON-4244 claims del paciente (HU-10) · CON-4254 eliminar borrador (HU-11) · CON-4261 Claims Manager (HU-13)
- Afuera: CON-4262 `signature_on_file` (HU-14) · CON-4270 DER (sólo el modelo)

## CON-4224 a CON-4231 · CON-4242 · CON-4244 · CON-4254 · CON-4257 · CON-4265 · CON-4266 — Claims del paciente (2026-12-11)

Pedido de Julián con el prototipo `claims-epic-flow-prototype-v6.html` y las historias del epic. El HTML manda en el
funcionamiento (qué se puede elegir, cómo se agrupa, qué se valida, los textos); lo visual sale del design system. Es la
primera de dos entregas; la segunda (Claims Manager y Roles) está más abajo.

red.dev no se pudo abrir (sin sesión): Julián aprobó avanzar asumiendo que claims todavía no existe ahí.

### Dónde está

| Ruta | Qué hay |
|---|---|
| `/patients/:id/ledger` | Botón **Create claim** junto a las tres acciones, con `Manage Claim` |
| `/patients/:id/claims` | Ítem **Claims** en el menú del paciente (entre Ledger y Documents): el listado y **Create claim** |
| `/patients/:id/claims/:claimId` | El claim: borrador editable o generado de sólo lectura, con su PDF |

Código: `pages/patients/Claims.tsx` y `ClaimDraft.tsx`; `components/claims/` (`CreateClaimDrawer`, `secciones` con las
cards, `drawers`, `ClaimPdf`, `piezas`). Datos y reglas: `data/claims.ts`; estado de la sesión: `data/claimsStore.ts`.

### Decisiones

1. **Create claim es un drawer de dos pasos**, `Procedures` y `Claims` (regla de pop ups). `Next step` se apaga sin
   selección, y `Confirm` / `Add` de los drawers del borrador sin elegir: lo pide Jira y Julián lo aprobó para este flujo,
   aunque la regla general es que Next y Save no se deshabilitan.
2. **Los pop ups del HTML son drawers**: `Change billing provider`, `Change treatment provider`, `Add radiographic exam`,
   `Add periodontal exam` y el historial de un diente (`Details for Tooth #n`). Quedan como `ui/confirm-dialog` sólo las
   preguntas sí/no: `Delete draft` y generar con un provider suspendido o terminado.
3. **El claim es una pantalla con el formato de Edit Patient**: cards apiladas, sin el panel del paciente (el formulario
   necesita el ancho) y con migas `Patients / paciente / Claims / Draft claim`. Las cards no llevan bajada; sólo
   Diagnoses conserva su aclaración (`The first one is the primary diagnosis.`), que es una instrucción.
4. **El pie va al final, a la derecha, como en Edit Patient y Roles** (corrección de Julián, 2026-12-11: antes era una
   card fija abajo). `Delete draft` queda a la izquierda. `Generate claim` se apaga, con el motivo en un tooltip,
   mientras Billing profile, Treating provider o Place of Service tengan algo sin resolver (HU-07).
5. **Salir con cambios sin guardar** usa el aviso de la app (`lib/useAvisoSalida`, `Are you sure you want to leave?`), no
   el `Unsaved changes` / `Keep editing` / `Discard changes` del HTML.
6. **Borradores de otra Location: se editan como cualquiera** y llevan el tacho en el listado del paciente, siempre con
   `Manage Claim` (corrección de Julián sobre el HTML). HU-10 en Jira todavía dice lo contrario (fila de la tabla y
   criterio 6, con el aviso `This draft belongs to…`): seguimos la corrección.
7. **Dientes faltantes con las arcadas de Clinical Mode** (`ArcadaAnatomica`, el dibujo de Teeth & surface y del PDF;
   corrección de Julián, 2026-12-11), no el arco dibujado del HTML. Su prop `habilitados` deja marcar sólo los dientes
   registrados como faltantes. Contorno azul: registrado como faltante; relleno: va en el claim. Se marca desde el
   dibujo o desde la lista.
8. **Fechas con `DateTextField`** (`MM / DD / YY`): un año mayor al actual se toma del siglo pasado. Los mensajes son los
   de la historia (`Enter a valid date.`, `The date cannot be in the future.`).
9. **Agregar un diagnóstico**: se elige del desplegable y entra; no hay un botón `Add` aparte.
10. **El PDF es el ADA Dental Claim Form tal cual** (58 ítems), dentro de `ui/document-viewer`: es un formulario
    estándar, su grilla no se rediseña. Sale de la foto guardada al generar. El ítem 53 lleva al provider y la fecha si
    tiene firma cargada; la configuración de `signature_on_file` (HU-14) queda afuera.
11. **Permisos por Location** (`data/permisos.ts`, grants `read.claim` y `manage.claim`): Abril, todo; Bayside Dental,
    sólo lectura; Riverside Care, sin acceso. Reemplazan a los «Prototype controls» del HTML.
12. **Additional information, compacta** (Julián, 2026-12-11): las dos casillas en una fila y los campos de corrido en
    otra (hasta cuatro por fila), para acortar el scroll.
13. **El historial de un diente entra entero en su drawer** (`2xl`, sin scroll horizontal; Julián, 2026-12-11): las
    columnas de texto se reparten el ancho y cortan en renglones. En el celular scrollea.
14. **Sin etiqueta en el Ledger**: el HTML marcaba la fila (`In draft claim` / número); Jira deja la integración con el
    Ledger para la épica 2, así que no se sumó.

### Datos de prueba (John Smith)

| Claim | Para ver |
|---|---|
| `CLM-000005` | Generado: sólo lectura y `View PDF` |
| Borrador del 12/08 (`/claims/7`) | Editable, todo resuelto |
| Borrador del 12/05 (`/claims/8`) | De Northgate Clinic: se edita y se genera igual |
| Borrador del 12/04 (`/claims/11`) | Billing profile, Treating provider y Place of Service sin resolver |
| Borrador del 12/03 (`/claims/12`) | La cobertura de Cigna terminó antes del servicio: `Generate claim` lo frena |

En `Create claim`: D4341 (cobertura vencida) y los que ya están en un borrador aparecen apagados con su motivo; D6010 (sin
estimación) y D2392 (ya generado) no aparecen. D1110 de Dr. Elena Martinez (no es Primary Provider) resuelve con el
Primary Provider del paciente, y D6114 de Dr. Papadopoulos (billing profile inactivo) con el perfil alternativo: los dos
con su ⓘ.

### Pendiente

- Recorrer red.dev cuando haya sesión, por si claims ya existe ahí.
- Estados de error del backend (`Unable to load the claims. Try again.`, `Unable to save the draft. Try again.`, `The
  claim could not be generated. Try again.`): no hay backend que falle; los textos quedan anotados acá.

## CON-4261 · CON-4224 — Claims Manager y permisos en Roles (2026-12-11, segunda entrega)

| Ruta | Qué hay |
|---|---|
| `/billing` | Pestañas **Overview · Claims** debajo del título, sólo con `Read Claim` |
| `/billing/claims` | Claims Manager: los claims de la Location activa, de todos los pacientes |
| `/settings/roles/:id` | Categoría **Claims** con `Read Claim` y `Manage Claim` |

Código: `pages/BillingClaims.tsx`; `PestanasBilling` en `components/claims/piezas.tsx`; `IMPLICA` en `data/roles.ts`.

1. **Se entra por Billing, con pestañas** (`TabLinks`: `Overview` es la pantalla de siempre y `Claims` el manager), no
   con un ítem nuevo del menú (aprobado por Julián). Sin `Read Claim` las pestañas no aparecen y la ruta directa muestra
   `Read permission denied`; tampoco aparece el ítem `Claims` del menú del paciente (HU-01, regla 4).
2. **Columnas de HU-13**, sin `Location`. `Patient` lleva a la ficha; `Number` y la fila abren el claim. Abierto desde
   acá, el claim lleva migas `Billing / Claims / …` y `Cancel`, `Back to claims` y `Delete draft` vuelven al manager.
3. **Búsqueda** por paciente o número; **filtros** `Status` e `Insurance` en el `FilterMenu` y la fecha con `DateNav`,
   la del Dashboard y Notifications (`rango`, `All dates` y su ✕; Julián, 2026-12-11: antes era `DateFilter`, que
   ninguna otra pantalla usa), sobre `Created date`. HU-13 no dice sobre qué fecha: a confirmar. Desde el 2026-12-28 van a la
   izquierda y en el orden de toda barra: búsqueda, `Filter` y fecha. En el celular, la búsqueda con `Filter`, y abajo la fecha
   con `Sort`.
4. **Orden por columna: pieza nueva en `DataTable`** (`sortValue` por columna y `defaultSort`), porque HU-13 lo pide y
   ninguna tabla de la app ordenaba. El título es un botón con `aria-sort` y **sólo la columna ordenada muestra su
   flecha** (Julián, 2026-12-11: sin flechas al lado de cada título); arranca por `Created date`, lo más nuevo arriba. Es
   opcional: las demás tablas no cambian.
5. **Vacíos**: `No claims found.` sin claims y `No claims match your filters.` con búsqueda o filtros. El criterio 5 de
   HU-13 dice `No claims found.` también para el filtro; seguimos la regla de negocio de la misma historia.
6. **`Manage Claim` implica `Read Claim`** (`IMPLICA`): al tildarlo se tilda `Read Claim`, y al destildar `Read Claim`
   se destilda. Vale también para el switch `All permissions`.
7. **`Delete draft` va en el ⋮ de `Actions`** (`rowActions` + `RowActionsItems`), como en las demás tablas, en este
   listado y en el del paciente (Julián, 2026-12-11: nada que las tablas no tengan; el tacho suelto quedaba pegado al
   borde). Un claim generado no tiene acciones: su ⋮ dice `No actions available`. Los anchos de las columnas están
   ajustados para que la tabla entre sin scroll: el manager desde 1260 px y el listado del paciente a 1440 px con el
   panel abierto. Más angosto, la tabla scrollea con `Actions` fija, como todas.
8. **Ícono de Claims: `ReceiptText`** en el menú del paciente y en los vacíos de los dos listados (Julián, 2026-12-11:
   `FileText` se confundía con Documents).
9. **Datos de prueba**: los claims de otros pacientes usan pacientes de la app (Marco Rivera, Sofia Chen…). Abril tiene
   once (se ve la paginación); Bayside Dental, dos, en sólo lectura (sin tacho); Riverside Care no entra.

## Create claim y adjuntos (2026-12-19)

1. **Motivo de no elegible** («Included in a draft claim.», cobertura vencida): rojo con ícono de alerta (`text-dash-bad-fg`, como `Alert` danger); antes era gris tenue y no se leía.
2. **Lista de procedimientos larga**: se queda como scroll (no paginar: se eligen procedimientos de fechas distintas y la paginación esconde lo ya tildado). Buscador `SearchInput` (código, descripción, provider, seguro), scroll adentro de la caja con el encabezado fijo y el contador «N selected» que ya existía.
3. **Add radiographic exam**: cada imagen con su miniatura (`Placa`, la de Clinical Mode).
4. **Add periodontal exam**: lista los exámenes reales de Clinical Mode (`examenesPerio`) y debajo muestra el chart periodontal real del examen elegido, en chico y sin interacción. La librería es una sola instancia, por eso la vista previa es una y cambia con la selección (elegir en el drawer deja ese examen como el elegido en Clinical Mode).
