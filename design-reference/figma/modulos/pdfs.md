# PDFs (documentos que genera la plataforma)

**Jira** (funcionamiento de la app; índice en [jira.md](../../jira.md)): epic **CON-4327** (*PDFs*), con una historia
por documento (CON-4328 a CON-4337) y las dudas para Abril en *A definir*. La lista de documentos sale de **CON-4115**
(*[Documents] View*: consentimientos, treatment plans, lab orders, recetas, referrals y exámenes radiográficos y
periodontales), más la Clinical note (CON-2641, CON-2643) y los consentimientos de aceptación y rechazo del caso
(CON-2923). Cada documento trae además las historias de su módulo (CON-2220, CON-2287, CON-2230, CON-2322…).

Código: `src/pdfs/marco.ts` (la hoja A4, los bloques y un Mustache mínimo), `src/pdfs/plantillas.ts` (los 10 documentos,
sus textos y los datos de ejemplo), `src/pdfs/Vista.tsx` (la vista previa, página aparte en `/pdfs/`) y
`scripts/pdfs-exportar.mjs` (lo que se le entrega al backend, en `public/pdfs/`). El diagrama de la boca pasó a
`src/lib/diagramaBoca.ts` para que lo usen la app y las plantillas.

## 2026-12-30 · Procedure consent (CON-4337) y ejemplo del Informed refusal (CON-4336)

Comentarios 31875 y 31874 de Abril, y los estándares del 31876 (CON-4327), que ya se cumplían en los otros documentos.

- **Título:** el h1 es el nombre de la template tal cual; la app ya no le suma el procedimiento, que está en Procedure details.
- **HTML del editor:** sus H1 y H2 salen en 9,5 y 8,5 pt, negros, por debajo de los títulos de sección (10,5 pt, azules).
- **Ejemplos:** diente con superficie (con formato), varios dientes, arcada (sin diagnósticos ni hallazgos), boca completa (sin riesgos) y tutor; *Not signed* sale solo.
- **WeasyPrint** (uno de los motores de CON-4327): `.casilla`, `.iniciales` y `.dos` pasan de grid a flex en todas las plantillas; con grid, un caso no se generaba, las
  iniciales salían corridas y varias filas de ancho completo se encimaban. En Lab Order, los colores del dibujo y los dientes elegidos van adentro del SVG.
- **Pendiente:** las fuentes para firmar, como en la aceptación.

## 2026-12-30 · Informed refusal y Tooth/area (CON-4336, CON-4331, CON-4333, CON-4334, CON-4335)

Comentarios 31862, 31869, 31871, 31872 y 31873 de Abril.

- **Títulos** (Abril por Teams, 2026-12-30): los de documento con mayúscula en cada palabra ("Lab Order", "Dental Treatment Plan Proposal") y los de sección sólo al
  principio ("Treatment plan summary"). Por eso cambian también "Dental Clinical Note" e "Informed Consent" (el pie de Procedure consent; su título es el de la template).
- **Referral ya no es propuesta. Periodontal y Radiographic exam** no existen hoy en la app real; Abril no los borró y quedan como *Proposal*. Clinical note: la
  revisa en los próximos días.
- **Informed refusal** sale de la plantilla de la aceptación: mismas secciones hasta Plan discussion, mismas casillas y mismas firmas. Se mantienen
  Declination of treatment / informed refusal y Provider attestation; sale la frase de HIPAA.
- **Patient acknowledgment, no affirmations:** el comentario 31862 dice "Patient affirmations", pero la descripción de CON-4336 (posterior) y CON-4335 dicen
  "Patient acknowledgment". Queda este último en los dos.
- **Tooth/area:** `areaDePdf` traduce los datos de la app ("O" → "Occlusal", "Upper arch" → "Maxillary arch", "Upper left" → "Upper left quadrant"). Con varias
  superficies van separadas por coma ("19 · Mesial, Occlusal"); el ticket no lo define. Sin dato, "—".
- **Ejemplos:** los importes siguen la cuenta de `data/estimaciones` y cierran por visita y en el total.
- **Anomalías de CON-4336:** su bloque "Texto fijo" es una copia del de la aceptación (frase de apertura, seis condiciones, Authorization and consent), al revés que
  su propio orden de secciones y que el comentario. Vale el comentario.
- **Pendiente:** Clinical note sigue con sus
  columnas *Area*, que son las del encounter.

## 2026-12-30 · Lab order, segundo comentario (CON-4331)

- Comentario 31863 de Abril: `issued_date` en lugar de `created_at`, la frase de urgencia dentro de Order details y los títulos de sección con mayúscula sólo al
  principio.
- **El mismo criterio en todos los PDF** (Julián, 2026-12-30): sección, subtítulo y rótulo con mayúscula sólo al principio; las siglas (ROS, CDT, NPI) quedan.
  Cambian Clinical note y Referral; los otros siete ya cumplían. No se tocan los títulos de documento ("Dental Treatment Plan Proposal", CON-4334) ni los
  nombres que llegan como dato (cuestionarios, áreas del examen).
- **Anomalía:** CON-4333 todavía nombra "Referred Provider" y "Documents Uploaded".
- **Treatment plan proposal (CON-4334):** Abril confirmó (31865) que quedan el título "Dental Treatment Plan Proposal" y "The terms below apply if you accept this plan.".

## 2026-12-30 · Treatment plan acceptance y Referral (CON-4335, CON-4333)

Los cambios de los comentarios de Abril (31857 y 31859).

- **Acceptance** toma del proposal las secciones Estimate, Notes y Plan discussion; su tabla por visita sigue con Finding y Diagnosis en columnas. Las seis
  condiciones quedan como subtítulos de *Plan conditions*, como en el orden de secciones del ticket.
- **Firmas:** imagen, o `*_signature_text` con `*_signature_font`; debajo, nombre y rol. Sin firmar, el bloque muestra el nombre del paciente sin rol, porque
  todavía no se sabe si firma el paciente o su tutor.
- **Referral:** las tres frases de `urgency_text` son las del ticket (`urgenciaReferral`). El título de los procedimientos se oculta con `.con-filas:not(:has(td))`.
- **Varios casos de ejemplo:** `otrosEjemplos` reemplaza a `otroEjemplo`. En `other_samples` van esos casos y, si el documento lleva firmas, *Not signed*.
- **La app** usa los nombres nuevos en `registros.ts` y `hojasConsentimiento.ts`. El Informed refusal se pasó después (sección de arriba).
- **Pendiente: las fuentes para firmar.** No están en Jira ("a validar con desarrollo") ni en el código que carga red.dev en Clinical Mode › Treatment (no se
  llegó a abrir la ventana de firma); nuestra app usa una sola letra. El ejemplo usa Georgia; con la lista, se incluyen en la plantilla con `@font-face`.
- **Anomalías:** ninguna de las dos tenía `practice_email`. "Partial treatment / withdrawal" conserva la barra que el comentario no pone.

## 2026-12-28 · Cada documento lleva a su historia (CON-4327)

- La fila *Jira* de la página empieza con la historia propia del documento (`historia`, CON-4328 a CON-4337), seguida de las
  de la app. Es lo mismo que hace la página de emails, donde cada mail muestra la suya.
- En `pdfs.json` va en `story`, igual que en `emails.json`; `jira` sigue siendo sólo la lista de historias de la app.

## 2026-12-28 · Prescription y Referral no llevan firma (CON-4327, CON-4332, CON-4333)

- *Signed by* de la página y `signed_by` de `pdfs.json` decían que las firmaban el prescriptor y el provider que deriva. Las
  plantillas del 2026-12-21 no tienen firma en ninguna de las dos: el texto había quedado de la versión anterior.
- Ahora dicen *Not signed*, como Lab order y Treatment plan proposal, y sus datos de ejemplo ya no traen los de la firma.
- No cambian las plantillas ni los PDF de ejemplo, así que no suma una entrada en `cambios`.

## 2026-12-29 · Treatment plan proposal (CON-4334)

Los cambios del comentario de Abril (31854). Secciones: Plan details, Treatment plan summary, Estimate, Notes, Plan discussion y Plan conditions.

- **Seguro:** `has_insurance_estimates` muestra las columnas Insurance y Patient, los totales del seguro y la leyenda. Fee, subtotal y Total case estimate van siempre.
- **Sin banderas en Plan discussion:** Mustache no sabe si una lista está vacía, así que el título sin ítems lo oculta el CSS
  (`.con-lista:not(:has(li))`). Probado en Chromium y WeasyPrint 70, los dos motores que nombra CON-4327.
- **Subtotal** como última fila de la tabla, alineado con Fee. Un título no queda separado de su lista al cambiar de página.
- **Dos casos de ejemplo:** `ejemplo` (con seguro) y el caso sin seguro; en `pdfs.json`, `sample_data` y `other_samples`.
- **Ya estaba:** US Letter y los 20 pt sobre el título. No había `practice_email` en la plantilla (el encabezado no lleva email desde el 2026-12-21).
- **Anomalías:** la descripción del ticket dice `has_estimates` y el comentario `has_insurance_estimates` (se usó el comentario, que además muestra siempre el total). El título
  impreso es "Dental Treatment Plan Proposal" y el ticket lo cita sin "Dental": no se tocó. Se mantiene "The terms below apply if you accept this plan.", que el comentario no nombra.

## 2026-12-29 · Variables de backend (CON-4327, CON-4331, CON-4332)

- **Encabezado (CON-4327), en los 10:** `location_name`, `location_phone`, `location_npi`, `location_address`, `account_logo`, `account_initials`. Periodontal exam
  pierde el campo "Location", que repetía el encabezado.
- **Lab order (comentario de Abril en CON-4331):** `created_at`, `work_requested`, etiqueta "Requested return date" y `urgency_text` con la frase del ticket.
- **Prescription (descripción de CON-4332):** `indications`, `refill`, `allow_generic` y `brand_name` ("Amoxicillin (Amoxil) 500 mg"; sin marca, "Ibuprofen 400 mg").
- **La app usa estas plantillas:** al cambiar una variable hay que cambiarla también en `clinical/registros.ts`, `clinical/hojasConsentimiento.ts` y
  `lib/historial.ts`; si falta, la sección desaparece o el `{{…}}` queda a la vista. Pasó con el #410 (riesgos, Medical History, urgencia, DEA) y se corrigió acá.
- **Anomalías:** la frase de `urgency_text` del Referral no está en CON-4333; se usó la forma de Lab order más "It is mandatory to continue treatment.". Los números de
  licencia, NPI y DEA de la app son los de ejemplo, y las medicaciones de la app no tienen marca. CON-4329 (Periodontal) y CON-4330 (Radiographic) están en
  *Cancelled*: falta decidir si los dos PDF se sacan.

## 2026-12-21 · Plantillas de Abril, tal cual

Abril pasó los HTML finales de 8 documentos y una lista de cambios; se adoptan **tal cual** (`src/pdfs/html/*.ts`, el export copia el mismo archivo):

- Encabezado único (logo o iniciales, clínica, dirección de la location, teléfono, NPI | Patient, Date of birth, Patient ID, Gender); sin email, provider ni edad.
- `h1` = título del documento; sección "… details" en dos columnas; medicaciones en tabla; sin etiqueta de categoría salvo en anexos.
- Credenciales del provider: Prescription NPI + licencia (+ DEA si hay controlada); Referral y Lab order NPI + licencia; consentimientos, planes y nota clínica sólo licencia.
- Firmas: Acceptance y Refusal paciente o tutor + provider; Procedure consent sólo paciente; Clinical note provider; Proposal, Prescription, Referral y Lab order ninguna. El tutor imprime nombre y relación. Las casillas de Patient affirmations se marcan al firmar el paciente.
- Documentos del plan: **Proposal** (nuevo, reemplaza a `treatment-plan`), **Acceptance** e **Informed Refusal** (sin Plan modification, Changes in goals or preferences, Partial treatment / withdrawal, Patient responsibilities ni Provider discretion and safety).
- Textos: "Clinical indications", "Patient affirmations", "has the capacity to consent", "development of complications", "may include more extensive", "recommended treatment plan".
- Pie sin cambios de estructura ("clínica · título · paciente" y Page X of N). Fechas en texto, vacíos "—", listas y secciones vacías ocultas.
- **Anomalía / decisión mía:** Periodontal exam y Radiographic exam no vinieron entre los 9 HTML; se les aplicó el mismo encabezado, `h1` y bloque de datos desde `marco.ts`. Pendiente confirmar con Abril.

## 2026-12-19 · US Letter y correcciones de formato (pedido de Abril)

Abril: en EE. UU. el estándar es US Letter (8,5 × 11 in), no A4. Además pasó una nota clínica real del sistema como
referencia (Florida Dental Care) y pidió un escenario con toda la información.

- **Los 10 PDF pasan a US Letter** (`@page { size: Letter }`, 612 × 792 pt); la vista previa en pantalla también (8,5 × 11 in).
- **Datos de ejemplo en formato EE. UU.:** dirección de la clínica y del laboratorio (calle y suite, ciudad, estado de dos
  letras y ZIP), teléfonos (212) 555-0187, paciente con calle y apartamento.
- **Textos:** el rechazo de tratamiento se titula *Dental Treatment Plan & Informed Refusal* (antes repetía el título de la
  aceptación); *appears to have capacity to consent*; *development of complications*.
- **Ejemplos coherentes:** clonazepam 0.5 mg, 1 tablet (antes "500 mg, 1.0 applications, buccal tablet"); en el consentimiento
  de procedimiento la firma es posterior al envío y anterior a la cita (antes firmaba el 25/11 para una cita del 15/10).
- **Escenario completo de la nota clínica** (camino A: armado en nuestra plantilla a partir del PDF real de Abril; no se
  cargó en red.dev: hace falta un encuentro abierto y no pude agendar el turno). Todas las secciones prendidas y con datos
  coherentes entre sí (#19: caries, radiolucidez, movilidad, plan de tratamiento, corona en el laboratorio, anestesia sin
  lidocaína por la alergia): 5 páginas Letter.
  - **Tablas** en Dental Assessment (Finding, Area, Notes) y Radiographic (Finding, Area, Details, Notes), como el sistema.
  - **Periodontal:** *Tooth Mobility (Grades I-III)* y *Furcation Involvement* (diente/superficie y grado), antes de los
    sondajes. Variables nuevas: `has_mobility`, `mobility` (tooth, grade), `has_furcation`, `furcation` (tooth, surface,
    grade). Grado como "Grade I/II/III"; el sistema imprime "1.0" (a validar con Abril).
  - **Signos vitales:** la fila fuera de rango lleva "(Out of range)" en rojo (`out_of_range` en `vitals`, token
    `field-error`); se va `out_of_range_values`.
  - **Referral:** "Referral to … (especialidad)", *Referral notes* y **Status** (`status`).
- **Pendiente (con la nota de referencia de Abril):** pie con ID/fecha/HIPAA, NPI/licencia/DEA, bloque de firmas con
  testigo, separar *Provider contact* de *Patient contact*, y compararlo con lo que genere red.dev para el mismo caso. Esperan el ok de Julián.

## 2026-11-25 · Primera versión (CON-4115, CON-2220, CON-2287, CON-2923)

Pedido de Julián: "como hicimos con los mails, lo mismo pero con todos los PDF". Mismo formato que `/emails/`: una
página aparte con cada documento, su link, datos de ejemplo o variables y la plantilla para bajar.

### 1. Lo que impone el backend

- **Una sola hoja para todos los PDF**: la *Hoja de documentos* de la app (`ui/document-sheet`, README › Hoja de
  documentos, 2026-11-24): membrete, tipo en azul, título, resumen en tres columnas, secciones numeradas, firmas lado a
  lado y pie. Cada documento cambia sólo sus secciones.
- **Bloques fijos:** `campos`, `texto`, `html` (texto con formato del editor de la app), `nota`, `lista`, `tabla`,
  `grupos` (una tabla por visita con su subtotal), `tarjetas` (una caja por medicamento), `imagenes`, `casillas` (las
  afirmaciones que marca el paciente) y `boca` (el diagrama de la Lab order). Un documento nuevo se arma con esos bloques.
- **Mustache, a diferencia de los mails:** un PDF tiene listas (medicamentos, procedimientos, dientes), así que la
  plantilla usa lo mínimo de Mustache: `{{var}}` (escapada), `{{{var}}}` (sólo las `*_html`, que vienen del editor),
  `{{#lista}}…{{/lista}}` y `{{^lista}}…{{/lista}}` (si está vacía). Sin lógica: cualquier librería Mustache sirve
  (Java, .NET, Node, Python…). Una lista adentro de otra (`visits.procedures`) se arma igual.
- **HTML a PDF en el servidor** con un motor que entienda CSS de impresión (Chromium/Puppeteer o WeasyPrint). La hoja es
  A4 con `@page`: márgenes de 18 mm y el pie *clínica · documento · paciente* y *Page N of M* en cada página. Los PDF de
  ejemplo salen de Chromium. Tablas, tarjetas, figuras y firmas no se cortan entre páginas.
- **El diagrama de la boca sin condicionales:** la plantilla trae las dos denticiones en SVG; `{{dentition}}` muestra
  una, y `{{#teeth}}` arma una regla de CSS por diente para pintarlo de azul.
- **Firmas:** cada firmante usa `{{<rol>_name}}`, `{{<rol>_signed_date}}` (vacía = *Pending signature* / *Not signed
  yet*) y `{{<rol>_signature_image}}` (el trazo; sin imagen, el nombre en cursiva, como la app). Las casillas del
  paciente quedan marcadas cuando firmó.
- **Entrega:** `npm run pdfs:exportar` deja en `public/pdfs/` la plantilla (`<id>.html`), un PDF de ejemplo
  (`<id>.pdf`, con Playwright) y `pdfs.json`: cuándo se genera, quién firma, variables, listas con sus campos, cuáles
  van sin escapar y los datos de ejemplo. Se publica en `…/red-dental-studio/pdfs/`. Con `--check` falla si las
  plantillas o el json quedaron desactualizados (no compara los PDF); con `--todos` rehace todos los PDF.
- **Tipografía:** Inter, con Helvetica/Arial de respaldo. El servidor tiene que tener Inter instalada (licencia OFL) para
  que el PDF se vea igual.

### 2. Los documentos

| Documento | Diseño | Jira |
| --- | --- | --- |
| Clinical note | Contenido de red.dev (2026-11-28) | CON-2641, CON-2643, CON-2731, CON-4115 |
| Periodontal exam | Propuesta | CON-1122, CON-1418, CON-1428, CON-4115 |
| Radiographic exam | Propuesta | CON-1649, CON-1657, CON-1658, CON-4115 |
| Lab order | Como la app (PDF de red.dev) | CON-2215, CON-2220, CON-2643, CON-4115 |
| Prescription | Propuesta, con los campos de CON-2230 | CON-2230, CON-2287, CON-3034, CON-4115 |
| Referral | Aprobado (2026-12-30), con los campos de CON-2322 y CON-3128 | CON-2322, CON-3033, CON-3128, CON-4115 |
| Treatment plan | Propuesta (visitas, estimación) | CON-1634, CON-2036, CON-1598, CON-4115 |
| Procedure consent | Como la app (`ConsentDocument`) | CON-195, CON-4119, CON-4115 |
| Treatment acceptance consent | Propuesta | CON-2923, CON-2715, CON-3571, CON-4115 |
| Informed refusal | Propuesta | CON-2923, CON-2716, CON-4115 |

La vista previa marca cada uno con *Same as the app* o *Proposal · pending approval*, y lista lo propuesto.

### 3. Decisiones de diseño

1. **Prescription y Referral dejan el formato genérico** (la app los dibuja con los datos de la tarea: Register,
   Expiration, Status). Toman los campos de sus historias: cada medicamento en su caja con *Directions* armadas en una
   frase ("1 capsule oral, every 8 hours, for 7 days"), cantidad, refills, sustitución y sustancia controlada; el
   referral con el contacto, sus procedimientos, la nota, ASAP/Mandatory en el resumen y los adjuntos. CON-3033 y
   CON-3034 piden mejorar ese diseño y no traen descripción.
2. **Treatment plan:** procedimientos agrupados por visita con su subtotal, como el plan en la app, y tres importes
   (Fee, Insurance, Patient) en lugar de las nueve columnas de *Estimate details*: el paciente necesita saber cuánto
   paga. El aviso "This is an estimate…" es propuesta.
3. **Consentimientos del caso (CON-2923):** aceptación y rechazo tienen el mismo armado: el texto sale del template de
   Settings › Consents (`consent_text_html`), los procedimientos del caso y las afirmaciones del paciente. La aceptación
   suma el costo; el rechazo, cuándo se registró la decisión.
4. **Periodontal:** una fila por diente con Mobility, PD, CAL y BOP de cada lado (tres sitios, en mm), como los rótulos
   del gráfico periodontal de la app. Los dientes ausentes no se listan.
5. **Radiographic:** las imágenes de dos en dos, con nombre, fecha y dientes, y la tabla de findings.
6. **Selector de firma en la vista previa** (*Signed* / *Not signed*): el mismo PDF se genera antes y después de firmar.

### 4. Anomalías

1. **La app tiene el *View PDF* del consentimiento deshabilitado** ("View PDF is not available in this release.") y el
   PDF de la Clinical note y la Lab order se dibuja a mano con Helvetica (`pdfDeDocumento`). Las plantillas no
   reemplazan ese código: son la referencia para el PDF del servidor.
2. **El aviso "All acknowledgment checkboxes must be completed…"** es una instrucción de pantalla y queda en el PDF del
   consentimiento porque está en la hoja de la app. Propuesta: sacarlo del PDF.
3. **Membrete con iniciales:** la hoja de la app usa las iniciales en un cuadrado azul; los mails usan
   `{{practice_logo_url}}`. Se mantuvo la hoja aprobada. Propuesta: usar el logo de la clínica también en los PDF.
4. **Receta de sustancias controladas:** CON-2230 tiene el check *Controlled Substance*, pero no pide los datos del
   prescriptor que exige una receta así (por ejemplo, su número de DEA). No se inventaron.
5. **Clinical note:** las listas vacías de Medical History usan los textos de la app como mensaje de vacío ("Patient
   reports no known medical conditions.").

### Para validar con usuarios

- Con recepción: si el Treatment plan con tres importes por procedimiento alcanza para explicarle el costo al paciente.
- Con odontólogos: si el PDF periodontal en tabla se lee bien, o si esperan el gráfico (charting) como en la pantalla.
- Con el backend: qué motor HTML→PDF usan y si soporta `@page` con pie y número de página; si no, el pie va por la
  opción de pie del motor (Puppeteer `footerTemplate`).

## 2026-11-26 · Documentación en Figma (CON-4115)

Pedido de Julián: armar los PDF en Figma como los mails. Página **📄 PDFs** (`597:4`) del archivo *Screens & Flows*, con el
flujo en `scripts/figma/flujos/pdfs.mjs`.

- **Cuatro flujos y 13 pantallas:** *Template & preview* (sample data, sin firmar y variables, con el consentimiento del
  procedimiento) y un flujo por categoría: Clinical records, Orders y Treatment & consent. Cada pantalla es `/pdfs/#<id>` y
  su nota dice cuándo se genera, quién firma y si el diseño es de la app o propuesta. Las historias de Jira salen de cada
  documento.
- **Plantilla:** los títulos (`h1`, `h2`) llevan `font-weight: 700` explícito: el preflight de la página los reseteaba al
  copiar la hoja y salían sin negrita. Los PDF de ejemplo se rehicieron (se ven igual).
- **Anomalías:** la firma escrita usa Times New Roman Italic, que Figma no tiene (quedó en Playfair Display Italic); en la
  pantalla *Variables* el cuadro de iniciales de la clínica queda con `{{practice_initials}}` cortado, igual que en la vista
  previa; la pestaña PDF no está en el Figma.

## 2026-11-27 · Nota clínica completa, findings y diagnósticos, importes y anexos (CON-2617, CON-3605, CON-2204, CON-2730)

Devolución de Julián sobre la primera versión: la nota clínica estaba incompleta ("una nota clínica tiene MUCHAS
cosas"), el Lab Order ID es un UUID interno de Confidentally, los adjuntos convenía mostrarlos como anexo en página aparte,
al treatment plan y al consentimiento les faltaban los findings/diagnosis, y los importes del treatment plan y del
consentimiento estaban armados distinto.

### 1. Nota clínica (pasa a propuesta)

**Fuente: la especificación que pasó Julián** (*Especificación de Reconstrucción: Nota Clínica Completa*, CON-2816,
CON-2975, CON-3081, CON-3605, CON-3668, CON-2727). CON-2975 y CON-3081 son las pruebas de QA con los textos exactos.
**Se comparó con las 8 notas que genera red.dev** (Dashboard › Pending Tasks › Clinical Notes, sin firmar; sólo
lectura, no se firmó ni se creó nada). Son todas de un paciente y no traen vitales, exámenes ni órdenes: esas partes
siguen saliendo de la especificación.

- **La nota es texto, no tablas**, con los textos de la especificación copiados tal cual y en su orden: Vital Signs →
  Medical History (antecedentes, Chief Complaint y Triage sin título de grupo, *Patient History* en orden alfabético) →
  Exams → Consent Summary → Operative Report → Workflows → órdenes → firma.
- **Omisión estricta:** lo que no tuvo actividad en la visita no sale, ni la sección ni la línea. Cada sección lleva su
  booleano (`has_vitals`, `has_exams`, `consent_presented`, `has_procedures`…) y cada subtítulo condicional también
  (`has_probing_depths`, `has_recession`…): Mustache no sabe si una lista está vacía sin repetir el bloque.
- **Exams** sale sólo si hay al menos un finding o una review (CON-3668). Cada examen repetible lleva su fecha. Dental
  Assessment y Radiographic tienen sus tres textos (sin findings —sólo si se usó *No findings*—, con findings y
  reviewed); Periodontal, el de review o el del nuevo sondaje con PD ≥ 4 mm, recesión, agrandamiento, sangrado y
  supuración. Las zonas van con el nombre anatómico (*Left Mandibular Gingiva*), no "Zone 14".
- **Treatment Plan, como la nota real:** "Treatment plan(s) were proposed…", cada caso con "{nombre} – {tipo}
  (Recommended) · Est. total cost", sus visitas con el costo, los procedimientos (código en negrita, descripción y zona)
  y "Patient Decision". El **Consent Summary** va adentro de esta sección, como en red.dev, y sale si hubo interacción
  con un consentimiento (CON-3081); la lista de aceptados, sólo si el paciente firmó en esa sesión.
- **Antecedentes con el formato de red.dev:** "{condición} {estado} ({fecha}). {nota}", el medicamento en negrita y cada
  alergia con su reacción ("Gastrointestinal – Abdominal Pain") y su severidad debajo.
- **Resumen con los 5 datos de la nota real** (sin Location).
- **Operative Report:** "**{código}** — {descripción} on **#{diente}** *[in progress / completed]*", una vez por
  procedimiento aunque tenga varias visitas; sin zona, sin "on".
- **Firma:** sólo el provider (CON-2975 pide sacar la del paciente), con fecha, hora y hash del contenido (CON-2727).
- Recetas, lab orders y referrals siguen como cajas con rótulo y valor: la especificación no da su texto. *Documents
  sent: Yes* sólo si se adjuntó un archivo.
- **Fuera de la especificación y se mantienen:** *Additional Notes* (el texto libre de la hoja de la app; sólo si hay) y
  las **adendas** después de la firma (CON-2730). El aviso de nota generada sola (CON-2937) también.
- **Títulos sin número, en azul** (pedido de Julián), en todos los PDF. Los números no aportaban en documentos cortos y
  cambiaban con cada sección que se omite. La hoja de la app (`ui/document-sheet`) sigue numerada: queda distinta.
- **Sin cajas** (pedido de Julián: "deben estar todos iguales"): los medicamentos de la receta y las órdenes de la nota
  dejan la caja con borde y quedan como el resto (título en negrita y sus datos). Lo mismo el aviso de nota generada
  sola y la portada del anexo PDF. Con borde quedan sólo el resumen (igual en todos) y el diagrama de la boca de la Lab
  order (como la app).

### 2. Treatment plan y consentimientos

- **Findings y diagnósticos debajo de cada procedimiento** (los trae CON-2204 por procedimiento): en el treatment plan, la
  aceptación, el rechazo y el referral (CON-2616). La columna *Tooth* pasa a *Area* con el `anatomic_area` del evento
  ("19 (O, D)", "Full mouth", "Upper arch").
- **Importes iguales en los dos documentos**: las columnas Fee / Insurance / Adjustment / Patient y el bloque *Estimate*
  alineado a la derecha (Plan case total, Insurance portion, Insurance adjustments y Patient portion resaltado), con los
  nombres y el aviso de *Estimate details* de la app. El subtotal de cada visita es una fila al pie de su tabla con un
  importe por columna (antes era un número suelto al lado del título, sin decir de qué).
- **Los importes del ejemplo no sumaban** (faltaba el ajuste del seguro): ahora salen del cálculo de `data/estimaciones` y
  Fee = Insurance + Adjustment + Patient. El deducible va en la nota ("includes $50.00 of deductible") para que la columna
  sume de arriba abajo.

### 3. Lab order, Prescription y anexos

- **Lab order:** sale el *Lab Order ID* (UUID interno); en su lugar, *Laboratory*. **Prescription:** sale el *Prescription
  ID* (`RX-000184` era inventado y no hay un número legible en Jira).
- **Adjuntos como anexo:** la sección *Attachments* es un índice (Annex, File, Type) y cada adjunto va después del
  documento en su propia hoja (`Hoja.anexos`): una imagen se ve en la hoja; un PDF tiene una hoja de portada y el backend
  le agrega sus páginas detrás. Campos: `annex_label`, `name`, `file_type`, `is_image`, `file_url`.

### 4. Anomalías

1. **Page N of M** cuenta las hojas que arma la plantilla: si el backend agrega las páginas de un PDF adjunto, el total
   tiene que salir después de unir los archivos (o numerar sólo el documento).
2. CON-2191 manda `measure: vm.value` (el valor dos veces); la plantilla espera la unidad en `measure`.
3. CON-2615 dice "Para cada [lab_orders]" en la historia de recetas, y CON-2616 llama `record_prescription_event` en la de
   referrals: copias de otra historia.
4. CON-3605 y la especificación dicen "Oral History"; la app lo llama *Dental and Oral Health History*. La nota usa el
   de la especificación.
5. La especificación dice "Finding on #{tooth}/{surface}": se tomó "Finding" como el nombre del finding
   ("Deep caries on #19/O, D").
6. En red.dev el Consent Summary es un párrafo de la sección Treatment Plan; la especificación lo trata como sección
   aparte. Se siguió la nota real. Si hay consentimiento sin plan presentado, la sección igual tiene que salir
   (`has_treatment_plan` lo decide el backend).
7. **En red.dev:** los costos salen sin formato ("Est. total cost: 110.0", "Est. cost: 0"); la plantilla espera el
   importe con moneda ("$110.00"). Falta el espacio después de la raya en el plan ("D0140 —Limited…"). El bloque de
   firma sin firmar dice "Date:" vacío; la plantilla dice "Not signed yet".

### Para validar

- En red.dev: generar una nota real con todos los registros de Clinical Mode y compararla con el PDF de ejemplo,
  sobre todo exámenes, órdenes y workflows.
- Con odontólogos: si el BRAINS fijo del Consent Summary alcanza o esperan el detalle de cada plan.
- Con recepción: si el paciente entiende *Adjustment* o conviene "Insurance discount".

## 2026-11-28 · Clinical note con el contenido de red.dev (CON-2731, CON-2975)

De las dos notas de red.dev que pasó Julián para Patient Summary (detalle en `clinical-mode.md`, tercera vuelta). Mismo
diseño de hoja; cambia el contenido:

- **Exams** agrupa *Review of Systems (ROS)* (tabla), *Vital Signs* (tabla, antes lista y sección propia), *Physical
  Examination*, *Extraoral* e *Intraoral Examination* con los textos de red.dev, más Dental Assessment, Radiographic y
  Periodontal de CON-2975.
- **Prescription**, **Lab Order** y **Referral** en singular y con el texto de red.dev (*Lab order sent to …*, *Expected
  return*, *Documents sent: Yes/No*).
- Sin hash en la firma; sin Treatment Plan, Operative Report ni Workflows en el ejemplo (siguen en la plantilla,
  apagados, con sus campos). *Patient History* queda dentro de su condición.
- Variables nuevas: `has_ros` y `ros` (system, negative, positive); `vitals` (measurement, value); `has_physical` y
  `physical` (area, positive, term, note); `has_extraoral` / `extraoral_findings` y `has_intraoral` /
  `intraoral_findings` (finding, location, details); en las órdenes, `documents_sent`, `case`, `expected_return` y
  `tooth`. Se van `exams`, `height_in`, `weight_lb` y compañía.
- `origen` pasa a *Same as the app*: el contenido es el de red.dev.

## 2026-11-28 · Encabezado como red.dev, Lab order completa y Referral (CON-2220, CON-2584, CON-2287, CON-2616)

Julián: el PDF de la Lab order tiene que tener todo lo del documento de red.dev ("falta el lab order ID", "el gráfico
que sea el mismo"), el de la Referral no estaba alineado y **en todos los PDF hay que respetar la organización de los
datos del encabezado**, sin perder el diseño nuevo (títulos en azul, sin números ni cajas). Se bajaron los PDF reales de
Lab order (8) y Prescription (1) de red.dev, en sólo lectura.

1. **Encabezado en los 10 documentos** (`Hoja.encabezado`, reemplaza a `meta` y `resumen`): la clínica a la izquierda y,
   a la derecha y alineado a la derecha, primero quién lo emite (en negrita, sin rótulo) y debajo un renglón "Rótulo:
   valor" por dato, como red.dev. Sale el cuadro de resumen de tres columnas: sus datos están ahí. Los que repetían al
   paciente con el título (cuando el título es el paciente) se sacaron.
2. **Lab order, con lo del documento real y en su orden:** *Lab Order ID* (UUID), *Patient Phone*, *Email* y
   *Expiration Date* en el encabezado; Patient Information, Receiving Laboratory, Provider Information, Dental Work
   Request, Teeth & Surface Specifications, **Special Instructions** y **Documents Uploaded**. Sin dientes, sin
   indicaciones o sin adjuntos, la sección no sale (`has_teeth`, `special_instructions`, `has_documents`).
3. **El gráfico es el de red.dev**: las arcadas anatómicas (`clinical/dental/arcadasRed`, el mismo dibujo que Teeth &
   surface en la app) con el diente pedido en azul y "Tooth 3: D, O, M" al lado. `lib/diagramaBoca` queda sólo para el PDF
   viejo de la tarea.
4. **Corrección:** el *Lab Order ID* lo había sacado el 27 por leer mal "es un número interno": va. La Prescription
   recupera su *Prescription ID* (ocho caracteres en red.dev) y suma *Valid From* y Patient Information.
5. **Documents Uploaded** (Lab order y Referral): archivo, tipo y peso, y el anexo donde va cada uno (los adjuntos siguen
   como anexos, uno por hoja).
6. **Referral:** Patient Information, Referred Provider, Provider Information, Procedures to refer, Referral note y
   Documents Uploaded.

### Anomalías

1. **No se pudo ver el PDF real de una Referral**: el link de Julián es un `blob:` de su navegador y hoy ninguna Referral
   de red.dev tiene el documento habilitado (la única era la que completó en el video). Se armó con las secciones de los
   documentos reales de Lab order y Prescription. Falta confirmar si imprime un *Referral ID*.
2. El documento de red.dev no imprime procedimientos ni ASAP en la Lab order; la app antepone "ASAP." al trabajo pedido
   (decisión del 27, no se tocó).
3. red.dev imprime el vencimiento como `2026-05-05` (Lab order) y `03-06-2026` (Prescription); la plantilla recibe la
   fecha ya escrita.
4. En red.dev el documento no tiene tipo ni título, pie, número de página ni firma; el diseño nuevo los mantiene.

### Revisión (2026-11-28, misma tanda)

- **Encabezado:** la clínica cede ancho y los datos del documento no (`.clinica` flex, `.ficha` sin achicarse): el Lab
  Order ID ya no se parte con una dirección larga. Cada renglón sale sólo si su primera variable llega con valor.
- **Dentición mixta:** con dientes permanentes y primarios, `dentition: 'Mixed'` dibuja las dos arcadas, una al lado de
  la otra. Valores: `Permanent`, `Primary`, `Mixed`.
- **Anexos:** tienen hoja sólo los adjuntos con archivo (`has_file`); en la tabla de Documents Uploaded, los demás llevan
  "—" en *Annex*. En la app, una imagen subida en la sesión sale en su hoja (object URL); los de ejemplo sólo se listan.
- **La firma no viaja sola:** la última sección y las firmas van juntas (`.cierre`); las casillas del paciente no se
  cortan entre páginas. *Referral note* sale sólo con texto.
- **Referred Provider** imprime teléfono, mail y dirección: `ProveedorDerivacion` los guarda y New provider los carga.
- `pdfs.json › sample_data` trae sólo lo que usa cada plantilla.
- Pendiente (baja): con dentición Primary queda un hueco entre el título y el dibujo (las dos arcadas comparten viewBox).

## 2026-11-28 · Historial de cambios por documento y Prescription como la app (CON-2212, CON-2354, CON-2321)

Julián: "actualizá el archivo de pdf con lo nuevo que hicimos". Las plantillas ya seguían al código (`pdfs:exportar
--check` en verde); lo que no decía la página era **qué cambió**, y dos documentos seguían con un estado viejo.

1. **`cambios` en cada plantilla** (`Pdf.cambios`: fecha y qué, lo último primero) con lo de las tandas del 25, 27 y 28:
   la página lo muestra en *Changes* de cada documento y arriba un aviso con la última fecha y cuántas plantillas
   cambiaron. `pdfs.json` lo lleva en `changes` (`date`, `what`) para el backend.
2. **Prescription pasa a *Same as the app*:** desde el 27 la app abre esta plantilla desde la receta (Clinical Mode,
   Pending tasks) y los campos son los de New prescription; el PDF real de red.dev ya se comparó. Suma CON-2212 y CON-2354.
3. **Referral sigue como propuesta**, pero sin la línea vieja *"the app PDF only lists the task data"* (dejó de ser
   cierto el 27): lo propuesto es el armado, porque no hay un PDF de Referral en red.dev para comparar. Suma CON-2321 y
   CON-2323.
4. En los documentos *Same as the app*, lo completado se rotula *Added* (antes *Proposed*, que confundía).
5. La lista de la izquierda marca el documento elegido con `TARJETA_SELECCIONADA` (regla de *Seleccionado*).

## 2026-11-29 · Consentimientos del caso como red.dev y la app usa las plantillas (CON-2923, CON-2715, CON-2716, CON-195, CON-4119)

Julián: "los pdf de esta sección no están alineados a los pdf que tenemos diseñados"; "sí, todo" a la propuesta.

- **Treatment acceptance consent** e **Informed refusal** se rehicieron con la estructura del documento de red.dev
  *Dental Treatment Plan & Informed Consent* (relevado en `clinical-mode.md`, 2026-11-29), con nuestro estilo: tipo
  *Treatment plan & consent*, el aviso de que es parte de la historia clínica, encabezado con plan, fecha y tipo de plan;
  *Treatment plan summary* por visita (CDT procedure, Tooth/area, Finding, Diagnosis, Phase, Fee) y la estimación
  (aceptación: las cinco cifras "Estimated…"; rechazo: sólo el total), *Plan discussion* (cinco listas que llegan según el
  tipo de plan: `benefits`, `risks`, `alternatives`, `indications`, `consequences`), las condiciones fijas, *Affirmations*
  (casillas marcadas con la firma del paciente), *Authorization and consent* o *Declination of treatment / informed
  refusal* y *Provider attestation*; firman paciente y provider. Variables nuevas: `plan_date`, `plan_type`,
  `plan_type_description`, `visits[].procedures[].phase`. Salen `treatment_plan_name`, `decision_date`, `consent_text_html`.
- Las dos pasan a **origen 'app'**: la app las abre desde la card del consentimiento del caso.
- La app muestra **procedure-consent** con la plantilla (antes una hoja propia con el diseño viejo).

Anomalías: en red.dev las afirmaciones y los reconocimientos son viñetas; acá quedan como casillas (el estilo de nuestras
hojas) y la app las pide en la ventana de firma.

## 2026-11-29 · Procedure consent: sólo firma el paciente (CON-4119)

Como red.dev: el consentimiento del procedimiento lo firma el paciente (o su tutor) y los reconocimientos son los cuatro de
red.dev en lista ("I have read and understood the information provided." …), no casillas. Sale la firma del provider.
