# Cambios

Lo último arriba. Cada PR suma su entrada: qué cambió y qué tiene que saber el dev. El porqué de cada decisión está en
`design-reference/figma/modulos/<módulo>.md`; lo anterior al 2026-10-06, en `git log` y en esos mismos archivos.

## 2026-12-31

### La barra de voz se despega de la pantalla ([#432](https://github.com/JulianGerardi/red-dental-studio/pull/432))
- **Halo, borde azul y sombra marcada** en la barra, el dictado y sus respuestas: blanca sobre cards blancas parecía un campo más de la pantalla.
- **Para el dev:** la sombra es `shadow-voz`, sólo para la voz. Los pop ups siguen con `shadow-floating`.
- **Arreglo:** en la conversación, al volver a hablar después de un "Which one?" se veía lo que se iba diciendo.

### La conversación de la voz es una barra de dictado ([#431](https://github.com/JulianGerardi/red-dental-studio/pull/431))
- **Conversation abre una sola fila** (`voz/DictadoVoz.tsx`, reemplaza a `PanelVoz`): micrófono, onda y *Send*, como el dictado de Claude. Sin campo de texto y sin mostrar lo que se dijo.
- **Lo dicho no hace nada hasta mandarlo**, tocando *Send* o diciendo "Send"; la cruz lo borra. Arriba sale sólo lo que contesta la app. En la barra sigue siendo directo.
- **La pantalla ya no se corre** para hacerle lugar.
- **Para el dev:** se fueron `--voz-lado`, `data-voz-lado` y las variantes `voz-angosta` y `voz-media`. Con `?typed`, el evento `voz-dicho` simula lo hablado.
- **Arreglo:** con la voz prendida, entre 1280 y 1791 la cabecera de Clinical Mode se partía en dos filas sin necesidad.

### Una sola barra de voz en celular, tablet y escritorio, con qué decir y qué quisiste decir ([#430](https://github.com/JulianGerardi/red-dental-studio/pull/430))
- **La barra es la misma en toda pantalla** (`voz/BarraVoz.tsx`): una pastilla con lo que se oye y lo que se hizo, que también es el campo para escribir. A la derecha, la onda (pausa) y el botón redondo que apaga la voz.
- **Arriba, lo que se puede decir** en esa pantalla. Hablando o escribiendo quedan las que coinciden; si no se entendió, lo parecido en azul ("Did you mean this?").
- **Escritorio:** el panel de la derecha ya no se abre solo; sale con *Conversation*. En tablet, sin nadie hablando, la barra se achica y esconde las palabras.
- **Para el dev:** `voz/sugerencias.ts` decide qué ofrecer; cada pantalla suma lo suyo con `sugerencias` y `frases` de `useManejadorVoz`. Lo escrito a mano siempre se contesta, aunque sea largo. "Go to" + una pestaña de Clinical Mode ahora también se entiende por cómo suena.

### Tablet: menú de Clinical Mode abajo y voz que no tapa la pantalla ([#429](https://github.com/JulianGerardi/red-dental-studio/pull/429))
- **Clinical Mode en tablet vertical:** Overview, Exams, Records y Voice van en la barra de abajo, como en el celular (que suma Voice). Acostada siguen arriba.
- **La tira de exámenes o registros queda fija arriba** al bajar, en toda tablet. Su alto está en `--tira-alto`: lo que se pegue arriba dentro de Clinical Mode tiene que usarlo.
- **Voz:** con el dedo es siempre la barra, también en la tablet de 13". Sin nadie hablando se achica a los botones. En escritorio, el panel se puede plegar a la barra.
- **Para el dev:** `useMenuAbajo` y `useTabletODedo` (`lib/flotantesTablet.ts`) y la variante `menu-abajo` (`index.css`).

### Voz en toda la app y Treatment por voz ([#428](https://github.com/JulianGerardi/red-dental-studio/pull/428))
- **Pestaña *Voice*** en el borde derecho, debajo de Patients y Confibot (en celular, en el header; no está en el login). Abre un panel tipo chat que le hace lugar a la
  pantalla.
- **Tablet y celular** (menos de 1280): una barra de 64 px (`BarraVoz.tsx`); la conversación se abre desde ahí. La pregunta y sus respuestas se ven en la pantalla.
- **40 opciones:** se marcan por nombre, por número o tocándolas. Si lo dicho coincide con varias ("crown"), las ofrece. Escribir filtra la lista.
- **Con la voz o escribiendo** se abren secciones, pacientes y pestañas, y se contestan los cuestionarios de Treatment, también las preguntas encadenadas. Nada se guarda
  hasta decir "Save". Todavía no completa otros formularios.
- **Dónde está:** `src/components/voz/`. Una pantalla suma sus órdenes con `contexto.ts`; `cuestionario.ts` pasa de lo dicho a la respuesta.
- **Reacomodo con el panel abierto:** variantes `voz-angosta` y `voz-media` en `index.css`, para lo que mide la ventana y no el lugar que le queda.
- **No llevar a producción con pacientes así:** el micrófono es el del navegador (Web Speech API), que en Chrome puede mandar el audio a un servidor externo.
- **Contenido de ejemplo:** el *Health History* de 40 preguntas y el *Treatment Performed* de 40 opciones son mock; no salen de red.dev ni los revisó un clínico.
- Contestar por voz es otra historia que CON-4317 (crear workflows por voz) y todavía no tiene la suya en Jira. Decisiones en `clinical-mode.md` (2026-12-30 y 2026-12-31).

## 2026-12-30

### PDFs: Procedure consent según el comentario de Abril y ejemplo del Informed refusal (CON-4337, CON-4336) ([#427](https://github.com/JulianGerardi/red-dental-studio/pull/427))
- **Procedure consent:** `sent_date` → `consent_date` ("Consent date"), el procedimiento como "D7140 - Extraction, erupted tooth" y la línea *Tooth/area* (`anatomic_area`).
  Diagnosis y Clinical findings son listas (`diagnoses`, `findings`). Las cuatro frases de *Patient acknowledgment* son casillas y la firma es la de la aceptación.
- **HTML del editor:** `nature_of_procedure` y `risks_and_complications` se imprimen sin escapar (`{{{ }}}`), con el formato del editor. Tienen que llegar ya sanitizados; en
  `pdfs.json` figuran en `raw_html`.
- **Variables que salen:** `diagnosis`, `clinical_findings`, `has_risks`, `risks`, `extra_sections`, `patient_signer_relationship`.
- **Informed refusal:** el ejemplo trae un procedimiento de cada tipo de área.
- **WeasyPrint:** se corrigió lo que salía distinto de Chromium en todas las plantillas: las casillas, las iniciales y los datos en dos columnas usan flex en lugar de
  grid, y el dibujo de dientes de Lab Order lleva sus colores escritos adentro del SVG (salía negro).
- **Para el dev:** los ejemplos de Procedure consent cubren cada tipo de área y la firma del tutor.

### PDFs: Informed refusal rehecho, Tooth/area con una sola regla y ajustes de Abril (CON-4336, CON-4331, CON-4333, CON-4334, CON-4335) ([#426](https://github.com/JulianGerardi/red-dental-studio/pull/426))
- **Informed refusal** pasa a llamarse "Dental Treatment Plan Refusal" y tiene la misma estructura, variables y firmas que la aceptación: Plan details con
  *Refusal date* (`consent_date`), tabla por visita con subtotal, Estimate, Notes y Plan discussion. De las condiciones queda sólo *Purpose, scope, and shared understanding*.
- **Variables que salen del refusal:** `plan_date`, `plan_type_description`, `provider_name`, `patient_signer_relationship` y las cinco `has_benefits`…`has_consequences`.
- **Tooth/area** (`anatomic_area`) se escribe igual en Referral, Proposal, Acceptance y Refusal: "19 · Occlusal", "18, 19", o el nombre del área ("Maxillary arch",
  "Upper right quadrant", "Full mouth"). En Proposal la columna se llamaba *Area*.
- **Títulos** (Abril): los de documento con mayúscula en cada palabra (*Lab Order*, *Dental Clinical Note*, *Informed Consent*); los de sección, sólo al principio.
- **Referral** deja de figurar como *Proposal*. Periodontal y Radiographic exam siguen así: hoy esos documentos no existen.
- **Patient affirmations** → *Patient acknowledgment* en la aceptación y en el refusal.
- **Para el dev:** `pdfs.json` trae un procedimiento de cada tipo de área en Referral, Proposal y Acceptance, una orden urgente sin indicaciones y los casos del refusal (con y
  sin seguro, tutor, sin firmar). En la app, la regla es `areaDePdf` (`dashboard/documentoTarea`). `pdfs:exportar` ahora también rehace el PDF si sólo cambian sus datos.

### MCP de UI Next en el proyecto, como referencia del design system ([#425](https://github.com/JulianGerardi/red-dental-studio/pull/425))
- `.mcp.json` suma el servidor MCP `uinext` (`https://uinext.dev/api/mcp`): una librería externa de componentes, bloques
  y pantallas animadas de React, con herramientas de solo lectura (buscar, leer el código, preparar el comando de shadcn).
- En `CLAUDE.md` queda como **referencia** para lo que el design system no tiene: no se instala ni se copia tal cual; lo
  que sirva se propone adaptado a los tokens y a `ui/` y espera el ok de Julián.
- **Para el dev:** Claude Code pide aprobar `uinext` la primera vez que se abre en el repo. No cambian componentes, rutas
  ni tokens, y no se instaló nada de UI Next.

### Billing: importar los fees de un CSV y columna No Write Off (CON-4324, CON-4325, CON-3935) ([#424](https://github.com/JulianGerardi/red-dental-studio/pull/424))
- **Import fees**, entre *Copy form* y *Bulk edit*, sólo cuando la versión se edita (nueva, Draft, Scheduled y New fee schedule). Es una sola pantalla, sin drawer
  ni pasos (`?view=import`): se elige el archivo, se valida solo y la revisión aparece debajo, para corregir o quitar las filas con error.
- **Apply to form** carga los fees en el formulario, no guarda. Compara contra lo que hay en el formulario, no contra la versión activa.
- **No Write Off:** columna nueva del editor (`sinRebaja` en `data/finanzas`), que viaja con Copy form, Save draft y Publish.
- **Para el dev:** `lib/importarCsv` lee y valida sin React; `import/ImportCsv` es la pantalla de cualquier importación y cada una define su `ConfigCsv` (la primera,
  `finance/ImportFees`). Un archivo por caso en `design-reference/importar-fees/`; `?import=fail` hace fallar la primera validación.
- **Piezas compartidas:** `PieEditor` suma `motivo` y `ocupado`, y en celular queda por encima del menú (tapaba Save, también en Coverage tables y Consents);
  `ui/data-table` ya no vuelve a la página 1 al quitar una sola fila.
- **Distinto de la historia:** CON-4325 pide dos pasos (*Upload file* y *Review and correct*); acá es una sola pantalla. Las dudas, en `settings-billing.md` (2026-12-30).

### PDFs: Lab order según el segundo comentario de Abril y títulos de sección iguales en todos (CON-4331) ([#423](https://github.com/JulianGerardi/red-dental-studio/pull/423))
- **Order details:** `created_at` → `issued_date` (la etiqueta sigue siendo "Date") y la frase de urgencia (`urgency_text`) va debajo del provider; antes estaba en
  Special instructions.
- **Títulos** con mayúscula sólo al principio: Receiving laboratory, Dental work request, Teeth & surface specifications, Special instructions, Documents uploaded.
- **Para el dev:** `issued_date` es el día en que la orden pasa a Requested. Special instructions se muestra sólo si hay indicaciones.
- **Clinical note y Referral** siguen el mismo criterio en títulos y rótulos (Medical history, Vital signs, Referred provider…). Sus variables no cambian. Los
  otros siete PDF ya lo cumplían, y los títulos de documento quedan como están.

### PDFs: Treatment plan acceptance y Referral según los comentarios de Abril (CON-4335, CON-4333) ([#422](https://github.com/JulianGerardi/red-dental-studio/pull/422))
- **Treatment plan acceptance:** Plan details con `consent_date` (reemplaza a `plan_date`), Case name e Insurance; por visita, Insurance y Patient por procedimiento
  con `has_insurance_estimates` y el subtotal; secciones Estimate y Notes; las condiciones quedan juntas en *Plan conditions*.
- **Firmas de ese documento:** `patient_signer_name` con `patient_signer_label` ("Patient" o "Legal guardian") y la firma escrita con su letra
  (`patient_signature_text/font`, `provider_signature_text/font`). `provider_name` → `provider_full_name`. Sin firmar, las casillas van vacías.
- **Referral:** `created_date` → `issued_date`; `urgency_text` es una sola frase, en Referral details; sale Provider type (`contact_type`); cada dato del contacto y
  *Procedures to refer* se muestran sólo si existen.
- **Para el dev:** faltan definir las fuentes para firmar con el nombre; hasta entonces el ejemplo usa Georgia. `other_samples` de `pdfs.json` trae ahora varios casos
  (sin seguro, tutor, sin firmar, sin urgencia). El Informed refusal no cambia.

## 2026-12-29

### PDFs: Treatment plan proposal según el comentario de Abril (CON-4334) ([#421](https://github.com/JulianGerardi/red-dental-studio/pull/421))
- **Plan details:** "Case name" en lugar de "Treatment plan" y nueva línea Insurance (`insurance_name`), sólo si existe.
- **Treatment plan summary:** una tabla por visita con Code, Description (Finding y Diagnosis debajo), Area, Phase, Fee y el subtotal de la visita.
  Con `has_insurance_estimates` se suman las columnas Insurance y Patient (`insurance_portion`, `patient_portion`).
- **Estimate** es una sección aparte: Total case estimate va siempre; lo demás y la leyenda del seguro, sólo con `has_insurance_estimates`. **Notes** es nueva (`notes`).
- **Salen:** `plan_type_description`, las banderas `has_benefits/risks/alternatives/indications/consequences` y tres condiciones del plan (quedan en el consentimiento).
- **Para el dev:** una lista vacía oculta su título con CSS (`:has()`), probado en Chromium y en WeasyPrint 70. `pdfs.json` suma `other_samples` con el caso
  sin seguro, y la página de PDFs lo muestra con *With insurance / No insurance*. Los consentimientos no cambian.

### Un color por estado en toda la app ([#420](https://github.com/JulianGerardi/red-dental-studio/pull/420))
- **Qué cambia:** el mismo estado lleva el mismo color en todas las pantallas. Gris: *Inactive*, *Expired* y *Planned*. Verde: *Completed*,
  *Fulfilled* y *Credit Adj*. Rojo: *ASAP*. Antes *Completed*, por ejemplo, salía en cuatro colores según la pantalla.
- **Para el dev:** cambian sólo los mapas de tono (`TONO_ESTADO` y `TONO_ARANCEL` en `data/finanzas`, `TONO_PROCEDIMIENTO`, `TONO_ENCUENTRO`,
  `TONO_DERIVACION`, `TONO_NOTA`); los tokens no se tocan. Un estado nuevo usa el tono de la tabla de `figma/README.md` (2026-12-29).

### PDFs: variables de backend, Lab order y Prescription (CON-4327, CON-4331, CON-4332) ([#419](https://github.com/JulianGerardi/red-dental-studio/pull/419))
- **Los 10 PDF:** `practice_name/phone/npi` → `location_name/phone/npi` y `practice_logo/initials` → `account_logo/initials` (cuerpo, `@page` y pie en pantalla).
- **Lab order (comentario de Abril en CON-4331):** `created_date` → `created_at`, `work_request` → `work_requested`; "Expiration date" pasa a
  **"Requested return date"** (la variable sigue siendo `expiration_date`); `urgency_text` trae la frase entera, "This lab order is urgent (ASAP).".
- **Prescription (CON-4332):** `additional_indications` → `indications`, `refills` → `refill`, `generic_substitution` → `allow_generic`; nuevo `brand_name`, entre paréntesis después del nombre si existe.
- **Los PDF que abre la app** (Clinical Mode, Pending tasks, Patient Summary) usan las mismas plantillas y desde el #410 les faltaban datos. Ahora
  salen de `comunesPdf` y `conFechasEscritas` (`dashboard/documentoTarea.ts`): vuelven los riesgos del consentimiento, Medical History de la nota,
  la fecha y la urgencia de la orden, y el DEA con sustancias controladas; el provider es el del registro y las fechas van escritas, sin edad.

## 2026-12-28

### Auditoría de consistencia: pills, tablas, títulos y celular ([#418](https://github.com/JulianGerardi/red-dental-studio/pull/418))
- **Pills en dos altos:** 24 px (`md`) y 20 px (`sm`). Antes la misma pill medía once altos distintos según la pantalla.
- **Tablas:** filas de 44 o 56 px y celdas en 13 px regular negro, también los códigos; el saldo que resulta sigue en negrita. Working
  hours, Rooms y Exceptions de una Location usan el formato de las demás tablas.
- **Títulos y cards:** card en 15 px y sección en 13 px, los dos en negrita; todas las cards con esquinas de 8 px.
- **Billing › Claims:** buscador, `Filter` y fecha a la izquierda, en el orden de las demás pantallas.
- **Celular:** Clinical Mode ya no se corre de costado y "View consent" entra entero en *Consent history*.
- **Para el dev:** `Pill` fija el interlineado, no hace falta ajustarlo afuera; `StatusPill` ahora es una `Pill` `sm`; `TABLA_FILA` trae
  `min-h-11`; `oRaya(texto)` en `lib/estilos` devuelve "—" si el dato falta. Test nuevo: `tests/anchos.e2e.ts`.
- **Colores sin cambios:** los estados que van con distinto color según la pantalla (*Inactive*, *Expired*, *Completed*, *Credit Adj*, *ASAP*)
  quedan a definir por Julián. En `figma/README.md` (2026-12-28).

### PDFs: cada documento lleva a su historia de Jira (CON-4327) ([#417](https://github.com/JulianGerardi/red-dental-studio/pull/417))
- **Qué cambia:** en la página de PDFs, la fila *Jira* empieza con la historia propia del documento (CON-4328 a CON-4337), como en la de emails.
- **Para el dev:** `pdfs.json` suma `story` en cada documento, igual que `emails.json`. `jira`, las plantillas y los PDF de ejemplo no cambian.

### PDFs: Prescription y Referral no llevan firma (CON-4327, CON-4332, CON-4333) ([#416](https://github.com/JulianGerardi/red-dental-studio/pull/416))
- **Qué cambia:** en la página de PDFs, *Signed by* dice *Not signed* en Prescription y Referral. Antes nombraba a un firmante que las
  plantillas no tienen.
- **Para el dev:** es sólo `signed_by` de esos dos en `pdfs.json`; las plantillas, las variables y los PDF de ejemplo no cambian.
- **Jira:** los PDFs ya tienen su epic, CON-4327, con una historia por documento.

### Correcciones de Abril: Pending tasks, Pending documents y menús ⋮ (CON-4321, CON-4323, CON-1682, CON-1451, CON-4065) ([#415](https://github.com/JulianGerardi/red-dental-studio/pull/415))
- **Pending tasks:** una pestaña por tipo y el tiempo en chips (*Overdue*, *Due this week*, *Later*; Clinical note y Referral, por días de
  espera). En el Dashboard no van Prescription ni borradores, y se fue el `Filter` por provider.
- **Pending documents:** sólo en la ficha del paciente, sin pestañas y con `Filter` por tipo. Los dos consentimientos piden firma del paciente
  y del provider.
- **En estas dos listas, sin permiso la acción no se muestra** (CON-4321). El resto de la app sigue en gris con el motivo.
- **Menús ⋮:** *Discard* en Finding; *View* en los roles del sistema; *Overview*, *Edit patient* y *Deactivate patient* en la tabla de Patients;
  *Check out* en gris con el encuentro On hold.
- **Para el dev:** `accionesPermitidas(sede, t)` y `accionPrincipal(sede, t)` en `dashboard/tareas`; `rangosDe`, `rangoDe` y `porPrioridad` en
  `filaPendiente` reemplazan a la urgencia; `usePendientes` es sólo de tareas; `SinPendientes` es el vacío y el error de las dos listas;
  `accionesPaciente` en `PatientsTable` arma el ⋮ del paciente.
- **Storybook al día:** *Action menus*, *Pending task list*, *PendingDocuments*, *DashboardRows* y *FindingActionsMenu*.
- **A confirmar con Abril:** la firma del provider en los consentimientos de Procedures (red.dev y Treatment plan piden sólo la del
  paciente) y el estado *Accepted* de CON-4321. En `patient-dashboard.md` y `dashboard.md` (2026-12-28).

## 2026-12-26

### La guía de botoneras en Storybook, y Remove sólo con el caso en Planning (CON-4052) ([#414](https://github.com/JulianGerardi/red-dental-studio/pull/414))
- **Qué cambia en la app:** *Remove from visit* y *Remove from case* ya no aparecen en los procedimientos de un caso en Presented.
- **Storybook:** página nueva *Patterns / Action menus*, con el ⋮ de las 15 entidades de la guía, estado por estado. Reemplaza al HTML suelto
  como referencia.
- **Para el dev:** el tercer parámetro de `accionesDe` (`clinical/accionesProcedimiento`) es `casoEnPlanning`. `accionesCaso`,
  `accionesTratamiento` y `conPdf` pasan a exportarse para la página.
- **A definir con Abril:** cinco puntos donde la app difiere de la guía, en `figma/README.md` (2026-12-26).

### View en vez de Edit cuando el registro ya no se puede modificar ([#413](https://github.com/JulianGerardi/red-dental-studio/pull/413))
- **Qué cambia:** en Lab order, Prescription y Referral, fuera de *Pending*, el ⋮ empieza con **View** (ojo) en el lugar de *Edit*,
  siempre habilitado; *View PDF* va segundo. Abre la misma ficha en sólo lectura, titulada *View …* (en Pending, *Edit …*), con
  *Back* solo al pie. Igual en Pending task del Dashboard.
- **Para el dev** (`dashboard/tareas.tsx`): acción `View`, `soloLectura(t)` y `tituloFicha(t, nuevo)`; `accionesDe` da `Edit` o `View`,
  nunca los dos. `FormFooter` sin `onSave` no dibuja *Save*.
- **Encabezado de la ficha** (`EncabezadoFicha`): en celular el título va en su fila; en iPad vertical es más compacto, y el campo de
  fecha mide 150 px en tablet (con 144 se cortaba el año).
- **Storybook al día:** story *Edit or View by state* en *Lab order, Prescription and Referral*; *RowActionsMenu*, *Form layout* e
  *Interaction states*.
- **A definir:** si los consentimientos pedidos también pasan a *View*. Regla y tabla por estado en `figma/README.md` (2026-12-26).

## 2026-12-22

### Lab order, Prescription y Referral: Procedures y el PDF en el ⋮ (CON-2215, CON-2976) ([#411](https://github.com/JulianGerardi/red-dental-studio/pull/411))
- **Columna *Procedures*** en Lab order y Referral con `ChipsCelda` (reemplaza a `MedicacionesCelda`): código y nombre
  en el chip, como en Pending task, y "+N". Los chips abiertos quedan en una línea: `anchoContenido` mide `data-slot="chip"` (nuevo en
  `ui/chip`) y filas `data-chips` enteras. `clinical/registros` suma `procedimientosDeRegistro`.
- **El PDF va en el ⋮** (*View PDF*, `ItemsTarea` con `pdf`) en las tres tablas; sale la columna *PDF*.
- **Un solo ícono de documento** en Pending task y Pending documents (`ICONO_SUELTO` + `FileText`), el
  mismo que tenían las tablas. El punto rojo sale sólo si falta una firma (`filaDe` › `faltaFirma`): consentimientos y nota
  Fulfilled.

### Pending documents y Pending task: una sola fila, por urgencia ([#412](https://github.com/JulianGerardi/red-dental-studio/pull/412))
- **Qué cambia:** las dos listas usan la misma fila y pestañas Overdue / Due this week / Later; el tipo pasa al `Filter`. El botón
  es el paso que sigue (`Request`, `Delivered`, `Complete`, `Activate`, `Fulfill`, `Sign`) y el ⋮ lleva el resto; sale *Complete this
  task* (el registro se abre desde *Edit*). Pending documents se suma al Dashboard y muestra sólo consentimientos pedidos.
- **Piezas nuevas:** `dashboard/filaPendiente.ts` (qué dice cada fila según su entidad), `dashboard/usePendientes.tsx` (pestañas,
  Filter y lista), `clinical/ConsentPendiente.tsx` (ver y firmar un consentimiento) y `lib/fechasRelativas.ts`.
- **Máquina de estados** (`dashboard/tareas.tsx`): suma Clinical note (`Fulfill`, CON-2383 y CON-2248; `Sign`) y los consentimientos
  (`Sign`, `Discard`). `accionPrincipal(t)` da el botón. Clinical note vence a las 48 h de cerrado el encuentro (CON-3127).
- **Reglas:** los borradores (Pending) no van en el Dashboard, salvo Prescription. **Requested es violeta en toda la app.**
- Un consentimiento con todas las firmas pasa solo a Accepted (CON-2927): no hay Accept ni Reject.
- Detalle en `modulos/dashboard.md` (2026-12-22). El Storybook todavía no está actualizado.

## 2026-12-21

### PDFs: plantillas de Abril, tal cual ([#410](https://github.com/JulianGerardi/red-dental-studio/pull/410))
- Los 8 HTML que dejó Abril/el backend son ahora la **fuente de verdad**: viven en `src/pdfs/html/<id>.ts` y `public/pdfs/<id>.html` sale idéntico
  (clinical-note, lab-order, prescription, referral, procedure-consent, treatment-proposal, treatment-acceptance, treatment-refusal).
  Periodontal y Radiographic exam siguen armándose con `marco.ts`, que suma el mismo encabezado, `h1` y bloque "… details".
- **Encabezado único:** logo (`practice_logo`) o iniciales + nombre, `location_address`, teléfono y `practice_npi`; a la derecha Patient, Date of birth,
  Patient ID (`patient_number`) y Gender (`patient_gender`). Sin email de la clínica, provider ni edad. El `h1` es el título del documento.
- **Provider:** `provider_full_name`, `provider_license`, `provider_npi`, `provider_dea` (+ `has_controlled`) según el documento.
- **Plan:** `treatment-plan` se reemplaza por **`treatment-proposal`** (sin firmas); el Refusal pierde cinco bloques y tiene título e introducción propios;
  Acceptance y Refusal firman paciente o tutor (`patient_signer_name`, `patient_signer_relationship`) y provider. Las casillas se marcan al firmar.
- Fechas en texto ("November 25, 2026"), firmas con hora, listas y secciones vacías ocultas (`has_*`), "—" en celdas vacías.
- Regenerar con `node scripts/pdfs-exportar.mjs --todos`.

## 2026-12-19

### PDFs: US Letter y formato de EE. UU. ([#409](https://github.com/JulianGerardi/red-dental-studio/pull/409))
- Los 10 PDF de `public/pdfs/` pasan de A4 a **US Letter** (`@page { size: Letter }`); regenerar con `node scripts/pdfs-exportar.mjs --todos`.
- **Nota clínica, escenario completo** (todas las secciones en el ejemplo): tablas en Dental Assessment y Radiographic;
  Tooth Mobility y Furcation Involvement en el periodontal (`has_mobility`, `mobility`, `has_furcation`, `furcation`);
  `out_of_range` por fila de signos vitales en lugar de `out_of_range_values`; el Referral suma `status`.
- Ejemplos con dirección, teléfono y firmas en formato EE. UU.; el rechazo de tratamiento ya no repite el título de la
  aceptación. No cambian variables.

### Claims: búsqueda en Create claim, miniaturas y periodontal real en los adjuntos ([#408](https://github.com/JulianGerardi/red-dental-studio/pull/408))
- Create claim: el motivo de no elegible va en rojo con ícono (`text-dash-bad-fg`); la lista scrollea adentro con encabezado fijo y
  suma `SearchInput` (código, descripción, provider, seguro). Se mantiene scroll, no paginado.
- Add radiographic exam: miniatura de cada imagen con `Placa`.
- Add periodontal exam: lista los exámenes reales de Clinical Mode (`perios()` lee `listaExamenes()`, ya no hay `PERIOS`) y muestra
  el chart real en chico (`OdontogramEmbed vista="perio"`, una sola instancia). Elegir uno deja ese examen elegido en Clinical Mode.
  Detalle en `modulos/claims.md` (2026-12-19).

### El calendario del campo de fecha deja el azul ([#407](https://github.com/JulianGerardi/red-dental-studio/pull/407))
- **Qué cambia:** el ícono de calendario de los campos de fecha (Birthdate y los demás) va en el gris del ícono de los
  otros campos; el del selector de fecha de las barras (Dashboard, Scheduling, Notifications, Claims, Patient summary)
  toma el color de sus flechas. En "hoy" sigue blanco.
- **Para el dev:** `PartesFecha` (`ui/date-picker.tsx`) pasa de `text-dash-blue` a `text-ink-faint`; el `Calendar` de
  `ui/date-nav.tsx` hereda el color del botón. Detalle en `dashboard.md`, 2026-12-19.

## 2026-12-16

### Mails: *Appointment confirmed* con la pastilla Booked en azul ([#406](https://github.com/JulianGerardi/red-dental-studio/pull/406))
- La pastilla de *Appointment confirmed* pasa de verde a azul (info), igual que las otras dos *Booked*: mismo texto, mismo color.
  Cambia solo `appointment-confirmed.html` y `emails.json`.

### Mails: la pastilla de los turnos agendados dice *Booked* ([#405](https://github.com/JulianGerardi/red-dental-studio/pull/405))
- *Appointment scheduled*, *Appointment confirmed* y *Appointment rescheduled (scheduled)* muestran la pastilla **Booked** (antes
  *Scheduled*, *Confirmed* y *Rescheduled*). Los tonos no cambian. Hay que regenerar las plantillas de `public/emails/`.

### Mails: card de detalles con íconos y color por estado ([#404](https://github.com/JulianGerardi/red-dental-studio/pull/404))
- **Bloque `detalles` (`src/emails/marco.ts`):** cada fila lleva ícono (los de lucide de la app) y el rótulo va arriba
  del valor. Nuevo campo opcional `estado: { tono, texto }`: tiñe la cabecera y suma una pastilla con el estado, con los
  tonos del `Pill` (info, warning, success, danger); sin estado la card queda gris.
- **Estados:** Awaiting confirmation (request y rescheduled proposed), Scheduled (booked), Rescheduled (booked),
  Confirmed, Canceled; en suscripción Canceled / Expired.
- **Imágenes nuevas** en `public/emails/`: `icon-<ícono>-<tono>.png` (35, de `node scripts/emails-recursos.mjs`). Hay
  que servirlas junto con las demás desde `{{assets_url}}`. Sin variables nuevas; plantillas regeneradas.

## 2026-12-15

### Mails: nombres, textos y variables de las historias de Jira (CON-4272, CON-4273 a CON-4288) ([#403](https://github.com/JulianGerardi/red-dental-studio/pull/403))
- **Card de detalles monocromática:** cabecera, borde e íconos van en gris y sólo la pastilla de estado lleva color. Se
  borraron los PNG `icon-*-{info,warning,success,danger}.png` (quedan los `neutral`). La pastilla *Suspended* es nueva.
- **Fuente nueva:** las historias del epic CON-4272, revisadas por Abril. El título de cada historia es el nombre del mail
  (p. ej. *Appointment proposed*, *Document ready to sign*, *Guardian account created*). Los **ids y las URLs
  (`<id>.html`, `#<id>`) no cambian**.
- **Para el backend:** las 16 plantillas de `public/emails/` se regeneraron con los asuntos, preheaders y cuerpos de las
  historias. Variables nuevas: `{{first_name}}` (quien recibe), `{{account_name}}`, `{{account_logo_url}}`,
  `{{account_address}}`, `{{account_email}}`, `{{account_phone}}`, `{{document_type}}`, `{{suspension_date}}`,
  `{{cancellation_date}}`, `{{expiration_date}}`. **Dejar de usar:** `practice_*`, `patient_name` como saludo (sólo queda
  en los dos de Guardian), `guardian_name`, `employee_name`, `account_owner_name`, `previous_appointment_date`,
  `subscription_end_date` y `support_email`. Ningún mail lleva ya la nota "Questions? Contact…".
- **Vista previa** (`/emails/`): etiqueta *Reviewed in Jira* y la historia del mail primero en la fila *Jira*;
  `emails.json` suma `story`. Ver `modulos/emails.md` (2026-12-14).
- **Logo de Confidentally** nuevo en los mails de la plataforma (`confidentally-logo.png`, ahora a 200 × 39). Si el backend
  lo copió, hay que volver a subir la carpeta `public/emails/`.

## 2026-12-14

### Login con datos reales, ícono de acceso universal y tipo de imagen en Radiographic ([#402](https://github.com/JulianGerardi/red-dental-studio/pull/402))
- **Qué cambia:** el panel del login sólo muestra lo que existe en la app (finding real, las cuatro métricas del Ledger y
  los avisos reales); el botón Accessibility lleva el ícono de acceso universal; al subir una radiografía se puede decir
  qué imagen es (*Image type*: siete tipos para tocar o texto libre) y ese rótulo se lee sobre la placa, en las
  miniaturas, en la card del estudio y en la cabecera del voice mode.
- **Para el dev:** `PlacaRx.clase` y `TIPOS_RX` en `data/clinical-mode.ts` (no está en red.dev: campo nuevo, opcional, hasta
  40 letras); `RotuloPlaca` y la prop `rotulo` de `EscenaPlaca` en `RadiographyViewer`; `ledger/metricas.ts` junta
  `filasDe` y `metricasLedger`, que usan el Ledger y el login; `IconoAccesibilidad` es un SVG propio (lucide no lo trae).
- Detalle en `clinical-mode.md` (*tipo de imagen*), `login.md` y `accesibilidad.md` (regla 27), 2026-12-14.

### Voice mode: escucha sin huecos y "Add finding" en cualquier examen ([#401](https://github.com/JulianGerardi/red-dental-studio/pull/401))
- **Qué cambia:** el micrófono ya no se corta solo cuando el navegador no cierra una frase; "Add finding" (y "at finding",
  como lo escribe el navegador con acento) abre la carga en cualquier examen en vez de tomarse como "Hide findings"; sin
  encuentro la barra dice *No active encounter · say “Start encounter”* y se ensancha para que el aviso entre.
- **Para el dev:** `useMicrofono` toma la frase abierta tras 1,5 s sin `abort()` y no repite lo ya ejecutado (`alOir`
  devuelve si la entendió); `AGREGAR` en `useVoz.ts` junta las formas de la orden; en `decir`, cada orden de una frase
  compuesta se prueba tal cual y después por sonido. Sin cambios fuera de `clinical/voz/`.
- Detalle en `clinical-mode.md` (2026-12-14, *escucha sin huecos* y *lo que mostró el video*).

### Accessibility: el Text reader lee más lento y sin cortes ([#400](https://github.com/JulianGerardi/red-dental-studio/pull/400))
- `lib/accesibilidad.ts`: `rate` 0.85 (antes 0.95) y 120 ms de pausa después de `cancel()` antes de hablar. Sin cambios de UI.

### Tablas: el texto de las celdas en negro ([#399](https://github.com/JulianGerardi/red-dental-studio/pull/399))
- **Qué cambia:** en todas las tablas el texto de las celdas pasa de gris a negro; los links siguen en azul. Incluye el
  Ledger, los procedimientos de Treatment plan, las tablas chicas y el detalle que se abre debajo de una fila.
- **Para el dev:** `TABLA_TEXTO` y `TABLA_MINI_FILA` usan `text-ink`. Una celda nueva no lleva `text-ink-soft` ni
  `text-ink-muted`: hereda el negro de la fila. Encabezados, rótulos de la card de celular, pills, fila deshabilitada y
  colores con significado no cambian.
- Regla en `figma/README.md` (Tablas estandarizadas v2, 2026-12-14).

### Accessibility: voz más clara en el Text reader ([#398](https://github.com/JulianGerardi/red-dental-studio/pull/398))
- `lib/accesibilidad.ts`: el lector elige la voz femenina más clara del dispositivo (`vozClara`) y lee con `rate` 0.95.
  Sin cambios de UI. Misma pieza que en el portal del paciente.

### Patients: la tabla entra en iPad apaisado ([#397](https://github.com/JulianGerardi/red-dental-studio/pull/397))
- La barra lateral va al costado desde `xl` (1280), no desde `lg` (1024): entre 1024 y 1279 px la tabla ocupa todo el
  ancho y *Today appointments* y *Recent patients* van abajo, de a dos, como en el iPad vertical.
- *Date of birth* 160 → 120 y *Status* 140 → 100, los anchos de Employees: entra también a 1280 y a 768.
- **Para el dev:** queda pendiente el mismo desborde en otras tablas (Insurance, Claims, Ledger, Billing, Employees):
  `hideOnTablet` mira el ancho de la pantalla y no el de la tabla. Detalle en `modulos/patients.md` (2026-12-14).

### Menú general: letras e íconos en negro ([#396](https://github.com/JulianGerardi/red-dental-studio/pull/396))
- Los ítems sin elegir del menú pasan a `ink`, texto e ícono: el rail (`Sidebar.tsx`, antes `dash-muted`), Settings al
  pie, los íconos de la hoja de Menu del celular y la barra al pie (`ui/barra-inferior`, antes `ink-muted`).
- **Para el dev:** `ui/barra-inferior` es la misma pieza de las secciones de Clinical Mode en celular, que también queda
  en negro. No cambian el ítem elegido, el hover ni el menú flotante de Settings. Detalle en `header-sidebar.md`,
  sección del 2026-12-14.

### `ui/data-table`: la app ya no queda en blanco al cruzar 768 px ([#395](https://github.com/JulianGerardi/red-dental-studio/pull/395))
- `useAjustes()` se llama siempre, antes de mirar el ancho. Adentro del ternario la cantidad de hooks cambiaba al
  pasar de celular a tablet (girar una tablet chica, achicar la ventana, zoom al 200 %) y React desmontaba todo.
- **Para el dev:** un hook nunca va dentro de `? :`, `&&` ni `||`. Los e2e corren sólo a 1440 × 900 y no cubren un
  cambio de ancho. Detalle en `accesibilidad.md`, regla 27 (2026-12-14).

### Voice mode: reconocimiento por sonido y detalle sólo del diente elegido ([#394](https://github.com/JulianGerardi/red-dental-studio/pull/394))
- **Reconocimiento en dos pasadas** (`decir` en `voz/useVoz.ts`): primero lo oído tal cual, con sus alternativas; después,
  por cómo suena (`cual` en `voz/comandos.ts`) contra lo que se puede decir en ese momento (`ordenesDe`). Reemplaza la
  lista fija de frases parecidas (`FIJAS`, `parecida`), que ya no existe.
- **"Tooth N" oído como número** ("219", "2:19" es el diente 19), los exámenes escritos distinto ("extraordinary",
  "intro oral") y la letra de un cuadro escrita como suena ("see two" es C2). Las condiciones se buscan por palabra
  entera.
- **Placa:** al inicio, sólo los números. Al elegir un finding ("Tooth 30", "Go to finding 3", "Next finding" o su
  lugar) quedan los de ese diente con todo lo de su card (`DetalleFinding` en `voz/ModoVoz.tsx`); "Show all" o "Fit
  image" vuelve al inicio. Sale la píldora del finding elegido de la columna.
- **Paso Area:** contesta el área que entendió y, antes de la condición, se corrige diciéndola de nuevo o con "Back".
- **Para el dev:** `?voicelog` (como `?typed`, sólo para ajustar) guarda en `localStorage['voz-log']` lo oído y lo
  entendido; sin el parámetro no se guarda nada. Medición, resultados y pendientes (cuadros por letra, términos
  clínicos largos) en `clinical-mode.md`, sección del 2026-12-14 (reconocimiento por sonido).

### Celular: Ledger y procedimientos de Treatment plan con la card de las tablas ([#393](https://github.com/JulianGerardi/red-dental-studio/pull/393))
Sólo por debajo de 768 px; la misma receta de `ui/data-table` (#392) en las dos tablas propias.
- **Ledger:** el tipo va en línea con la descripción; a la vista quedan Trans. date, Amount, Trans. bal. y Ledger bal.
  (`A_LA_VISTA` en `Ledger.tsx`) y el resto aparece al abrir la fila. La flecha de abrir pasa a la derecha.
- **`TablaProcedimientos`:** el estado y el del consentimiento en línea con el nombre, el ⋮ en el encabezado y los seis
  datos en dos renglones. Con `iconos` las acciones siguen en su renglón.
- Detalle en `modulos/ledger.md` y `modulos/clinical-mode.md` (2026-12-14).

### Celular: campana directa, ⓘ alineado, menú ordenado y cards de tabla más cortas ([#392](https://github.com/JulianGerardi/red-dental-studio/pull/392))
Sólo por debajo de 768 px; tablet y escritorio no cambian.
- **Campana:** va directo a `/notifications` (un `Link`), sin la hoja con las últimas 5.
- **ⓘ de `StatCard`:** en la fila compacta va siempre al final, en el mismo lugar en todas las cards.
- **Hoja de Menu:** una lista pareja con su ícono y flecha (`FilaMenu` en `Sidebar.tsx`); *Currently being seen* sale de
  la hoja (`EnSesionMenu` y la prop `enSesion` se fueron).
- **`ui/data-table`:** el estado al lado del título, los datos de a dos y dos renglones a la vista; el resto se abre con
  la flecha de la card. Props nuevas de columna: `enTitulo` (por defecto, *Status*) y `larga` (texto largo, renglón
  entero). `repartir` reemplaza a `emparejar`: muestra primero `locked` y pliega primero `hideOnTablet`.
- Las tablas propias (Ledger, procedimientos de Treatment plan) no cambian. Detalle en `figma/README.md` (Celular,
  2026-12-14).

### Voice mode: sin blanco a los costados, ícono de salida y detalle en los números ([#391](https://github.com/JulianGerardi/red-dental-studio/pull/391))
- **Radiographic sin blanco a los costados:** la placa sigue entera y a 16:9; lo que sobra del visor muestra la misma
  placa desenfocada sobre negro (`EscenaRx`), ya no el lienzo blanco. No se recorta la placa para llenar.
- **Ícono de salida:** la cabecera del modo voz arranca con un botón redondo con el `ChevronLeft` de "Exit Clinical
  Mode" (`aria-label="Exit voice mode"`). Reemplaza la ✕ que la barra mostraba sólo sin micrófono. "Exit voice mode" y
  Esc siguen andando.
- **Detalle en los números:** cada punto de la placa lleva una etiqueta con el área y la condición; `ladosDe` decide de
  qué lado va para no pisar otros puntos. La lista de findings suma la condición debajo del área. Mientras se marca o
  se carga un finding nuevo quedan sólo los números.
- **Para el dev:** todo en `voz/ModoVoz.tsx`. No hay orden para ocultar las etiquetas. Detalle y pendientes en
  `clinical-mode.md`, sección del 2026-12-14 (sin blanco a los costados).

### Voice mode: estilo píldora, información a la izquierda y sólo la barra abajo ([#390](https://github.com/JulianGerardi/red-dental-studio/pull/390))
- **Estilo píldora:** las piezas del modo voz pasan a barras blancas redondas con tramos grises adentro (`PILDORA`,
  `BOLA`, `TRAMO` y `CAJA` en `voz/piezas.tsx`, sólo tokens que ya existen). Es un estilo propio del modo voz: dejan de
  ser las piezas de la app. Todo se ve al 130 % (`ESCALA_TV`, antes 150 %).
- **Se fueron** "Say “Exit voice mode”" y el rótulo "Voice mode". La cabecera lleva el paciente y el examen (en
  Radiographic, con fecha e "Image N of M"). Se sale diciendo "Exit voice mode" o con Esc; si el micrófono no anda, la
  barra muestra una ✕.
- **Información a la izquierda:** en Extraoral e Intraoral, las regiones numeradas (`ListaRegiones`, antes chips debajo
  del gráfico) y New Condition con los pasos apilados y las opciones adentro (`PasosCondicion`, reemplaza la tira). En
  Radiographic, el finding elegido es una píldora de una línea (`PildoraFinding`, ya no la `FindingCard`). Abajo queda
  sólo la barra de dictado.
- **Para el dev:** los cinco exámenes apagados siguen con `PANEL` y `BARRA`. El e2e de Notifications ("Today") falla si
  corre entre las 00:00 y las 02:00: la notificación de ejemplo de "hace 2 horas" cae en ayer. Detalle en
  `clinical-mode.md`, secciones del 2026-12-13 (estilo píldora) y 2026-12-14.

## 2026-12-13

### Panel Accessibility ([#388](https://github.com/JulianGerardi/red-dental-studio/pull/388))
- **Qué es:** botón *Accessibility* al lado de la campana y en el login; abre un drawer con ajustes de cada persona que
  se aplican al tocarlos: Text size (Default, Large, Extra large), High contrast, Grayscale, Underline links, Reduce
  motion, Text reader (voz del navegador) y Reset. Se guardan en el navegador (`preferences:accessibility`).
- **Para el dev:** `lib/accesibilidad.ts` pone las clases en `<html>` y `--escala-texto`; los estilos están en el bloque
  "Panel Accessibility" de `index.css`. `vite.escala-texto.ts` (PostCSS) multiplica cada `font-size` fijo por esa
  variable: un tamaño puesto con `style={{ fontSize }}` no escala, usar clases. Las animaciones en JS preguntan
  `sinMovimiento()` y ya no `matchMedia('(prefers-reduced-motion: reduce)')`.
- **Tablas y filas fijas:** `ui/data-table` ensancha las columnas en proporción a la letra; para una fila pensada a un
  ancho fijo está la variante `letra-grande:`. `moverConFlechas` pasó a `lib/flechasRadio.ts`.
- Detalle y lo que no se trajo de la referencia, en `design-reference/accesibilidad.md` (regla 27). Sin story todavía.
### Voice mode: barra de dictado, placas distintas a pantalla completa y órdenes con acento ([#389](https://github.com/JulianGerardi/red-dental-studio/pull/389))
- **Barra de dictado:** el dock de dos líneas pasa a ser una píldora de una línea (micrófono, lo que se oye, onda y la
  respuesta a la derecha). Se fueron las sugerencias "You can say". Mientras escucha, un trazo en degradé (del celeste
  del botón Clinical Mode al azul de la app, con resplandor) recorre el borde y se desvanece en las dos puntas.
- **Radiografías:** cada placa de ejemplo tiene su imagen (`src/assets/rx/<id>.jpg` y `chicas/`, sintéticas). El visor
  pasa a 16:9 (`ASPECTO` en `RadiographyViewer`) y muestra la placa entera, sin recortar los costados; en un TV el modo
  voz la muestra a pantalla completa. Se fue `assets/panoramic.ts`. **Se aparta del marco 760×558 del Figma.**
- **Órdenes con acento:** se piden cuatro versiones de lo oído y se acepta lo que se parece a una orden, escrito o por
  sonido (`parecida()` en `voz/comandos.ts`; "next emoji" → "next image", "finding tree" → finding 3). Si no entiende
  dos a cuatro palabras, la barra dice "Didn’t catch “…” · say it again".
- **Micrófono que no arranca:** si el navegador no lo prende solo o está bloqueado, la barra lo dice y ofrece
  "Turn on microphone"; en iPhone fuera de Safari, avisa que hay que abrirlo en Safari (`voz/useMicrofono.ts`).
- **Para el dev:** el parecido por sonido puede tomar charla corta por una orden ("someone" → "zoom in"); con un
  servicio de voz propio o reconocimiento en el dispositivo con frases esperadas se puede sacar. Las imágenes de
  `assets/rx` son de ejemplo: las reales vienen del backend. Detalle en `clinical-mode.md`, secciones del 2026-12-13.

### Voice mode: Radiographic a pantalla completa y armado con las piezas de la app ([#387](https://github.com/JulianGerardi/red-dental-studio/pull/387))
- **Radiographic:** se fue el fondo negro. La placa ocupa toda la pantalla del TV sin recortarse, sobre el mismo fondo
  con puntos de los otros exámenes; al marcar un finding se achica para que entre la grilla.
- **Piezas de la app:** cada control del modo voz es el de la app, visto al 150 % (`ESCALA_TV` en `voz/piezas.tsx`):
  `FindingCard` (sola, sin contenedor), `PinRx`, `Globo`, `ui/chip`, `ui/button`, `Insignia`, `CHIP_OPCION`.
- **Para el dev:** `RadiographyViewer` exporta `PIN`, la forma del punto numerado. Lo que se sume al modo voz va con
  la pieza de la app dentro de la capa al 150 %, sin medidas propias. El círculo del micrófono es lo único sin gemelo.
  Detalle en `clinical-mode.md`, secciones del 2026-12-13.

### Voice mode: micrófono real, Start encounter por voz y sin barra de prueba ([#386](https://github.com/JulianGerardi/red-dental-studio/pull/386))
- **Qué cambia:** el modo voz escucha por el micrófono del navegador (`voz/useMicrofono.ts`, Web Speech API). Se fue
  la barra *Simulated voice*; "Start encounter" se dice. Lo que no es una orden no queda escrito en la pantalla.
- **Dónde está:** sólo en Extraoral, Intraoral y Radiographic. Vitals, ROS, Physical, Dental assessment y Periodontal
  quedan armados y apagados; se prenden sumándolos a `EXAMENES_VOZ` (`voz/comandos.ts`).
- **Para el dev:** `?typed` suma un campo para escribir lo dicho (sólo e2e). En Chrome el audio va a servidores de
  Google: sirve para el prototipo, no para pacientes reales. No anda en Firefox. Detalle en `clinical-mode.md`,
  secciones del 2026-12-13.

### Voice mode: escucha siempre, sin frase de activación ([#385](https://github.com/JulianGerardi/red-dental-studio/pull/385))
- **Qué cambia:** ya no pide "Hey Confi". Entrar al modo prende el micrófono y cada orden se dice directo.
- **Pausa:** "Stop listening" lo pausa y "Start listening" lo reanuda; pausado no hace nada más.
- **Lo que no es una orden** se deja pasar sin aviso; sólo avisa cuando el modo hizo una pregunta (área, condición,
  cuadro) y la respuesta no sirve.
- **Para el dev:** en `useVoz.ts`, `despierto` pasó a ser `pausado` y se fue `dormir`. Decisiones 3 y 9 de *Voice mode
  para el TV* en `clinical-mode.md`.

## 2026-12-12

### Clinical Mode: voice mode para el TV, prototipo con voz simulada ([#384](https://github.com/JulianGerardi/red-dental-studio/pull/384))
- **Qué es:** Radiographic, Extraoral e Intraoral se manejan hablando desde un TV. La voz está **simulada** (barra
  *Simulated voice*, sólo del prototipo); no hay reconocimiento real. Sin historia de Jira.
- **Dónde:** `src/components/clinical/voz/` — `comandos.ts` interpreta, `useVoz.ts` aplica sobre los findings de la
  app, `ModoVoz.tsx` es la pantalla y `BotonVoz.tsx` la entrada (contexto `AbrirVoz`, lo provee `ClinicalMode`).
- **Cómo se abre:** botón *Voice mode* de cada examen (desde tablet) o `?voice=radiographic|intraoral|extraoral`.
- **Reglas:** las del examen (encuentro activo, acciones manuales de `accionesCondicion`, `motivoArea`). "In treatment"
  no se pone por voz (CON-2835).
- **Para conectar voz real:** pasarle la transcripción a `decir(texto)` de `useVoz` y sacar la barra del prototipo.
- La pantalla se dibuja a 1920×1080 y se escala; su escala de textos (16 a 28 px) todavía no está en el design
  system. Sin stories: se documenta cuando Julián lo pida. Detalle y pendientes en `clinical-mode.md`.

### Celular: orden visual tras el recorrido en iPhone ([#383](https://github.com/JulianGerardi/red-dental-studio/pull/383))
- **Tamaños:** en celular los controles miden lo mismo que en escritorio (28/32/36). El escalón táctil es
  `md:pointer-coarse:` (tablet); en celular el dedo gana área con la clase `toque-celular` (`index.css`, ya puesta en
  `ui/button`, `ui/tabs` y `ui/filter-menu`). Un control propio que se toca lleva esa clase (`accesibilidad.md`, 26).
- **Se va la regla de campos a 16 px** del #382: el zoom de iOS se evita en `index.html` (`maximum-scale=1` sólo en
  iPhone y iPad). No agrandar la letra de los campos (`accesibilidad.md`, 22).
- **`ui/popover` es hoja con manija en celular**; `flotante` lo deja colgado del botón. La ficha rápida del Dashboard
  (`PatientDetailsPopover`) también sube como hoja, con `BARRA_ARRIBA` (`scheduling/TarjetaTurno`).
- **`ui/hoja-busqueda`** (`HojaBusqueda`, nuevo): en celular `SearchPicker`, `SearchField` y `PersonSearchField` abren
  la búsqueda en una hoja con el campo arriba y los resultados debajo. No colgar resultados del campo en celular.
- **`ui/data-table` en celular:** pie con *Rows per page* a la izquierda y las páginas a la derecha; una columna de
  hasta 80 px (ícono) ocupa un cuarto del ancho de la card.
- **Clinical Mode:** encabezado de Lab order / Prescription / Referral (`EncabezadoFicha`) y *Unassigned* de Treatment
  plan reordenados en celular (`clinical-mode.md`).
- **Pending task y Pending documents:** en celular, dos renglones por fila (`patient-dashboard.md`).
- Tablet y escritorio no cambian. Falta validar en un iPhone real el zoom al enfocar y el teclado en la hoja de búsqueda.

### Tablet y celular: auditoría de accesibilidad y dos ajustes ([#382](https://github.com/JulianGerardi/red-dental-studio/pull/382))
- Auditoría de las 64 rutas a 390, 320, 820 y 1180 px con toque, capas abiertas y teclado. Reglas nuevas en
  `accesibilidad.md` (21 a 25); detalle en `scheduling.md`, `clinical-mode.md`, `login.md`, `dashboard.md` y `ledger.md`.
- **Campos a 16 px en celular táctil** (`index.css`): con letra más chica iOS hace zoom al enfocar. No tocar el tamaño
  campo por campo.
- **Áreas de toque:** `TOQUE_LINEA` (`lib/estilos`) para un nombre o link suelto de una línea; `Checkbox` trae su área
  de 32 px. Lo que sólo aparece con hover lleva `pointer-coarse:opacity-100` (el tacho de una placa).
- **Foco** (`lib/focoDeVuelta`, nuevo): `ui/drawer` y `ui/dialog` enfocan el panel al abrir y devuelven el foco a quien
  los abrió. Un panel propio con `role="dialog"` usa `useFocoEnPanel(ref)`. En celular `html` lleva
  `scroll-padding-bottom` para que la barra de abajo no tape el control enfocado.
- **Menús:** dentro de `role="menu"` toda acción es un ítem: *Clear all* de `FilterMenu` y *Reset* de `ColumnPicker`
  (en tests, `getByRole('menuitem', …)`). La tira de placas es `role="group"` con `aria-pressed`, ya no `listbox`.
- **Contraste:** sobre el color de un turno el texto secundario es `ink-medium`; las filas no elegibles de Create claim
  van en `ink-muted`, sin opacidad.
- **`ui/data-table` en celular:** un dato corto (columna de menos de 200 px) que quedaba solo sube al lado del corto
  anterior si la card gana renglones (`emparejar`). Cambian Patients, Insurance y Claims; no hay opción por tabla.
- **Pestañas del borde en tablet** (768–1279 px): cerradas muestran sólo el ícono (`PESTANA_TABLET`) y entran en el
  margen. Escritorio y celular no cambian.
- Pendiente, con propuesta para Julián: zonas chicas de los diagramas Extraoral e Intraoral y el buscador dentro de
  `FilterMenu`.

### Celular: diseño pensado para el teléfono en toda la app ([#381](https://github.com/JulianGerardi/red-dental-studio/pull/381))
- Debajo de 768 px la app deja de ser el escritorio achicado. Tablet y escritorio no cambian. Reglas en
  `figma/README.md` (*Celular*) y detalle en `header-sidebar.md`, `clinical-mode.md`, `scheduling.md`, `ledger.md`,
  `patient-dashboard.md` y `help.md` (2026-12-11 y 2026-12-12).
- **`ui/barra-inferior`** (nueva): navegación fija al pie, 3 a 5 destinos. Define `--barra-inferior` (su alto); lo que
  flota en una esquina se apoya con `bottom: calc(var(--barra-inferior) + …)`. La usan `AppShell` (Dashboard, Patients,
  Scheduling, Billing y *Menu*) y `ClinicalToolbar`.
- **Menu:** el sidebar se abre como hoja sobre la barra con el resto de los destinos, la lista de *Currently being seen*
  (`EnSesionMenu`) y Confibot. En celular `AppShell` no monta `DockFlotantes`: no hay pestañas en el borde.
- **Hojas:** `ui/drawer`, `ui/dialog`, `ui/confirm-dialog` y `ui/dropdown-menu` suben desde abajo con manija
  (`ui/agarre-hoja`, `HOJA_CELULAR`, `.hoja-celular`). No hace falta nada en cada pantalla.
- **`ui/data-table`:** una card por fila, sin scroll lateral. La columna `primary` es el título de la card; las tablas
  ordenables suman el botón *Sort* y no muestran *Columns*. El Ledger arma sus cards con la misma lógica.
- **Topbar:** sin el botón "☰ Menu"; a la izquierda va `LocationSelector`. `Topbar` ya no recibe `expanded` ni
  `onToggleSidebar`. `NotificationBanner` arranca plegado.
- **Scheduling:** la vista Day es una lista por hora (`AgendaDia` en `CalendarViews`); sin arrastre, se reprograma desde
  *Edit appointment*. Week y Month no cambian.
- **`PanelLista`** suma `sinElegir`: sin nada elegido, en celular la lista arranca abierta (Fee schedules, Coverage
  tables, Consents).
- Clinical Mode: pestañas en la barra del pie, condiciones de los exámenes apiladas y buscador de Radiographic entero.

## 2026-12-11

### Tablet: listas plegables y ficha del paciente ([#380](https://github.com/JulianGerardi/red-dental-studio/pull/380))
- `PanelLista` (`settings/ListaEditor`) se pliega en una tira de chips arriba del editor, que gana todo el ancho; desde
  la tira se pasa de un ítem a otro y *List* vuelve a la lista entera. Debajo de 1024 arranca plegada. Lo traen solas
  Fee schedules, Coverage tables, Consents y Treatment plan de Clinical Mode (reemplaza la barra *Treatment plans · 11*).
- Piezas nuevas en el mismo archivo: `TiraLista` + `ChipLista` (la tira para una lista que no es `PanelLista`) y
  `useListaPlegada`. `GRILLA_LISTA_EDITOR` pasa a una columna cuando la lista está plegada (`data-lista-plegada`).
- Clinical Mode › Treatment: debajo de 1024, Workflows va arriba del formulario como tira; antes quedaba al fondo.
- Ficha del paciente, 768 a 1023: General y Contact debajo del nombre, lado a lado y siempre a la vista
  (`InfoBlock enRenglon`); el botón *Patient information* queda sólo en celular.
- Detalle en `settings-billing.md`, `clinical-mode.md`, `patient-dashboard.md` y `figma/README.md` (*Tablet táctil*).

### Figma: las pestañas ya no salen todas azules ([#334](https://github.com/JulianGerardi/red-dental-studio/pull/334))
- `scripts/figma/serializar.mjs`: un `clip-path: inset(<px>)` (la `CapaActiva` de `ui/tabs` y `ClinicalToolbar`) pasa a
  una caja del tamaño del recorte con `overflow: hidden`. Las capturas nuevas muestran sólo la pestaña elegida en azul.
- En el Figma *Screens & Flows* se corrigieron en el lugar las 445 capas de las 13 páginas con pestañas. Sin cambios en
  la app. Detalle en `design-reference/figma-docs.md` (*Recorte de `CapaActiva`*).

### Tablet: recorrido de toda la app con el dedo ([#379](https://github.com/JulianGerardi/red-dental-studio/pull/379))
- Cada pantalla probada a 820 y 1180 px con toque. Con mouse nada cambia. Reglas en `figma/README.md` (*Tablet táctil*)
  y el detalle en cada `modulos/<módulo>.md` (2026-12-11).
- `lib/estilos`: `AREA_TOQUE` agranda el área tocable sólo con `pointer: coarse`; usalo en todo control de menos de
  36 px. `TABLA_LINK` ya mide 36 de alto con el dedo.
- `TextField teclado` (`email | tel | numeric | decimal`) pone el `inputMode`: va en todo campo de mail, teléfono o número.
- `DataTable reorder` con el dedo: sin manija, el orden se cambia con *Move up* / *Move down* del ⋮. Casilla de
  selección de 40 px. `Pagination` en ventana (1 … 4 5 6 … 30) con más de 7 páginas.
- `ui/drawer`: con toque o lápiz no cierra al tocar afuera (✕, Cancel o Escape); con mouse sí.
- `ui/tabs` y `lib/movimiento`: la capa de la activa mide por sus ítems; la última pestaña ya no queda velada.
- Ledger y Billing: columnas secundarias ocultas hasta 1279 px y el ⋮ fijo a la derecha.
- Scheduling: nombre del turno en dos renglones con el dedo, horas fijas al deslizar y Month sin scroll de costado.
- Periodontal: el arrastre que carga PD es sólo del mouse; con toque, celdas de 28 × 32 y scroll de la página.
- Regla nueva: nada que sólo aparezca con hover (se oculta con `pointer-fine`); el ojo de Notifications era invisible.

### Claims: fecha del Dashboard en el Claims Manager e ícono propio ([#378](https://github.com/JulianGerardi/red-dental-studio/pull/378))
- El filtro de fecha de `/billing/claims` pasa de `DateFilter` a `DateNav` (`rango`, `vacio="All dates"`, `onClear`), como
  Dashboard y Notifications. `ui/date-filter` ya no lo usa ninguna pantalla: para filtrar por fecha, `ui/date-nav`.
- Ícono de Claims: `ReceiptText` en el menú del paciente y en los vacíos de los listados (antes `FileText`).
- En el celular, la búsqueda del manager ocupa su fila. Detalle en `modulos/claims.md` (segunda entrega, puntos 3 y 8).

### Tablas: paginador siempre a la vista e Insurance alineada como las demás ([#377](https://github.com/JulianGerardi/red-dental-studio/pull/377))
- `Pagination` se dibuja también con una sola página: "‹ 1 ›", la página en azul y las flechas apagadas. Alcanza a todo
  lo que usa `PieTabla` (`DataTable`, Ledger, Unassigned del Treatment Plan). Sin props nuevas.
- `ui/data-table` con `reorder`: el texto del pie arranca en la primera columna, no en la manija (`pl-12`).
- Insurance: los períodos no se parten (filas de 56 px), anchos mínimos al contenido y la caja comparte borde con el
  título. Regla en `figma/README.md` (*Paginador siempre a la vista*) y detalle en `modulos/insurance.md`.

### Claims: tablas como las de la app ([#375](https://github.com/JulianGerardi/red-dental-studio/pull/375))
- `Delete draft` va en el ⋮ de `Actions` (`rowActions` + `RowActionsItems`) en el Claims Manager y en Claims del
  paciente; se fue el tacho suelto como columna. Las acciones de fila de una `DataTable` van siempre ahí.
- `ui/data-table`: con orden por columna, sólo la columna ordenada muestra su flecha (antes, una flecha doble en cada
  título). Anchos de columna de las dos tablas ajustados para que entren sin scroll.
- Detalle en `modulos/claims.md` (segunda entrega, puntos 4 y 7).

### Claims: claims del paciente, Claims Manager en Billing y permisos en Roles ([#374](https://github.com/JulianGerardi/red-dental-studio/pull/374))
- Épica CON-4056. Paciente: `Create claim` en el Ledger y en el ítem nuevo `Claims` del menú (`/patients/:id/claims`);
  drawer de dos pasos que agrupa lo elegido en borradores. El claim es una pantalla (`/patients/:id/claims/:claimId`)
  con el formato de Edit Patient: se guarda, se borra, se genera y muestra su PDF (ADA) en `ui/document-viewer`.
- Claims Manager en `/billing/claims` (CON-4261): pestañas `Overview · Claims` en Billing (`PestanasBilling`), búsqueda,
  filtros, orden y paginación. Roles (CON-4224): categoría `Claims`; `Manage Claim` implica `Read Claim` (`IMPLICA`).
- Código en `components/claims/`, `pages/patients/Claims.tsx`, `ClaimDraft.tsx` y `pages/BillingClaims.tsx`; reglas y
  mock en `data/claims.ts`, estado en `data/claimsStore.ts`. Grants `read.claim` y `manage.claim` por Location.
- `ui/data-table`: orden por columna opcional (`sortValue` en la columna y `defaultSort`); sin eso, la tabla no cambia.
  `ArcadaAnatomica`: prop `habilitados`, para que sólo algunos dientes se puedan marcar.
- Afuera: `signature_on_file` (CON-4262) y la etiqueta en el Ledger (épica 2). Detalle en `modulos/claims.md`.

### Tablet: Patients y Confibot al costado, cards de a dos, Treatment plan plegable y datos en la fila del título ([#373](https://github.com/JulianGerardi/red-dental-studio/pull/373))
- Patients y Confibot vuelven al borde derecho en tablet. Se fueron `FlotantesTablet`, el estado de `lib/flotantesTablet`
  (queda `useModoTablet`) y `DockFlotantes fijo`; `<main>` y el Topbar recuperan `sm:pr-6`. No los uses más.
- Findings de los exámenes y cards de Treatment plan del Overview: de a dos por fila de 640 a 1023 px.
- Treatment plan (`Rail`): debajo de 1024 la lista de planes se pliega en una barra con lo elegido (`aria-expanded`).
- `EncabezadoFicha` con `campo` (Lab order, Prescription): desde 800 px todo en la fila del título, como Referral.
  `BotonDocumento compacto` muestra sólo el ícono hasta 1279.
- `StatStrip llena` reparte el ancho según el contenido. Escritorio (desde 1280) no cambia.
- Detalle en `modulos/clinical-mode.md` y `modulos/header-sidebar.md` (2026-12-11).

## 2026-12-10

### Selección de los exámenes sólo arriba y números del Dashboard al ancho de Rooms ([#372](https://github.com/JulianGerardi/red-dental-studio/pull/372))
- Se va la barra flotante del pie de los exámenes (tablet). `ui/barra-seleccion` ahora es una bandeja arriba del gráfico,
  en todos los anchos: `titulo?`, `ayuda`, `onLimpiar` y los chips como `children`; no lleva acciones ni es un portal.
- Extraoral e Intraoral la muestran siempre (también en escritorio). En Dental assessment y Periodontal, la línea de ayuda
  de `BotoneraDientes` dice lo elegido. `ExamLayout` ya no recibe `elegido`; `limpiarArea` se fue de `seleccionChart`.
- Dashboard hasta 1279 px: `StatStrip` con `llena` ocupa el mismo ancho que el panel de Rooms, en tres partes iguales.
- Detalle en `modulos/clinical-mode.md` y `modulos/dashboard.md` (2026-12-10).

### Cruz de cerrar: sin animación y con tooltip "Close" ([#371](https://github.com/JulianGerardi/red-dental-studio/pull/371))
- Se quitó el giro y el achicado de toda `.lucide-x` dentro de un botón (`index.css`); la cruz queda quieta.
- `ConNombre` (`ui/tooltip`): el nombre de un botón que es sólo un ícono, al pasar el mouse o llegar con Tab, no con el
  foco automático del drawer. Aplicado a las cruces de cerrar del drawer, el dialog, el panel View, el toast, Confibot,
  el coach mark y el odontograma. Usalo en cualquier cruz de cerrar nueva.

### Clinical Mode en tablet: mismas reglas en la cabecera, el Overview y los exámenes ([#370](https://github.com/JulianGerardi/red-dental-studio/pull/370))
- Hasta 1279 px (la cabecera, hasta 1419); escritorio no cambia. Cabecera en dos filas: el botón del encuentro con los
  datos del paciente, y CC / TR con los contadores. Overview apilado: View Problem List arriba de Treatment plan, con texto.
- `ExtraOralDiagram`: en tablet, un `RegionDiagram` por vista en grilla de 2 × 2 (`VISTAS`); cada forma va sólo en su vista.
- ROS / Physical: Description crece con el texto y Save pasa a la derecha en `md`. Botones de acción de los exámenes, todos `md`.
- Con el dedo (`pointer-coarse:`, toda la app): `ui/filter-menu`, `ui/search-input` y `ui/date-nav` miden como `ui/button`
  (36/40/44) y `CHIP_OPCION` pasa a 36 px. Con mouse, igual que antes.
- Tabla de procedimientos de Treatment plan: si no entra, Actions queda fija a la derecha, como `ui/data-table`.
- Detalle en `modulos/clinical-mode.md` (2026-12-10).

### Clinical Mode: el degradado corre siempre con el dedo ([#369](https://github.com/JulianGerardi/red-dental-studio/pull/369))
- `degradado-ia` (`src/index.css`): con `pointer: coarse` (tablet y celular) no hay hover, así que el degradado del botón
  Clinical Mode queda visible y animado siempre; en escritorio sigue sólo con el mouse encima y con *Reduce motion* queda
  quieto. Sin colores nuevos ni cambios en los componentes. README de figma, punto 33.

### Documentación de permisos en Storybook y Figma (CON-4218, CON-4131, [#368](https://github.com/JulianGerardi/red-dental-studio/pull/368))
- Storybook: página *Patterns / Permissions* (regla, variantes, ejemplos vivos, Locations del mock, Do / Don't) y el estado
  *Disabled with reason* en Buttons, Switch y Tooltip; en RowActionsMenu, *Without permission* y *Loading permissions*.
- Cada módulo y pantalla del #366 muestra su estado sin permiso en su propia página: Lab order / Prescription / Referral,
  ExamLayout, el ⋮ de tareas, Form layout (Save con motivo), Tables (`rowActionsLoad`), Ledger drawers parts, Billing
  (Export CSV), LocationSelector y cinco variantes en *Screens* (Ledger sin permiso y con error, Billing, Account, Ledger
  options). `src/design-system/sede.tsx` (`EnSede`) monta una story en otra Location; sólo para stories.
- Figma: página 🔒 Permissions en *Screens & Flows* (`scripts/figma/flujos/permissions.mjs`). Sin cambios en la app.

## 2026-12-09

### Tablet: base táctil, Dashboard con Rooms arriba y Clinical Mode con el dedo ([#367](https://github.com/JulianGerardi/red-dental-studio/pull/367))
- **Toque** (`pointer: coarse`): `ui/button` mide 36/40/44, `ui/tabs` 36/40, `ui/chip` 32 y los segmentos de la botonera
  del odontograma 40. Con mouse no cambia nada. No hace falta pasar props: sale de las clases `pointer-coarse:`.
- **Tiras de pestañas que se deslizan**: clase `tira-desliza` + `useTiraDeslizable(ref, selectorActiva, clave)`
  (`lib/tiraDeslizable`): sin barra, con fundido del lado donde hay más y la activa centrada. Ya lo usan `ui/tabs`,
  `TabLinks`, `ClinicalToolbar` y la nav del panel del paciente.
- **Tablet (768–1279, `useModoTablet` en `lib/flotantesTablet`)**: Patients y Confibot dejan de ser pestañas del borde y
  pasan a dos botones del Topbar (`FlotantesTablet`; `DockFlotantes fijo`); el sidebar expandido flota sobre el contenido y
  se cierra al navegar; el banner de notificaciones se pliega solo a los 8 s, una vez por sesión.
- **Dashboard hasta 1279**: Rooms arriba como tablero (`dashboard/TableroSalas` + `ResumenTablero`); tocar una sala abre
  su día en un `ui/drawer` con `LineaDelDia`. Debajo de 1024, To check in y Waiting room en pestañas. Desde 1280, igual.
- **Clinical Mode hasta 1279**: cabecera en dos filas (Exit de ícono, Allergy primero); pieza nueva `ui/barra-seleccion`
  (`BarraSeleccion`: cuántos y cuáles, Clear y las acciones al pie) que arma `ExamLayout` con `regiones` o con la prop
  nueva `elegido`; Extraoral e Intraoral muestran las regiones elegidas como chips.
- **Odontograma**: con el dedo, tocar suma la pieza y volver a tocar la saca (se resuelve la lupa de la librería en
  `BotoneraDientes`); arcadas, cuadrantes y Mouth en un menú *Select* y las vistas de la librería en un menú *View*. El
  grupo elegido vive en `seleccionChart` (`useGrupoChart`, `useAreaElegida`, `limpiarArea`), ya no en estado local.
- Pendiente: los nombres del menú View no se contrastaron con red.dev (sin credenciales en la sesión). Ver
  `figma/README.md` (Responsive · Tablet táctil), `dashboard.md`, `header-sidebar.md` y `clinical-mode.md`, 2026-12-09.

### Permisos: cómo se ve lo que el usuario no puede hacer (CON-4218, CON-4131, [#366](https://github.com/JulianGerardi/red-dental-studio/pull/366))
- Nuevo `src/lib/permisos.ts`: la política `canX` de la guía (`motivoDe`: sin dato se permite, `value: false` apaga con el
  `message`), `usePermiso(grant, mensaje)` → `{ cargando, permitido, motivo }` con *Loading permissions...* y el error, y
  `avisoDe` para los avisos (nunca mientras carga). Los grants del usuario mock dependen de la Location elegida
  (`src/data/permisos.ts`): Bayside Dental y Riverside Care tienen menos; Abril, todo.
- Piezas: `ConMotivo` pasa de ExamPanelHeader a `ui/tooltip` (lo usan `MotivoSinEncuentro` y *Create new version* de Fee
  schedules, que tenían su copia), `Button motivo`, `Switch motivo`, `FormFooter saveMotivo`, `RowActionsMenu cargar` / `DataTable rowActionsLoad`
  (fetch-on-open con spinner) y `AvisosFicha sinPermiso`.
- Aplicado en Lab order / Prescription / Referral (New, ⋮ y ficha), Add Procedure, Ledger (posteos y lectura), Billing
  (Export CSV; `AccionesPaciente` ahora usa `AccionesLedger`), Settings › Account (sólo lectura) y Settings › Ledger
  (switches; *Insurance Write-off* del sistema). Regla en `design-reference/figma/README.md`, "Regla: permisos".

### Scheduling: la visita linkeada del detalle como card interna ([#365](https://github.com/JulianGerardi/red-dental-studio/pull/365))
- En el detalle del turno, "Visit N · caso · N procedures" deja la caja gris con pill azul: ahora es `TARJETA_INTERNA`
  con el calendario en `CAJA_ICONO`, *Visit N* en negrita con el conteo en gris a la derecha (sin pill, como en la ficha
  del Dashboard), el caso abajo y la flecha. Hover con el anillo azul (`anillo`); en turnos cerrados, sin flecha ni
  anillo. Ver scheduling.md, 2026-12-09.

### Dashboard: la ficha del paciente muestra la visita linkeada del turno (CON-3602, [#364](https://github.com/JulianGerardi/red-dental-studio/pull/364))
- `PatientDetailsPopover` deja de mostrar la misma visita para todos: *Reason for visit* es el motivo del turno y, si
  tiene visita, *Visit N · N Procedures*, el caso, la tabla y el total; sin visita, *No linked visit* (como red). Sólo
  lectura. Props nuevas `motivo` y `visita` (id de `VISITAS`); nuevo `visita?` en `Appointment` y en los turnos de
  `dashboard-data`. Ver dashboard.md, 2026-12-09.

### Scheduling: la visita linkeada en el detalle del turno (CON-3698, [#363](https://github.com/JulianGerardi/red-dental-studio/pull/363))
- El detalle de un turno con visita del plan suma, como en red, "Visit N · caso · N procedures" en una caja gris. Es un
  botón: abre Edit Appointment en *Treatment plan* con esa visita elegida (`visitaInicial`); en turnos cerrados no abre
  y avisa como el lápiz. Nuevo `visita?` en los turnos de `calendar-data`; `VISITAS` y `PLANES` se exportan de
  `NewAppointmentModal`. Ver scheduling.md, 2026-12-09.

### Dashboard: halo en el turno en curso de cada sala ([#362](https://github.com/JulianGerardi/red-dental-studio/pull/362))
- En la línea del día de Rooms, el punto del turno *In progress* (`enCurso`) suma un halo azul que sale del aro y se apaga
  cada 1,8 s (`@keyframes en-curso` en `index.css`, `motion-safe`). Uno por sala, no un ping por fila; hechos y los que
  vienen quedan quietos. Ver dashboard.md, 2026-12-09.

## 2026-12-07

### Dashboard: Rooms con scroll interno también con el filtro puesto ([#361](https://github.com/JulianGerardi/red-dental-studio/pull/361))
- Con 6 salas o menos (el Filter, o la agenda normal) abrir una sala estiraba la página. `ShowMore` con `acordeon` ahora
  siempre recorta: la caja crece con lo abierto hasta el tope (6 salas cerradas + lo que asoma, medido con la cabecera
  de cada fila y, con filtro, con la lista entera) y de ahí scrollea. Ver dashboard.md, 2026-12-07.

### Settings → Billing: detalle del carrier ([#360](https://github.com/JulianGerardi/red-dental-studio/pull/360))
- Ruta nueva `/settings/finance/carriers/:id` (`SettingsCarrierDetail`), como en red.dev: antes redirigía a `/edit`. Una
  card de sólo lectura con *General information* y *Contact information* (`DatoPerfil`, Location numbers como `Chip`
  sin ✕), *Edit* y *New insurance plan* arriba, y debajo la tabla de planes (`CarrierPlans`, la misma de la pestaña).
- El nombre del carrier en la lista y el clic en la fila llevan al detalle; el ⋮ › *Edit* sigue yendo a `/edit`. Cancel
  de Edit Carrier, el breadcrumb de un plan y el link del carrier en *Assignments* vuelven al detalle (`rutaDetalle`).
- `NuevoPlan` junta el drawer de New insurance plan del detalle y de Edit Carrier. Ver settings-billing.md, 2026-12-07.

### Dashboard: Filter por sala en Rooms ([#359](https://github.com/JulianGerardi/red-dental-studio/pull/359))
- Rooms suma el `FilterMenu` de los otros paneles, con un grupo *Room* (cada sala y sus turnos del día): se ven sólo las
  salas elegidas y el número del título cuenta las que se ven. Reemplaza a Collapse all / Expand all (no entraban los
  tres). `OperatoryList` vuelve a manejar sola sus salas abiertas. Ver dashboard.md, 2026-12-07.

### Dashboard: Rooms con scroll interno y Collapse all / Expand all ([#358](https://github.com/JulianGerardi/red-dental-studio/pull/358))
- Las salas van en `ui/show-more` como To check in y Waiting room: caja de 6 salas cerradas (`TOPE.salas`), el resto y
  lo que se despliega con scroll adentro, y la página ya no cambia de largo al abrir una sala.
- Collapse all / Expand all en el encabezado de Rooms (`BotonExpandirTodo`, como en el Ledger y las tablas), desde que
  hay una sala abierta.
- `ShowMore` suma `acordeon` (filas que se despliegan: guarda el alto medido con todas cerradas). `OperatoryList` suma
  `limit` y `abiertas` / `onAbiertas` (las abiertas viven en `Dashboard`). Ver dashboard.md, 2026-12-07.

### Scheduling: el provider también con la agenda llena y en Month ([#357](https://github.com/JulianGerardi/red-dental-studio/pull/357))
- Los turnos de 45 min (Abril) ahora muestran el provider: hora, nombre, provider y room van en renglones de 13 px, y
  desde 1 h entra también el room. Umbrales de `TurnoCalendario`: alto útil ≥38 px (provider) y ≥51 px (room), ancho
  ≥40 px (en el Day del celular entra truncado; en la semana del celular, no).
- `TurnoCalendario` `chip` (Month) y `fila` (lista del día en celular y lista del "+N") suman el provider debajo del
  nombre; el chip pasa a dos renglones. Ver scheduling.md, 2026-12-07.

### Scheduling: el turno suma provider y room si entran ([#356](https://github.com/JulianGerardi/red-dental-studio/pull/356))
- `TurnoCalendario` (bloque) muestra el provider y el room debajo del nombre cuando el alto lo deja: desde 1 h el
  provider y desde ~1 h 15 también el room. Los de 30 y 45 min no cambian. El bloque pasa a `container-type: size`
  (consultas por alto y por ancho). Ver scheduling.md, 2026-12-07.

## 2026-12-05

### Confibot y Patients: en celular, siempre la pestaña ([#355](https://github.com/JulianGerardi/red-dental-studio/pull/355))
- Abajo de 768 px los dos flotantes (`ConfibotLanzador`, `PatientInSessionPopup`) son siempre la pestaña recogida
  pegada al borde, como en escritorio, aunque el navegador tenga guardado el círculo suelto. En escritorio sigue valiendo
  lo guardado. Ver help.md, 2026-12-05.

### Scheduling: la pila queda abierta mientras se ve un turno ([#354](https://github.com/JulianGerardi/red-dental-studio/pull/354))
- Tocar un turno de un "+N" (o de la pila de la semana en celular) ya no cierra la lista: queda con ese turno marcado y,
  al cerrar el detalle, se vuelve a ella. En escritorio el detalle sale al costado de la lista, a la altura de la fila.
- `CalendarViews` › `onAbrir` acepta `HTMLElement | DOMRect`; `MasTurnos` retiene la lista con `onInteractOutside` /
  `onEscapeKeyDown` mientras su turno está abierto.
- En celular `DateNav` vuelve a su ancho, como en el Dashboard. Ver scheduling.md, 2026-12-05.

## 2026-12-04

### Scheduling: celular como Google Calendar y turnos alineados ([#353](https://github.com/JulianGerardi/red-dental-studio/pull/353))
- En celular la barra va en dos renglones de punta a punta (fecha; Filter, vista y leyenda con sólo el ícono). `DateNav`
  suma `fullWidth`: se estira y la flecha de la fecha va a la punta.
- En celular la semana entra sin scroll de costado: los turnos que se pisan van a una pila con la cantidad (`MasTurnos` a
  lo ancho de la columna, `Puntos`).
- Month en celular: hasta cuatro puntos; con más, tres y "+N"; la lista del día, en `ShowMore`.
- `TurnoCalendario` bloque es `@container`: angosto saca AM/PM y, más angosto, la hora. Turnos lado a lado del mismo ancho.
  Ver scheduling.md, 2026-12-04.
- Detalle del turno: botón partido como en red (`AccionDelTurno`): Proposed → Booked (⌄ Waiting list, Cancel), Booked →
  Check in (⌄ No-show, Cancel), Check-in → Cancel. Variante y trazo de `ACCION_TURNO` / `ANILLO_TURNO`; No-show gris
  hasta la hora del turno y Cancel gris después, como en el Dashboard. `onEstado` en
  `AppointmentDetailsDrawer`; `ITEMS_MENU` sale de `row-actions-menu`. e2e en `tests/scheduling-acciones.e2e.ts`.
- En celular, la hoja del detalle lleva la barra del estado arriba (`border-t-[3px]`) en vez de al costado.

### Scheduling: el turno con el detalle abierto se marca ([#352](https://github.com/JulianGerardi/red-dental-studio/pull/352))
- `TurnoCalendario` suma `seleccionado`: pleno en el color de texto de su estado, letra blanca y sombra. Las vistas reciben
  `abierto` (el turno del detalle). Si está en un "+N", el "+N" va con `SELECCIONADO` y el detalle se ancla a él.
- Excepción a *Seleccionado* (`TARJETA_SELECCIONADA`): en el calendario no se distingue del fondo de Booked. Ver
  scheduling.md, 2026-12-04.

### Carga por clínica: cada Location con su agenda ([#351](https://github.com/JulianGerardi/red-dental-studio/pull/351))
- `src/data/cargaMaxima.ts`: `CARGA_DE_SEDE` (Abril máxima, Alaska Medical normal, Bayside Dental media, Northgate
  Clinic alta, Riverside Care picos), `elegirSede()` (lo llama `LocationSelector`) y `useCarga()`; reemplazan a
  `useCargaMaxima`/`salirDeCargaMaxima`. Volver a Abril vuelve a la agenda llena.
- Datos por carga: `DIA_DE_CARGA` y `TAREAS_PACIENTE_DE_CARGA` (`dashboard-data.ts`), `EVENTOS_DE_CARGA`
  (`calendar-data.ts`, con `generar`), `docsPendientes(n)` y `PACIENTE_DE_CARGA`.
- Scheduling: el "+N" va uno por tramo de turnos ocultos, a su altura. Tabla en `figma/README.md`, *Carga por clínica*.

### La app arranca en carga máxima; cambiar de clínica vuelve a lo normal ([#350](https://github.com/JulianGerardi/red-dental-studio/pull/350))
- Se fue `?load=max`: `useCargaMaxima()` (`src/data/cargaMaxima.ts`) arranca en `true` y `salirDeCargaMaxima()`, que
  llama `LocationSelector` al elegir otra clínica, la apaga hasta recargar. Dashboard y Scheduling vuelven a la demo al
  instante.
- e2e y Storybook arrancan normales con `sessionStorage` `carga=normal` (`initScripts` en `e2e.config.ts`,
  `.storybook/preview.tsx`). Ver `figma/README.md`, *Carga máxima*.

### Carga máxima (`?load=max`), "+N" en Scheduling y Documents sin blanco antes del pie ([#349](https://github.com/JulianGerardi/red-dental-studio/pull/349))
- `src/data/cargaMaxima.ts`: `useCargaMaxima()` lee `?load=max` y `nombreNumero(i)` da nombres sin repetir. Datos:
  `DIA_MAXIMO` y `TAREAS_PACIENTE_MAX` (`dashboard-data.ts`), `EVENTOS_MAXIMOS` (`calendar-data.ts`),
  `DOCS_PENDIENTES_MAX` (`pendingDocuments.ts`) y 300 filas en Documents del paciente.
- `ui/show-more`: la caja con scroll es `relative`, así los `sr-only` de las filas no estiran la página.
- Scheduling, como Google Calendar: en Day y Week los turnos que se pisan van lado a lado (`lugaresSolapados`) y lo que
  no entra (60px mínimo por turno) va a un "+N"; Month muestra 3 renglones por celda y "+N more". El "+N" abre la lista
  (`MasTurnos`, popover) y cada fila abre el detalle. Ver scheduling.md, 2026-12-04.
- Documents del paciente sin `llenar`: de a 10 y el pie pegado a la última fila, como todas las tablas. Ver
  treatments.md, 2026-12-04.
- Lo que sigue sin aguantar (Rooms del Dashboard, paginador sin "…"), en `figma/README.md`, *Carga máxima*.

### Roles: el contador de cada categoría de Permissions al tamaño del nombre ([#348](https://github.com/JulianGerardi/red-dental-studio/pull/348))
- `PermissionsPicker`: los 12 px van en el botón de la categoría y no en el nombre, así el `Globo` ("· 1/6") hereda la
  letra del texto que acompaña en vez de los 16 px del botón. Regla del `Globo`: nunca le pongas tamaño propio; ponelo en
  el contenedor. Ver roles.md, 2026-12-04 (CON-3411).

## 2026-12-03

### Sin "Show N more": todas las listas largas con scroll interno y degradé ([#347](https://github.com/JulianGerardi/red-dental-studio/pull/347))
- `ui/show-more` ya no tiene botón: caja de `limit` filas, asoma el borde de la siguiente (`ASOMA`, 24px) bajo el degradé
  y el resto scrollea adentro. `alPie` estira la caja hasta el pie del panel. Se van `enCaja`, `maxHeight` y
  `SHOW_MORE_ALTO`; `filas` sirve también sin `llenarAlto` (`ListGroup`, `PendingTaskList` y `WaitingRoomList` lo pasan).
- Dashboard: Pending task en caja de 400px (`llenarAlto` + `cargarAlScroll`), como el Patient Dashboard.
  `WaitingRoomList` sin `repartir`.
- Billing: Find patient reserva lo que asoma en vez del botón. Clinical mode: Treatment plans sin tope. Settings: Carriers
  sin tope.
- e2e de Dashboard y Billing sin "Show N more". Story de Show more: sólo lo justo para compilar; se documenta al final.
  Regla en `figma/README.md`, "Listas largas con scroll interno".

### Logo negro con la estructura de marca en el design system, Emails y PDFs; favicons con fondo blanco ([#346](https://github.com/JulianGerardi/red-dental-studio/pull/346))
- `logo-horizontal-negro.png` / `public/logo-confidentally-negro.png`: la geometría del horizontal a color en #303030, a 28 px
  de alto. Design system (`Sitio.tsx`, `Foco.tsx`): logo, línea y "Design system".
- Emails y PDFs: logo, línea y "Design emails" / "Design PDF" (es el `h1`); sin título ni bajada.
- `favicon-negro.svg` / `favicon-negro-32.png`: fondo blanco redondeado con la "C" negra. Ver header-sidebar.md, 2026-12-03.

### Pending task: sin la pill Expired date, Expired / Expires con tooltip y Fulfilled en verde ([#345](https://github.com/JulianGerardi/red-dental-studio/pull/345))
- `TaskRow` y `PendingTaskCard`: se saca la pill *Expired date*. Debajo de la fecha (sigue en rojo) dice *Expired* o *Expires*
  según la fecha (`diasParaVencer`), y el tooltip dice cuántos días (*Expired 256 days ago*, *Expires in 17 days*).
- `TONO_ESTADO.Fulfilled` pasa de `danger` a `success`. Ver dashboard.md, 2026-12-03.

### Menú y login con el logo según la estructura de marca; menú abierto a 200 px ([#344](https://github.com/JulianGerardi/red-dental-studio/pull/344))
- Sidebar abierto: la "C" de 28 px y el nombre oficial en blanco como imagen (`nombre-confidentally-blanco.png`, 123 px), con
  las proporciones del logo horizontal; la "C" sigue siendo el botón de plegar. Ancho abierto `md:w-[200px]` (antes 176).
- Login: `MarcaConfidentally` usa el horizontal a color (`logo-horizontal-color.png`, 40 px de alto). Ver header-sidebar.md y
  login.md, 2026-12-03.

### Feedback de Abril: contadores, Save siempre activo y botones sin íconos ([#343](https://github.com/JulianGerardi/red-dental-studio/pull/343))
- Contadores (`ui/globo`) sin tooltip: se saca `sinTooltip`. Dashboard: la columna es **To check in · N** y sin el ⓘ de
  Appointments. Edit Patient: *Patient portal account · Linked* en el encabezado. Consents: **Title**. Roles: sin
  pestañas, General y Permissions apiladas.
- **Save** siempre dice Save y nunca se deshabilita por validación: `DrawerActions` usa `saveMissing` / `nextMissing`
  (el Drawer muestra *Uncompleted fields*), `ConfirmDialog` usa `confirmMissing`, `VentanaFirma` usa `falta`.
  `saveDisabled` / `confirmDisabled` quedan sólo para "guardando" o una acción bloqueada. Sin `guardarDeshabilitado` en
  `PieEditor` ni `saveLabel` en `AccionesGuardado`.
- Botones sin íconos (salvo las flechas de Return y Next step). Tablas: `anchoContenido` cuenta el avatar entero
  (`data-slot="avatar"`), el nombre más largo ya no se corta. Ver figma/README.md, "Feedback de Abril", 2026-12-03.

### Logos oficiales de Confidentally y el del login más abajo ([#342](https://github.com/JulianGerardi/red-dental-studio/pull/342))
- Logos y favicons salen de los archivos de marca tal cual: el "negro" es gris oscuro (#303030). Nuevo
  `src/assets/logo-horizontal-negro.png`; se borró `nombre-confidentally.png`.
- Login: `MarcaConfidentally` es el horizontal oficial, al pie del panel (más abajo, sin pisar las barras en pantallas bajas).
- Design system: la cabecera (`Sitio.tsx`) usa el horizontal oficial + "Design system" en vez de "Confidentally UI" escrito;
  `Foco.tsx`, la "C" + "Design system". El sidebar de la app no cambia. Ver login.md y header-sidebar.md, 2026-12-03.

### Logo de Confidentally en negro: login, Storybook y páginas de Emails y PDFs ([#341](https://github.com/JulianGerardi/red-dental-studio/pull/341))
- Login: debajo de la animación, la "C" y el nombre "CONFIDENTALLY" en negro (`MarcaConfidentally` en `Login.tsx`,
  máscara sobre `bg-ink`). Ver login.md, 2026-12-03.
- Storybook: logo del sidebar, cabecera del sitio del DS (`Sitio.tsx`, `Foco.tsx`) y favicon en negro.
- Páginas Emails y PDFs: logo del encabezado y favicon en negro (`favicon-negro.svg`); el logo **dentro** de los mails
  sigue a color. La app mantiene el favicon de color. Ver header-sidebar.md, 2026-12-03.

### Logo de Confidentally en el menú y favicon a color ([#340](https://github.com/JulianGerardi/red-dental-studio/pull/340))
- El bloque azul del Sidebar muestra el logo en blanco (`src/assets/logo-confidentally-blanco.png`) en vez de
  `GalleryVerticalEnd`, a 20 px; al pasar el mouse sigue el ícono de plegar/desplegar.
- Favicon con el logo de color (`favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`). Ver header-sidebar.md, 2026-12-03.

### My profile: Profile del menú de cuenta abre los datos de la persona ([#339](https://github.com/JulianGerardi/red-dental-studio/pull/339))
- Ruta nueva `/profile` ("My profile"): foto editable, nombre y cargo (sólo lectura), General, Contact y Address con un
  solo *Save changes*, y una card *Password* aparte con "Update password" (reglas de CON-2899). El menú ya no lleva a
  `/settings/account` (esa es la ficha de la clínica).
- Store del usuario de la sesión en `src/data/perfil.ts` (`usePerfil`, `guardarPerfil`): el header y el saludo leen de
  ahí. `Saludo` cambia `SALUDO` por `saludoDe(cargo, nombre)`.
- `TextField` suma `clave` (contraseña) y `autoComplete`. Decisiones en `design-reference/figma/modulos/profile.md`.

### Tablas: el sobrante se reparte entre los huecos (Locations) ([#338](https://github.com/JulianGerardi/red-dental-studio/pull/338))
- `DataTable` reparte lo que sobra entre los huecos que separan las columnas (mitad de cada lado, con `padding`), no
  entre las columnas: una columna alineada a la derecha ya no se lleva todo su aire a la izquierda. En Locations,
  Employees y Rooms dejan de quedar en huecos grandes y Rooms ya no queda pegado a Address.
- Si falta lugar, cada columna con `width` baja hasta su contenido antes de cortar la que no tiene `width`.
- `lib/columnasParejas.ts` vuelve a medir cuando termina de cargar la fuente (si no, un texto podía quedar cortado).

## 2026-12-02

### Working hours: Edit hours a la derecha ([#337](https://github.com/JulianGerardi/red-dental-studio/pull/337))
- *Edit hours* deja la línea de las franjas y va en su propia columna a la derecha, como *Edit room* en Rooms (160 px en
  escritorio; en el celular, sólo el lápiz junto al switch). Los días cerrados dejan la columna vacía.
- `FranjasDia` ya no recibe `onEditar` ni dibuja el botón: mide sólo los chips y el "+N". La fila usa `FILA_DIA`.

### Accesibilidad WCAG 2.2 AA en toda la app y tablas con columnas parejas ([#336](https://github.com/JulianGerardi/red-dental-studio/pull/336))
- Reglas para código nuevo en `design-reference/accesibilidad.md` (linkeado desde CLAUDE.md): un solo `<main>`, título
  de pestaña por `h1`, patrón ARIA de tablas, chevron `Toggle details for …` con `aria-expanded`, menús sólo con ítems,
  foco visible, objetivos de 24 px y cómo se audita con axe.
- Colores: `ink-faint` deja de ser color de texto (pasa a `ink-muted`; queda para íconos, bordes y deshabilitado); texto
  secundario sobre fondos teñidos en `ink-medium`; blanco sobre `green-deep` en claro (`lib/encuentro.ts`, badge
  clínico `ok`); en oscuro `--color-dash-blue` pasa a `#3474b5`, `appt-booked-fg` a `dash-ring` y el ítem destructivo
  del menú a `dash-bad-fg`. Grilla periodontal: pd, cal y pi más oscuros y texto oscuro en los chips claros.
- Topbar: *Mark all as read* es un ítem del menú y el Switch de Dark mode va en `inert`. `LocationSelector`: el foco
  entra al buscador, Escape cierra y lo devuelve al botón.
- Tablas parejas (`lib/columnasParejas.ts`): cada columna mide su contenido más largo y el sobrante se reparte igual.
  `DataTable` y Ledger con `useContenidoColumnas`; las tablas en CSS grid con `useGridParejo` (filas con
  `data-fila-pareja` y plantilla `grid-cols-[var(--cols,…)]`). Excepciones y detalle en `design-system.md` → Tablas.
- e2e: Billing con paciente elegido nombra cada fila con descripción y fecha. Excepción documentada: el tamaño de
  objetivo de la grilla periodontal.

### Login: una pantalla de la app por slide ([#335](https://github.com/JulianGerardi/red-dental-studio/pull/335))
- Cada slide muestra su pantalla, en fundido: Dashboard (check in), odontograma (`ArcadaAnatomica` con la pieza 19 y
  el `DetalleMovimiento` de la corona) y Ledger (`StatStrip apilada` y el detalle del pago con tarjeta). El aviso
  confirma lo que pasa en cada una.
- Cards de Appointments animadas: entran en cascada; en cada ronda la de arriba hace check in y se va, y la lista sube.
  El aviso nombra a ese paciente.
- El texto, la pantalla y las barras van juntos y centrados (28px entre la bajada y la pantalla); el aviso se achica
  con `scale` (252–295px). Keyframes nuevos `login-fila-*` y `login-check-in`, apagados con reduced motion.

### Login: el panel muestra el Dashboard de la app con un aviso por slide ([#333](https://github.com/JulianGerardi/red-dental-studio/pull/333))
- El panel de la izquierda pasa a celeste (`info-subtle` → `info-strong-bg`) y muestra el Dashboard real (`StatStrip` +
  `Panel` con `AppointmentRow`) a 600px, achicado con `scale` según el ancho. Cada 3,8s entra un aviso: check in,
  diente cargado y pago. Las barras de abajo se llenan con el slide y se pueden clickear.
- Salen `PanelAgenda`, `PanelLedger`, `PanelOdontograma` y la `Fila` del login (no eran piezas de la app).
- `ui/toaster` exporta `TarjetaAviso`, el dibujo del toast sin sonner. `aviso` lo sigue usando igual. Detalle en `login.md`.
### Fichas de turno: la de la visita igual a la de Scheduling, sin ✕ y con los accesos del Patient dashboard ([#332](https://github.com/JulianGerardi/red-dental-studio/pull/332))
- `FichaCabecera` ya no dibuja la ✕ (sale la prop `onClose`): las fichas de Scheduling y Dashboard se cierran con Escape o
  tocando afuera. Con sólo el nombre, la cabecera lo centra con el avatar.
- Treatment plan: el desplegable del turno de la visita es la ficha de Scheduling (paciente, estado con `BLOCK_STYLE`, hora
  y fecha, profesional), sin Edit ni ✕. `CitaVisita` suma la prop `paciente`.
- Pop up del paciente del Dashboard: los accesos pasan de íconos sueltos a dos botones como en `PatientSidePanel`
  (*Patient file* secundario y *Clinical Mode* tonal con `degradado-ia`).

### Fechas con la forma del selector del Dashboard y el turno de la visita como ficha de turno ([#331](https://github.com/JulianGerardi/red-dental-studio/pull/331))
- `DatePicker` (todas las fechas de formulario) y el `DateField` vacío: calendario azul, texto y ⌄ al final, como `DateNav`
  (`PartesFecha` en `ui/date-picker`). Notifications ya usa el `DateNav` (#329, #330).
- Treatment plan: el turno de cada visita usa `fechaTriggerClasses('toolbar')` + `PartesFecha` ("No appointment" sin ⌄, con
  `CalendarX2`), y su desplegable es la ficha de turno (`FICHA_TURNO`, `BARRA_TONOS`, `FichaFila`), sin ✕.

### Notifications: rango en el calendario del filtro de fecha ([#330](https://github.com/JulianGerardi/red-dental-studio/pull/330))
- `DateNav` suma `rango` y `hasta`: dos clics en el calendario arman un rango y `onChange(desde, hasta?)` lo devuelve.
  Sin `rango` no cambia (Dashboard y Scheduling). Las flechas corren el rango entero; Today vuelve a un día.
- Notifications lo usa: campo "Nov 20 – 26, 2026", *Clear dates* y el vacío *No notifications on these dates*.

### Notifications: el filtro de fecha es la `DateNav` del Dashboard ([#329](https://github.com/JulianGerardi/red-dental-studio/pull/329))
- La fila de pestañas usa `DateNav` (`‹ Today ›` + día con calendario), la misma pieza de Dashboard y Scheduling, en modo
  filtro (`vacio="All dates"` + `onClear`). Filtra un día; salen el rango y los atajos (*Last 7 days*…).
- Vacío: *No notifications on this day* y *Clear date*. `DateFilter` queda sin uso en la app: no usarlo en pantallas
  nuevas; para filtrar por fecha, `DateNav`.

### Clinical Mode: Extraoral e Intraoral sin scroll de más ([#327](https://github.com/JulianGerardi/red-dental-studio/pull/327))
- La lista de findings de `ExamLayout` (la de 70vh) pasa a `relative`: los `sr-only` de las `FindingCard` quedaban fuera
  del recorte y estiraban la página con una franja blanca. Regla: un contenedor con `overflow` que tenga hijos
  `absolute` tiene que ser posicionado. Detalle en `clinical-mode.md`.

### Treatment, ROS / Physical y Treatment plan: los campos de los formularios ([#328](https://github.com/JulianGerardi/red-dental-studio/pull/328))
- La fecha de Treatment pasa al `DatePicker` de formulario (`h-9 w-full`, como Lab order o New appointment); el número a
  `TextField` (`hideLabel`, `numero`); el texto largo de Treatment y la descripción de ROS / Physical a `control()` de
  `patients/form`. Todos a 13 px y h-9. Sale `CAMPO_TEXTO_LARGO` de `lib/estilos`: usar `control()`.
- Treatment plan, caso abierto: *Additional discussion notes* con `FieldLabel` + `control()` (estaba a mano).

### Patient dashboard: menú que se desliza y cambio de sección sin parpadeo ([#326](https://github.com/JulianGerardi/red-dental-studio/pull/326))
- Al cambiar de sección, el menú del paciente y la miga quedan quietos y solo entra el contenido (`revelar` deja fuera
  `.miga-paciente` y `.panel-paciente`; `.aparecer` solo con `[data-alterno]`, tras colapsar o expandir).
- Desde `lg`, el activo y el hover se deslizan como en el menú principal. Como el panel se vuelve a montar con cada ruta,
  va con `useIndicadorEntreRutas` (`lib/movimiento`): el clic anota el viaje y el menú nuevo lo hace entero, con el texto
  al mismo ritmo (`texto-llega` / `texto-deja`). `Deslizador` acepta `viaje` y lee bien `.32s` del build.

### Treatment plan: el favorito del caso en amarillo ([#325](https://github.com/JulianGerardi/red-dental-studio/pull/325))
- El botón de favorito del encabezado del caso, marcado, pasa del azul de `SELECCIONADO` al amarillo de la marca del caso
  en la lista (tokens `warning`: fondo, hover, active y borde). Sin marcar no cambia. Detalle en `clinical-mode.md`.

### Patients: el ⋮ de Today Appointments y Recent patients según la guía de botoneras ([#324](https://github.com/JulianGerardi/red-dental-studio/pull/324))
- Reemplaza el orden de red.dev de #323 por el de la guía (punto 2.15).
- **Today Appointments** (`AppointmentCardCompacta`): *Edit appointment* · *Edit patient*, igual que el Dashboard.
- **Recent patients** (`PatientCard`): *Edit patient* │ *Deactivate patient* (sólo Active). Sale *Overview* (la guía no
  tiene *View*); `ui/row-actions-menu` deja de contarlo como acceso.
- *Edit patient* con `UserPen` en los tres menús (Recent patients usaba `Pencil`).
- Detalle: `design-reference/figma/modulos/patients.md` (2026-12-02, tercera vuelta).

### Patients: el ⋮ de Today Appointments y Recent patients como en red.dev ([#323](https://github.com/JulianGerardi/red-dental-studio/pull/323))
- **Today Appointments** (`AppointmentCardCompacta`): *Edit patient* y después *Edit appointment*, el orden de red.dev
  (antes al revés por la guía de botoneras). Título *Actions* estándar, sin el *Appointment* de red.
- **Recent patients** (`PatientCard`): *Overview* (va a la ficha) · *Edit patient* │ *Deactivate patient*, éste sólo con
  el paciente Active. Desactivar lo pasa a Inactive con toast y Undo: `setStatus(id, status)` nuevo en `patientsStore`;
  `RecentPatientsPanel` y `PatientCard` suman `onDeactivate` (opcional).
- `ui/row-actions-menu`: *Overview* entra al bloque de acceso (va con Edit, antes de la línea). *Deactivate* en color
  normal, como el resto de la app (red lo pinta en rojo).
- Detalle y anomalías: `design-reference/figma/modulos/patients.md` (2026-12-02, segunda vuelta).

### Clinical Mode: ROS, Physical y Treatment completos ([#322](https://github.com/JulianGerardi/red-dental-studio/pull/322))
- **ROS y Physical** (`clinical/CondicionesExam`, datos en `data/examenesCondiciones.ts`): las categorías y condiciones de
  red.dev, Negative / Positive con descripción (300), *Mark Category as Negative* y *Negative All Categories* (casillas),
  Save sólo con encuentro en curso. La misma condición Positive en los dos exámenes es un solo finding
  (`examen: 'ROS, Physical'`, notas concatenadas; `esDelExamen` en ExamLayout). Panel sólo con los findings del examen,
  sin No finding ni Add Condition (`ExamLayout`: `soloDelExamen`, `sinNoFinding`).
- **Treatment**: sin encuentro se contesta pero no se guarda (`ui/alert` *Encounter required*); *Save Step*, *Step Saved*,
  *Create / Review Narrative*; tipos nuevos Number, Range number, Date, Check, One teeth y Multiple tooth selection.
- `dental/DientesSuperficies`: el Teeth & surface de Lab order sacado a componente (Lab order y Treatment lo usan).
- Workflows, Progress y Treatment plans con `Panel`; Treatment plans con la `PlanCard` del Overview (aceptados o en
  curso); Progress con `BarraAvance` e `Insignia` (`label=""` va sin rótulo); filas de workflow con la barra del estado.
- Workflows y Treatment plans como los paneles laterales de Patients: cuenta en el título y `ShowMore enCaja`.
- `TITULO_PEGADO` ahora en `dashboard/primitives` (Billing, Patients, Recent patients y Clinical Mode). Cards de panel del
  módulo con `TARJETA_PANEL`; `CHIP_OPCION` y `CAMPO_TEXTO_LARGO` en `lib/estilos`.
- Detalle y decisiones: `design-reference/figma/modulos/clinical-mode.md` (2026-12-02); relevamiento en
  `design-reference/red-dev/clinical-ros-physical-treatment/`.

### Treatment Plan: categoría en la fila de datos y Collapse all / Expand all en el rail ([#321](https://github.com/JulianGerardi/red-dental-studio/pull/321))
- Fuera de Planning, *Treatment plan category* pasa a la fila de datos del encabezado del caso (`EncabezadoFicha`):
  *Created on · Created by · Total amount · Treatment plan category*. En Planning sigue el combo obligatorio.
- Rail de Treatment Plan: el `BotonExpandirTodo` del Ledger debajo del buscador, para plegar o desplegar todas las
  fechas. Misma regla que el Ledger (aparece con alguna fecha abierta); buscando no se muestra.
- e2e: en Records hay dos *Collapse all* (rail y filas); `treatment-plan.e2e.ts` toma el de las filas con `.last()`.

### Edit en los ⋮ que faltaban, según la guía de botoneras ([#320](https://github.com/JulianGerardi/red-dental-studio/pull/320))
- Settings › Coverage tables: el ⋮ arranca con *Edit* (abre la tabla). `settings/ListaEditor` › `ItemLista` suma
  `onEditar`; Consents no lo usa (excepción de la guía).
- Patients › Today Appointments: *Edit appointment* primero y *Edit patient* después (la fila es una cita).
- Treatment plan › Unassigned items: sin encuentro en curso, *Edit* queda habilitado (antes se apagaba con el resto).

### Discard con el mismo ícono en todos los ⋮ y la nota clínica se ve (*View*), no se edita ([#319](https://github.com/JulianGerardi/red-dental-studio/pull/319))
- `clinical/ConsentBlock`: *Discard* del consentimiento pasa de `Archive` a `CircleX`, como el del plan y los
  procedimientos.
- `clinical/PatientSummaryPanel`: el ⋮ de cada encuentro dice *View* con `Eye` (decía *Edit* con `Pencil`); hace lo mismo.

### Patients: Edit patient y Edit appointment en el ⋮ de Today Appointments ([#318](https://github.com/JulianGerardi/red-dental-studio/pull/318))
- `AppointmentCardCompacta`: el ⋮ pasa de *Edit* a **Edit patient** (va a `/patients/:id/edit`) y **Edit appointment**
  (el modal del turno), como en red.dev. Usa `RowActionsItems`.

### Treatment Plan: la fecha muestra la decisión del caso ([#317](https://github.com/JulianGerardi/red-dental-studio/pull/317))
- Rail de Treatment Plan: la pastilla de cada fecha (el caso) ya no repite el estado del treatment group; dice
  **Accepted**, **Discarded** o **Pending decision**, como el enum `ACCEPTED | DISCARDED | UNKNOWN` de red.dev (UNKNOWN
  se escribe Pending decision). Las cards siguen con su propio estado.
- `estadoGrupo` (`clinical/TreatmentPlanSection.tsx`) devuelve `DecisionCaso`, con su tono en `TONO_DECISION`.
  RecordDetail lo muestra como texto, *Case decision: …*.

### Los PDF de Pending task vuelven a abrir ([#316](https://github.com/JulianGerardi/red-dental-studio/pull/316))
- `pdfDeDocumento` (`dashboard/documentoTarea.ts`): el catálogo vuelve a apuntar a `/Pages` (un renombrado del Storybook lo
  había cambiado a `/Screens` y el PDF salía sin páginas). Afecta la fila de Pending task y *View PDF* de la Clinical Note.
- De paso: rótulo *Pages* del control de paginación del Builder y story `ManyPages` de *Pagination*.
- Las hojas de `src/pdfs` (Lab order, Prescription, Referral…) titulan la pestaña *<tipo> — <paciente>* (decía el
  paciente dos veces).

### Storybook: menús ⋮ al día con la guía de botoneras, ítem gris sin ícono negro ([#315](https://github.com/JulianGerardi/red-dental-studio/pull/315))
- Storybook: *FindingActionsMenu* rehecha con la botonera de Condition; *ExamLayout*, *HoursAppointmentsDialog*,
  *LabOrderPanel*, *ProblemList*, *End encounter*, *TreatmentPlanSection* y *Waiting room* sin *View full record*,
  "Mark as", *Generate consent* ni *Options*. Se arreglan `play` rotos de antes (ExamLayout, TreatmentPlanSection,
  RecordDetail).
- App, `ui/row-actions-menu`: el ítem gris con tooltip (`ItemBloqueado`) ya no pinta el ícono negro al pasar el mouse,
  no lleva el resalte de hover y tiene el espaciado de los demás. `ResalteDeMenu` saltea los ítems `aria-disabled`.

### Storybook y Figma: switches (#310) y tablas en el celular (#311) ([#314](https://github.com/JulianGerardi/red-dental-studio/pull/314))
- *Components / Switch* y *Modules / Settings / Card and Toggle* con la estructura de Buttons: "Dónde va" (formulario:
  rótulo arriba y Yes / No; el resto: rótulo a la izquierda o switch al borde; tabla: columna al final) y *Specs ›
  Placement*. Se van las stories sueltas Default e Invalid del Switch (Invalid queda en States).
- *Patterns / Tables*: en el celular queda fijo el ⋮ (decía la primera columna), regla del switch en tablas, sección *En
  el celular* y Do / Don't. Figma *Screens & Flows*: 21 pantallas con los switches nuevos. No cambia la app.

### Entrada a Clinical: puntos más finos ([#312](https://github.com/JulianGerardi/red-dental-studio/pull/312))
- `EntradaClinica`: los puntos miden 1,2 px y llegan a 3,6 px con la luz, separados cada 16 px (opción B; antes 2 px,
  hasta 6,8 px, cada 22 px). Las medidas están en `PASO`, `BASE` y `EXTRA`.

### Storybook: el celular de #307 ([#313](https://github.com/JulianGerardi/red-dental-studio/pull/313))
- *DentalAssessmentExam* con la estructura de Buttons: la cabecera del Dental chart en dos renglones debajo de 640px, en
  Phone / Tablet / Desktop. *Screens / Parts / Login* cubre Login y Forgot password (panel sólo desde 1024px). *Tables*:
  en celular scrollea de costado con el ⋮ fijo (#311). No cambia la app; Figma sin cambios (documenta escritorio).

### Tablas en celular: vuelve el scroll de costado ([#311](https://github.com/JulianGerardi/red-dental-studio/pull/311))
- `ui/data-table` deja de mostrar cada fila como ítem de lista debajo de 640px (#307): la tabla vuelve a scrollear de
  costado con su ancho mínimo y el ⋮ fijo a la derecha. Dental chart y Forgot password de #307 quedan como están.

## 2026-12-01

### Switches en dos formas ([#310](https://github.com/JulianGerardi/red-dental-studio/pull/310))
- Regla (`design-reference/figma/README.md`, "Switches"): en un formulario, rótulo arriba y Yes / No al lado; en el
  resto, rótulo a la izquierda y el switch después (o al borde de la fila), sin Yes / No. En tablas, la columna al final.
- `settings/primitives` `Toggle`: nueva prop `inline` para la segunda forma. Cambian Show plan history (Insurance del
  paciente), Is clinical practitioner (ficha del empleado, ahora con nombre accesible), Billing profile e Insurance
  defaults de una Location (sin Yes / No).

### Storybook: el Filter a la izquierda en sus piezas ([#309](https://github.com/JulianGerardi/red-dental-studio/pull/309))
- *Components / Filter*: "Dónde va", control `align` y *Specs › Placement* con las tres barras (con buscador, sin buscador,
  con fecha). *Modules / Scheduling / ViewFiltersPanel*: la barra real de Scheduling, panel alineado a la izquierda.
- Para un Filter nuevo en una barra: a la izquierda con `align="start"` (sin buscador, en `toolbarStart`); `align="end"`
  sólo en el encabezado de una card o panel. No cambia la app.

### Storybook y Figma al día con #256 a #306 ([#308](https://github.com/JulianGerardi/red-dental-studio/pull/308))
- Storybook: nuevas *Foundations / Motion*, *Date*, *Encounter button* y *Radiographic* (reemplaza las dos de
  RadiographyViewer); menú ⋮, ExamPanelHeader, ScopeIcons, LinkExistingPerson y PendingDocuments con la estructura de
  Buttons; el resto de lo publicado en esas tandas, actualizado. No cambia la app.
- Exports nuevos sólo para documentar: `ItemsCaso`, `ConMotivo` y `Cuadrante`.
- Figma: *Screens & Flows* recapturado (18 páginas) y en el *Design System* Button Tonal, Topbar, Clinical badge,
  Appointment row, Task row, Menu y Date. Detalle en `design-system.md`, `figma-docs.md` y `figma-design-system.md`.

### Celular: tablas como lista ([#307](https://github.com/JulianGerardi/red-dental-studio/pull/307))
- `ui/data-table`: debajo de 640px cada fila es un ítem: primera columna y ⋮ arriba, el resto con su encabezado como
  rótulo debajo. Sin scroll de costado ni ⋮ fijo. Las tablas propias (Ledger del paciente, Records › Unassigned, Ledger
  transactions de los drawers) siguen scrolleando.
- Dental chart: la cabecera pasa a dos renglones en celular. Forgot password oculta el panel debajo de 1024px, como Login.

### Filter siempre a la izquierda, con el buscador ([#306](https://github.com/JulianGerardi/red-dental-studio/pull/306))
- Regla: el Filter va pegado al buscador o, sin buscador, abriendo la barra (`toolbarStart`, `align="start"`); las
  acciones en la otra punta. Con fecha (`ui/date-nav`), primero el Filter. Excepciones y comparativa en
  `design-reference/figma/README.md`.
- Scheduling: el Filter pasa a la izquierda, antes de la fecha, y su panel se abre a la izquierda. Records (Lab order,
  Prescription, Referral): el menú del Filter abre hacia la derecha. El botón Search de `SettingsSearch` se queda.

### Tablet: ⋮ fijo en tablas y columnas secundarias ocultas ([#305](https://github.com/JulianGerardi/red-dental-studio/pull/305))
- `ui/data-table`: si la tabla no entra, el ⋮ queda fijo a la derecha (sólo cuando desborda). Nueva prop de columna
  `hideOnTablet`: oculta debajo de 1024px; Columns la vuelve a mostrar. Billing y el Ledger del paciente arrancan con sus
  secundarias ocultas en tablet desde el estado de la pantalla.
- `AppointmentRow`: con menos de 320px (`@xs`), CC/TR bajan a un tercer renglón con el estado.
- `StatStrip` ya no se sale a 768; `LedgerAllocationTable` lleva el pie de totales al ancho visible.

### Alertas sin animación ([#304](https://github.com/JulianGerardi/red-dental-studio/pull/304))
- `ui/alert` aparece quieto: se van `.aviso`, `.icono-alerta` y el keyframe `sacudir` de `index.css`. El banner de
  avisos, los toasts y el tilde de los steppers siguen como estaban.

### Menús ⋮ alineados a la guía de botoneras por entidad y estado ([#303](https://github.com/JulianGerardi/red-dental-studio/pull/303))
- Reemplaza los cuatro grupos de #301. Bloques: acceso (Edit siempre primero, sin *View*; Duplicate, Enable/Disable
  clinical practitioner) │ avanzar (normal; Deactivate, Suspend y Archive ya no son rojos) │ cerrar (rojo, Cancel
  último) │ borrar (Remove normal, Delete rojo). Cada bloque tras su línea; sin acciones, *No actions available*.
- `ui/row-actions-menu`: `bloqueDe` reemplaza a `grupoDe`; `ItemMenu.motivo` deja el ítem gris con tooltip
  (`ItemBloqueado`). Todos los ⋮ pasan por `RowActionsItems`, también los de tareas, procedimientos y Settings.
- Condition: una sola definición en `clinical/accionesCondicion.ts` (Problem list y examen); etiquetas sin "Mark as".
  Procedure: *Remove from visit* nuevo y *Remove from case*. Sale *Generate consent* del caso y *Expire* de Prescription.
- Dashboard: Booked con *Edit appointment · Edit patient │ Check in │ No-show · Cancel* (No-show gris antes de la hora).
  Regla completa por entidad en `design-reference/figma/README.md`.

### Periodontal entra entero en escritorio ([#302](https://github.com/JulianGerardi/red-dental-studio/pull/302))
- `odontogram-theme.css`: el `min-width: 900px` de `.perio-fullgrid-arch` (#295) va en `@media (max-width: 1023px)`. En
  escritorio la grilla vuelve a mostrar los 16 dientes; en celular y tablet sigue scrolleando de costado.

### Menú ⋮ en cuatro grupos ([#301](https://github.com/JulianGerardi/red-dental-studio/pull/301))
- Orden de todo ⋮: acceso (View, Edit) y avanzar arriba, con los resultados (*Mark as … declined*, *no-show*) al
  final y sin rojo; tras una línea, en rojo, lo que cierra sin borrar (Cancel, Discard, Expire, Suspend, Deactivate…);
  tras otra línea, en rojo, Delete / Remove.
- `ui/row-actions-menu`: `grupoDe`, `porGrupo` y **`RowActionsItems`** (pone líneas y rojo); se va `porPeligro`. Un ⋮
  nuevo no pone `variant="destructive"` ni separadores a mano. Regla en `design-reference/figma/README.md`.

### Fila del turno: el ⋮ ya no pisa el botón de la acción ([#300](https://github.com/JulianGerardi/red-dental-studio/pull/300))
- `AppointmentRow` angosta: `gap-3` entre renglones (antes `gap-2`) y `py-0.5` en el bloque. El ⋮ y el botón sobresalen
  de sus renglones con `-my-*`; con menos de 9 px de gap, el fondo del ⋮ en hover se monta sobre el botón.

### Fila del turno: hora en el cuadrado celeste ([#298](https://github.com/JulianGerardi/red-dental-studio/pull/298))
- `AppointmentRow` (Appointments y Waiting room): la hora va en `CAJA_ICONO` (el cuadrado celeste de Pending tasks) con
  el reloj, también en la versión de una línea (`@4xl`). Nombre y datos van en dos renglones del alto de su texto,
  centrados contra la hora; avatar, menú y botón usan márgenes negativos para no empujar la fila.
- Detalle en `design-reference/figma/modulos/dashboard.md` (2026-12-01).

### Clinical Mode vuelve a 36px en la ficha del paciente ([#299](https://github.com/JulianGerardi/red-dental-studio/pull/299))
- El reparto de ancho entre Start encounter y Clinical Mode (#294) queda sólo en tablet (`sm:max-lg:`): en escritorio
  achicaba Clinical Mode a 20px de alto.

### CC y TR del turno con la pill de Clinical mode ([#297](https://github.com/JulianGerardi/red-dental-studio/pull/297))
- **`ClinicalBadge`** en las filas de la Waiting room (`ChipsTurno`, `sm`) y en `AppointmentCard` (`md`), en el orden
  del header de Clinical mode (CC · TR): hecho, verde lleno con tilde; pendiente, rojo suave con cruz. Se van los chips
  a mano. Para CC / TR en cualquier pantalla, usar `ClinicalBadge`.

### Tablet: Dashboard, Billing, Patients y Treatments de a dos columnas ([#296](https://github.com/JulianGerardi/red-dental-studio/pull/296))
- Dashboard desde `md`: Appointments y Waiting room de a dos, Rooms a lo ancho debajo con las salas de a dos
  (`OperatoryList` con `@container`). Desde 1280 no cambia.
- En tablet, de a dos debajo de la tabla: Find Patient | Today (Billing) y Today appointments | Recent patients
  (Patients). Treatments del paciente en dos columnas desde `md`.

### Celular y tablet: segunda vuelta por toda la app ([#295](https://github.com/JulianGerardi/red-dental-studio/pull/295))
- Periodontal de Clinical Mode con ancho mínimo y scroll de costado (se aplastaba en celular y tablet).
- `ui/alert` con acción: el botón baja a otro renglón si no entra. Pie de Consents en un renglón en celular.
- Recorrido de 268 estados a 375 y 768; detalle en `design-reference/figma/README.md` › Responsive.

### Celular y tablet: reacomodo pantalla por pantalla ([#294](https://github.com/JulianGerardi/red-dental-studio/pull/294))
- En celular: pestañas flotantes más abajo, filas de Pending task con *Complete this task* a lo ancho, `StatCard` en
  fila compacta, acciones del Ledger y Billing a lo ancho, cards de Settings y Roles con el ícono al costado.
- `ListaEditor`: `TARJETA_EDITOR_VACIO` y `useEditorALaVista(id)`; `PieEditor` con tres botones apila el secundario.
- `PendingDocuments` acepta `enCaja`; en el Patient Dashboard el alto fijo con scroll queda sólo desde `lg`.
- Detalle en `design-reference/figma/README.md` › Responsive (2026-12-01).

### Microanimaciones: degradado en Clinical Mode ([#293](https://github.com/JulianGerardi/red-dental-studio/pull/293))
- Clinical Mode (menú del paciente, abierto y colapsado): con el mouse encima, el fondo corre en un degradado azul
  estilo IA. Clase `degradado-ia` en `index.css`, sólo con tokens `info-*` y `dash-blue`. Quieto con movimiento reducido.
- El ícono del banner de avisos ya no se sacude (`NotificationBanner` sin `icono-alerta`); `ui/alert` sigue igual.

### Datos con ícono: barrido de lo que quedaba ([#292](https://github.com/JulianGerardi/red-dental-studio/pull/292))
- Pasan a `ICONO_DATO` / `ROTULO_DATO`: el email de las cards de Patients (en negro), *Coordination order* y
  `FilaLectura` de *Manage subscription* en Insurance, y los íconos de `Assignments` de los fee schedules.
- Fuera de la regla: `ConsentDocument`, la cuenta al pie de Account, *Drag column edges* e íconos de estado.

### Entrada a Clinical una vez por sesión, `anillo` y Confibot fuera del menú ([#291](https://github.com/JulianGerardi/red-dental-studio/pull/291))
- **`EntradaClinica`** se ve sólo la primera vez de la sesión (`sessionStorage`), con el mensaje y el porcentaje al centro.
- **Clase `anillo`** (`index.css`, `@layer components`): con el mouse encima, el trazo del foco en el color de `--anillo`.
  En Start encounter, CC/TR y las acciones del turno (`ANILLO_TURNO` en `dashboard/AppointmentCard`); esos botones ya
  no mueven la flecha.
- **Confibot** sale del Sidebar: se abre desde su pestaña del borde derecho.

## 2026-11-30

### Microanimaciones: cierres, ritmo, entrada a Clinical y menú en celular ([#290](https://github.com/JulianGerardi/red-dental-studio/pull/290))
- **Tokens más lentos:** `--duracion-rapida/media/lenta` 120/220/320 ms (salidas 160/220). Cruces que giran, drawer y
  ficha del turno que entran y salen desde su origen (`useSalida`, `origenFicha`), resultados y filtros que entran de a
  uno (`useEntrantes`), alertas y banner animados, menú del paciente que anima el ancho.
- **Entrada a Clinical mode** (`clinical/EntradaClinica`): grilla de puntos en canvas, 2,9 s, y se desmonta. **Start
  encounter** muestra el trazo del foco en verde con el mouse encima; *Cancel encounter* con `variant="destructive"`.
- **Celular:** el botón del header es "Menu" con dos líneas que pasan a X y el panel abre debajo del header.
- **Odontograma:** plugin `vite.dientes.ts` (sin `<style>` por diente), registrado en las dos configs de Vite. Reglas
  en `design-reference/figma/README.md`, movimiento.

### Un dato con ícono: ícono y rótulo en gris, valor en negro ([#289](https://github.com/JulianGerardi/red-dental-studio/pull/289))
- Nuevas **`ICONO_DATO`** (`size-3.5`, `ink-muted`) y **`ROTULO_DATO`** (11 px, `ink-muted`) en `lib/estilos`; el valor
  va en `ink`. Aplicadas en el panel del paciente, Insurance, Relationships, turnos (filas, cards, salas, `TarjetaTurno`,
  ficha y popover), Treatments y Clinical Mode (planes y workflows).
- `FichaFila` con `valor`: rótulo en gris y valor en negro (antes al revés). Fuera de la regla: íconos en caja, de
  acción, de formulario y de estado. Regla en `design-reference/figma/README.md` (2026-11-30).

### New employee: Link existing person con el buscador de personas ([#288](https://github.com/JulianGerardi/red-dental-studio/pull/288))
- **`LinkExistingPerson`** pasa a `PersonSearchField`: resultados y persona elegida con `PersonaFila` (DOB y email como
  chips), la elegida en `TARJETA_SELECCIONADA` con su ✕, igual que el guardián de New patient. Mismas props.
- Se va *Reset selection* (repetía la ✕). Toda persona que se busca va con `PersonSearchField` + `chipsPersona`.

### Lo elegido en buscadores con `TARJETA_SELECCIONADA` ([#287](https://github.com/JulianGerardi/red-dental-studio/pull/287))
- **`ui/search-picker`** (Edit procedure Findings y Diagnostic, New procedure, Radiographic, Lab order, Referral,
  Insurance defaults): lo vinculado deja el anillo azul y va con `TARJETA_SELECCIONADA`.
- **Persona elegida** (`PersonSearchField`) y **Link existing person** (New employee): de borde azul a
  `TARJETA_SELECCIONADA`. El botón de sacar o desvincular sobre lo elegido, hover blanco (`surface`).

### Edit finding: Selected surface en fila con separador ([#286](https://github.com/JulianGerardi/red-dental-studio/pull/286))
- **Bug:** con varias superficies, el rótulo se partía y la lista se salía de la card. `FilaDato` ahora no corta el
  rótulo y el valor largo baja de línea adentro (vale para todas las filas de dato).
- **Selected surface:** una al lado de la otra, separadas por una línea (`border-line`), en el orden de la rueda.

### Microanimaciones: el activo acompaña al menú lateral y la pantalla entra sin cuadro en blanco ([#285](https://github.com/JulianGerardi/red-dental-studio/pull/285))
- **`useIndicador`**: sólo viaja cuando cambia la selección; si cambia el tamaño del contenedor (menú lateral que se abre),
  acompaña cuadro a cuadro en vez de perseguir al ítem.
- **`revelar`**: los bloques de la pantalla se asientan juntos desde el 40 % (sin cuadro en blanco al navegar); las listas,
  a 30 ms entre filas. Regla en `design-reference/figma/README.md` (2026-11-30, puntos 11, 12 y 19 a 21).

### Fecha junto a la pill, iconografía dental y filas de Existing / Planned ([#284](https://github.com/JulianGerardi/red-dental-studio/pull/284))
- **`ui/fecha`** (nuevo): `<Fecha fecha="05/14/2026" />`, gris con calendario, al lado de la pill de findings y de las
  condiciones de Treatment plan. La fecha ya no va en azul.
- **Íconos de área** (`IconoDental` en `ScopeIcons`): diente, superficie, cuadrante, arcada y boca con trazo de lucide;
  `tooth.svg`, `arch.svg` y `mouth.svg` dejan de usarse. Mouth lleva la boca y la cara de landmark va en blanco.
- **Filas para elegir** (Existing / Planned de New Procedure, New Condition, `ConditionRow`): `TARJETA_INTERNA` +
  `CAJA_FILA[estado]`, sin borde ni stroke rojo; código y área en `Pill` arriba, descripción debajo.

### Microanimaciones fase 5 y texto del activo que viaja con su fondo ([#283](https://github.com/JulianGerardi/red-dental-studio/pull/283))
- **`CapaActiva`** (`lib/movimiento`): el azul del activo viaja con el texto blanco recortado a su forma. Lo usan
  `ui/tabs` y la botonera de exámenes de Clinical mode, que ya no funde dos botones ni corre la fila. Debajo, todas las
  opciones quedan inactivas.
- **Confibot** con tres puntos mientras piensa; **Scheduling** asienta el turno nuevo o movido con un anillo
  (`marcarRecien`); el punto de sin leer se achica y vuelve, y el globo de la campana salta al subir.
- **Rango de fechas**: la franja sigue detrás de los extremos. Regla en `design-reference/figma/README.md` (2026-11-30).

### Microanimaciones fases 3 y 4: feedback de estado y entrada escalonada ([#282](https://github.com/JulianGerardi/red-dental-studio/pull/282))
- **Casilla** dibuja el tilde al tocarla; **switch** se estira al apretarlo; **toast** con salto del ícono y, si tiene
  acción, barra del tiempo (9 s, pausa con hover).
- **`NumeroAnimado`** (`lib/movimiento`) en `StatCard` y `StatStrip`: rueda al valor nuevo conservando el formato.
- **Entrada escalonada**, sólo fade: `revelar` (bloques de la pantalla, en `AppShell`) y `revelar-items` (notificaciones,
  campana, filas de `ui/data-table` al salir del skeleton). Van en `@layer components` con `:where()`.
- La campana suma su propio `ResalteDeMenu` para que el resaltado acompañe el scroll. Regla en
  `design-reference/figma/README.md` (2026-11-30).

### Findings, avisos y área elegida con las piezas del sistema ([#281](https://github.com/JulianGerardi/red-dental-studio/pull/281))
- **Estado del finding = `ui/pill`** con `TONO_ESTADO` (`DatosHallazgo`) en `FindingCard`, los buscadores de findings y
  `LinkedFindingCard`. `STATUS_STYLE` queda sólo con `rail` y `dot`.
- **Card de finding en Radiographic**: elegida con `TARJETA_SELECCIONADA` y hover `surface-muted`, sin anillos azules.
- **Avisos con `ui/alert`**: paso Area de New Condition, Review exam, `DocumentViewer` (`notice` acepta
  `{ title, detail }`) y el error de campos obligatorios de Consents.
- **Lo elegido de sólo lectura va como fila de dato** (`FilaDato` / `FilaArea`, nuevo `CuadradoArea`), no como `Chip`:
  *Selected surface* de Edit finding y *Selected area* del paso Condition. `Chip` queda para lo que se saca con ✕.
- Mouth se lee "Entire oral cavity".

### Review Exam y No Finding con la lógica de red.dev; colaboradores y vacío en Radiographic ([#280](https://github.com/JulianGerardi/red-dental-studio/pull/280))
- **`ExamPanelHeader`** suma `review` y `noFinding` con las reglas y motivos de red.dev: un review por profesional por
  día (*Reviewed*), sin findings no se revisa; *Mark as No Findings* con confirmación, apagado con condiciones o ya
  marcado hoy. Reglas en `ExamLayout` (`reglasReview`, `reglasNoFinding`, `noFindingDe`), para todos los exámenes.
- Review: tope de 250 y aviso "Exam has been successfully reviewed.".
- **Radiographic**: No Findings del estudio (`Finding.estudioRx`), colaboradores del estudio, vacío "There are no results
  for this exam". Relevamiento en `design-reference/red-dev/radiographic/`.

### Microanimaciones: tres velocidades, fondos que se deslizan, estrellas y stepper ([#279](https://github.com/JulianGerardi/red-dental-studio/pull/279))
- **Tokens de movimiento** en `index.css`: `--duracion-rapida` 80 ms, `--duracion-media` 160 ms, `--duracion-lenta`
  240 ms, salidas un escalón más rápidas (`--duracion-salida-media` 120, `--duracion-salida-lenta` 160) y `ease-fluido`.
  Usarlos en vez de milisegundos sueltos.
- **`lib/movimiento`**: `useHoverFluido` + `Deslizador` (hover que viaja entre ítems), `useIndicador` (el activo que
  viaja) y `ResalteDeMenu` (sigue a `data-highlighted`). Van en `ui/tabs`, `TabLinks`, menú lateral, menú de Settings,
  selector de locación, `ui/dropdown-menu` y filas que se abren de `ui/data-table`. Los ítems de menú ya no pintan
  `focus:bg-*`.
- **Drawer**: la X, Escape y el clic afuera animan la salida y llaman a `onClose` 160 ms después.
- Estrella de favorito, chispas de IA (`Sparkles`) y `ui/step-indicator` animados; con reducir movimiento queda el fade.
  Regla en `design-reference/figma/README.md` (2026-11-30).

### CLAUDE.md: red.dev como base de cada decisión, capturas y comparativo antes de programar ([#278](https://github.com/JulianGerardi/red-dental-studio/pull/278))
- **red.dev** (`red.dev.confidentally.com`) es la base de cada decisión: red dice cómo funciona la app hoy, Jira la regla
  de negocio y el design system cómo se ve (lo visual no se copia de red). Se recorre solo mirando, sin cambiar datos, y
  lo relevado va a `design-reference/red-dev/<área>/`.
- Cada captura de red se le pasa a Julián a medida que se toma, y **antes de programar** va un comparativo por pantalla
  (red, nuestra app hoy, qué cambia, qué flujo y qué historia de Jira respeta, con qué pieza del design system). No se
  programa hasta su ok.
- **Para el dev:** solo reglas de trabajo; no cambian componentes, rutas ni tokens. Las credenciales de red se leen de
  `RED_DEV_EMAIL` y `RED_DEV_PASSWORD` del environment de la nube y nunca van al repo.

### Encuentro como red.dev y borrado de placas en Radiographic ([#277](https://github.com/JulianGerardi/red-dental-studio/pull/277))
- **`BotonEncuentro`** (en `ClinicalTopBar.tsx`): un solo botón para la barra y la ficha, con los estados de red.dev. Sin
  encuentro no hay botón; Planned suma *Cancel encounter* (motivo obligatorio); On hold dice *Resume encounter* y sólo da
  el alta; Completed queda apagado. `EstadoEncuentro` suma `sinEncuentro` y `completado`.
- Textos de red.dev en avisos y en el cierre ("Encounter completed"); firmada la nota no queda botón.
- **Radiographic**: sin el aviso de encuentro; el motivo va en el tooltip de cada control (`MotivoSinEncuentro`).
- **Borrar una placa** (CON-1541): bloqueado con findings; confirmación sin Undo; la última se lleva el estudio.

### Topbar: sin buscador y el selector de location como el saludo ([#276](https://github.com/JulianGerardi/red-dental-studio/pull/276))
- **Sin buscador global:** se van `GlobalSearch` (buscaba en una lista fija) y la prop `showCommandHint` del `Topbar`.
- `LocationSelector` recibe `locations` (por defecto `LOCATIONS`); con una sola sede se muestra sin flecha ni menú. Sigue
  a la derecha, antes de la campana.
- `LocationSelector`: el botón pasa a `CAJA_ICONO` con el pin y dos renglones (sede y ciudad), sin caja, como el saludo y
  el perfil; `aria-label` "Location: <sede>, <ciudad>". En el panel, cada sede con `CAJA_ICONO` + `Hospital` (antes,
  iniciales).
- Título, buscador, rótulos y el contenido de cada fila en un solo borde izquierdo (la lista con `-mx-2.5`). El buscador
  del panel pasa a `SearchInput` `sm`.

### Docs: Recent patients en Storybook ([#275](https://github.com/JulianGerardi/red-dental-studio/pull/275))
- **`patients/RecentPatientsPanel`** (nuevo): el panel Recent patients sale de `pages/Patients.tsx` a un componente, sin
  cambios visibles. `PatientCard` suma `menuAbierto` (sólo stories). `SEMILLA` de `patientsStore` pasa a exportarse.
- **Storybook:** página *Modules / Patients / Recent patients* (Playground, Parts, States, Specs) con el panel y su card;
  se borra `PatientCard.stories.tsx`.

### Menú ⋮ estándar en toda la app ([#273](https://github.com/JulianGerardi/red-dental-studio/pull/273))
- **`RowActionsMenu`** pone solo el título *Actions* y el estilo de los ítems (ícono gris de 16 px, texto de 13 px, ancho
  mínimo 200 px). Nuevos en `ui/row-actions-menu`: `RowActionsGroup`, `RowActionsEmpty` y `porPeligro()`.
- Los 7 menús armados a mano pasan a `RowActionsMenu` (consentimiento, caso, procedimiento, workflow, findings, citas del
  Dashboard, Conditions). No usar `DropdownMenu` + `MoreVertical` a mano para un ⋮.
- **Textos con sólo la acción** (*Edit*, *Cancel*, *Delete*, *Remove*; *View* para abrir el detalle) y **rojas juntas al
  final**, después de una línea. *Deactivate* deja de ser rojo en Roles y planes de un carrier.
- Regla en `design-reference/figma/README.md` ("menú ⋮ estándar").

### Radiographic: la subida con la lógica de red.dev ([#274](https://github.com/JulianGerardi/red-dental-studio/pull/274))
- **`RadiographyUpload`**: mismo diseño, lógica de red.dev (CON-1657/1658): lista vacía, PDF/JPG/PNG hasta 10 MB, avance
  real, "Invalid file type or size." / "This image already exists.", URL que baja el archivo. `onSave` recibe los archivos.
- Al guardar crea el estudio (Add Exam) o suma placas al abierto (+ del visor). `PlacaRx` suma `src`, `tipo`, `nombre` y
  `bytes`; `PLACAS_SUBIDAS` muestra la imagen subida.

### Figma: 🧍 Patients recapturada con Recent Patients de 4 cards ([#272](https://github.com/JulianGerardi/red-dental-studio/pull/272))
- **Figma Flows:** la página de Patients (7 flujos, 25 pantallas) recapturada después de #269: *Recent Patients* muestra
  4 cards, igual que la app. Conectada a la library (0 instancias locales). Sin cambios en la app.

### Radiographic: aviso de encuentro y marcar tocando la placa ([#271](https://github.com/JulianGerardi/red-dental-studio/pull/271))
- **`AvisoEncuentro`** (nuevo, `clinical/`): sin encuentro en curso, un solo aviso con *Start* / *Resume encounter*;
  `useConEncuentro` y `SIN_ENCUENTRO_ACCIONES` para apagar lo que red.dev apaga (Add Exam, marcar, menú de estados).
- **`FindingActionsMenu`** suma `bloqueo`: todo apagado menos View full record, con el motivo arriba del menú.
- **Visor**: tocar la placa pone el marcador y abre New Condition (`EscenaPlaca marcarConClic`).

### Figma: recaptura de las páginas con el header nuevo ([#270](https://github.com/JulianGerardi/red-dental-studio/pull/270))
- **Figma Flows:** las 16 páginas que usan el app shell recapturadas con `main` (56 flujos, 235 pantallas): el saludo en
  dos renglones, el logo como botón de colapsar y el Topbar alineado. Conectadas a la library (0 instancias locales).
  Sin cambios en la app.
- `scripts/figma/flujos/settings-employees.mjs`: *Unsaved changes* usa la pestaña *Information* (antes *Employee*).
  Detalle en `design-reference/figma-docs.md`.

### Patients: Recent Patients con 4 cards, igual que Today Appointments ([#269](https://github.com/JulianGerardi/red-dental-studio/pull/269))
- **`pages/Patients`**: los dos paneles de la barra muestran 4 cards fijas (`ShowMore enCaja`, `limit` 4) con `gap-2`
  entre cards; Recent Patients deja `llenarAlto` (a 1440 px mostraba 3 y un hueco antes de "Show N more").
- La barra toma como mínimo el alto de la tabla (`lg:min-h-[var(--alto-tabla)]`) y Recent Patients lleva `flex-1` con
  el "Show N more" al pie (`alPie`): termina en el mismo borde que la tabla. Con una tabla corta no recorta cards.

### Radiographic: elegir el área del finding ([#268](https://github.com/JulianGerardi/red-dental-studio/pull/268))
- **`NewConditionDrawer`** suma `elegirArea` (sólo Radiographic): paso **Area** antes de Condition, con Teeth
  (`ArcadaAnatomica`, CON-2999) u Other areas (Arch, Mouth, Quadrant, Anatomical landmarks). Sin nada, va a Mouth.
- Pieza nueva **`dental/AreaRadiografia`** con los 38 landmarks de red.dev y la validación condición/área (`motivoArea`).
- `AreaCondicion` suma `Landmark`; catálogo mock `CONDICIONES_RX`. El finding guarda su `treatmentArea` real.

### Topbar alineado en pantallas anchas y docs del saludo y el logo ([#267](https://github.com/JulianGerardi/red-dental-studio/pull/267))
- `Topbar`: el `<header>` lleva el mismo `sm:pr-6` que `<main>` y su contenido `md:px-6`. Desde ~1480px el saludo quedaba
  12px a la derecha del título; ahora coinciden en todos los anchos, y el perfil termina en el borde derecho del
  contenido.
- **Storybook:** *Modules / Layout / Greeting* rehecha (sin animación ni emoji); *Components / Navigation / Navigation*
  con el logo como botón (Parts, States con el hover, Specs). Textos al día en *Date picker* y *Foundations / Icons*.
- **Figma Flows:** 🧭 Header & Sidebar recapturada (12 pantallas), con *Expand / Collapse from the logo*.

### Radiographic: punto elegido, placa a todo el ancho y Review exam como red.dev ([#266](https://github.com/JulianGerardi/red-dental-studio/pull/266))
- **Visor**: tocar un punto o el número de una card lo deja elegido, con el detalle abierto sin el mouse encima
  (`EscenaPlaca` suma `elegido`/`onSoltar`; el tooltip del punto pasa a controlado). La placa ocupa todo el lienzo y el
  panel de findings mide lo mismo que el bloque de la placa.
- **`ReviewList`**: el vacío es el de red.dev ("No reviews") con `ui/empty-state`, en todos los exámenes; deja de usarse el
  texto de Confidentally 2.0.

### Radiographic: estudios con placas y visor con puntos ([#265](https://github.com/JulianGerardi/red-dental-studio/pull/265))
- **Modelo**: la grilla lista estudios (`ESTUDIOS_RX`, una o más placas). Un finding marcado sobre una placa guarda
  `Finding.radiografia: { estudio, placa, x, y }` (en %). Se van `RADIOGRAFIAS`, `HALLAZGOS`, `ZONAS` y
  `PROCEDIMIENTOS_CONDICION`.
- **Visor** (`RadiographyViewer`): vista propia, no drawer, con la geometría de `ExamLayout` (findings a la izquierda,
  lienzo `LIENZO_CHART` con la placa a la derecha). Puntos numerados con el color del estado, lista sincronizada, zoom
  con arrastre, cambio de estudio en un popover y Add finding marcando sobre la placa.
- **Compartido**: hook `useGestionFindings` (menú, Edit, confirmaciones y View full record de cada finding) sacado de
  `ExamLayout`; `FindingCard` suma la ranura `marca`. Dejan de usarse las cards y el New Condition propios de Radiography.

### Topbar: el saludo en dos renglones y colapsar desde el logo ([#264](https://github.com/JulianGerardi/red-dental-studio/pull/264))
- `Saludo`: calendario Lucide en `CAJA_ICONO` de 32; al lado, "Hi! Dentist Sarah" arriba y la fecha abajo
  ("Monday, November 30, 2026"), fijos. Se van los emoji 👋 y 📅 y la animación de escritura: `Saludo` ya no recibe
  `animar` ni `fase`, y `SALUDO_TIEMPOS` y los keyframes `saludo-cursor` / `saludo-icono` dejan de existir.
- `Sidebar` recibe `onToggle`: el logo es el botón de colapsar (al pasar el mouse cambia a `PanelLeftClose` /
  `PanelLeftOpen`, con tooltip) y el bloque del logo pasa a `px-6` para alinearse con los ítems. En el `Topbar` el botón
  queda sólo en celular (`md:hidden`), y el Topbar pasa a `md:pl-6` para alinear el saludo con el título.

### Documents del paciente: tabla normalizada, sin ícono y con Format ([#263](https://github.com/JulianGerardi/red-dental-studio/pull/263))
- `pages/patients/Documents.tsx`: sin el ícono de archivo en Name (las tablas no llevan íconos) y columna nueva **Format**
  (*PDF*) después de Name. El nombre va con `TextCell`; Signature pasa a 160 px.
- **Download** como Clinical notes y red.dev: `secondary` con texto, apagado hasta elegir y con la cantidad
  (*Download (2)*); avisa *Download started*. Se va el toast *Select at least one document to download.*
- e2e nuevo en `tests/documents.e2e.ts`. Decisiones y comparación con red.dev en `treatments.md` (CON-4143, 2026-11-30).

### Figma: recaptura de Patient record — Overview ([#262](https://github.com/JulianGerardi/red-dental-studio/pull/262))
- **Figma Flows:** 💊 *Patient record — Overview* recapturada con `main` (19 pantallas): Pending documents con el cuadrado
  celeste, rótulo gris con `Globo` y la acción primaria, y las cards clínicas con `CAJA_ICONO`. Reconectada a la library.
  Sin cambios en la app; el detalle, en `design-reference/figma-docs.md`.

### Clinical Mode: la lista del contador se cierra al abrir el drawer ([#261](https://github.com/JulianGerardi/red-dental-studio/pull/261))
- `ClinicalTopBar`: *Add* y editar desde Medications, Conditions o Allergy cierran la lista antes de abrir el drawer; ya
  no queda encima del velo.

### Docs: Foundations / Icons en Storybook y Figma ([#260](https://github.com/JulianGerardi/red-dental-studio/pull/260))
- **Storybook:** página nueva *Foundations / Icons* (`guias/Icons.stories.tsx`): `CAJA_ICONO` (36 / 32 / 20) para el ícono
  que nombra, `ICONO_SUELTO` / `ICONO_TACHO` para el que hace, reglas y Do / Don't. *Patient Overview* suma el cuadrado en
  *Parts* y *Specs*. Sin cambios en la app.
- **Figma Flows** (cambiado en el lugar): cards clínicas de *Patient record — Overview* y contadores de *Clinical Mode*
  con el cuadrado celeste.

### Drawers alineados a las reglas de hover, selección y tokens ([#259](https://github.com/JulianGerardi/red-dental-studio/pull/259))
- Auditados los 70 drawers con Playwright (README, *Auditoría de drawers*, 2026-11-30). Cards dentro de un drawer con
  `TARJETA_INTERNA` y elegidas con `TARJETA_SELECCIONADA` (ProcedureRow, ConditionRow, New condition, radiografía,
  Insurance defaults, Roles & location, Assignments, Exam review); sin hovers con opacidad.
- `ui/drawer` pinta `text-ink`; `ui/dialog` (bajada) usa `ink-muted`; el date picker ya no cambia el borde al pasar.
- `SeccionLedger` sin caja (como `DrawerSection`); el Delete apagado del turno al 40 %; View de Scheduling sin bajada.
- `LinkTreatmentPlanDrawer` pasa a `ModalShell` + `DrawerSection` + `DrawerActions` (sigue desconectado).
- Clinical items: *New medication*, *New past surgery or hospitalization*, *Strength*, Notes con *Add notes*.

### Pending documents: fechas en columna ([#258](https://github.com/JulianGerardi/red-dental-studio/pull/258))
- `PendingDocuments`: el hueco del botón mide lo de la acción más ancha (fantasmas invisibles en la misma celda de grid),
  así la fecha queda en columna aunque cada fila tenga otra acción. Sin ancho fijo en px.

### Pending task: botón del PDF con el punto rojo de la campana ([#257](https://github.com/JulianGerardi/red-dental-studio/pull/257))
- **`Globo`** (`ui/globo`) suma `punto`: el rojo de la campana sin número, para algo pendiente en un botón de ícono.
- **Pending task** (`TaskRow`, `PendingTaskCard`): el PDF pasa a `Button` secondary sm iconOnly con ese punto; deja de
  usarse el cuadrado `bg-dash-bad-chip` hecho a mano.

### Bloques clínicos con ícono en cuadrado celeste ([#256](https://github.com/JulianGerardi/red-dental-studio/pull/256))
- **`CAJA_ICONO`** (`lib/estilos`): el cuadrado celeste de los íconos (Pending task, notificaciones) en un solo lugar.
- **Patient Dashboard**: Allergies, Medical conditions, Medication y Past surgery llevan el ícono en ese cuadrado.
- **Clinical Mode**: los contadores de la barra también; la barra pasa a una fila desde 1420 px (antes 1320).
- Íconos de cada bloque en `ICONO_CATEGORIA` (`data/clinicalItems.ts`).

### Pending documents: ícono, rótulo y botón como Pending task ([#254](https://github.com/JulianGerardi/red-dental-studio/pull/254))
- `PendingDocuments`: ícono en el cuadrado celeste de Pending task, rótulo de grupo gris con `Globo` y la acción siempre
  primaria sm. La fecha sigue en rojo sólo si está vencida.

### Storybook y Figma: Vitals documentado ([#255](https://github.com/JulianGerardi/red-dental-studio/pull/255))
- **Storybook**: página nueva *Modules / Clinical / Vitals* (`VitalsPanel.stories.tsx`) con Playground, Parts, States y Specs;
  reemplaza a *VitalsPanel* y *VitalsPanel parts* (se borra `VitalsPanel.parts.stories.tsx`). `Lectura`, `TarjetaVital` y
  `Valor` pasan a exportarse sólo para documentarlos.
- **Figma** (Screens & Flows › 🦷 Clinical Mode): sección *Clinical Mode — Vitals*, 7 pantallas (`flujos/clinical-mode-6.mjs`).

### Docs: regla corregida de breadcrumb en Storybook y Figma ([#253](https://github.com/JulianGerardi/red-dental-studio/pull/253))
- **Storybook:** *Modules / Settings / List and editor* dice que `PanelLista` no lleva título visible y suma *Specs*;
  *Patterns / Page structure* suma las reglas de pantalla única, lista y editor y la pestaña *Information*.
- **Figma Flows:** paneles sin título en Consent Templates y Billing & Ledger, y la pestaña *Information* en Employees
  (cambiado en el lugar, sin recapturar). Sin cambios en la app.

### Settings: regla corregida de breadcrumb y título ([#252](https://github.com/JulianGerardi/red-dental-studio/pull/252))
- **`PanelLista`** ya no muestra título: `titulo` queda sólo como nombre accesible (Consents, Fee schedules, Coverage
  tables y el rail de Treatment plan). No agregar un `<h2>` encima de la lista: lo dice la página.
- **Ficha del empleado**: la primera pestaña pasa de *Employee* a **Information**, como Account y Location.
- Regla completa en `design-reference/figma/README.md` (*Regla corregida*, puntos 7 a 9).

### Clinical Mode: switches de Anthropometry arriba ([#251](https://github.com/JulianGerardi/red-dental-studio/pull/251))
- **`VitalsPanel`**: el switch de unidad (lb / kg, ft / in / cm) sube a la fila de Weight / Height / BMI, a la derecha de
  esas pestañas; ya no queda entre el medidor y el campo. BMI no tiene unidad: en esa pestaña no hay segundo switch.

### Treatment plan alineado a red.dev y con el diseño de Consents / Fee schedules ([#250](https://github.com/JulianGerardi/red-dental-studio/pull/250))
- **Flujo como red.dev:** crear casos, New alternative case y Move to piden un encuentro en curso; Present sale directo de
  Planning (sin Finish planning) y pide categoría; menús y diálogos con la copia de red.dev; *Remove from case* en la fila;
  *Delete treatment*; Expire/Cancel bloqueados con lab orders o referrals en Requested (`DialogoCierreBloqueado`).
- **Estimate details:** rótulos y columnas de red.dev, ⓘ de deducible, "Last calculated", sin total; `EstadoEstimacion` en el caso.
- **Consentimientos:** el del procedimiento lo firma sólo el paciente (`estadoTrasFirma`); el del caso con Requested /
  Accepted / Discarded, menú sólo Discard y Consent history en drawer con tabla.
- **Diseño:** rail con `PanelLista` + `ItemLista` (nuevas props `etiqueta`, `sinMenu`, `icono`) y fechas plegables;
  consentimiento como fila de `TaskRow`; card del caso con `EncabezadoFicha datosAbajo`; la visita encabeza su tabla.
- `DialogoBorrar` es una sola pregunta (Delete from Tx → Remove from case). PDFs de procedure consent regenerados.

## 2026-11-29

### Clinical Mode: Vitals sin Trend, tabla estándar, stepper y textos de red.dev ([#249](https://github.com/JulianGerardi/red-dental-studio/pull/249))
- **`VitalMeasuresFlotante`**: sólo la tabla, como red.dev; se van `TendenciaVital`, las pestañas Trend/Table y la story
  Trend. Card y pie como la Problem List; columna "Taken at". `HISTORIAL_VITALES` pasa a 14 registros (se ve el paginado).
- **`CampoVitalInput`**: un solo campo de 36 px con − y + adentro (fantasma, se apagan en el mínimo / máximo).
- **Cards**: sólo título, subtítulo y rango (los textos de red.dev); el rango es el pie (`pie?: string`, BMI sin pie) y
  campos + pie van abajo para alinear las filas. Se van `bordesNormales`, `textoNormal` y los números de la pista.

### PDFs exportados: aceptación y rechazo del caso al día ([#247](https://github.com/JulianGerardi/red-dental-studio/pull/247))
- `public/pdfs/treatment-acceptance.*`, `treatment-refusal.*` y `pdfs.json` regenerados con `npm run pdfs:exportar`: el
  backend baja las plantillas nuevas del #246. Al cambiar una plantilla, correr el export en el mismo PR.

### Clinical Mode: Vitals como red.dev y gráficos rediseñados ([#248](https://github.com/JulianGerardi/red-dental-studio/pull/248))
- **Datos nuevos** en `src/data/vitales.ts`: rangos, zonas y categorías de Jira (CON-2806, CON-2827 a CON-2830, CON-3188),
  conversiones lb/kg y ft/in/cm, BMI e historial de ejemplo. Se van de `data/clinical-mode` `VITALES`, `VITAL_COLOR` y
  `AVISO_PRESION`.
- **`VitalsPanel`** rehecho: cards vacías al arrancar, `Medidor` con zonas (uno o dos arcos; presión con dos),
  `CampoVitalInput` con las validaciones de Jira, Anthropometry con Weight / Height / BMI, Note y Save.
- **`VitalMeasuresFlotante`** (nuevo): el historial flota como View Problem List, con Trend (`TendenciaVital`) y Table.
- `ExamLayout` suma `acciones` (Vitals muestra sólo Vital measures). Nuevo e2e de Vitals en `clinical-mode.e2e.ts`.

### Storybook al día, Estimate con StatCard y consentimientos con las plantillas de PDF ([#246](https://github.com/JulianGerardi/red-dental-studio/pull/246))
- **Storybook:** *Do and don't* en todas las páginas de Components y en Colors, Typography y Radius and shadows; aviso
  *Not used in the app* en las piezas sin uso. Se borró `RoleDrawer`. Lo elegido va con `SELECCIONADO` (nada de borde azul).
- **Estimate details:** las métricas son `ui/stat-card` (`interna enFila`) y la tabla usa `TABLA_MARCO` / `TABLA_TEXTO`,
  filas de 44 y `RowChevron`; ninguna columna teñida.
- **Consentimientos:** Clinical Mode muestra las plantillas de `src/pdfs` (`clinical/hojasConsentimiento.ts`); el del caso
  se abre desde el título de su card (aceptación, o *Informed refusal* si el caso se descartó) y se firma abajo. Las
  afirmaciones se marcan en `FirmaPaciente` (`reconocimientos`). Dejar de usar `ConsentDocument` fuera de Settings.
- **PDFs:** *Treatment acceptance consent* e *Informed refusal* con la estructura de red.dev; variables nuevas en `pdfs.md`.
- **Total de visita** calculado de los fees con dos decimales (`sumaFees`).

### Auditoría de consistencia, Storybook como Atlassian y PDFs con su historial ([#245](https://github.com/JulianGerardi/red-dental-studio/pull/245))
- **Un valor por estado:** deshabilitado `opacity-40`, foco `outline-2 outline-offset-2 outline-dash-blue`, `shadow-xs` en
  campos y botones, controles de 28 / 32 / 36 (nada de 40). Regla en `design-reference/figma/README.md`.
- **Tablas:** la chica dentro de una card, popover o drawer usa `TABLA_MINI_ENCABEZADO` / `TABLA_MINI_FILA` (`lib/estilos`);
  pill md en celdas de tabla, sm en cards y listas.
- **Nuevo:** `Button variant="tonal"` para los botones celestes (Clinical Mode, Apply credit, Generate narrative).
- **Dejar de usar:** `<input type="checkbox">` (va `ui/checkbox`), `disabled:opacity-50`, `ring` para el foco y la sombra
  arbitraria. Se borraron `clinical/panels.tsx` y `RecordRow`.
- **Storybook:** secciones Foundations, Components (por categoría), Patterns, Content, Modules, Screens y Resources; los ids de
  las páginas cambiaron (`elements-*` → `components-<categoría>-*`, `components-<módulo>-*` → `modules-*`, `pages--*` →
  `screens--*`). Detalle en `design-reference/design-system.md` (2026-11-28).
- **PDFs:** `pdfs.json` suma `changes` (fecha y qué) por documento; Prescription pasa a *Same as the app*.

### CLAUDE.md: revisar antes de mandar y todo sale del design system ([#244](https://github.com/JulianGerardi/red-dental-studio/pull/244))
- **Antes de mandar algo:** completo y consistente con el sistema actual, pensado desde la experiencia del usuario y, si
  falta información o contexto, se pregunta antes de avanzar.
- **Todo sale del design system:** cada implementación corresponde con lo documentado en el Storybook y el Figma del
  design system; si no está, se arma con la lógica de los componentes normalizados. Nada creado al azar y sin tocar
  los colores establecidos (sólo tokens de `src/index.css`, sin cambiar valores ni sumar colores). Lo que no se resuelva
  con lo que existe se propone y espera el ok de Julián.
- **Para el dev:** sólo reglas de trabajo; no cambian componentes, rutas ni tokens.

## 2026-11-28

### Salas del Dashboard: hover gris con el filo de las cards ([#243](https://github.com/JulianGerardi/red-dental-studio/pull/243))
- `OperatoryCard`: en hover, la sala entera en `surface-muted` con borde `black/12` (`white/14` en oscuro), el filo de
  `shadow-inner-card`; abierta, cabecera `bg-dash-count-bg` y el mismo borde. Reemplaza el `line-row` de #242.

### Clinical Mode: cards de los exámenes parejas y tooltips como red.dev ([#241](https://github.com/JulianGerardi/red-dental-studio/pull/241))
- Card de Dental assessment, Periodontal, Extraoral e Intraoral con `TARJETA_PANEL` (sin `border`); el `.chart` de la
  librería como tarjeta interna en `odontogram-theme.css`. Extraoral e Intraoral centran el gráfico.
- Sin tooltip en Add Procedure, Add Condition, View Problem List (`conTexto`) y No finding. `BotoneraDientes`: tooltip
  con el texto de red.dev (`ayuda`) sólo en arcadas, cuadrantes, Mouth, Clear y flechas; se va `angosto`.
- Pills de Referrals / Medications / Conditions / Allergy con radio de 8 px (`rounded-lg`) y su desplegable de 560 px
  (`ClinicalPopover` suma `anchoMinimo`, por defecto 360), como en el Patient Dashboard.

### Selector de locación y salas: hover parejo y borde gris ([#242](https://github.com/JulianGerardi/red-dental-studio/pull/242))
- `LocationSelector` › `Fila`: sin el borde izquierdo transparente de 3 px; padding parejo, avatar y estrella centrados,
  estrella con hover blanco.
- `OperatoryCard`: abierta o en hover, borde y línea del día en `border-line-row` (antes, el color del estado).

### Clinical Mode: Periodontal del alto de Dental assessment ([#240](https://github.com/JulianGerardi/red-dental-studio/pull/240))
- `ExamLayout` suma `findingsAlAlto`: Findings hasta el final del examen con scroll adentro. Lo usan Dental assessment y
  Periodontal; los demás exámenes no cambian.
- `dental/altoExamen.ts` (nuevo): Dental assessment guarda su alto y `PeriodontalExam` corta la grilla del perio a esa
  medida, con scroll interno. En `odontogram-theme.css` se sacan los `min-height` de la librería en Periodontal.

### Seleccionado, contadores y cards con barra: un solo criterio ([#239](https://github.com/JulianGerardi/red-dental-studio/pull/239))
- **Seleccionado:** `SELECCIONADO` (controles: azul pleno, texto blanco) y `TARJETA_SELECCIONADA` (cards y filas:
  `dash-count-bg` + stroke gris, como Find patient) en `lib/estilos`. No dibujar selección a mano.
- **Contadores:** `Globo` es punto y número azul (*Appointments · 9*); sin `size`; `aviso` = globo rojo, sólo la campana.
  `ui/tabs` y `ui/list-group` lo usan (el nombre accesible de la pestaña sigue siendo "All (8)").
- **`TARJETA_CON_BARRA`**: la única card con barra de color (calendario, hallazgos, consentimientos, Treatment panel…).
- **`ui/ficha-turno`** (`FICHA_TURNO`, `FichaCabecera`, `FichaFila`): el detalle de Scheduling y la ficha rápida del
  Dashboard son la misma card, con la barra del estado al costado. Se van `FilaDato` (PatientDetailsPopover) y `Fila`
  (AppointmentDetailsDrawer). `Pill` acepta `style`.
- Hovers de cards en gris (drawers de Clinical Mode, salas); ícono de notificaciones en cuadrado celeste; aire entre
  etapas de la Waiting room; rótulos de Pending task con el contador azul. Reglas en `figma/README.md` (2026-11-28).

### Clinical Mode: Findings del mismo alto en todos los exámenes ([#238](https://github.com/JulianGerardi/red-dental-studio/pull/238))
- `ExamLayout`: la lista de Findings vuelve a `lg:max-h-[70vh]` con scroll y el panel va con `lg:self-start` (sin blanco
  abajo). 8 findings de ejemplo más en `INITIAL_FINDINGS`.
- El chart de Periodontal vuelve a su scroll interno (se saca la regla `data-vista='perio'` de `odontogram-theme.css`).

### Clinical Mode: Dental assessment y Periodontal como red.dev ([#237](https://github.com/JulianGerardi/red-dental-studio/pull/237))
- **Acciones de los exámenes** (`ExamLayout`): Add Procedure, Add Condition y View Problem List con texto visible
  (`ui/button` secondary md) y fijas arriba al scrollear. `ProblemListFlotante` suma `conTexto`.
- **Selected area desde el chart** (`dental/seleccionChart.ts`): piezas, cuadrante, arcada o Mouth. Ya no hay área fija.
- **New Condition** nuevo (`dental/NewConditionDrawer.tsx`, lista por examen en `dental/condiciones.ts`), con
  Applies / Does not apply por pieza; New Procedure valida igual y muestra el Validation warning si el área no coincide.
- **Periodontal** (`PeriodontalExam.tsx`): selector de exámenes, New exam como borrador con Cancel / Save measures,
  Summary, Maxilar / Mandibular y los colores de red.dev. Cada examen guarda su sondaje (`dental/examenesPerio.ts`).
- `BotoneraDientes` como red.dev (sin "All", con Mouth y Clear); `OdontogramEmbed` suma `vista` y `arcadaPerio`.
- **react-advanced-odontogram 2.9.0** (CSS regenerado con `npm run odontogram:css`). `PeriodontalTabs` se adapta: expande
  `repeat()` y retoma la grilla cuando la librería la rearma.
- Problem List: 8 findings activos más (paginador). Findings del examen llenan el alto del panel.

### Clinical Mode: lienzo de los charts en blanco y botonera pareja ([#236](https://github.com/JulianGerardi/red-dental-studio/pull/236))
- Fondo de los charts (Overview, Dental assessment, Intra/Extra oral) en blanco con `lib/estilos` › `LIENZO_CHART`,
  con tokens; reemplaza los `style` con hex.
- Switch y pestañas de la botonera del mismo tamaño: 32 px, radio 8 y letra de 12 px. Las pestañas usan
  `buttonClasses` (secondary md, primary la activa) y se reparten el ancho en desktop.

### Globos y hovers: un solo criterio en toda la app ([#235](https://github.com/JulianGerardi/red-dental-studio/pull/235))
- **Hover neutro único:** `hover:bg-surface-muted` (presionado `bg-line`). El celeste es sólo estado; `ui/dropdown-menu`
  y los combobox resaltan en gris. Dejar de usar `surface-subtle`, `black/5`, `info-bg` y `accent` como hover.
- **`ui/globo`** es el único contador (md 20 px, sm 16 px, 99+, `valor` para "7/9"): campana, Filter, Columns, paneles,
  FilaDetalle y PermissionsPicker. **Se borró `ui/count`**; `Globo` ya no está en `dashboard/primitives`.
- Campana y Notifications con la misma fila (punto, ícono en círculo, negrita sin leer, sin fondo celeste).
- `ui/switch` pasa a 36×20 azul/gris y es el único switch; radios con `ui/radio-mark` (nuevo); pills con `ui/pill`
  (`tone` opcional). Primarios a mano pasados a `ui/button`. Regla en `figma/README.md` (2026-11-28).

### Clinical Mode: Overview dentro del switch de la botonera ([#234](https://github.com/JulianGerardi/red-dental-studio/pull/234))
- El switch pasa a `Overview · Exams · Records` (`ui/tabs`) y sale el botón de Overview de la barra.
- `ClinicalToolbar` recibe `enOverview` y `onOverview`; `ClinicalTopBar` ya no. La barra entra en una fila desde 1320px.

### Patient Summary: Exams, Ref, Lab y Prescription alineados ([#233](https://github.com/JulianGerardi/red-dental-studio/pull/233))
- Las cuatro columnas de tilde y cruz miden lo mismo (72 px) y van centradas: el ícono de *Prescription* ya no queda
  corrido ni deja un hueco antes de *Actions*. *Date*, *Provider* y *Procedures* ceden lo que suman, así la tabla no crece.

### Clinical Mode: header y botonera en una card ([#232](https://github.com/JulianGerardi/red-dental-studio/pull/232))
- Barra y botonera en una sola card. Barra: *Exit Clinical Mode* siempre con texto, Overview, el paciente con sus
  constantes (Patient / Age / Sex / Height / Weight), contadores con nombre y `Globo`, CC/TR y el botón del encuentro.
- El botón del encuentro sale de `lib/encuentro` › `BOTON_ENCUENTRO`, compartido con `PatientSidePanel`; CC usa el
  mismo verde (`bg-green`). `ClinicalTopBar` recibe `paciente` (el "Julio Perez" del Figma era el profesional).
- El desplegable "Exams" pasa a un switch Exams / Records con `ui/tabs` (`role=tab`); las pestañas no cambian.
- `ClinicalPopover` (también en el Patient Dashboard): fondo de menú, filas con hover gris, `Pill` y botones estándar.
- Una fila desde 1440px; más angosto, los contadores bajan a su línea. Detalle en `modulos/clinical-mode.md`.

### Lab order y Prescription: lo que faltaba para coincidir con red.dev (CON-2214, CON-2212) ([#226](https://github.com/JulianGerardi/red-dental-studio/pull/226))
- **Teeth & surface** arranca en *Permanent* con el dibujo a la vista, sin *Initialize…*; la lista de temporarios se
  llama *Pediatric*. **Prescription** muestra la pestaña *Medication 1* desde la primera medicación.
- **El estado es *Cancelled*** (`DESTINO`, `TONO_ESTADO`, los estados de `RegistrosPanel` y los datos), como red.dev y
  Scheduling; los textos de preguntas y avisos no cambian. Lo que queda distinto de red.dev a propósito, en
  `modulos/clinical-mode.md` (2026-11-28, segunda pasada).

### Clinical Mode: a la ficha se entra sólo desde el ⋮ (Patient Summary, Lab order, Prescription y Referral) ([#230](https://github.com/JulianGerardi/red-dental-studio/pull/230))
- **Sin clic en la fila** en las cuatro tablas (`RegistrosPanel` y `PatientSummaryPanel` pierden `onRowClick`).
- **Lab order, Prescription y Referral:** *Edit* en Pending; fuera de Pending, *View* (sólo lectura) y *Edit* apagado.
- **Patient Summary:** el ojo pasa a un ⋮ con *View clinical note*.
- Regla y porqué en `modulos/clinical-mode.md` (octava vuelta).

### Patient Summary: varios procedimientos con "+N" y la lista ([#230](https://github.com/JulianGerardi/red-dental-studio/pull/230))
- *Procedures*: con uno, el código como texto; con varios, el primero y "+N" (texto azul), que abre *Procedures (N)* con
  `ui/popover`: código, nombre y zona · estado de cada uno, sin abrir la nota. Escenarios de 1, 2, 3 y 6 en
  `data/historial`. Detalle en `modulos/clinical-mode.md` (séptima vuelta).

### Lab order, Prescription y Referral: el paginador de todas las tablas (CON-2212, CON-2214, CON-2321) ([#231](https://github.com/JulianGerardi/red-dental-studio/pull/231))
- El paginador sólo aparece con más de una página y estas tablas tenían 9, 7 y 7 registros. Se suman registros viejos
  de ejemplo, todos cerrados, hasta las cantidades del paciente en red.dev (15, 20 y 14): se ve `‹ 1 2 ›`.
- Sólo datos (`clinical/registros.ts` › `SEMILLA`); la regla del paginador no cambia. Pending Task y los filtros, igual.

### Patient Summary: Procedures como texto, igual que Provider ([#229](https://github.com/JulianGerardi/red-dental-studio/pull/229))
- La columna *Procedures* deja el chip y el "+N" (`ChipMas`) y pasa a texto: los códigos separados por coma, con "…" si
  no entran y el detalle de cada uno en el `title`. Detalle en `modulos/clinical-mode.md` (sexta vuelta).

### Patient Summary: casi todas las notas sin firmar, como red.dev (CON-2727, CON-2730) ([#228](https://github.com/JulianGerardi/red-dental-studio/pull/228))
- Los datos de ejemplo (`data/historial` › `control`) pasan a Fulfilled **sin firmar**: como en red.dev, casi todas las
  notas ofrecen *Sign clinical note* y sólo dos firmadas muestran *Add addendum*. La regla no cambia.
- Tabla de lo que hace red.dev en cada caso, en `modulos/clinical-mode.md` (quinta vuelta).

### Prescription y Referral: Delete en el ⋮ y el documento siempre en la ficha, como red.dev (CON-2212, CON-2214, CON-2321) ([#227](https://github.com/JulianGerardi/red-dental-studio/pull/227))
- **Delete en el ⋮** en Prescription y Referral, como Lab order; sale la columna del tacho de la tabla
  (`RegistrosPanel` pierde `tachoEnFila`).
- **El documento siempre en la ficha** de las tres (`FichaClinica` › `BotonDocumento`): prendido si existe; apagado con el
  motivo en un tooltip si todavía no. En New no va.
- **Como red.dev:** la ficha de Prescription habilita el documento en Active, Expired y Canceled; la tabla, sólo en Active
  (`DOCUMENTO_EN_FICHA`). Detalle en `modulos/clinical-mode.md` (2026-11-28, 2ª vuelta).

### Lab order, Prescription y Referral como red.dev: ⋮, Confirm en azul, sólo Filter, fichas y PDFs (CON-2214, CON-2212, CON-2321) ([#225](https://github.com/JulianGerardi/red-dental-studio/pull/225))
- **⋮ de las tablas:** *Options* con el orden y los íconos de red.dev; fuera de Pending, *Edit* apagado con su tooltip y,
  en un estado final, sólo ese Edit. Sale *View*: la fila abre la ficha (`ItemsTarea` / `MenuTarea` › `editarApagado`).
- **Preguntas:** todas con *Cancel* / *Confirm*, Confirm en azul (también Reject, Cancel, Delete). `PREGUNTAS` pierde
  `confirm` y `keep`; no usar `tone="danger"` en estas.
- **Tabla:** sólo *Filter* y *New*; salen buscador y filtro de fecha. Delete de Prescription y Referral es el tacho de la
  fila (`ICONO_TACHO`, sólo en Pending); en Lab order sigue en el ⋮.
- **Fichas:** New sin quién ni cuándo; Lab order con el vencimiento en el título; Prescription con switches
  (`primitives` › `Toggle`, suma `disabled`) y *New medication*; Referral con ASAP y Mandatory debajo de Procedures.
- **PDFs:** `Hoja.encabezado` reemplaza a `meta` y `resumen` (datos a la derecha como red.dev) en los 10; Lab order con
  Lab Order ID, arcadas de red.dev (`dentition` acepta `Mixed`), Special Instructions y Documents Uploaded; Prescription
  ID; Referral con sus secciones y el contacto del derivado (`ProveedorDerivacion` suma `email`, `telefono`,
  `direccion`). Anexos sólo con archivo (`has_file`); la firma va con la última sección. Regenerado `public/pdfs/`.
- Detalle y anomalías en `modulos/clinical-mode.md` y `modulos/pdfs.md` (2026-11-28).

### Patient Summary: la lista de encuentros, la nota que abre el ojo, firma, addendum y PDF (CON-2731, CON-2727, CON-2728, CON-2730) ([#223](https://github.com/JulianGerardi/red-dental-studio/pull/223))
- **Pestaña Patient summary de Clinical Mode** (antes *Planned*): `clinical/PatientSummaryPanel`, la tabla de encuentros de
  red.dev con `ui/data-table`: pills del encuentro (`TONO_ENCUENTRO`) y de la nota, tilde verde o cruz roja en Exams, Ref,
  Lab y Prescription, *Filter* (Status, Provider), la fecha por mes (`ui/date-nav`), casillas y *Download*.
- **El ojo** abre `clinical/PatientSummaryNote` sobre `ui/document-viewer`, sin salir de la pestaña (`?note=<id>`): al
  volver siguen la página, los filtros y lo elegido. Qué aviso y qué acción muestra según el encuentro y la nota está en
  la tabla de `modulos/clinical-mode.md` (*El ojo*).
- **La nota es la plantilla *Clinical note* de `src/pdfs`** completada con los eventos del encuentro (`lib/historial` ›
  `datosNota`, `hojaNota`): la misma hoja en el visor y en *View PDF* (`abrirHoja`). Los datos de ejemplo
  (`data/historial`) usan los nombres de variable de la plantilla.
- **La plantilla *Clinical note* (backend, `/pdfs/`) cambia al contenido de las notas de red.dev:** Exams con ROS, Vital
  Signs (tablas), Physical, Extraoral e Intraoral; Prescription y Lab Order en singular con su texto; sin hash. Variables
  nuevas y las que se van, en `modulos/pdfs.md` (2026-11-28). `public/pdfs/` regenerado (también las otras nueve plantillas, con el `.texto` de #220).
- **Como red.dev (recorrido del 2026-11-28):** *Add addendum* es un pop up con el texto y el login (`FirmarDialog` con
  `addendum`, *Save addendum*); la nota no lleva avisos arriba; un encuentro cancelado se abre con el error de red.dev
  y *Return*; *Sign clinical note* también en notas de otro provider; los signos vitales cuentan en *Exams*; *Download*
  apagado hasta elegir.
- **Nuevo en `ui/`:** `document-html` (`DocumentHtml`), la hoja HTML de una plantilla dentro del visor.
- **Reglas:** la nota se firma con el encuentro Completed o Fulfilled; firmar pasa Completed a Fulfilled; *Add addendum*
  en toda nota firmada; una nota ajena sin permiso no se abre ni se elige.
- **Download:** el archivo lo genera el backend con la plantilla; el prototipo abre las notas elegidas juntas en una
  pestaña, una por página (`hojasJuntas`).
- **Reuso:** `pages/ClinicalNote` exporta `FirmarDialog`, que suma la variante `addendum`. El encuentro de hoy entra a la lista con *Start encounter*
  (`cerrarEncuentroHoy` desde `ClinicalTopBar`).
- **Dejar de usar:** `PatientSummaryPanel` de `clinical/panels.tsx` y `TREATMENT_HISTORY` de `data/mock` (borrados).
- No se pudo entrar a red.dev (pide login): lo que falta confirmar está en *A validar* del `.md`.

### Pending Task sin encuentro, Waiting room alineada y arreglos del recorrido de Lab order, Prescription y Referral (CON-2641, CON-2643, CON-2214, CON-2212, CON-2321) ([#220](https://github.com/JulianGerardi/red-dental-studio/pull/220))
- **El ⋮ de cada tarea funciona siempre**, en el Dashboard y en el Patient Dashboard, igual que en Clinical Mode desde
  #219. Se van el estado apagado y el tooltip *…there is no open encounter for the selected patient*.
- **Para el dev:** `ItemsTarea` y `MenuTarea` pierden `abierto`; `TaskRow` y `PendingTaskList`, `encuentroAbierto`; sale
  `SIN_ENCUENTRO`. Es distinto de red.dev, que apaga esas opciones sin encuentro: si el backend mantiene la regla, hay
  que mostrar su error. Detalle en `design-reference/figma/modulos/dashboard.md` (2026-11-27).
- **Waiting room alineada con Appointments** (Dashboard): el rótulo de cada etapa sigue aparte pero más chico y del alto
  de la separación entre cards (`WaitingRoomList`), que pasa a 16 px en las dos columnas (`ListGroup amplio`). Todas las
  filas miden lo mismo (`AppointmentRow` reserva el alto del botón) y se ven seis cards en cada columna (`TOPE.espera`
  5 → 6). Ya no queda hueco antes de "Show N more".
- **Pending task en el celular** (Dashboard): las pestañas scrollean dentro de la card; antes *Referrals* quedaba cortada y sin alcance.
- **Arreglos del recorrido de QA de Lab order, Prescription y Referral** (CON-2214, CON-2212, CON-2321): *Request* /
  *Activate* desde la ficha guardan antes los cambios pendientes (y validan); el documento de un registro nuevo sale a
  nombre del paciente correcto y con los procedimientos vinculados (`.texto` de `pdfs/marco` conserva saltos de línea);
  lo creado con New entra a Pending task del paciente (`registros.creadosDe`); los errores se van al corregir el campo.
  Activate con la medicación ya activa sigue después de *Reuse*; New provider valida mail, ZIP y teléfono y sus datos
  llegan al PDF (`ProveedorDerivacion` suma `telefono`, `email`, `direccion`). Detalle en `modulos/clinical-mode.md`
  (2026-11-28).

### Contadores: todos con el globo azul de la campana ([#224](https://github.com/JulianGerardi/red-dental-studio/pull/224))
- **Un solo contador, `Globo`** (`components/dashboard/primitives`): círculo azul con número blanco, el de la campana.
  Lo usan *Appointments*, *Waiting room*, *Rooms* y cada sala (Dashboard), *Today appointments* y *Recent patients*
  (Patients) y las cuatro cards clínicas de la ficha.
- **Props:** `n` y `texto: [singular, plural]` (tooltip y lector: "9 appointments to check in"); `invertido` sobre fondo
  azul (card clínica abierta); `sinTooltip` dentro de un botón. En cero no se muestra; arriba de 99, "99+".
- `OperatoryCard` deja su `<span>` propio y `PatientDetail` deja `ui/count`, que queda sólo en `FilaDetalle` y
  `PermissionsPicker`.
- Los títulos de los paneles cambian de nombre accesible (`Appointments 9 appointments to check in`): los e2e ya lo leen.
- Decisión y fuentes en `modulos/dashboard.md` (2026-11-28).

## 2026-11-27

### Fee schedules: el aviso de la fecha va al lado del campo ([#222](https://github.com/JulianGerardi/red-dental-studio/pull/222))
- **Available from:** el aviso de qué pasa con la fecha (*Starts today* / *Starts on …*, `ui/alert`) va en la columna de al
  lado, a la altura del campo; en celular, debajo. El error de fecha pasada queda debajo del campo.
- **Versión Scheduled:** ese aviso sólo aparece si se cambia la fecha (sin cambios repetía el de arriba), y dice *as soon as
  you save* en vez de *publish*.
- *Create new version* sigue en el aviso de la versión activa (`action` de `ui/alert`) y suma el ícono `Plus`.

### End Encounter: sin rótulo y Edit / historial dentro del mismo drawer (CON-4157, CON-4156) ([#221](https://github.com/JulianGerardi/red-dental-studio/pull/221))
- **`EndEncounterDrawer`** es un solo `Drawer` con tres vistas: la lista, *Edit procedure* y *Execution history*. Edit y
  el historial reemplazan el contenido (título, pestañas, contenido y pie) en vez de abrir otro drawer encima. *Cancel* /
  *Save* / *Back*, la X y Escape vuelven a la lista; el foco queda en el ⋮ de la fila.
- Sale el rótulo *Appointment procedures · N*. `ui/list-group` sin `title` toma `label` como nombre accesible.
- **Edit es el Edit procedure de las tablas**: `EditProcedureDrawer` expone `useEdicionProcedimiento(props)`, que
  devuelve `title`, `tabs`, `footer` y `children` para mostrarlo dentro de un `Drawer` ya abierto. El estimado va
  bloqueado: el procedimiento del turno está en un caso aceptado (CON-2529).
- `HistorialEjecucion` (contenido) reemplaza a `ExecutionHistoryDrawer`. `lib/ejecucion`: `guardarEdicionCita` reemplaza a
  `guardarNotaCita`; `ProcedimientoCita` suma `fecha`, `proveedor`, `vinculados`, `diagnosticos` y `estimado`.
- **Dejar de usar** `DialogoEditar` (sólo la nota): ya no se usa en la app, queda en `accionesProcedimiento` y su story.
- Decisiones, alternativas descartadas y pendientes en `modulos/clinical-mode.md` (2026-11-27).

### Lab order, Prescription y Referral: Teeth & surface de red.dev, datos en el título, sin encuentro y PDF nuevo (CON-2214, CON-2212, CON-2321) ([#219](https://github.com/JulianGerardi/red-dental-studio/pull/219))
- **Teeth & surface (Lab order):** `clinical/dental/ArcadaAnatomica` dibuja las arcadas de red.dev (`arcadasRed.ts`, SVG
  generado; cada diente es un botón) y `RuedaSuperficies` usa sus cinco formas. Reemplaza a `DentalArch`, que se borra.
- **Título de la ficha** (`EncabezadoFicha` suma `datos` y `campo`): quién lo hizo y cuándo, junto al PDF y el ⋮; en
  Prescription, también *Expiration date\**. Salen de *General information*.
- **Sin encuentro:** en estas tres pestañas New, editar una Pending y las acciones del ⋮ ya no piden encuentro abierto
  (`RegistrosPanel` y las fichas pierden `encuentroAbierto` / `abierto`; `AvisosFicha` también). Pending Task del
  Dashboard y del Patient Dashboard sigue como estaba (CON-2643).
- **Fichas apiladas:** una card debajo de la otra en las tres. Prescription sin *Summary*; salen `COLUMNAS_FICHA`,
  `DatoFicha`, `TextArea.crecer` y `Card.bodyClassName`.
- **Documento:** Lab order, Prescription y Referral abren la plantilla de `src/pdfs` completada con lo cargado
  (`hojaDeRegistro`, `abrirHoja`); la Clinical note sigue con el PDF de la tarea. Botón de PDF en la fila de las tablas.
- **Tablas:** el filtro de fecha es `ui/date-nav` (el bloque del Dashboard), por mes: `DateNav` admite `value: null` con
  `vacio`, `onClear` y `label`. Referral suma *Expiration date*. El "+N" de Medication es `ui/chip` › `ChipMas` (el de
  Working hours) y despliega el resto.
- **Fechas de las fichas:** `DatePicker` sin `min` / `max`; el vencimiento pasado o a más de seis meses se avisa al
  guardar. `ui/date-filter` pierde `emptyLabel`.
- **Corregido:** *New* después de entrar por una tarea de Pending Task pisaba el registro de esa tarea.
- Supuestos (una Referral nueva vence a los 30 días) y pendientes, en `modulos/clinical-mode.md` (4ª a 6ª vuelta).

### Un solo formato para el tacho: `ICONO_TACHO` y `BOTON_BORRAR` ([#218](https://github.com/JulianGerardi/red-dental-studio/pull/218))
- **`lib/estilos.ts`** suma las dos constantes y todo tacho usa una (regla en `design-reference/figma/README.md`):
  - `ICONO_TACHO`: sólo ícono, para una fila o un ítem. Botón de 28 px, `Trash2` de 16, rojo en reposo y fondo rojo claro
    (`dash-bad-bg`) al pasar el mouse. Reemplaza a `cn(ICONO_SUELTO, 'text-dash-bad-fg')` y a los armados a mano.
  - `BOTON_BORRAR`: va en el `className` de un `ui/button` `secondary` o `ghost` con texto (*Remove*, *Discard draft*,
    *Delete* del turno).
- Antes unos tachos tenían fondo gris al pasar el mouse, otros rojo y otros ninguno, con íconos de 14 o 16 px. Sólo cambia
  el aspecto: mismos botones, `aria-label` y acciones. En un ⋮ sigue `DropdownMenuItem variant="destructive"`.

### Tachos en rojo en toda la app, aviso de fecha de Fee schedules y pill en los menús ([#217](https://github.com/JulianGerardi/red-dental-studio/pull/217))
- **Regla** (`design-reference/figma/README.md`): todo `Trash2` que borra o quita algo va en `text-dash-bad-fg`, también en
  reposo. En una fila, sólo ícono con `cn(ICONO_SUELTO, 'text-dash-bad-fg')`; en un ⋮, `variant="destructive"`; un botón
  con texto, `text-dash-bad-fg hover:text-dash-bad-fg`.
- **Pasaron de gris a rojo:** Location (Rooms, Exceptions, Working hours, New exception), Employees (credenciales y Roles &
  location), Clinical Mode (procedimientos de la ficha, radiografías, credenciales) y el popover clínico del paciente. Sólo
  cambia el color: mismos botones y acciones.
- **Bug: una pill adentro de un ítem de menú se ponía gris al pasarle el mouse** (el ítem con foco le pone su color de
  texto a todo lo que tiene adentro). `ui/pill` lleva `data-slot="pill"` y `ui/dropdown-menu` la deja afuera de esa regla
  (`focus:**:not-data-[slot=pill]:…`), en los cuatro tipos de ítem. Se veía en el selector *Version* de Fee schedules.
- **Fee schedules › Available from:** lo que pasa al publicar se muestra con `ui/alert` (*Starts today* en `success`,
  *Starts on …* en `info`) en vez de una caja propia con una pill; la ayuda y el error usan `FieldHint` / `FieldError`.
### Prescription, Lab order y Referral: el flujo completo con las mismas piezas (CON-2212, CON-2214, CON-2321) ([#216](https://github.com/JulianGerardi/red-dental-studio/pull/216))
- **Un panel para las tres pestañas** (`clinical/RegistrosPanel`): tabla estándar con buscador, *Filter* (Status y Provider;
  Laboratory en Lab order) y rango de fechas como red.dev, y *New …*. La fila abre la ficha; el ⋮ trae *View*, *View PDF* y
  las acciones del estado.
- **Una ficha para New, Edit y sólo lectura** en cada una (`LabOrderDetail`, `PrescriptionDetail`, `ReferralDetail`, sobre
  `FichaClinica`): mismos avisos (`AvisosFicha`: *Read-only mode*, *Uncompleted fields*) y flecha de vuelta a la lista.
- **Máquina de estados única** (`MAQUINA` en `dashboard/tareas`), igual en Pending Task, tabla y ficha: Lab order Pending →
  Requested → Delivered / Delayed / Rejected; Prescription Pending → Active → Expired; Referral Pending → Requested →
  Completed / Rejected; Cancel mientras esté abierta, Edit y Delete sólo en Pending. Toda acción pregunta antes
  (`PREGUNTAS`, textos de red.dev). Acciones nuevas: `Deliver`, `Delay`, `Expire`. Sale el *Undo* de Request / Activate.
- **Reemplaza la Prescription de #214:** se borran `clinical/PrescriptionPanel`, `clinical/PrescriptionForm` y
  `data/prescripciones.ts`; no usarlos. Queda `PrescriptionDetail` + `data/recetas.ts`, con lo de #214: *Reuse existing
  medication* (CON-2846), *Expire*, validaciones y filtros. `aplicarAccion` ya no acepta `{ sinAviso }`.
- **Datos:** `clinical/registros.ts` guarda los tres tipos (la tarea + su contenido); lo creado o editado se ve en la tabla,
  la ficha, Pending Task y el PDF (`documentoRegistro`). Hay un import circular a propósito con `dashboard/tareas` (sólo
  se llaman dentro de funciones).
- **Lab order:** *New lab order*, Deliver / Delay / Reject, contador de 500, y vincular un procedimiento con diente lo marca
  en *Teeth & surface* (CON-2215). **Referral:** la lista y *New referral* (CON-2609, CON-2322).
- Pendientes (CON-2337 al activar, findings de CON-2398, firma de CON-2221) y anomalías en `modulos/clinical-mode.md`
  (2026-11-27, 2ª y 3ª vuelta). Piezas nuevas en `exentos.json`; la story de `LabOrderPanel` se rehace al documentar.

### Fee schedules: tachos de fila y métricas de Compare fees como el resto de la app ([#215](https://github.com/JulianGerardi/red-dental-studio/pull/215))
- **Tacho de una fila:** sólo ícono, en rojo (`ICONO_SUELTO` + `text-dash-bad-fg`, `Trash2` de 16 px), con el nombre en el
  `aria-label`. Así queda *Remove* en `finance/AssignmentsTab`, como los rangos, las excepciones y la Payment table. No usar
  un botón con texto para quitar una fila. *Discard draft* (acción del pie) sigue con texto, en rojo.
- **Compare fees:** el resumen (*Higher, Lower, Same, Missing a fee*) usa `ui/stat-card` con `interna`, la card de métricas
  de Billing, el Ledger y Edit Account; cada una con su ⓘ. Se van las cajas grises propias.

### Prescription en Clinical Mode: la lista y New / Edit prescription (CON-2230, CON-2354, CON-2355, CON-2356, CON-2846) ([#214](https://github.com/JulianGerardi/red-dental-studio/pull/214))
- **Pestaña Prescription** (antes *Planned*): `clinical/PrescriptionPanel.tsx`. Tabla estándar como Lab order, con
  *Search prescriptions*, Filter (Status y Provider) y filtro por fecha de vencimiento. La fila abre la ficha.
- **⋮ según el estado:** Pending → Edit, Activate, Cancel, Delete; Active → View, Download PDF, Expire, Cancel; Expired y
  Canceled → View. Activate, Cancel, Expire y Delete preguntan antes, con los textos de red.dev.
- **Ficha** (`clinical/PrescriptionForm.tsx`), en dos columnas como Lab order y Referral (`COLUMNAS_FICHA`): *Medications*
  (una pestaña por medicación con el nombre de la droga, *New medication*, *Remove …*) y *Details* (Expiration date,
  Additional instructions). Sólo se edita en Pending.
- **Reglas:** obligatorios por campo y el aviso *Uncompleted fields…*; Expiration date de mañana a 6 meses; al guardar,
  si una medicación con *Update patient medications* ya está activa en el paciente, pregunta *Reuse existing medication*
  (CON-2846). La indicación (*Take 1 capsule orally three times daily for 7 days*) se arma sola (`indicacionesDeUso`).
- **Para el dev:** los catálogos (`data/prescripciones.ts`) son los de red.dev, no los de CON-2230. `ui/date-picker`
  suma `min`, `max`, `disabled` y `label`; `ui/date-filter`, `emptyLabel`; `aplicarAccion` (Pending Task) acepta
  `{ sinAviso }`. *Complete this task* de una Prescription abre su ficha (`?tab=Prescription&task=`). Diferencias con
  red.dev y supuestos, en `clinical-mode.md` (2026-11-27). Storybook sin tocar.

### Fee schedules: versiones Draft, Scheduled, Active y Expired, y pestaña Assignments (CON-1151, CON-1369, CON-1375, CON-495, CON-496, CON-497, CON-1276, CON-1108) ([#213](https://github.com/JulianGerardi/red-dental-studio/pull/213))
- **Flujo de versiones** (guía funcional y prototipo de Julián): la versión Active, las Expired y un fee schedule archivado
  son de sólo lectura. *Create new version* pasa a editar; *Save draft* guarda el borrador sin fecha (`Arancel.borrador`,
  uno por fee schedule); *Publish…* pide *Available from* (hoy o después), muestra el resumen y crea la versión: Active si
  empieza hoy, Scheduled si no. Una Scheduled se edita en el lugar (*Save changes*), sin versión nueva.
- **Datos (`data/finanzas.ts`):** `versionActiva`, `versionProgramada` y `estadoVersion`; `versionVigente` ya no asume que
  hay versiones (un fee schedule guardado sólo como borrador tiene `versiones: []` y queda `Inactive`). Backend: el estado
  de una versión sale de su fecha; el borrador es aparte y no tiene fecha.
- **Lista:** el filtro es de una opción (*Active and inactive* al entrar; los archivados sólo con el filtro, CON-497). El ⋮:
  *Deactivate / Activate*, *Archive*, *Restore* (`useAccionesArancel`). Con asociaciones, Deactivate y Archive muestran el
  error de CON-496 en un toast y no hacen nada; Restore deja Active (CON-1108).
- **Pestaña Assignments** (`finance/AssignmentsTab`): Locations, Insurance plans, Providers y Patients con *Remove*.
  Reemplaza a *View assignments*; `AssignmentsDrawer` y `AssignmentsCount` quedan sin uso.
- **`ui/alert`** suma `action` (un botón a la derecha) y el tono `neutral`. **`PieEditor`** suma `etiquetaGuardar` y
  `secundario`.
- Se van de esta pantalla el switch *Save in draft state*, el lápiz *Rename* y el banner *Uncompleted fields* (la validación
  es un toast más cada campo en rojo). Detalle y lo que quedó fuera del prototipo: `settings-billing.md` (2026-11-27).

### Mails: Employee, Rescheduled (booked) y Subscription canceled como en el Figma ([#212](https://github.com/JulianGerardi/red-dental-studio/pull/212))
- **Employee account ready:** "…access {{practice_name}}’s Confidentally workspace and use the features included in your role."
- **Rescheduled (booked):** título "Appointment scheduled" y primera línea "…has been canceled.", como el Figma.
- **Subscription canceled:** suma el aviso de solo lectura debajo de *Subscription details*.
- Los tres pasan de *Proposal* a *From the Figma*. Sin variables nuevas; `public/emails/` regenerado.

### Breadcrumb y título van de la mano ([#211](https://github.com/JulianGerardi/red-dental-studio/pull/211))
- **Regla:** en toda pantalla con breadcrumb, el H1 dice lo mismo que el último tramo. Sección = nombre del menú; ítem =
  su nombre, sin verbo (*Edit …* sólo en Edit patient); lo que no existe todavía, *New …*. Las pestañas no cambian el
  título. Detalle en `design-reference/figma/README.md` (*Regla: breadcrumb y título van de la mano*).
- **Títulos que cambian:** Consents, Ledger, Preferences, Account; en la ficha, el nombre de la locación, del empleado
  (con su pill de estado al lado; la card ya no repite nombre y estado), del carrier y del plan; en el paciente,
  Treatments, Documents, Insurance.
- **Lista y editor** (Consents, Fee schedules, Coverage tables): `EncabezadoEditor` recibe el nombre del ítem elegido en
  vez de *Edit template / Edit fee schedule / Edit coverage table*.
- **Para el dev:** `tests/breadcrumb-titulo.e2e.ts` falla si una pantalla con rastro no tiene el último tramo como H1. Al
  sumar una pantalla, sumala ahí. Sin historia de Jira.

### PDFs: nota clínica como red.dev, findings y diagnósticos, importes iguales y anexos (CON-2975, CON-3081, CON-2204, CON-2730) ([#210](https://github.com/JulianGerardi/red-dental-studio/pull/210))
- **Clinical note completa** (especificación de reconstrucción + las notas de red.dev): Vital Signs, Medical History,
  Exams, Treatment Plan con el Consent Summary, Operative Report, Workflows, órdenes, firma del provider con hash y
  adendas después de la firma. Lo que no pasó en la visita no sale.
- **Treatment plan, aceptación, rechazo y Referral:** findings y diagnósticos debajo de cada procedimiento. Importes
  iguales en treatment plan y aceptación (Fee / Insurance / Adjustment / Patient y el bloque Estimate).
- **Lab order** sin el UUID interno; **Prescription** sin ID. **Adjuntos del Referral** como anexos, uno por hoja.
- **Todos los PDF:** títulos en azul sin número y sin cajas.
- **Para el dev/backend:** en `src/pdfs/marco.ts`, bloques `importes`, `narrativas`, `subtitulo` y `libre`;
  `tabla.subtotal` reemplaza a `totales`; `Seccion.si`, `Hoja.aviso`, `Hoja.posdata`, `Hoja.anexos` y `Firma.hash`. Las
  secciones condicionales usan booleanos (`has_vitals`…); un PDF adjunto se agrega detrás de su hoja y *Page N of M* se
  cuenta después de unir. Detalle en `modulos/pdfs.md` (2026-11-27).

### Lab order y Referral: dos columnas, mismo procedimiento y lo de los videos de red.dev (CON-2214, CON-2321, CON-2584) ([#209](https://github.com/JulianGerardi/red-dental-studio/pull/209))
- **Layout:** *General information* a la izquierda (Lab order con *Teeth & surface* adentro) y *Details* a la derecha, con
  el texto libre a todo el alto (`COLUMNAS_FICHA`, `TextArea.crecer`, `Card.bodyClassName`). En celular, una columna.
- **Procedimiento único** en las dos fichas (`ProcedimientoResumen`, `ProcedimientosVinculados`): caso o *Independent*,
  estado, código, diente / zona y fecha (CON-2584).
- **Lab order:** *Ordering provider* y *Order date* (CON-2215); dentición mixta con la lista de dientes elegidos; rueda de
  5 superficies (`dental/RuedaSuperficies`); *Toggle all* por diente; Request y Delete preguntan; Edit desde la tabla abre
  la ficha.
- **Referral:** *Request referral* con texto de red.dev; Requested suma *Complete* y *Reject* (`AccionTarea` `Finish` y
  `Reject`); sin Delete en la ficha; New provider con *Credentials* (`clinical/Credenciales`, compartido con New
  laboratory).
- Piezas nuevas en `exentos.json` hasta documentarlas. Detalle y anomalías en `modulos/clinical-mode.md`.

## 2026-11-26

### PDFs para el backend: plantillas de los 10 documentos y página aparte ([#208](https://github.com/JulianGerardi/red-dental-studio/pull/208))
- **Página aparte** https://juliangerardi.github.io/red-dental-studio/pdfs/ (como `/emails/`): cada documento con su link
  (`#lab-order`), datos de ejemplo o `{{variables}}`, firmado o sin firmar, el PDF de ejemplo y la plantilla para bajar.
  Como la app: Clinical note, Lab order y Procedure consent. **Propuestas, esperan ok:** Periodontal exam, Radiographic
  exam, Prescription, Referral, Treatment plan, Treatment acceptance consent e Informed refusal.
- **Para el backend:** `public/pdfs/` trae `<id>.html` (hoja A4 con `{{variables}}` y listas Mustache `{{#lista}}`,
  `{{^lista}}`; las `*_html` van sin escapar), `<id>.pdf` de ejemplo y `pdfs.json` (cuándo se genera, quién firma,
  variables, listas, datos de ejemplo). Hay que pasarlo a PDF con un motor que entienda `@page` (Chromium o WeasyPrint) e
  instalar Inter. Se regenera con `npm run pdfs:exportar` (`--check`, `--todos`). Fuente: `src/pdfs/`.
- **Para el dev:** `diagramaBoca` pasa a `lib/diagramaBoca.ts` (`documentoTarea` lo re-exporta). Vite suma la entrada
  `pdfs/index.html`. Detalle y anomalías en `modulos/pdfs.md`.
- **Figma:** página 📄 PDFs (4 flujos, 13 pantallas, `scripts/figma/flujos/pdfs.mjs`).

### Mails: descargar el mail en PDF ([#207](https://github.com/JulianGerardi/red-dental-studio/pull/207))
- **Vista previa** (`/emails/`): botón *Download PDF* al lado de *Download HTML*. Baja `<id>.pdf`, una página del tamaño
  del mail, tal como se ve (ancho, datos o variables y logo). Se arma en el navegador con `html-to-image` y `jspdf`
  (dependencia nueva, carga diferida).
- El PDF es imagen: el texto no se selecciona y los links no funcionan. No cambia nada de lo que se le entrega al backend.

### Settings: Overview, Roles en cards con una página por rol y atajos de Billing en un ⋮ (CON-3130, CON-3131, CON-4065) ([#206](https://github.com/JulianGerardi/red-dental-studio/pull/206))
- **Overview:** la portada de Settings se titula *Overview* y así se llama en el menú (`settings-nav.ts`; antes *General*).
  La ruta sigue siendo `/settings/general`.
- **Roles en cards:** `settings/RoleCard` (la card de la portada con pills, *n permissions · Updated* y ⋮) reemplaza a la
  `DataTable`. Los roles viven en `data/rolesStore` (`RolesProvider` en la ruta de Settings, `useRoles`).
- **Página de cada rol** (`SettingsRole`): `/settings/roles/:id`, `/settings/roles/new` y `/settings/roles/new?from=<id>`
  (Duplicate). Como la ficha de una Location: pestañas *General* / *Permissions*, cards y `FormFooter`; sin pasos. Los del
  sistema, en sólo lectura. Dejá de usar `RoleDrawer` (sin uso; se saca al documentar).
- **Billing en Overview:** los atajos pasan al ⋮ de la card (`SettingsSectionCard` › `atajos`), que queda igual a las demás.
- `RoleCard` queda en `exentos.json` hasta documentarla en Storybook.

### Settings › Billing: pestañas entre secciones, atajos desde Settings y breadcrumb coherente (CON-57) ([#205](https://github.com/JulianGerardi/red-dental-studio/pull/205))
- **Billing es una pantalla con pestañas**, como Ledger options: `finance/BillingHeader` (título *Billing*, la acción de la
  sección y *Fee schedules · Carriers · Coverage tables*) reemplaza al `SettingsPageHeader` de las tres listas. Las rutas no
  cambian: cada pestaña es la suya.
- **`ui/tabs` › `TabLinks`**: el look de `Tabs` con links y `aria-current`, para pestañas que cambian de pantalla (así las
  frena `useAvisoSalida`). Usá `Tabs` para vistas de un mismo bloque y `TabLinks` para pantallas hermanas.
- **`SettingsSectionCard`** suma `atajos`: links directos a las pantallas de la sección (Settings General los saca de los
  `children` de `settings-nav.ts`; hoy, Billing). Con atajos, la card deja de ser un `<a>` entero: el título estira su área.
- **Breadcrumb** (`pages/Settings.tsx`): las tres pestañas terminan en `Settings / Billing`, también con un ítem elegido;
  lo de adentro cuelga de *Billing* con link a la pestaña de origen (`Settings / Billing / Aetna Dental Plans / Acme Corp`).
  Se va el tramo de la sección.
- Pendiente del design system: `BillingHeader` y `TabLinks` están en `exentos.json` hasta documentarlos en Storybook.
### My account: switch de Dark mode ([#204](https://github.com/JulianGerardi/red-dental-studio/pull/204))
- El menú de la cuenta (`MenuCuenta`, Topbar) suma la fila **Dark mode**: sol o luna y el `ui/switch`. Atajo al tema de
  Preferences, sincronizado con `useTema` (`lib/tema.ts`).
- Toda la fila es el control (`role="menuitemcheckbox"`, `aria-checked`); el `Switch` es sólo el dibujo. No cierra el
  menú al tocarlo (`preventDefault` en `onSelect`).

### Preferences: modo oscuro y sin formato de fecha ([#203](https://github.com/JulianGerardi/red-dental-studio/pull/203))
- **Dark funciona** (Settings › Preferences): se aplica al elegir, con un fundido corto. `lib/tema.ts` guarda el tema en
  `localStorage` (`preferences:theme`) y pone la clase `dark` en `<html>`; con backend, guardarlo por usuario.
  Se va *Localization & regional* (formato de fecha).
- **Tokens oscuros** en `:root.dark` (`src/index.css`): mismos nombres, otro valor. Fondo `#121212`, texto `#E0E0E0`,
  azul `#357ABD` para rellenos; bordes en vez de sombras (se pisan por clase en `index.css`).
- **Usá `bg-surface`, no `bg-white`,** para cards, campos, menús y drawers (`bg-white` / `text-white`, sólo sobre azul).
  **Tooltips con `bg-tooltip`,** no `bg-ink`.
- Sigue claro en oscuro: el odontograma de Clinical Mode y las ilustraciones de Help / Under construction.

### Settings › Fee schedules con el diseño de Coverage tables (CON-57) ([#202](https://github.com/JulianGerardi/red-dental-studio/pull/202))
- **Una sola pantalla** para `/settings/finance/fee-schedule` y `…/:feeId/edit`: `SettingsFeeSchedules` arma lista y editor
  con `components/settings/ListaEditor` (dos cards, como Coverage tables). Se van la `DataTable` de la entrada y
  `SettingsFeeScheduleEdit`; sin elegido, el editor muestra *No fee schedule selected*.
- **Lista:** `ItemLista` con la pill del estado (`TONO_ARANCEL`) y *Default*. El ⋮: *View assignments*, *Compare fees*,
  *Inactive / Active*, *Archive / Restore*. `ItemLista` suma `estado` (pill que no sea Active / Inactive) y `acciones`
  (reemplaza Deactivate / Delete); `EncabezadoEditor` suma `estado` y `extra`.
- **Editor (`FeeScheduleEditor`):** es su propia card (`TARJETA_EDITOR`) con *Edit fee schedule* + estado; *Copy form* y
  *Bulk edit* encima de la tabla, a la derecha; pie `PieEditor` con *Cancel · Save* a la derecha. `MasterList` queda sin
  uso (sólo su story).

### Dashboard y Scheduling: la navegación de fecha se marca en azul en hoy ([#201](https://github.com/JulianGerardi/red-dental-studio/pull/201))
- **`ui/date-nav` (`DateNav`):** cuando se está viendo hoy, todo el bloque queda activo con el estado de un filtro
  aplicado (`ui/filter-menu`): borde y texto `dash-blue` sobre `info-bg`. Fuera de hoy, el bloque blanco de siempre.
  *Today* ya no se deshabilita: lleva `aria-pressed` y siempre vuelve a `hoy`.
- **Qué cuenta como hoy:** en Day, el mismo día; en Week y Month, si la semana o el mes que se ve incluye `hoy`.
- **Dashboard:** pasa `hoy={HOY_DEMO}` (antes comparaba con la fecha real y Today nunca quedaba en hoy). Scheduling
  sigue con `FECHA_ANCLA`. Si una pantalla nueva usa `DateNav` con datos de demo, pasale su `hoy`.

### Edit procedure: sin overrides del estimado y con un finding y un diagnóstico por defecto (CON-4211) ([#200](https://github.com/JulianGerardi/red-dental-studio/pull/200))
- `ProcedureEstimate` ya no lleva *Insurance estimate overrides*: se saca `override` de `EstimadoProcedimiento` y de
  `resolverEstimado` (`data/estimaciones.ts`). Backend: el estimado guarda sólo el modo (automático o a mano) y los montos.
- *Link findings* y *Link diagnosis* pierden la bajada; si el procedimiento no tiene vínculos, `EditProcedureDrawer` arranca
  con un finding (mismo diente o el primero) y su diagnóstico.

## 2026-11-25

### Clinical Mode: Edit finding / Edit procedure desde las tablas, Estimate y la card del plan (CON-4211, CON-2770) ([#199](https://github.com/JulianGerardi/red-dental-studio/pull/199))
- **El Edit del ⋮ abre los mismos drawers que el examen:** Problem List -> *Edit finding*; Procedures y las filas de
  Treatment Plan (casos y Unassigned) -> *Edit procedure*. Dejá de usar `DialogoEditar` (sólo la nota) ahí: queda sólo en
  `EndEncounterDrawer`. Las filas se pasan a `Finding` con `dental/registroComoFinding.ts` (`findingDeProblema`,
  `findingDeProcedimiento`, `cambiosDe…`); `EditFindingDrawer` suma las props `estado` y `bloqueoEstimado`.
- **Edit finding con un diente:** sólo General information, sin pestañas ni descriptores. Physical y ROS tampoco llevan
  la pestaña Descriptors. Títulos en minúscula inicial: "Edit finding" y "Edit procedure".
- **Edit procedure suma la pestaña Estimate** (`dental/ProcedureEstimate.tsx`): cálculo automático o a mano, y override
  por seguro (Primary / Secondary). Bloqueado fuera de Planning o sin permiso (como Estimate details). Modelo nuevo
  `EstimadoProcedimiento` y `resolverEstimado` en `data/estimaciones.ts`; `Finding.estimado` y `Procedimiento.estimado /
  vinculados / diagnosticos`. **Backend:** guardar el estimado por procedimiento con sus overrides (CON-4211, sin
  descripción en Jira). Pendiente: que Estimate details use los overrides guardados.
- **Card del plan del Overview** (`TreatmentPlanList` › `PlanCard`) con el diseño de la de Treatment Plan de la ficha del
  paciente. `Dato` cambia de caja gris a rótulo + valor con ícono azul. Mismos datos; el Total amount sigue abriendo
  Estimate details.
- Nuevo estado de finding *Referred* (`FindingStatus`, pill violeta).

### Lab order y Referral como Edit account; End Encounter más simple ([#198](https://github.com/JulianGerardi/red-dental-studio/pull/198))
- **Nuevo `clinical/FichaClinica`**: `EncabezadoFicha` (título de pantalla + estado + acciones) y `Adjuntos` (archivos
  PDF/JPG/PNG ≤10MB con lista). `LabOrderDetail` y `ReferralDetail` los usan, con cards apiladas (`settings` `Card`) y
  `FormFooter` abajo a la derecha, como Edit account. Usarlos en toda ficha nueva de Clinical Mode.
- **`settings/primitives` `Card`** suma `action` (control junto al título). Sin cambios para los usos actuales.
- **`EndEncounterDrawer`** (CON-4153): una sola línea de lo hecho por procedimiento (*Procedure completed* reemplaza a
  las fases), sin bajada debajo del título ni texto al pie.

### Locations: Rooms y Exceptions con columnas parejas ([#197](https://github.com/JulianGerardi/red-dental-studio/pull/197))
- `FILA_SALA` y `FILA_EXCEPCION` (`pages/settings/LocationDetail.tsx`): las columnas de datos se reparten el ancho por
  igual y las acciones van al final en 160 px, igual en encabezado y filas. En el celular no cambia nada.

### Mails: cabecera con degradé desde blanco, pie según quién escribe y textos nuevos del Figma ([#196](https://github.com/JulianGerardi/red-dental-studio/pull/196))
- **Cabecera** igual para Confidentally y la clínica: el degradé queda blanco hasta 280 px, así el logo (máx. 240 px) apoya
  siempre sobre blanco; en Outlook la cabecera es blanca. **Pie** según `remitente`: el de Confidentally (copyright,
  dirección, legales) y el de la clínica (nombre, `{{practice_address}}`, "Powered by Confidentally", mail y teléfono,
  legales). Sale el aviso legal largo.
- **Textos de los 16 mails** según el Figma 📧 Email: título, "Hello {{nombre}},", "Questions? Contact …" y "The … team".
  Booked, Confirmed y Canceled sin botón. Vuelve la **contraseña temporal** en Patient, Employee y Guardian invitation.
- **Para el backend, variables nuevas:** `patient_name`, `account_owner_name`, `employee_name`, `guardian_name`,
  `practice_address`, `previous_appointment_date`, `temporary_password`, `document_link`. **Dejan de usarse:** `*_first_name`,
  `set_password_link`, `link_expiration`, `support_contact`, `website_url`. Imágenes nuevas en `public/emails/`:
  `confidentally-mark.png` (pie) y `sample-practice-logo-<color>.png` (pruebas). El detalle va en `emails.json`.
- Bloque `saludo` pasa a `titulo`; `firma` lleva `equipo` en vez de `lineas`; `origen` es `'figma' | 'propuesta'`.
- **Vista previa** (`/emails/`): muestras de color del logo de ejemplo en los mails de la clínica.
- **Figma:** la página 📧 Email documenta la plantilla y los 16 mails (6 flujos, `scripts/figma/flujos/emails.mjs`); la
  ruta de cada pantalla capturada ahora incluye el hash.

### Settings: Roles y Preferences, y arreglos de Fee schedule, Account y Working hours ([#195](https://github.com/JulianGerardi/red-dental-studio/pull/195))
- **Roles** (`/settings/roles`) y **Preferences** (`/settings/preferences`) dejan de ser "Coming soon". Nuevos:
  `data/roles.ts` (permisos por categoría y roles), `settings/PermissionsPicker`, `settings/RoleDrawer`,
  `pages/settings/Roles.tsx`, `pages/settings/Preferences.tsx`. Lógica de CON-3130/3131/3132/3181/3229/3411/4065: roles del
  sistema en sólo lectura; con empleados activos no se desactiva ni se borra. Preferences guarda el formato de fecha en el
  navegador; usarlo en toda la app y el tema oscuro quedan pendientes.
- **Nuevo `lib/useAvisoSalida(sucio)`**: con cambios sin guardar frena los links de la app y la recarga, y pregunta *Are
  you sure you want to leave?*. Lo usa Edit Fee Schedule.
- **Edit Fee Schedule**: tabla con scroll interno, sin casillas (Bulk edit cambia todo; se va *Increase selected*), New fee
  como texto (`MoneyInput comoTexto`), vacío *No procedures available*, Filter de la lista sin selección al entrar.
  `etiquetaVersion`: una versión que no empezó es *Scheduled*.
- **Account**: Subscription history con `DataTable`; sin Cancel/Save en esa pestaña.
- **Working hours**: en *Set working hours* el rango se borra con el tacho; las franjas de la tabla siguen con la ✕.

### Referral: Complete this task abre el detalle ([#194](https://github.com/JulianGerardi/red-dental-studio/pull/194))
- **Nuevo `clinical/ReferralDetail`** (`ReferralDetail`, `ReferralPanel`): *Complete this task* de una Referral abre
  Clinical Mode en `?tab=Referral&task=<id>` con la derivación (CON-2321). Una card como el panel de Treatment plan,
  secciones sin caja, Cancel / Save al pie. Sólo se edita en Pending con encuentro abierto (CON-2323); Procedures sólo
  Planned; nota de 500; adjuntos PDF/JPG/PNG ≤10MB (CON-2322).
- **Nuevo `clinical/NewProviderDrawer`**: General, Address, Phone; el provider nuevo queda elegido (CON-2610).
- **`tareas.accionesDe`**: Referral tiene ⋮ (Pending → Request, Cancel, Delete; Requested → Cancel), también en las filas
  de Pending task. Request pregunta antes (CON-2394). Mock: `PROVEEDORES_DERIVACION`, `DERIVACION_TAREA`.

### End Encounter: procedimientos del turno con fases en orden ([#193](https://github.com/JulianGerardi/red-dental-studio/pull/193))
- **Nuevo `clinical/EndEncounterDrawer`** (CON-4153): *Complete encounter* de Clinical Mode abre el drawer con los
  procedimientos del turno antes de cerrar; sin procedimientos cierra directo. Acción por fila: *Start procedure*,
  *Complete phase N* o *Complete procedure*, siempre la siguiente fase sin registrar (CON-4154, CON-4155). ⋮ en tres
  secciones (CON-4156) y *View execution history* en drawer con la nota de cada encuentro (CON-4158).
- **Nuevo `lib/ejecucion.ts`** (estado y reglas: `accionPrincipal`, `faseDeCierre`, `esAnticipado`) y `data/ejecucion.ts`.
  `ClinicalNoteDialog` suma `onFirmar` (opcional).
- Para backend: completar antes de la última fase actualiza a `FINISHED` la fila de la fase de hoy (no crea otra) y no
  registra fases futuras.

### Lab Order: rediseño del detalle, New Laboratory y la tabla alineada ([#192](https://github.com/JulianGerardi/red-dental-studio/pull/192))
- **`LabOrderDetail`** con otro layout y mismo contenido que red.dev: cabecera *LAB ORDER* + estado, PDF y ⋮; la fecha
  va con ASAP; *Teeth & surface* en su card; *Details* a la derecha; Cancel / Save fijos abajo. Sin íconos decorativos.
  Editable sólo con encuentro abierto **y** la orden en Pending (CON-2218).
- Procedimientos (CON-3904): `SearchPicker` + `FilterMenu`, sólo los elegibles; `ui/search-picker` suma `disabled`.
- **Nuevos `clinical/NewLaboratoryDrawer`** (CON-2285, pasos General · Contact · Address · Credentials) y
  **`clinical/dental/DentalArch`** (arcadas en U con botones). `PROCEDIMIENTOS_ORDEN` en `data/clinical-mode.ts`.
- **`LabOrderPanel`** como las tablas generales: sin card, `SettingsSearch` (*Search lab orders* + Search), botones md,
  *Last update* / *Created date*.

### Billing: el tipo de actividad en pestañas, como red.dev ([#191](https://github.com/JulianGerardi/red-dental-studio/pull/191))
- *Recent billing activity* deja el `FilterMenu`: **All / Payments / Adjustments / Today** van en `ui/tabs` (sm), en la
  fila del título y a la izquierda de *Columns*. Con un paciente, *Patient view / Guarantor view* va en el mismo lugar.
- Los controles pasan de `DataTable` (`toolbarStart` / `actions`) al `controls` del `Panel`. `ActividadReciente` ya no
  recibe `todas`. Accounts sigue con su Filter.

### PDF de la Lab Order con los datos y el diagrama de la boca de red.dev ([#190](https://github.com/JulianGerardi/red-dental-studio/pull/190))
- El PDF de la Lab Order (ícono del documento en Pending task) trae lo de red.dev: Provider, Lab Order ID, Patient
  Phone, Email, Expiration Date; Patient Information, Receiving Laboratory, Provider Information, Dental Work Request y
  **Teeth & Surface Specifications con el diagrama de la boca**. Sin firma (CON-2643).
- **Nuevo `data/laboratorios.ts`** (`LABORATORIOS`, `ARCADAS`, `Denticion`); el select de `LabOrderDetail` lo usa.
- `documentoTarea`: sección `dientes`, `Documento.sinFirma` y `diagramaBoca()` (la geometría que dibujan el PDF y el
  SVG `DiagramaBoca` de `VistaDocumento`). Token nuevo `--color-encia`.

### Pending task: fechas alineadas aunque no haya ⋮ ([#189](https://github.com/JulianGerardi/red-dental-studio/pull/189))
- **`TaskRow`** (Dashboard y Patient Dashboard) reserva siempre el lugar del ⋮ (28 px), como ya hacía con el PDF: la
  Clinical note, que no tiene acciones, ya no corre el vencimiento, el PDF ni *Complete this task* (CON-2643).
- Sin cambios de props, rutas ni datos.

## 2026-11-24

### Visor y hoja de documentos unificados ([#188](https://github.com/JulianGerardi/red-dental-studio/pull/188))
- **Nuevo `ui/document-viewer`** (`DocumentViewer`): todo documento a pantalla completa, nunca en drawer. Back con
  destino, título, estado, View PDF, un aviso y la barra de firma sólo si hay algo que firmar. Lo usan la Clinical note,
  el Procedure consent de Clinical Mode, *View consent* (antes drawer) y el preview de Consent templates.
- **Nuevo `ui/document-sheet`** (`DocumentSheet`): membrete, tipo y título, resumen en tres columnas, secciones
  numeradas, firmas y pie. `ConsentDocument` lo usa (**se va la prop `ancho`**) y la Clinical note también.
  **Se borra `settings/HojaConsentimientoPdf`**. `CLINICA` y `MEMBRETE` en `data/clinica.ts`.
- **PDF de la Clinical note** (`pdfDeDocumento`) con el mismo diseño. Para backend: es el formato de referencia del PDF.

### Ledger options, New template y la fecha de Dashboard y Scheduling ([#187](https://github.com/JulianGerardi/red-dental-studio/pull/187))
- **Nuevo `ui/date-nav` (`DateNav`):** ‹ Today › + período con calendario, en un solo bloque. Props `value`, `onChange`,
  `periodo` (`day` · `week` · `month`), `hoy`, `marked`, `tour`. Lo usan Dashboard (un día) y Scheduling (su vista).
  **Dejar de usar** `DatePicker variant="toolbar"` + el botón *Today* aparte en esas pantallas.
- **Scheduling:** la fecha a la izquierda; *Day / Week / Month*, *Status legend* y *Filter* a la derecha.
- **Ledger options:** pestañas arriba y debajo el buscador y el Filter de la lista (Direction + Impact para Adjustment
  types; Method type para Payment methods). Name y Description se reparten el ancho.
- **Consents:** el editor nuevo dice *New template*.

### Consents: search, pestañas y Preview a pantalla completa como red.dev ([#186](https://github.com/JulianGerardi/red-dental-studio/pull/186))
- **Pestañas Active · System · All** debajo del buscador (reemplazan el Filter); buscadores con X (`PanelLista`, también
  en Coverage). *Search procedure* abre la lista al hacer foco, filtra, X y *No results found.*
- **Preview a pantalla completa** (CON-4094): `PreviewPaciente` **reemplaza a `DrawerPreview`**; *Back to editing*,
  *Patient View - título*, aviso de cambios sin guardar. Sin toggle *Patient view* ni *Save* en el preview.
- **Nuevo `settings/HojaConsentimientoPdf`**: la hoja con el formato del PDF de red.dev (datos de ejemplo). `Filtro` pasa
  a `'Active' | 'System' | 'All'`; `ListaTemplates` ya no recibe `todos`.

### Coverage tables y Consents con el mismo patrón de lista + editor ([#185](https://github.com/JulianGerardi/red-dental-studio/pull/185))
- **Nuevo `settings/ListaEditor`:** `PanelLista`, `ItemLista`, `EncabezadoEditor`, `PieEditor`, `GRILLA_LISTA_EDITOR`,
  `TARJETA_EDITOR`. Lista de 340 px + editor en dos cards; ⋮ con Activate/Deactivate y Delete (con confirmación); pie
  fijo con Cancel · Save. Va dentro de un `@container`. `MasterList` queda sólo para Fee schedules.
- **Coverage:** pestañas Percentage / Copayment (reemplazan el select), `TablaCobertura.activo?` (propuesta, sin
  historia; no filtra *Copy from template*), *Exc* → *Exceptions* y valores a la derecha (`TextField numero`).
  `RangesTable` arma columnas según el ancho de la tabla (`@3xl` de contenedor), sin scroll horizontal.
- **Consents:** sin switch ni *Deactivate template*; Deactivate confirma con los procedimientos (CON-3719), Activate
  valida que no haya otro template activo para el procedimiento (CON-3725), System bloqueado. Preview en drawer `2xl`
  con la hoja a 820 px. Delete de templates es propuesta: **CON-1484 está cancelada**.

### Billing: la columna derecha termina con la tabla ([#184](https://github.com/JulianGerardi/red-dental-studio/pull/184))
- **Find patient** sin alto fijo: los pacientes enteros que entran (mínimo tres) y *Show N more* pegado a la última
  fila. **Today** (`lg:flex-1`) termina donde termina la tabla y muestra siempre sus tres cards.
- **`ui/stat-card`:** prop nueva `filaSiNoEntra`: dentro de un contenedor `[container:hoy/size]` de menos de 340px de
  alto, la card pasa a una fila (ícono, rótulo, ⓘ y valor a la derecha).
- **`Billing.tsx`:** `usePacientesQueEntran` mide la columna izquierda (`lg:self-start`) y calcula cuántos pacientes
  entran; `BuscarPaciente` recibe `filas`. Find patient deja `llenarAlto` y los 440px fijos.
- **Todas las tablas:** el pie de `DataTable` queda fijo al ancho visible (en el celular se escondía en el scroll).

### Tablas estandarizadas v2: pie, alineación, fechas, Tooth/Surface y avatar ([#183](https://github.com/JulianGerardi/red-dental-studio/pull/183))
- **Pie de toda tabla:** "Showing 1 to 10 of N results" (siempre *results*), *Rows per page* 10 / 25 / 50 a la derecha
  con el paginador (sólo con más de una página). Todas arrancan en 10 filas.
- **`ui/data-table`:** nuevos `PieTabla`, `usePaginas` (tablas propias: Ledger, Treatment plan) y `FILAS_POR_PAGINA`.
  **Dejar de usar `itemLabel` y `pageSizeLabel`** (se fueron); `pageSizeOptions` tiene default `[10, 25, 50]`.
- **Alineación:** cantidades e importes a la derecha (`align: 'right'` suma `pr-3`), *Actions* a la derecha, toggles a la
  izquierda. *Assignments* (Fee schedules) a la izquierda: es un link.
- **Fechas:** *Created date* en Problem list, Procedures y Treatment plan; MM/DD/YYYY en todas (`fechaDMA` → `fechaMDA`).
- **Treatment plan:** *Created date, Location, Tooth, Surface*; Unassigned paginado. Avatar sólo en Patients y Employees.
- Employees y Locations: el nombre es link a la ficha. Fee schedules: el Filter arranca vacío. Ledger options usa
  `DataTable`. Detalle en `design-reference/figma/README.md` (2026-11-24).

### Métricas unificadas: estructura v3 con el estilo de la app ([#182](https://github.com/JulianGerardi/red-dental-studio/pull/182))
- **Todas las métricas** (Billing, Ledger, Edit account → Subscription y Dashboard): ícono en caja celeste, rótulo en
  sentence case, ⓘ en todas y **sin bajada**: lo que decía la bajada pasa al ⓘ.
- **`ui/stat-card`:** props `label`, `value`, `info`, `icon`, `interna` (InnerCard adentro de un panel, como Today de
  Billing) y `enFila`. **Dejar de usar `caption` y `compacta`** (se fueron). Card con sombra y sin borde (`TARJETA_PANEL`).
- **`StatStrip` (Dashboard):** en celular las métricas se apilan una por fila con el ⓘ a la derecha; desde 768px, en fila.
- **Textos y valores:** *Expires on* (era *Expired on*), Licenses "3 / 170 used", ⓘ nuevos de Today y del Dashboard.
  Total A/R es la suma de Guarantor A/R + Insurance A/R ($17,297.96).
- **Open encounters (CON-2813):** Planned, In Progress, On Hold, Completed y Discharged, sin Fulfilled, de cualquier día;
  el mock todavía da un número por día. Appointments sin canceladas (CON-3912); Waiting room: Checked in, On hold y Ready
  to check out (CON-4178).

### Patient Dashboard: pestañas de vuelta en la fila del título y sin "N to resolve" ([#181](https://github.com/JulianGerardi/red-dental-studio/pull/181))
- Pending task y Pending documents vuelven a tener las pestañas a la derecha del título, como el Dashboard (se deshace
  lo del #180 en esta pantalla).
- Pending documents ya no muestra la pastilla "N to resolve": las pestañas dicen cuántos hay por grupo.
- **Para el dev:** sólo layout, en `PatientDetail.tsx` y `patients/PendingDocuments.tsx`. Decisión en
  `modulos/patient-dashboard.md` (2026-11-24).

### Pending task con Filter por provider; pestañas de Pending documents debajo del título ([#180](https://github.com/JulianGerardi/red-dental-studio/pull/180))
- **Dashboard · Pending task:** las pestañas siguen a la derecha del título y suman un Filter por provider al lado
  (cada provider ve sus tareas). Las cantidades de las pestañas son las del provider elegido; si no queda nada, "No
  results match your filters".
- **Patient Dashboard:** las pestañas de Pending task y de Pending documents van debajo del título, a la izquierda; "N to
  resolve" a la derecha, a la altura del título.
- **Para el dev:** el filtro usa `PendingTask.provider` (`FilterMenu` sm, varias opciones). Decisiones en
  `modulos/dashboard.md` (2026-11-24) y `patient-dashboard.md` (2026-11-20).

## 2026-11-20

### Acciones al lado del título, pestañas a la izquierda, botones "Add" y Clinical practitioner ([#179](https://github.com/JulianGerardi/red-dental-studio/pull/179))
- **Regla:** al lado del título van sólo las acciones; las pestañas van a la izquierda de su barra y filtros, fecha y
  Columns en la otra punta. Scheduling: Day / Week / Month a la izquierda; fecha, Today, Status legend y Filter juntos a
  la derecha. Ledger del paciente: Patient view / Guarantor view en la barra de la tabla, a la izquierda. Billing: igual
  con paciente; sin paciente, Filter al lado de Columns. Ledger options: Adjustment types / Payment methods en pestañas
  debajo del buscador (salieron del Filter).
- **Scheduling:** *View* usa `FilterTrigger` (blanco, ícono y "Filter"), sin contador porque la grilla todavía no filtra.
  Texto del calendario en `ink` (horas, días, números; hoy sigue en azul) y Status legend en `ink`.
- **Employees (CON-4085, CON-3542):** sin casillas; *Provider* pasa a *Clinical practitioner* (columna, interruptor
  *Is clinical practitioner* y *Disable clinical practitioner* en el ⋮). "Credentials expired" debajo del Yes
  (`Empleado.credencialesVencidas`).
- **Botones:** los "Add" que eran links azules pasan a `ui/button` (Add new hour, Add role, Add exception en primario;
  Add credential, Add another time range, Add new subscription, Add new en secundario). Consent templates: *New
  template* en la fila del título (`ListaTemplates` ya no recibe `onNuevo`). El salto por letra de Billing profile con el
  color de `Tabs`.
- **Exceptions (Location):** mismo diseño que Rooms: caja con encabezado, filas, estado en `Pill`, *Edit exception*.
- **Para el dev:** `DataTable` suma `toolbarStart` (al principio de su barra; Billing pone ahí las pestañas para no
  tener dos barras). Decisiones en `modulos/scheduling.md`, `employees.md`, `settings-ledger.md`, `ledger.md`,
  `billing.md`, `consents.md`, `locations.md` y `billing-profile.md` (2026-11-20).

### Pending Task con funcionalidad, como red.dev ([#178](https://github.com/JulianGerardi/red-dental-studio/pull/178))
- **Complete this task:** Lab order, Prescription y Referral abren Clinical Mode en su pestaña (`?tab=…&task=<id>`); la
  Lab order entra a `clinical/LabOrderDetail`, en *Read-only mode* sin encuentro abierto. La Clinical note abre
  `pages/ClinicalNote` (`/patients/:id/clinical-note/:noteId`): Back to history, View PDF y Sign clinical note con login.
- **⋮:** Lab order con Edit, Request, Cancel, Delete; Prescription con Activate, Cancel. Sin encuentro abierto (In
  progress u On hold), apagadas con tooltip.
- **PDF:** formato de red.dev (Dental Clinical Note), en otra pestaña. `dashboard/documentoTarea.ts` arma el contenido y
  el PDF a mano; con backend lo genera el servidor.
- **Para el dev:** lógica en `dashboard/tareas.tsx` (`useAccionesTarea`, `useTareasVivas`, `MenuTarea`). `PendingTask`
  suma `id`, `patientId`, `provider`, `pdf`; `TaskRow` y `PendingTaskList` suman `encuentroAbierto`, `onAccion`, `hoy`;
  `LabOrderPanel` suma `tarea` y `encuentroAbierto`. Decisiones en `modulos/dashboard.md` y `clinical-mode.md`
  (2026-11-20).

### Dashboard: "Show N more" al pie del panel, alineado entre columnas ([#177](https://github.com/JulianGerardi/red-dental-studio/pull/177))
- Appointments y Waiting room muestran "Show N more" a la misma altura, al pie de cada panel (Figma Flows `509:81656`);
  antes iba pegado a la última fila y en Waiting room caía 45 px más arriba.
- **Para el dev:** `ShowMore` y `ListGroup` suman `alPie` (botón al pie con `mt-auto`; el panel tiene que dar alto con
  `flex-1`). Sin la prop no cambia nada. Decisión en `modulos/dashboard.md` (2026-11-20).

### Normalización de UI: tamaños, buscador único, sentence case, columnas Name, Account única y métricas compactas ([#176](https://github.com/JulianGerardi/red-dental-studio/pull/176))
- **Tamaños:** `Button`, `FilterMenu`, `SearchInput` y `SearchButton` comparten sm 28 · md 32 · lg 36. Nivel de página
  en `md` (acción del título, buscador, filtro, fecha); dentro de una card en `sm`; campos de formulario en 36.
- **Buscador:** `ui/search-input` nuevo (`size`, `clearable`); `SettingsSearch` lo usa. Placeholders "Search <lo que
  lista>". No escribir buscadores a mano.
- **Textos en sentence case** en toda la app (títulos, botones, pestañas, columnas, labels, estados). Siglas, nombres
  propios, Clinical Mode y los catálogos de datos (tipos de pago y ajuste, lugares de servicio, nombres de documentos)
  quedan igual. Typos del Figma corregidos: Address, Last name, Subscription, Abbreviation, Overview.
- **Tablas:** la columna identificadora se llama Name; Date of birth, Rooms, Address, Provider; Enabled en Ledger options;
  cabeceras sin mayúsculas; Subscriber de Insurance como link (`TABLA_LINK`).
- **Settings → Account** abre Edit account: una clínica ve sólo su cuenta. `/settings/accounts` redirige.
- **Dashboard:** bloque de métricas compacto; la definición de cada número va en un ⓘ.
- **Para el dev:** `PageTitle` mide 32 de alto; `PADDING_PAGINA` para Settings; títulos de card 15/700 y de sección
  14/700 en `ink` (fuera `text-black`); piso de 11 px; sin `-[#hex]` en clases (tokens nuevos `info-subtle`,
  `info-strong-bg`, `info-line`, `info-line-strong`, `amber-hover`, `amber-fg`, `status-ok-hover`); formularios de a
  dos también en pantallas; `AREA_TOQUE` para botones de ícono. Reglas en `design-reference/figma/README.md`
  (2026-11-20).

### Settings con los tamaños del Ledger y Billing ([#175](https://github.com/JulianGerardi/red-dental-studio/pull/175))
- **Edit Account › Subscription:** *Subscription Summary* y *Subscription History* pasan de 16 a 15px bold, como los
  títulos de Billing. Las cards ya eran `ui/stat-card`, iguales a las del Ledger y Billing.
- **Pestañas de las pantallas de edición de Settings** (Account, Location, Employee, Carriers, Insurance
  Plan): `Tabs size="sm"` (28px).
- **`FormFooter`:** Cancel / Save de 36 a 32px en una pantalla (Settings, Edit Patient, Insurance). En un drawer siguen en
  36px, como `DrawerActions`: lo fija `ModalShell` con `[&_[data-form-footer]_button]:h-9`.
- Decisiones en `modulos/settings-accounts.md` (2026-11-20).

### Filtros: un solo diseño, el de Accounts, y sin puntos de color ([#174](https://github.com/JulianGerardi/red-dental-studio/pull/174))
- **Patrón:** buscador → Search → Filter.
  - El buscador es `settings/SettingsSearch` (36 px): Accounts, Locations, Employees, Ledger Options y Patients ya no lo
    escriben a mano.
  - El Filter es `ui/filter-menu`.
- **Pestañas y select pasan al Filter:**
  - **Ledger Options:** grupos *View* y *Type*.
  - **Billing:** *Type*, `sm`, al lado de Columns.
  - **Consents:** *Status*, con Active por defecto.
- **Para el dev:**
  - `FilterOption` ya no acepta `tone`: ningún filtro lleva puntos de color.
  - `SettingsSearch` suma `tour`.
  - `ActividadReciente` suma `todas` y `ListaTemplates` suma `todos`, para las cantidades.
  - Las pestañas que cambian de vista y el `DateFilter` no cambian.
  - Decisiones en `modulos/settings-accounts.md` (2026-11-20).

### Ledger: sin Export statement en la barra de la tabla ([#173](https://github.com/JulianGerardi/red-dental-studio/pull/173))
- Sale el botón de descargar (*Export statement*) de la barra de la tabla del Ledger: no está en red.dev (en Billing ya
  había salido). La barra queda con Expand / Collapse all y Columns. Decisión en `modulos/ledger.md` (2026-11-20).

### Drawers del Ledger y Billing: campos en fila y el desplegable de Apply to como red.dev (CON-3738, CON-3739, CON-3735) ([#172](https://github.com/JulianGerardi/red-dental-studio/pull/172))
- **Campos en fila:**
  - **Crédito:** fecha, Apply to, Adjustment type y Amount en una fila.
  - **Charge:** tres por fila.
  - **Pago:** fecha y Apply to en dos de cuatro columnas; cada método en su caja gris, con todos sus campos en fila.
  - De a dos en una card angosta y de a uno en el celular.
- **Apply to:** cada opción con su cuadradito de ícono (`Building2` para la cuenta del guarantor, `User` para una
  persona), nombre y rol; la elegida con borde `dash-blue`, fondo `info-bg` y ✓.
- **Para el dev:**
  - `FILA` en `ledger/formulario` da la grilla según la cantidad de campos, con container queries sobre la card
    (`@container`).
  - Excepción a los campos de a dos de los drawers: `ds:campos` saltea los que tienen `data-campos="fila"`.
  - Decisiones en `modulos/ledger.md` (2026-11-20).

### Drawers del Ledger y Billing contra el video de red.dev (CON-3738, CON-3739, CON-3735) ([#171](https://github.com/JulianGerardi/red-dental-studio/pull/171))
- **Sin ícono ni plegado** en el título de la card. `SeccionLedger` pierde la prop `caja`: siempre es una card con
  título, también en Credit y Charge Adjustment, que antes no lo mostraban.
- **Sin transacciones abiertas:** Patient Payment no muestra los métodos y Save se apaga; Credit Adjustment también
  apaga Save. La tabla dice *No open transactions.*
- **Patient Payment:** cambiar Apply to con un solo método pone el saldo abierto del nuevo alcance; el método que suma
  el + arranca en Check Payment con 0.00.
- **Credit Adjustment en una sola página** (sin Adjustment → Allocation). *Adjustment type* arranca vacío
  ("Select credit type") y es obligatorio.
- Decisiones en `modulos/ledger.md` (2026-11-20).

## 2026-11-19

### Dashboard: el título con el tamaño de las demás pantallas ([#170](https://github.com/JulianGerardi/red-dental-studio/pull/170))
- *Dashboard* deja `PageTitle size="lg"` y usa el tamaño por defecto (20px semibold), como Patients, Scheduling y
  Billing. Ninguna pantalla usa `size="lg"` ahora; la variante sigue en `ui/page-title`.

### Patient Payment, Credit y Charge Adjustment con la lógica de red.dev, en el Ledger y en Billing; métricas en azul ([#169](https://github.com/JulianGerardi/red-dental-studio/pull/169))
- **Un solo formulario para el Ledger y Billing** (CON-3738, CON-3739, CON-3735): los tres drawers comparten la lógica y
  `PostPaymentDialog` sólo elige cuál abrir.
- **Apply to** con alcance (todo el hogar, Self o un dependiente); al cambiarlo se recargan los cargos abiertos.
- **Reparto automático** del importe del cargo más viejo al más nuevo; se vuelve a repartir al cambiar el importe o el
  alcance. Applied se edita a mano con sus topes y mensajes (línea por encima del saldo del guarantor, total por encima del
  importe). Lo que no se aplica queda como crédito sin aplicar y los cargos cubiertos dejan de figurar como abiertos.
- **Patient Payment**, como el video de red.dev: un solo paso, con la card *Payment Information* (se pliega), los métodos en
  su caja con + / −, Notes adentro y *Ledger Transactions* de 10 columnas debajo. Abre con el total abierto como importe.
  Un movimiento por pago, con todos sus métodos; sólo los de tipo patient, cada uno con su campo (cheque y banco,
  Authorization ID, Reference number). Fecha no futura.
- **Credit Adjustment** sólo con tipos de crédito; **Charge Adjustment** con Provider opcional y Visit date (`[None]` y las
  visitas del alcance), guardado como `Adjustment` positivo.
- **Métricas en azul:** el número de `ui/stat-card` (Billing, Ledger, Edit Account) y de las del Dashboard (`StatStrip`,
  `dashboard/StatCard`) pasa a `text-dash-blue`.
- **Para el dev:**
  - Lógica pura en `lib/ledgerAplicacion.ts` (`cargosAbiertos`, `autoAplicar`, `resumenAplicacion`, `MENSAJES`, `opcionesAplicaA`).
  - Hook `useAplicacion`, `ShellLedger` y `SeccionLedger` en `ledger/formulario.tsx`; `ApplyToSelect` nuevo.
  - `LedgerAllocationTable` es controlada y pierde la flecha de fila, Columns y el paginado.
  - `PostPaymentDialog` recibe `movs`, `aplicaciones`, `garante`, `dependientes` y `alcanceInicial` en lugar de `pacienteInicial`.
  - `onGuardar(m, aplicado)` trae cuánto fue a cada cargo (id → monto); `METODOS_PAGO` y los tipos de ajuste pasan a `data/ledger.ts`.
  - `ds:check` marca sin story: `ApplyToSelect`, `CampoFecha`, `SeccionLedger`, `ShellLedger`, `WaitingRoomList`,
    `CancelAppointmentDialog`, `NoShowDialog` y `Globo`; no frena el deploy y se resuelve al documentar.
  - Decisiones en `modulos/ledger.md` y `billing.md` (2026-11-19).

### Ledger y Billing alineados con red.dev, Scheduling, Dashboard y Settings normalizados (CON-4142) ([#168](https://github.com/JulianGerardi/red-dental-studio/pull/168))
- **Regla:** las acciones principales van en la fila del título; los controles de fecha y filtro, debajo. Ninguna
  pantalla lleva bajada debajo del título (`SettingsPageHeader` ya no acepta `bajada`).
- **Ledger:** Patient Payment (-), Credit Adjustment (-) y Charge Adjustment (+) son botones en la fila del título que
  abren el `PostPaymentDialog` de Billing (sale la pestaña Transactions), con Patient View / Guarantor View al lado.
  Sin buscador ni filtro; la tabla va en su card con Columns y Export. Type con rótulos cortos y colores de red.dev
  (`PillTipo` en `LedgerRowDetail`, también en Billing). Household en las dos vistas, con link a la ficha.
- **Métricas:** `ui/stat-card` (`StatCard`) es la card de métricas de Ledger, Billing y Edit Account › Subscription.
- **Billing:** métricas de borde a borde; con un paciente elegido, los tres pagos van en la fila del título y Export CSV
  se apaga. La lógica de adentro de los drawers no cambia en este PR: se arma aparte.
- **Scheduling:** Day/Week/Month, View y New appointment en la fila del título; debajo, el `DatePicker` de la app (sin
  flechas) y Status legend. Sin breadcrumb. El nombre del paciente en el detalle del turno abre su ficha.
- **Dashboard:** la fecha, Today y los números bajan a la fila de debajo del título.
- **Settings:** el overview queda con Account, Locations, Employees, Roles, Consents, Billing, Ledger y Preferences.
  Salen Parameters, Libraries, Patient Portal y Security del menú y sus rutas.
- **Para el dev:** `PatientPaymentPanel`, `CreditAdjustmentPanel` y `ChargeAdjustmentPanel` quedan sin uso en la app
  (siguen sus stories hasta documentar). `StatCard` todavía no tiene story (va al documentar).

### Dashboard según las historias de Dashboard 2 (CON-4176 a CON-4180) ([#167](https://github.com/JulianGerardi/red-dental-studio/pull/167))
- **Menú ⋮ de Appointments** sin *Edit patient* (CON-4177): Edit appointment, Mark as no-show y Cancel appointment.
- **Vacíos:** *No appointments scheduled for today*, *Waiting room is empty* y, con filtros sin resultados, *No results
  match your filters* en las dos columnas.
- **Waiting y Paused** se calculan desde la hora del check-in y del inicio de la pausa actual, y se actualizan cada
  minuto (CON-4178).
- **Contador de sala** con tooltip *N appointments today* (`ui/tooltip`).
- **Start Encounter** en la ficha rápida sólo con el encounter Planned (Checked in), y el pill dice el estado real del
  encounter (CON-4179).
- **Para el dev:** `EnEspera` cambia `minutos` por `desde` (HH:MM); helpers `minutosDesde` y `horaDelDia`.
  `WaitingRoomList` pide `ahora`. `PatientDetailsPopover` suma `encounter` (null: sin pill) e `iniciar`.
  Propuesta para el backend (`checked_in_at`, historial de estados del encounter / `on_hold_since`) en
  `modulos/dashboard.md`, 2026-11-19, tercera tanda.

### Dashboard: cada columna, su momento de la visita; filtros y menú ⋮ según el estado ([#166](https://github.com/JulianGerardi/red-dental-studio/pull/166))
- **Appointments** muestra sólo las citas que todavía no llegaron, en orden de hora, sin el badge *Check In* ni TR/CC.
  Total en el título y tope de 6 con "Show N more". **Check In** pasa la cita a la Waiting Room.
  Filter **Provider** + **Room** combinados; el título cuenta lo filtrado.
- **Menú ⋮ de una cita Booked:** Edit appointment · Edit patient · Mark as no-show (sólo con la hora pasada, CON-1828) ·
  Cancel appointment (motivo obligatorio, CON-1827). Check In y Check Out nunca van en el menú: tienen su botón.
- **Waiting Room** en tres grupos por etapa del encounter (CON-1670): **Checked in** (TR, CC y *Waiting · N min*),
  **On hold** (*Paused · N min*) y **Ready to check out** (el único con Check Out). Cada grupo muestra al menos una fila y
  su cuenta es el total. Filter **Visit stage** en lugar del de sala. Cancel sólo en Checked in.
- **Edit appointment desde la Waiting Room** deja campos en sólo lectura según la etapa: Checked in todo menos paciente,
  status, fecha y hora; On hold sólo la sala; Ready to check out sólo las notas.
- **Rooms:** contador de citas junto al nombre y, cerrada, *Now* / *Next*. Estados Available, Busy y **No bookings**
  (gris, sala sin citas); *Unavailable* queda para una sala fuera de servicio. Sale *Patients today*.
- **Para el dev:**
  - Componentes nuevos: `WaitingRoomList` y `AppointmentStatusDialogs` (`CancelAppointmentDialog`, `NoShowDialog`).
  - `MenuCard` pasa a Radix y acepta `acciones`. `AppointmentRow` suma `chips`, `estado`, `onAccion` y `acciones`.
  - `NewAppointmentModal` suma `bloqueados` y `nota`; `ConfirmDialog` suma `confirmDisabled`.
  - `OperatoryCard` suma `resumen`; `OperatoryStatus` suma `'No bookings'`.
  - `Globo` se mudó a `dashboard/primitives` (Patients lo reexporta).
  - En `dashboard-data.ts`, cada turno de la agenda lleva `completado` / `enCurso` / `cerrado`; `EnEspera` lleva
    `etapa` y `minutos`. Helpers: `pendientesDeLlegar`, `resumenSala`, `puedeNoShow`, `HORA_DEMO` y
    `MOTIVOS_CANCELACION` (CON-2801). `TURNOS_PATIENTS` quedó fijo.
  - Desde 1280px las columnas ya no toman el alto de la ventana. Decisiones en `modulos/dashboard.md` (2026-11-19).

### Mails de la plataforma: plantilla única para el backend y página aparte ([#165](https://github.com/JulianGerardi/red-dental-studio/pull/165))
- **Los 16 mails** de "Email Propuesta" (onboarding, turnos, treatment plan, firma, paciente, empleado, suscripción y
  guardian) sobre **un solo layout** con siete bloques fijos (saludo, párrafo, aviso, detalles, botón, nota y firma) y
  `{{variables}}`, en HTML apto para clientes de correo (tablas, estilos inline, 600 px). Los que el documento deja
  vacíos están marcados como propuesta.
- **Página aparte de la app**: https://juliangerardi.github.io/red-dental-studio/emails/ (cada mail con su link,
  `#<id>`): vista previa con datos de ejemplo o variables, escritorio o celular, y descarga del HTML.
- **Para el dev / backend:** los archivos para el backend están en `public/emails/`: `<id>.html` (la plantilla con sus
  `{{variables}}`), `emails.json` (asunto, preheader, destinatario y variables de cada mail) y las imágenes. Las
  imágenes cuelgan de `{{assets_url}}` y el logo de la clínica va en `{{practice_logo_url}}` (PNG de 88 px de alto).
  Los mails de paciente, empleado y guardian **no llevan contraseña**: mandan un link de un solo uso que vence
  (`{{set_password_link}}`, `{{link_expiration}}`). El aviso es el `Alert` de la app. Fuente: `src/emails/`.
  Se regenera con `npm run emails:exportar` (`--check` avisa si quedó desactualizado); las imágenes, con
  `node scripts/emails-recursos.mjs`. Vite tiene una segunda entrada (`emails/index.html`). Decisiones en `emails.md`.

### Documentación: New/Edit Patient, menús de tabla y Figma de Patients y Settings ([#164](https://github.com/JulianGerardi/red-dental-studio/pull/164))
- **Storybook:** *Pages / Parts / Patient modals* pasa a Playground, Parts, States y Specs, con New Patient (pasos,
  duplicado) y Edit Patient (la pantalla, completa y con datos que faltan); Fields suma *Contact* y *Address*. *Fields*
  suma la regla y la story *Checkbox beside a field*; *Tables* la fila *Row actions* y el nombre como texto en Settings.
- **Se borran** `EditPatientModal` (el drawer viejo con pestañas) y `EditPatientForm` (el formulario fijo del Figma): la
  app ya no los usaba. `PatientDetail` deja el estado `'edit'` que nadie abría.
- **Screens & Flows:** recapturadas 🧍 Patients (suma *New Patient (ya registrado)*; *Edit* es la pantalla con cards) y
  Settings — Employees, Locations y Accounts, conectadas a la library.
- **Para el dev:** `EditPatientPage` acepta `pacienteId` (sólo para Storybook). En Figma, los motores para conectar
  pantallas son `motorLib` y `chipcountLib`; `motor` y `chipcount` ya no corren (`figma-docs.md`, 2026-11-19).

### Pending Signature por paciente, con tres pacientes de ejemplo ([#133](https://github.com/JulianGerardi/red-dental-studio/pull/133))
- `patient-0002`, `patient-0003` y `patient-0005` abren con **Pending Signature**, para verlo sin hacer el flujo;
  `patient-0001` sigue con Start Encounter. La nota sin firmar queda en el paciente desde el que se cerró el encuentro.
- Clinical Mode desde el panel abre el del paciente de la ficha (`/patients/<id>/clinical-mode`), ya no siempre el
  primero.
- **Para el dev:** `useNotaPendiente(paciente)` / `setNotaPendiente(paciente, v)` en `lib/notaClinica.ts`, semilla en
  `NOTA_PENDIENTE_INICIAL`; `ClinicalNoteDialog` pide `paciente`. Decisión en `patient-dashboard.md` (2026-11-10).

### Figma: card de cita del paciente (Patient appointment card) conectada al design system ([#163](https://github.com/JulianGerardi/red-dental-studio/pull/163))
- **Patient appointment card** nuevo en el design system (`🗂️ Cards & Layout`): card de cita de la ficha del paciente con estados Booked (con Cancel), Cancelled, Fulfilled y No Show. 119 cards de las pantallas pasan a instancias; diferencia con el original ≈ 0,16 % de los píxeles.
- **Para el dev:** la app no cambia. Motor `citas` guardado en el archivo de flujos; pendientes (campos, tablas, ícono flecha en los botones) en `design-reference/figma-design-system.md`, sección *Card de cita del paciente conectada*.

## 2026-11-18

### Figma: fila de tarea (Task row) conectada al design system ([#162](https://github.com/JulianGerardi/red-dental-studio/pull/162))
- **Task row** nuevo en el design system (`📊 Tables & Lists`): fila de tarea pendiente con variantes por tipo (Clinical Note, Lab Orders, Prescriptions, Referrals). 96 filas de las pantallas pasan a instancias; en el Dashboard la diferencia con el original es < 0,1 % de los píxeles.
- **Para el dev:** la app no cambia. Motor `tareas` guardado en el archivo de flujos; pendientes (cards de Appointments de la ficha, campos, tablas) y el detalle en `design-reference/figma-design-system.md`, sección *Fila de tarea conectada*.

### Relationships: todos los nombres son link y Household con ⋮ (CON-4139, CON-4113) ([#161](https://github.com/JulianGerardi/red-dental-studio/pull/161))
- **Todos los nombres de las cards** (relaciones y Household) son link azul a la ficha de esa persona
  (`/patients/:pacienteId`). Ya no hay nombre en negro.
- **Household lleva el ⋮** con *Edit relationship* y *Delete relationship*, igual que las relaciones. Al editar se
  conserva la pill *Household*. Sin pacientes en Household: *No household patients*.
- **Para el dev:** `PersonaCard` siempre dibuja el `Link`; pasale `onEdit`/`onDelete` también en Household. Decisión en
  `relationships.md` (2026-11-18).

### New Patient como 2.0, Edit Patient como la ficha de un empleado y tablas de Settings sólo con el ⋮ ([#160](https://github.com/JulianGerardi/red-dental-studio/pull/160))
- **New Patient** (CON-1328): *Email* obligatorio; Demography con los campos de 2.0 (*Gender\** obligatorio, Race,
  Ethnicity, Marital Status, Profession, Nationality, Language y Religion) e *Interpreter Required* al lado de Language.
  Mismo nombre y email que otro paciente: `Alert` danger y no se guarda.
- **Edit Patient** (`/patients/:id/edit`, CON-1329): una sola pantalla sin pestañas, como la ficha de Employee: foto
  editable, nombre y estado, y las cards General, Contact, Address y Demographic. Sin Guardian ni el buscador de personas.
  Obligatorios de la historia: General, Gender, teléfono y dirección.
- **Employee:** la ficha ya no tiene *Use this option only to link a person…* (sigue en New Employee).
- **Locations, Employees y Accounts:** el nombre de la fila deja de ser link (se entra por el ⋮ → *Edit*); todos los
  ítems del menú llevan ícono y los de editar dicen *Edit*.
- **Para el dev:** `DatosPaciente` suma demografía (`gender`, `race`, `ethnicity`, `marital`, `profession`,
  `nationality`, `religion`) y contacto/dirección (`codigo`, `area`, `numero`, `ext`, `linea1`, `linea2`, `pais`,
  `estado`, `ciudad`, `zip`); salen `phone`, `address` y `city`. `useFormPaciente(datos, { edicion: true })`,
  `validarPaciente(d, { menor, exigirGuardian, edicion })`, `duplicadoDe(...)` y los campos `CamposContacto` /
  `CamposDireccion`. `PersonCell` sin `to` ni `onClick` dibuja texto. Detalle en `patients.md`, `employees.md`,
  `locations.md` y `settings-accounts.md` (2026-11-18).

### Figma: fila de turno y Status chip conectados al design system ([#159](https://github.com/JulianGerardi/red-dental-studio/pull/159))
- **Appointment row** rehecho desde la app (variantes `Action=Check In|Check Out`, 408×86) y componente nuevo **Status chip** (TR/CC). ≈ 310 filas de turno de las pantallas pasan a instancias; diferencia con la pantalla original < 0,2 % de los píxeles. El ícono del Button toma el color de su texto.
- **Para el dev:** la app no cambia. Motor `filas` guardado en el archivo de flujos; pendientes (filas de tarea, cards de la ficha, campos, tablas) y el detalle en `design-reference/figma-design-system.md`, sección *Fila de turno conectada*.

### Documentación: Alert como aviso único y sale Section notice ([#158](https://github.com/JulianGerardi/red-dental-studio/pull/158))
- **Storybook:** *Elements / Alert* con Parts, States (tonos, título y texto, sólo título, angosto, largo y *In the app*)
  y Specs, y la regla en la descripción. Se borran `ui/section-notice` y su story.
- **Screens & Flows:** los avisos de Guardian (Patients) y *Guarantor not assigned* (Scheduling) pasan a instancias de
  *Alert* de la library; el de Demography se borra. Se cambiaron en el lugar, sin recapturar.
- **Design system en Figma:** sale *Section notice*; *Alert* suma la regla. Hay que **republicar la library**.
- **Para el dev:** `@/components/ui/section-notice` ya no existe: para un mensaje en pantalla, `Alert`.

### Figma: estilos de texto y sombra, Sidebar sin activo y pills conectados al design system ([#157](https://github.com/JulianGerardi/red-dental-studio/pull/157))
- Nuevos en el DS: 7 estilos de sombra, 27 de texto, variante `Sidebar Active=None` y Pill SM con 6 px de padding. Se aplicaron ≈ 8.700 textos, ≈ 4.000 sombras y ≈ 320 pills de estado en las pantallas.
- **Para el dev:** la app no cambia. Qué falta conectar (cards, campos, tablas, textos con interlineado automático) y cómo se corren los motores: `design-reference/figma-design-system.md`, sección *Estilos, Sidebar sin activo y pills*.

### Avisos: uno solo (`ui/alert`) y sin el de Demography ([#156](https://github.com/JulianGerardi/red-dental-studio/pull/156))
- **Demography** (New Patient y Edit Patient) ya no muestra *Additional contact and address information. These fields
  are optional.*: no estaba en ningún diseño.
- **Un solo aviso en la app: `ui/alert`** (caja redondeada con ícono y título). Las franjas con barra a la izquierda
  hechas a mano pasan a `Alert`: *Guarantor not assigned* del detalle del turno y `GuarantorBanner` (warning), Guardian
  *This patient is under 18.* (warning), New Hours (*Attention needed* warning, *This will update the hours…* info),
  *Global access* de Assign Role (info) y el aviso de presión de Vitals (info).
- **Para el dev:** para un mensaje en pantalla, usar `Alert` con su tono; no armar franjas con `border-l-[3px]`. Las
  tarjetas con barra de color (turnos, findings) no son avisos y siguen igual. `ui/section-notice` queda sin usos y se
  saca del design system cuando se documente. Decisión en `patients.md` (2026-11-18).

### Drawers sin bajada, Edit Patient como pantalla y Edit Appointment en pestañas ([#155](https://github.com/JulianGerardi/red-dental-studio/pull/155))
- **Drawers:** el título va solo. `ui/drawer` deja `description` sólo para el lector de pantalla; se sacan las bajadas
  genéricas de sección (New Appointment, Exceptions).
- **Edit Patient es una pantalla** (`/patients/:id/edit`), como la ficha de una Location: pestañas General / Guardian /
  Demography, cada sección en su card y Cancel / Save Changes abajo a la derecha; los dos vuelven a la tabla de
  Patients. Se va la ruta vieja `/patients/edit`.
- **Edit Appointment (CON-3249):** sin pasos, en pestañas General / Schedule / Additional / Treatment Plan y un solo Save
  Changes. En el calendario, un lápiz en el detalle del turno lo abre; Fulfilled, No-show y Cancelled no se editan.
- **Para el dev:**
  - `NewAppointmentModal`: `titulo="Edit Appointment"` pasa a `edicion`; suma `pestanaInicial` (Rooms y Working Hours
    abren en Schedule).
  - `AppointmentDetailsDrawer` suma `onEdit`; `esEditable()` en `calendar-data.ts`.
  - `EditPatientModal` ya no se usa en la app (queda en el Storybook hasta documentar).
  - Decisiones en `patients.md`, `scheduling.md` y `figma/README.md` (2026-11-17).

## 2026-11-17

### Figma: pantallas alineadas y shell conectado al design system ([#154](https://github.com/JulianGerardi/red-dental-studio/pull/154))
- **Alineación:** los botones Check In / Check Out (Dashboard y Header & Sidebar) quedaban en 0,0 pisando los chips; los avatares de la ficha del paciente estaban estirados (186×62) y el pill de las entradas de Clinical Mode, sobre el texto. Reparados. La causa era el motor que reemplaza lo capturado por componentes: no copiaba x/y en frames sin auto layout; ya lo hace.
- **Button con ícono al final:** nueva propiedad de variante `Icon position` (Leading/Trailing) en el Button del design system (108 variantes). 536 botones (Check In, Check Out, Complete this Task) pasan a Trailing, como en la app.
- **Shell como instancias:** Sidebar, Topbar y banner de notificación son instancias del design system en ~250 pantallas (el banner a 55 px). Topbar y banner se igualaron a la app (botón de colapsar, buscador blanco, avatar SS, cierre y colapso a la derecha) y el Sidebar suma la sangría de 12 px. Títulos de página: 91 pasan a instancias de `Page title`.
- **Para el dev:** la app no cambia. Motor `shell` guardado en el archivo de flujos (plugin data `rds.ds/shellSrc`). Pendiente y anomalías en `design-reference/figma-design-system.md` (*Revisión de alineación* y *Shell conectado*): Sidebar sin ítem activo, cards, campos, tablas y estilos de texto y sombra sin conectar.

## 2026-11-16

### Documentación: borrar una franja, cerrar un día, citas afectadas y advertencias en azul ([#153](https://github.com/JulianGerardi/red-dental-studio/pull/153))
- **Storybook:**
  - *Pages / Parts / Location detail* suma *Delete working hours?*, *Close working hours?*, *Unable to change* y la
    tabla *Working Hours · States*.
  - *HoursAppointmentsDialog* se rehízo con CON-4167: la cita resuelta sale de la lista, sin citas se vuelve al origen
    y está el bloqueo.
  - *ConfirmDialog*: la advertencia va en azul.
- **Screens & Flows:** Locations suma el flujo *Delete hours & close a day* (9 pantallas). La página se recapturó y se
  reconectó a la library del design system.
- **Design system en Figma:** *Confirm dialog* con la advertencia en azul y dos ejemplos nuevos. Hay que republicar
  la library.
- **Para el dev:**
  - La app no cambia.
  - `pulsarRol` (`design-system/play.ts`) acepta `switch`.
  - Recapturar una página conectada a la library tiene pasos nuevos: ver `figma-docs.md`.

### New/Edit Patient: nombre completo en una fila ([#152](https://github.com/JulianGerardi/red-dental-studio/pull/152))
- Paso *General* (`CamposGeneral`): *First Name*, *Middle Name* y *Last Name* en una fila de tres; debajo, *Email* y
  *Birthdate*. En celular, apilados.
- **Para el dev:** excepción deliberada a "campos de a dos" en drawers (`patients.md`, 2026-11-16). Sin cambios de datos
  ni validaciones.

### Working Hours: borrar una franja, cerrar un día y citas afectadas según la HU 8 ([#151](https://github.com/JulianGerardi/red-dental-studio/pull/151))
- **Delete working hours?** (la ✕ de una franja, CON-4166): pregunta antes y borra sólo esa franja. Si es la última,
  el día queda Closed.
- **Close working hours?** (el switch, CON-4165): pregunta antes y el día conserva sus franjas. Al reabrirlo,
  *Set working hours* las trae.
- **Affected appointments** (CON-4167): entran sólo las citas que pierden cobertura. Lo hecho cita por cita se guarda en
  el momento y la cita resuelta sale de la lista. Con citas en Check In o In Progress no se aplica nada
  (*Unable to change working hours*).
- **`ConfirmDialog`:** el ícono de advertencia (`icon="warning"`) va en azul; en `danger` sigue rojo.
- **Para el dev:**
  - En `LocationDetail.tsx`, todo cambio de horarios es una `Operacion` (`panel`, `quitar`, `cerrar`) que pasa por
    pregunta, impacto (`pierde`) y aplicación.
  - `HoursAppointmentsDialog` recibe `afectados` ya calculados y `onCambiar`. `HoursBlockedDialog` es nuevo.
  - `EstadoTurnoLocacion` suma Check In e In Progress.

### Campos obligatorios vacíos: siempre "This field is required." ([#150](https://github.com/JulianGerardi/red-dental-studio/pull/150))
- Todo campo obligatorio vacío dice *This field is required.* debajo (CON-4161). Salen *Required.*, *Enter the reason.*,
  *A billing name is required.*, *Please add a procedure to the exception* y las demás variantes.
- **Para el dev:**
  - Usar `OBLIGATORIO` de `src/lib/validacion.ts`; no escribir el texto a mano.
  - Los mensajes de valor inválido (*Enter a valid email.*, *Enter the 10-digit NPI.*) quedan para un campo con algo
    cargado; vacío, siempre `OBLIGATORIO`.

### Affected appointments con jerarquía clara, "+N" sólo cuando no entra y asterisco en las horas ([#149](https://github.com/JulianGerardi/red-dental-studio/pull/149))
- **Affected appointments** (`HoursAppointmentsDialog`): el título es *Affected appointments*. Cada fila muestra el
  paciente, la fecha con el horario completo y el provider, con el estado como badge a la derecha junto al ⋮. Queda un
  solo contador, *Appointments (N)*: salen el pie y la línea por fila.
- **Working Hours** (`FranjasDia`): una línea con todas las franjas que entran junto a *Edit hours*. Sólo las que no
  entran quedan en "+N", que las despliega. En celular, el día y el switch van arriba y las franjas debajo.
- **Start Time y End Time con asterisco** en *Set working hours* y en *New Hours* (Employees).
- **Screens & Flows:** Locations suma el flujo *Set working hours: other days & affected appointments*.
- **Para el dev:**
  - `FranjasDia` mide con `ResizeObserver` sobre una copia invisible (`aria-hidden`).
  - En tests, contar las franjas por el botón *Remove …*, no por el texto: la copia lo repite.

### Design system: ConfirmDialog con ícono en línea, Set working hours y turnos afectados ([#148](https://github.com/JulianGerardi/red-dental-studio/pull/148))
- **Storybook:**
  - *Elements / ConfirmDialog*: el control `icon` (auto · warning · delete) y una story por combinación de tono e
    ícono.
  - *LocationHoursModal*: ahora tiene Parts, States y Specs.
  - *HoursAppointmentsDialog*: página nueva.
- **Figma del design system** ([Confidentally UI · Design System](https://www.figma.com/design/iJvnuV8TLStMXpNjdwsuDe),
  *Feedback & Overlays*): el *Confirm dialog* tiene el ícono de 16 px, las propiedades `Tone` × `Icon` (5 variantes) y
  ejemplos reales de la app debajo.
- **Para el dev:**
  - La app no cambia.
  - Para Code Connect: `tone` → `Tone`, `icon` → `Icon` (sin prop = Auto), `title` → `Title` y `children` → `Body`.
  - El link al Figma del design system está en `CLAUDE.md`. El detalle, en `design-system.md` (2026-11-16).

### Working Hours: aplicar el horario a otros días, turnos afectados y pop-ups con ícono en línea ([#147](https://github.com/JulianGerardi/red-dental-studio/pull/147))
- **Set working hours (Locations):** el día de origen queda elegido y no se puede sacar. Si un día adicional está Open
  con otro horario, pregunta *Replace working hours?* nombrando sólo esos días, en el orden de la tabla (CON-1546;
  historia de Abril sin clave en Jira todavía). La comparación ordena las franjas.
- **Turnos afectados:** si las horas nuevas dejan afuera turnos Proposed o Booked, antes de guardar se abre
  `HoursAppointmentsDialog`: por turno, Edit appointment, Cancel appointment o Mark as No Show; Confirm guarda las
  horas y pasa el resto a Waiting List. Cancel no guarda nada (resolución de CON-2890, con el texto adaptado a la
  locación).
- **`ui/confirm-dialog`:** sale el ícono de 36 px con círculo. Ahora todos llevan un ícono de 16 px junto al título que
  sale del tono (info azul; triángulo rojo en `danger`).
- **Para el dev:**
  - `LocationHoursModal` suma `horario` (la semana actual, 0-6) y `onGuardar` puede devolver `false` para dejar el
    panel abierto mientras se resuelven turnos. Exporta `mismoHorario`, `listaDias`, `aMinutos` y `deChip`.
  - Datos nuevos: `TURNOS_LOCACION` en `src/data/location-detail.ts`.
  - `ConfirmDialog` suma `icon="delete"` (tacho): usarlo sólo en lo que borra. `icon="warning"` sigue para avisos.
  - Decisiones en `figma/modulos/locations.md` y `figma/README.md` (2026-11-16).

## 2026-11-15

### Figma: Fill container, íconos de los buscadores y design system conectado ([#145](https://github.com/JulianGerardi/red-dental-studio/pull/145))
- **Fill container en las 281 pantallas:** lo que ocupa todo el ancho o el alto de su contenedor, o el espacio que sobra,
  pasa a Fill container (con ancho máximo si lo tenía). Al quitar un elemento el resto se acomoda y al achicar la pantalla
  el contenido la acompaña; el dock y los drawers quedan anclados a su borde.
- **Íconos de los buscadores:** el importador los dejaba debajo del input blanco y no se veían; ahora van arriba.
- **Para el dev:**
  - Nuevo `scripts/figma/arreglar.figma.js` (se corre con `use_figma` después de importar y ordenar). Verifica cada
    contenedor: si algún hijo cambiara de tamaño, lo deja como estaba.
  - Reglas y límites en `design-reference/figma-docs.md` y en `CLAUDE.md` (*Documentación en Figma*). La app no cambia.
- **Clinical Mode, segunda tanda** (`scripts/figma/flujos/clinical-mode-2.mjs`): Treatment — Workflows (7 pantallas: lista y filtro de workflows, acciones, preguntas, ocultar sección, Generate Narrative), Radiography — Gallery, Upload & Viewer (3) y Lab Order — List & Actions (4: lista, filtro, acciones por fila, View History), capturados de la app y conectados al design system. Las notas de ROS, Physical, Periodontal, Patient Summary, Prescription y Referral ahora dicen que en la app son placeholders «Planned» (antes parecían pantallas hechas).
- **Clinical Mode, tercera y cuarta tanda** (`clinical-mode-3.mjs`, `clinical-mode-4.mjs`): Dental Assessment en profundidad (información del diente, acciones de un hallazgo, Edit Finding, Discard, Delete, New Procedure planned/existing/superficies; 11 pantallas capturadas) y, desde Platform Design sobre el shell de la plataforma, Prescription (lista y New), Referral (lista y create), ROS y Treatment History (6 pantallas). Anomalías del diseño en `modulos/clinical-mode.md`.
- **Dental Assessment, cierre** (`clinical-mode-5.mjs`): Edit Condition de un hallazgo de región (Soft Palate), Problem List · Procedures y sus acciones (Edit, Complete, Discontinue) con el drawer Edit Procedure (7 pantallas). Quedan sin equivalente en la app los pop-ups de New Condition de Platform Design, y para después Treatment Workflow y Workflow Set Up (hay que pegarlos).
- **Foundations nuevos** en el design system: colecciones Opacity, Border, Layout (anchos de página, drawers, breakpoints), Motion y Z-index, y muestras de foco y contraste WCAG.
- **Pantallas reconectadas a la library publicada:** instancias (≈ 9.000 cambiadas), estilos de texto y de sombra (≈ 22.000 textos) y variables (alias de las publicadas); verificado sin cambios visibles. Detalle en `design-reference/figma-design-system.md`.
- **Design system en un archivo aparte** ([Confidentally UI · Design System](https://www.figma.com/design/iJvnuV8TLStMXpNjdwsuDe)): 11 páginas por categoría, 36 component sets (≈ 240 variantes), 227 íconos, 117 variables y los estilos de texto y sombra; suma lo que faltaba (Sidebar, Topbar, banner, menús, cards de turno y tarea, tabla, paginador, drawer, diálogo, toast…). Listo para publicar como library; falta que Julián la publique y reconectar las pantallas.
- **Design system en Figma** (primera versión, página 🎨 Design System del archivo de flujos): 117 variables (Color 88, Radius, Spacing, Size), 23 estilos de
  texto, 4 de sombra y 227 íconos, más 18 componentes (Button 54, IconButton 36, Pill, Chip, Count, Avatar,
  Checkbox, Switch, Field, Tab, Alert, Card, Step, Table cell, Menu item, Tooltip, Breadcrumb). Cada propiedad de la
  pieza de React tiene su propiedad en Figma.
- **Pantallas conectadas:** ≈ 5.900 instancias (Button, IconButton, Pill, Avatar, Chip, Count), ≈ 85.000 rellenos y
  trazos ligados a variables de color, radios y espaciados a sus variables y ≈ 22.000 textos a estilos, sin cambios
  visibles (se comparó antes y después). Lo que no coincide con una variante queda como capa.
- **Para el dev:** `design-reference/figma-design-system.md` trae la clasificación (qué se componentiza y qué no), cómo
  retomar y los hallazgos de UX: dos contadores (Globo y Count), ≈ 5.800 de 10.700 botones fuera de la escala 28/32/36 y
  azules sin token (`#1e58be`, `#2f6bff`). Nada de esto toca el código de la app todavía.


### Documentación en Figma, Storybook al día y Jira en cada página ([#144](https://github.com/JulianGerardi/red-dental-studio/pull/144))
- **Figma:** archivo nuevo, [Confidentally — Red Dental Studio · Flows](https://www.figma.com/design/TPh6NE9d4skn0BdId26UTR),
  con el formato de la página 🧍 Patients de *Platform Design*: una página por módulo (19), una sección por flujo (63)
  y 281 pantallas capturadas de la app, con auto layout y las capas nombradas como el componente de React.
- **Relationships & Billing completo:** Add Relationship con Person · Contact · Relationship (persona con contacto,
  sin contacto y nueva), Edit, Delete con su vacío y el garante en Ledger y Billing (CON-4000, CON-3174, CON-3999).
- **Happy path para el dev:** cada flujo trae resumen, quién lo usa, sus historias de Jira y los pasos numerados; cada
  pantalla, su ruta y una nota.
- **Storybook:** quedaban 74 piezas sin story y 6 estados sin mostrar desde el 2026-10-25. `ds:check` vuelve a verde
  (570 de 570). Páginas nuevas: BillingProfile, LocationInsuranceDefaults, ConsentDetail, EstimateDetails, Procedure
  actions, RegionExam, IntraOralExam, ProblemListFlotante, SearchPicker, DockFlotantes y Ledger parts, entre otras.
- **Jira en el Storybook:** cada página suma la tarjeta *Jira* con las historias de la pieza y su link.
- **Para el dev:**
  - La app no cambia de comportamiento: sólo se exportaron piezas internas para poder documentarlas (lista en
    `design-system.md`, 2026-11-15).
  - `scripts/figma/`: `capturar.mjs` (`npm run figma:capturar -- <módulo>`), `portada.mjs`, `ordenar.figma.js` y un
    archivo por módulo en `flujos/` con los pasos, las notas y las claves de Jira. Sirven de guía del flujo aunque no
    se abra el Figma.
  - `kit.tsx` suma `SpecsMedidas` (Specs leídos de la pieza dibujada) y los stories aceptan `parameters.docs.jira`.
  - Reglas en `design-reference/figma-docs.md` y en `CLAUDE.md` (*Documentación en Figma*): documentar es Storybook y
    Figma.

## 2026-11-13

### Billing: un drawer por botón, como red.dev, y Export CSV que descarga ([#143](https://github.com/JulianGerardi/red-dental-studio/pull/143))
- **Drawers de red.dev:** Patient Payment abre *New Patient Payment (-)*, Credit Adjustment abre *Credit Adjustment (-)* y
  Charge Adjustment abre *Enter Charge (+) Adjustment*, cada uno con sus campos (CON-4147). Sale el "Post payment" único,
  con su Type y su buscador de paciente.
- **Pago:** varios métodos con + / − (Check Payment pide Check y Bank/Branch). **Credit** y **Charge:** los tipos de
  red.dev; Charge suma Provider y Visit date y no tiene tabla de aplicación.
- **Export CSV** descarga `billing-activity-<fecha>.csv` con las filas que se ven.
- **Para el dev:**
  - `PostPaymentDialog` arma el drawer según `tipoInicial`.
  - Listas en `data/billing.ts`: `METODOS_PAGO`, `TIPOS_AJUSTE_CREDITO`, `TIPOS_AJUSTE_CARGO`, `PROVIDERS_BILLING`.
  - Decisiones en `billing.md` (2026-11-13, "Los botones y sus drawers"). Storybook sin actualizar.

### Billing alineado con red.dev: Export CSV, filtros, Columns y Today ([#142](https://github.com/JulianGerardi/red-dental-studio/pull/142))
- **Export CSV** arriba a la derecha; con un paciente elegido queda apagado (CON-4147).
- **Filtros de red.dev:** All, Payments, Adjustments, Today (antes Pt Payment, Charge Adj, Credit Adj).
- **Columnas de red.dev:** Trans. Date, Patient / Account, Type, Description, Provider, Amount, Trans. Bal., Status, con
  **Columns** al lado de los filtros. Patient View usa las del Ledger (CDT Code y Type con nombre completo).
- **Credit available · $X** debajo de un pago con crédito sin aplicar; pie con "results" y Rows per page (8, 20, 50).
- **Today** con los títulos de red.dev (Adjustments Created Today, Unapplied Credits) y montos en plata.
- **Para el dev:**
  - `DataTable` suma `hiddenColumns` (columnas ocultas controladas desde afuera).
  - `nombreTipo` y `TONO_TIPO` viven en `LedgerRowDetail` (los usan Ledger y Billing).
  - El menú de `ColumnPicker` dice "Visible columns" (también en el Ledger).
  - `HOY_BILLING` en `data/billing.ts` es el "hoy" de los datos de prueba (filtro Today y card Today).
  - Decisiones en `billing.md` (2026-11-13). Storybook sin actualizar.

### Clinical Mode: encuentro de CON-1612, exámenes de red.dev y fechas MM/DD/YYYY ([#141](https://github.com/JulianGerardi/red-dental-studio/pull/141))
- **Encuentro:** tres estados (CON-1612), iguales en la barra de Clinical Mode y en la ficha, que comparten el estado:
  - *Start Encounter*: desde la ficha lleva a Clinical Mode (CON-2994).
  - *Complete Encounter*: ofrece firmar la Clinical Note. El menú ofrece *Pause Encounter* y *Discharge Patient*.
  - *Pending Encounter* (en pausa, ámbar).
  - Se van las opciones viejas (End / Discard encounter, Encounter settings) y el menú ya no se corta.
- **Exámenes** con los nombres y el orden de red.dev: Vitals, ROS, Physical, Extraoral, Intraoral, Dental assessment,
  Periodontal y Radiographic. Salen BMI y ATM/O-F (CON-4144).
- **Fechas en MM/DD/YYYY** en toda la app (tablas, detalles, cards y campos de fecha; Insurance pide "MM / DD / YY").
  Los títulos y las frases siguen en texto.
- **Textos:** "Start Encounter" (antes "Enconter"), "Mark as…", y "Rows per page:" en las tablas de Clinical Mode y en
  Accounts (antes "Show:" y "Mostrar:").
- **Para el dev:**
  - Estado del encuentro en `lib/encuentro.ts` (`useEstadoEncuentro`) y opciones en `OpcionesEncuentro`.
  - `formatMDY` en `lib/fecha.ts` para mostrar fechas; `formatDMY` queda sólo para las claves internas de la agenda.
  - `ordenFecha` lee MM/DD.
  - Decisiones en `clinical-mode.md` (2026-11-13). Storybook sin actualizar.

## 2026-11-12

### Documents: nombres reales y Rows per page ([#140](https://github.com/JulianGerardi/red-dental-studio/pull/140))
- **Nombres:** la tabla deja de repetir "Isacc Cihtepin.doc" (venía del Figma). Ahora usa nombres como los de red.dev:
  *Procedure Consent - código y procedimiento*, *Informed Consent / Refusal of Dental Treatment – caso*, del más nuevo al
  más viejo (CON-4143).
- **Rows per page:** 10, 20 o 50; arranca en 10.
- **Para el dev:** `DataTable` ya traía `pageSizeOptions`; acá sólo se activa. Hay e2e nuevo en
  `tests/documents.e2e.ts`. Decisiones en `treatments.md` (2026-11-12). Storybook sin actualizar.

### Ledger: "Add a note (optional)" y "Enter Charge (+) Adjustment" ([#139](https://github.com/JulianGerardi/red-dental-studio/pull/139))
- **Notes:** el placeholder de Patient Payment, Credit Adjustment, Charge Adjustment y Post payment (Billing) pasa de
  "Placeholder" a "Add a note (optional)".
- **Charge Adjustment (+):** el título pasa a "Enter Charge (+) Adjustment", como red.dev, en lugar de "New Credit (+)
  Adjustment" del Figma.
- **Pestañas:** Payment, Credit y Charge quedan como pestañas (decisión de Julián, CON-4142).
- **Para el dev:** sólo cambian textos. Las decisiones están en `ledger.md` (2026-11-12).

### Ledger: métricas, columnas y ⋮ de CON-3753 / CON-3755, y Household ([#138](https://github.com/JulianGerardi/red-dental-studio/pull/138))
- **Métricas:** Patient (o Guarantor) balance, Patient (o Guarantor) responsibility, Unapplied credits y Open charges,
  cada una con un ⓘ. Se van Total charges e Insurance paid (CON-4142).
- **Columnas:** Trans. Date, CDT Code, Patient / Account, Type (Procedure, Patient Payment…), Description, Provider,
  Amount, Trans. Bal. y Ledger Bal. Unapplied Credit pasa a ser opcional y arranca oculta.
- **Orden:** de lo más nuevo a lo más viejo. Ledger Bal. corre sobre lo que muestra la vista.
- **⋮ por fila:** Apply credit y Estimation details (abre el caso en Clinical Mode). Sin acciones, no hay ⋮.
- **Guarantor View:** suma la card Household.
- **Para el dev:**
  - `Stat` suma `info` y la `nota` pasa a ser opcional.
  - `ColumnPicker` suma `porDefecto`.
  - `RowActionsMenu` suma `onOpenChange`.
  - `FilaConTooltip` suma `callado`.
  - `coberturaSeguro` pasa a `data/ledger.ts`.
  - Decisiones en `ledger.md` (2026-11-12). Storybook sin actualizar.

### Relationships, buscador con ✕ y New Appointment ordenado como CON-4090 ([#137](https://github.com/JulianGerardi/red-dental-studio/pull/137))
- **Relationships:** el nombre de quien es paciente linkea a su ficha; el ⋮ queda marcado mientras su menú está
  abierto; Edit Relationship pasa a 560 px como los demás drawers (CON-4139).
- **Buscador de personas:** con texto escrito muestra una **✕** para borrarlo. La persona elegida se ve con la misma
  card del buscador (Add Relationship, Edit e Insurance).
- **New Appointment:** Status y Requestor arriba, después Reason y Date, Start y End, y Operatory (orden de CON-4090).
  **Additional** (ASAP, Follow-up, Premedicate) y **Notes** pasan al paso 1; el paso 2 queda sólo para linkear la
  visita. Date dice "Pick a date" y la agenda del costado muestra la fecha elegida en inglés (CON-4140).
- **Horas:** las franjas van de "08 AM" a "07 PM" con 12 horas ("01 PM", no "13 PM", anomalía del Figma).
- **Para el dev:** `hora24(franja)` en `AppointmentSlotPicker` pasa una franja a hora 0-23; usarlo en vez de
  `parseInt` (ya está en Scheduling, Dashboard, Patients y LocationDetail). `PersonaFila` se exporta desde
  `patients/form`. Decisiones en `relationships.md` y `scheduling.md` (2026-11-12). Storybook sin actualizar.

### Treatment Plan, Insurance Plans, ayuda en Insurance y sin "Ver estado vacío" ([#136](https://github.com/JulianGerardi/red-dental-studio/pull/136))
- Títulos como en red.dev: **Treatment Plan** (antes "Treatments plan") e **Insurance Plans** (antes "Patients Plans").
- Treatments y Relationships ya no muestran el botón de demo "Ver estado vacío" (estaba en castellano).
- Insurance: **ⓘ** en Coverage Period y Priority Period con la explicación de cada columna (CON-4137, CON-4138).
- **Para el dev:** `DataTableColumn` suma `headerInfo` (pone un `InfoTip` al lado del encabezado). En Relationships se
  va el estado `vacio`. Decisiones en `treatments.md`, `relationships.md` e `insurance.md` (2026-11-12). Storybook sin
  actualizar (pendiente de que Julián lo pida).

## 2026-11-11

### Buscador de personas igual en toda la app: nombre · número y chips ([#134](https://github.com/JulianGerardi/red-dental-studio/pull/134))
- Todos los buscadores de personas (New Appointment, New Patient, Add Relationship, New Subscription, New Depender,
  Insurance) muestran **nombre · número de paciente** (sólo si es paciente) y abajo **DOB y email como chips**; los
  providers, cargo y email. Buscan en todos esos datos sin acentos. **La elegida reemplaza al input**, con ✕ para
  cambiarla. Teclado: ↑ ↓, Enter y Esc.
- **Para el dev:** `PersonSearchField` pierde `lineas`; los datos van con `subtitulo` y `chips` (helper
  `chipsPersona(dob, email)`). El input es `combobox` y las sugerencias `option` (los e2e usan esos roles). Decisión en
  `patients.md` (2026-11-11). Storybook sin actualizar.

### Treatment Plan: estados de la columna Consent ([#135](https://github.com/JulianGerardi/red-dental-studio/pull/135))
- La columna **Consent** de los procedimientos (Treatment Plan y Procedures) usa los seis estados de CON-4119: **Not
  required, Not generated, Requested, Accepted, Rejected, Discarded**, cada uno con el tooltip de la historia. *Pending*
  pasa a *Requested* y *Signed* a *Accepted*; *Not sent* desaparece (es el `PENDING` interno: se ve *Not generated*).
- *Rejected* y *Discarded* abren el documento pero ya no se firma. Start / Complete con *Not generated*, *Rejected* o
  *Discarded* piden un consentimiento nuevo. El consentimiento **del caso** (Pending / Signed / Expired) no cambia.
- **Para el dev:** `ConsentProcedimiento` cambia sus valores; `AYUDA_CONSENTIMIENTO` (tooltips) reemplaza a
  `SIN_DOCUMENTO` y sale `AVISO_CONSENTIMIENTO`. Helpers nuevos: `consentimientoCerrado()` y `sinPedir()`. La columna no
  se sumó a Unassigned (la historia lo nombra; falta definirlo). Decisión en `clinical-mode.md` (2026-11-11). Storybook
  sin actualizar.

## 2026-11-10

### Insurance: buscador de suscripciones con chips ([#132](https://github.com/JulianGerardi/red-dental-studio/pull/132))
- **Search for an existing subscription**: cada resultado muestra **nombre · ID** y abajo **Carrier y Plan como chips**
  (carrier gris, plan celeste). La card elegida, igual. Entra en el ancho del campo y en el celular los chips bajan.
  Reemplaza a las columnas de #130 (Julián eligió esta variante entre tres, CON-3284).
- **Para el dev:** `ui/chip` suma `tone` (`blue` de siempre, `neutral`) y `title`. En `PersonSearchField`, `columnas`
  se reemplaza por `subtitulo` (texto al lado del nombre) y `chips` (`{ label, value, tone }[]`); sin esas props se ve
  como antes. Decisión en `insurance.md` (2026-11-10). Storybook sin actualizar.

### Ficha del paciente: Pending Signature cuando la Clinical Note queda sin firmar ([#131](https://github.com/JulianGerardi/red-dental-studio/pull/131))
- Al cerrar el encuentro en Clinical Mode (*End encounter*) y elegir **Remind me later**, la ficha del paciente muestra
  **Pending Signature** en el lugar de Start Encounter, como en red.dev (CON-4081, punto 6). Es un botón aparte, **sin
  desplegable**: abre el mismo diálogo *Clinical Note* y con *Review and sign* vuelve Start Enconter. Va en **tinte
  violeta sin borde** con el ícono de firma: ni la caja naranja de red.dev ni el relleno `#b45309` de la historia,
  porque el naranja se confundía con Pending Encounter (ámbar). Con el menú colapsado queda como ícono.
- **Para el dev:** `PendingSignatureButton` (`PatientSidePanel.tsx`) reemplaza a `EncounterButton` mientras
  `useNotaPendiente()` (`lib/notaClinica.ts`) sea verdadero; `ClinicalNoteDialog` lo prende y lo apaga. Usa `purple-fg` /
  `purple-bg`, sin tokens nuevos. No es un estado del botón de encuentro. Jira no tiene historia para esto: está como
  anomalía en `patient-dashboard.md` (2026-11-10). Storybook sin actualizar (pendiente de que Julián lo pida).

### Detalle del turno: inicio y fin, y Delete ([#129](https://github.com/JulianGerardi/red-dental-studio/pull/129))
- **Scheduling → detalle del turno**: el horario muestra inicio y fin al tamaño del resto de las filas ("08:15 AM –
  10:45 AM"), con la duración a la derecha y la fecha abajo; antes sólo se veía la hora de inicio, en grande.
- **Delete** (CON-2990), a la izquierda de Check In y del mismo ancho: sólo borra un turno `Proposed`, con
  `ConfirmDialog`. En los demás estados se ve apagado y dice por qué (tooltip y aviso). Se suma a la grilla un turno
  Proposed de ejemplo que no está en el Figma (Sofia Chen, miércoles 11:00 AM).
- **Para el dev:** `AppointmentDetailsDrawer` cambia `hora: string` por `inicio: number` (hora decimal) y suma
  `onDelete?` (sin la prop no muestra el botón; confirma adentro). `calendar-data.ts` suma `esEliminable(estado)`.
  Check In pasa a `ui/button`. La auditoría del borrado no se muestra (no hay backend). e2e en
  `tests/scheduling-delete.e2e.ts`. Decisiones en `scheduling.md` (2026-11-10). Storybook sin actualizar.

### Insurance: resultados del buscador de suscripciones en filas ([#130](https://github.com/JulianGerardi/red-dental-studio/pull/130))
- **Search for an existing subscription**: cada resultado es una fila con avatar, nombre e **ID** a la izquierda, y
  **Carrier** y **Plan** en columnas alineadas entre todas las filas (antes eran cuatro renglones apilados y sobraba
  espacio a la derecha). La card de la elegida usa el mismo formato. En el celular, Carrier y Plan bajan debajo del
  nombre. "Subscription:" pasa a "ID:", como el placeholder (CON-3284).
- **Para el dev:** `PersonSearchField` (`patients/form.tsx`) suma `columnas` (opcional: `{ label, value }[]`, en una
  grilla que se decide por el ancho de la card con `@container`). Sin esa prop se ve como antes. Decisión en
  `insurance.md` (2026-11-10). Storybook sin actualizar.

## 2026-11-06

### Lista de Patients: sin bajada, Rows per page, Overview y foto ([#128](https://github.com/JulianGerardi/red-dental-studio/pull/128))
- Patients ya no tiene bajada (era el texto de Locations). La tabla suma **Rows per page** (10, 20, 50) y el menú ⋮ de
  cada fila suma **Overview**, que lleva a la ficha. Si el paciente tiene foto (subida en su ficha), se ve en el avatar
  de la tabla y de Recent Patients. Las tres cosas, como en red.dev (CON-4080).
- **Para el dev:** `PersonCell` suma `photo`; `lib/usePhoto.ts` suma `fotoGuardada` y `clavePacienteFoto` (la misma
  clave que guarda la ficha). Decisiones en `patients.md` (2026-11-06). Storybook sin actualizar (pendiente de que
  Julián lo pida).

### Location: Insurance Defaults y bloqueos de desactivación ([#127](https://github.com/JulianGerardi/red-dental-studio/pull/127))
- **Settings → Locations → Insurance Defaults** (pestaña nueva, `?type=insurance-defaults`, epic CON-1173): Billing
  Provider (CON-3894), Rendering Provider (CON-3896), PPO Write-offs y aviso de no contratado (CON-4030), Place of
  Service (CON-3898) y autorización de nuevos subscribers (CON-3899), con los valores iniciales de CON-4029 y un solo
  **Save changes** al final. Perfiles y providers se eligen en un drawer abierto desde una card (**Select / Change**);
  los opcionales se quitan con la ✕.
- **Bloqueos**: un Billing Profile de Location (CON-4032) o un Primary Provider (CON-4031) elegido en los defaults de
  alguna Location no se desactiva; el aviso lista *Location — Setting* con links a esos defaults.
- **Para el dev:** datos en `data/insuranceDefaults.ts`; el store `billingProfilesStore` suma `defaultsDe`,
  `guardarDefaults`, `providerElegible`, `perfilElegible` y `referencias` (`guardarPrimario` puede devolver
  `'bloqueado'`). Componente `settings/LocationInsuranceDefaults.tsx` con `BloqueoDefaults`. `ConfirmDialog` suma
  `hideCancel`. Semilla: Sarah Stone es Primary Provider y está en los defaults de Bayside. e2e en
  `tests/insurance-defaults.e2e.ts`. Decisiones en `insurance-defaults.md`. Storybook sin actualizar.

### Working Hours: elegir días no los vincula y Open exige horas ([#126](https://github.com/JulianGerardi/red-dental-studio/pull/126))
- **Settings → Locations → Working Hours** (CON-1546): sale *Apply change to* (*All linked days*): elegir días aplica
  las horas en esta operación, no los vincula. Activar Open en un día cerrado abre **Set working hours** y el día queda
  Open recién al guardar (Cancel lo deja Closed). Save guarda todas las franjas en todos los días elegidos; Edit hours
  abre con las del día; validaciones de CON-1546. Cerrar un día vacía sus franjas, con Undo.
- **Para el dev:** `LocationHoursModal` pasa a `onGuardar(dias, rangos)` (antes un solo rango) y suma `iniciales`. El
  switch ya no abre el día: lo hace el Save. Decisiones en `locations.md` (2026-11-06). Storybook sin actualizar.

### Insurance: buscar, borrar y crear suscripciones como red.dev ([#124](https://github.com/JulianGerardi/red-dental-studio/pull/124))
- **Subscription Information**: el buscador es el de personas de la app. Cada resultado es una card con suscriptor,
  número de suscripción, carrier y plan, y busca en los cuatro datos. Sin elegir, la card va con guiones y **Manage
  Subscription** queda deshabilitado. Elegida: plan, estado y el tacho para **borrar** (CON-3282). Si tiene patient
  insurances, sale el error *Failed to delete subscription*; si no, pide confirmar.
- **Patient Information**: **Coordination Order se calcula** (primer orden libre entre los planes activos) y se va el
  select duplicado. Save suma el plan a la tabla.
- **New Subscription** (CON-3284): Carrier Name → Plan Name encadenados, Subscriber ID y Coverage Start obligatorios,
  aviso *Uncompleted fields*, fechas validadas y sin duplicados de suscriptor + plan. La nueva queda elegida. Sin Notes.
- **Menú del paciente**: Relationships & Billing pasa del ícono `Ban` a `Handshake`.
- **Para el dev:** `PersonSearchField` suma `nombre` y `texto` (qué nombre mostrar y dónde buscar). `SearchField` suma
  `emptyText` y `clearable`. Datos nuevos en `data/insurance.ts`: `SUSCRIPCIONES` (`enUso` bloquea el borrado),
  `etiquetaSuscripcion` y `PLANES_POR_CARRIER`. `ManageSubscriptionModal` recibe `suscripcion` y `NewSubscriptionModal`
  recibe `paciente`, `existentes` y `onCreada`. e2e en `tests/insurance.e2e.ts`. Decisiones en `insurance.md` y
  `patient-dashboard.md` (2026-11-06). Storybook sin actualizar.

### Rooms: cada turno afectado se edita aparte ([#125](https://github.com/JulianGerardi/red-dental-studio/pull/125))
- Al desactivar una sala con turnos, cada uno lleva **Edit appointment**: abre el drawer de la agenda y cambiarle el
  Operatory a otra sala activa lo saca de los afectados. **Confirm** cancela los que quedan y los pasa a la lista de
  espera (CON-1520).
- **Para el dev:** `NewAppointmentModal` suma `operatorios` (opciones del select Operatory). Turnos de ejemplo en horas
  en punto. Decisión en `locations.md` (2026-11-06). Storybook sin actualizar.

### Rooms de la locación con la lógica de red.dev ([#123](https://github.com/JulianGerardi/red-dental-studio/pull/123))
- **Settings → Locations → Rooms** (CON-404, CON-1520): misma caja que Working Hours, con switch *Active* / *Inactive*
  en la fila, *Edit room* y tacho. New Room pide Name* y Type* (Abbreviation pasa a opcional) y avisa el nombre
  repetido. Desactivar una sala con turnos los lista y los pasa a la lista de espera; apagar la última activa se pregunta.
- **Para el dev:** `Sala` (`data/location-detail.ts`) suma `activa` y `turnos`, con tipos en `TIPOS_SALA`;
  `NewRoomModal` recibe `nombresUsados` y `onGuardar(sala)`; `SwitchOpenClose` acepta `labels` y `label`. La pestaña
  de la locación va en la URL (`?type=rooms`). Decisiones en `locations.md` (2026-11-06). Storybook sin actualizar.

### Ficha del turno: Weight en vez del Height repetido ([#122](https://github.com/JulianGerardi/red-dental-studio/pull/122))
- La ficha flotante que abre un turno del Dashboard repetía **Height** en las dos medias filas (venía del Figma). Ahora
  la primera es **Weight** ("154 lb", ícono de pesa) y la segunda **Height** ("5 ft 8 in"), como en red.dev (CON-4072).
- **Para el dev:** sólo cambian los datos de ejemplo de `FILAS_DOBLES` en `dashboard/PatientDetailsPopover.tsx` (la
  key pasa a ser el label). Decisión en `dashboard.md` (2026-11-06). Storybook sin actualizar (pendiente de que Julián
  lo pida).

## 2026-11-04

### Calendarios con año editable y Country Code con todos los países ([#121](https://github.com/JulianGerardi/red-dental-studio/pull/121))
- **Todos los calendarios**: el año del encabezado se escribe (↑/↓ suma o resta uno); ya no hace falta ir con las flechas.
- **Country Code** en toda la app (Guardian, Settings, finanzas): los **245 países** con su **bandera**, de la A a la Z y con
  buscador por nombre o código. Formato "(+54) Argentina"; un valor viejo ("+1") se muestra como su país.
- Los selects abren **hacia arriba** si abajo no entran (también las sugerencias del buscador de personas).
- Guardian: el resumen de *Contact Information* muestra el teléfono aunque esté incompleto.
- **Para el dev:** `CountryCodeField` (`patients/form.tsx`) reemplaza a `SelectField label="Country Code"` y ya no recibe
  `options`. `SelectField` suma `icono` y `buscable`. Datos en `src/data/paises.ts` (`PAISES_TEL`, `paisDe`, `codigoDe`);
  bandera en `ui/country-flag.tsx`. Dependencia nueva `country-flag-icons`; `vite.config` no incrusta sus SVG en el JS.
  Detalle en `patients.md` (2026-11-04). Sin Storybook todavía.

### New Patient: Guardian para menores, como en 2.0 y con desplegables ([#120](https://github.com/JulianGerardi/red-dental-studio/pull/120))
- **CON-2858.** El paso **Guardian** (pestaña en Edit Patient) aparece sólo si el paciente es **menor de 18** y en el alta es
  obligatorio (*This patient is a minor and must have at least one guardian assigned.*). Adulto: General → Demography.
- Guardian: buscador de personas del sistema (elegida, no se le piden datos) o **Add New Person**, con sus datos en tres
  desplegables con resumen: *Personal Information* (abierto), *Contact Information* y *Address Information* (cerrados;
  se abren solos si falta algo). Después, *This person is also a guarantor* y *Relationship to Patient* (relaciones de 2.0).
- General: primero *Use this option only to link a person…*, después los datos y la cuenta del portal debajo del email.
  **Interpreter Required pasa a Demography.**
- **Para el dev:** pieza nueva `CollapsibleFields` (`patients/form.tsx`). `DatosPaciente` pierde `guardian` y suma
  `guardianNuevo`, `gFirst…gZip` y `guardianGarante`. `useFormPaciente(inicial, { portalVinculado, guardianMenor, nacimiento })`
  devuelve `menor` y `secciones`; `limpiarPaciente(d, menor)`. `PersonSearchField` ahora tiene `aria-label`. Detalle en
  `patients.md` (2026-11-04). Sin Storybook todavía.

### Billing Profile: Primary Provider con Save, textos más cortos y carriers de la A a la Z ([#119](https://github.com/JulianGerardi/red-dental-studio/pull/119))
- **CON-4004 / CON-4007.** *Is a Primary Provider* vuelve a aplicarse con el **Save** de la ficha (revierte lo del #118):
  la pestaña *Insurance / Billing Profile* aparece al guardar en Yes. Guardarlo en No pregunta **Deactivate Primary
  Provider?** (Cancel · Deactivate); el Cancel del pie descarta.
- Perfil inactivo: el aviso queda sólo con *This billing profile is inactive and cannot be edited.* Credenciales: *Tax
  identification type* y *number* en la misma fila. Alta de Location: sin *The profile is enabled only after you save.* ni
  *The location keeps operating*; *Complete the information…* pasa a `Alert` warning.
- Mock: 31 carriers nuevos en `ASEGURADORAS` (36, de la A a la Z) para ver Contracted With completo con su scroll interno.
- **Para el dev:** en `Employees.tsx`, `toggles.primario` es borrador y `guardar()` aplica `guardarPrimario` (con
  `ConfirmDialog` si se apaga). `CamposCredenciales`: el select de tipo lleva `sm:col-start-1`. Detalle en
  `billing-profile.md` (2026-11-04). Sin Storybook todavía.

## 2026-11-03

### Insurance / Billing Profile en Location y provider ([#118](https://github.com/JulianGerardi/red-dental-studio/pull/118))
- **CON-4021 · CON-4026 · CON-4027 · CON-4028.** Location suma la pestaña *Insurance / Billing Profile*: el switch *Use this
  Location as a Billing Provider* abre la configuración (NPI y TIN/SSN obligatorios) y se habilita con *Save and enable*.
  Activo: nombre editable, *Replace* de dirección/teléfono, drawer *Billing credentials* y *Contracted With*. Apagarlo
  pregunta y lo deja de lectura; reactivar conserva los contratos.
- **CON-4004 · CON-4005 · CON-4006 · CON-4007.** *Is a Primary Provider* (Provider Info) se aplica al switchear: prender crea
  o reactiva el perfil y muestra la pestaña; apagar pregunta y lo deja de lectura. Nombre, NPI y TIN/SSN de lectura.
- **CON-4033.** *Contracted With* lista los carriers de Settings › Billing; el que no tiene relación cuenta como *Not
  contracted*, así que uno nuevo aparece solo.
- **Para el dev:** nuevos `settings/BillingProfile.tsx` (piezas compartidas), `LocationBillingProfile.tsx`,
  `ProviderBillingProfile.tsx` y el store `data/billingProfilesStore.tsx` (`BillingProfilesProvider` envuelve Settings).
  `Toggle` suma `ariaLabel`. Cada card guarda por separado y salir con cambios pregunta. e2e en
  `tests/billing-profile.e2e.ts`. Detalle en `billing-profile.md`. Sin Storybook todavía.

### Relationships: sin archivado, Delete con confirmación y Contact sólo cuando falta ([#117](https://github.com/JulianGerardi/red-dental-studio/pull/117))
- **CON-4000.** Se retiraron Archive/Reactivate, el filtro `Active | Archived`, la pill *Archived* y el aviso de relación
  archivada en Add Relationship (las historias de archivar están canceladas).
- **CON-3999.** Vuelve *Delete relationship* con confirmación (*This action cannot be undone.*, Cancel / Delete en rojo).
  Borrado físico: el toast no ofrece Undo.
- **CON-3174.** Add Relationship pide el paso **Contact** con persona nueva o con una existente sin teléfono/dirección (email
  precargado); si ya los tiene, el drawer queda en Person · Relationship y la card usa su contacto.
- **Para el dev:** `MenuAcciones`/`PersonaCard` usan `onEdit`/`onDelete`; `RelationshipDialogs.tsx` suma
  `DeleteRelationshipDialog` y saca `ArchiveRelationshipDialog`, `ReactivateRelationshipDrawer` y `RelacionArchivada`;
  `AddRelationshipDrawer` ya no recibe `archivadas`/`onReactivar`. `PersonaDirectorio` suma `telefono` y `direccion`
  opcionales. Detalle en `relationships.md` (2026-11-03). Sin Storybook todavía.

## 2026-11-02

### Clinical Mode: una sola card de Informed Consent y Back del consentimiento vuelve al historial ([#116](https://github.com/JulianGerardi/red-dental-studio/pull/116))
- **CON-4052.** Al pasar de un caso a otro en el rail se apilaba una card de Informed Consent más (el bloque y la vista del
  caso compartían la misma `key`). Ahora hay **una sola card por caso**; versiones y consentimientos de cada procedimiento
  viven en Consent history (el reloj).
- Si un consentimiento se abre desde el Consent history, **Back vuelve a ese drawer**; desde la columna Consent o Sign now
  sigue volviendo al caso.
- **Para el dev:** el `ConsentBlock` lleva `key="consentimiento-<id>"`. `ConsentBlock` acepta `historial` / `onHistorial`
  (controlado desde `TreatmentPlanSection`; sin ellos funciona solo, como en las stories) y
  `abrirConsentimiento(id, desdeHistorial)`. Detalle en `clinical-mode.md` (2026-11-02). Sin Storybook todavía.

### New Patient: vincular a una persona que ya existe en el sistema ([#115](https://github.com/JulianGerardi/red-dental-studio/pull/115))
- En el paso General, *Use this option only to link a person that already exists in the system* cambia nombre,
  nacimiento y email por el buscador **Person\*** (empleados, contactos y suscriptores; quien ya es paciente no aparece).
  Al guardar, el paciente toma los datos de la persona elegida. Sin historia propia en Jira (relacionada: CON-2858).
- **Para el dev:** `src/data/personas.ts` es nuevo (`PERSONAS_SISTEMA`); `DIRECTORIO` se mudó ahí y
  `AddRelationshipDrawer` lo reexporta. `CamposGeneral` suma la prop opcional `vinculo` (sólo New Patient) y
  `PersonSearchField` suma `emptyText`. e2e nuevo: `tests/new-patient.e2e.ts`.

### Clinical Mode: el bloque Informed Consent con las firmas en su propia fila ([#114](https://github.com/JulianGerardi/red-dental-studio/pull/114))
- **CON-4052.** En el bloque Informed Consent de un caso, el título con su estado queda arriba con los íconos de historial
  y menú ⋮ a la derecha, y **Patient y Provider van en una fila propia debajo**, con el nombre siempre visible (antes se
  escondía con la card angosta). Mismo orden en escritorio y celular.
- **Para el dev:** `ConsentBlock.tsx` ya no usa `@container` ni el `sr-only @5xl:not-sr-only` de `FilaFirma`; las firmas
  van en un `span` con `basis-full`. Detalle en `clinical-mode.md` (2026-11-02). Sin Storybook todavía.

### Clinical Mode: acciones del procedimiento según su estado, columna Consent y firma del consentimiento ([#113](https://github.com/JulianGerardi/red-dental-studio/pull/113))
- **CON-4052.** El menú ⋮ de un procedimiento muestra, oculta o deshabilita Edit, Start, Complete, Refer, Discard,
  Discontinue y Delete según su estado y el del plan (Treatment Plan, Unassigned y Procedures del Overview). Start y
  Complete quedan deshabilitados, con tooltip, mientras el plan se planea (Planning, Pending, Presented) o espera el
  consentimiento; un plan descartado, cancelado o vencido sólo deja Edit.
- **Columna Consent** en las tablas de procedimientos (plan aceptado en adelante): abre el consentimiento del
  procedimiento (Not generated, Not sent, Pending, Signed, Not required).
- **Start y Complete** pasan por *Consent required*. **Sign now lleva a la pantalla del consentimiento** (ya no abre un
  drawer); con las dos firmas se confirma el cambio, y Back lo deja como estaba. Complete va directo al consentimiento
  (ya no pasa por *Complete Procedure*).
- **Pantalla del consentimiento** como red.dev: documento a todo el ancho y Patient Signature / Provider Signature en un
  **pop up de portal** (`ui/dialog`, excepción a "pop ups = drawer": representa una página externa).
- **Historial (el reloj)**: una sola línea de tiempo con el consentimiento del caso y el de cada procedimiento.
- **Para el dev:** `src/components/clinical/accionesProcedimiento.tsx` (matriz `accionesDe(estado, contexto)`, `ItemsAcciones`,
  diálogos Edit / Refer / Discard / Discontinue / Delete) y `ConsentDetail.tsx` (pantalla, `FirmaPaciente`, `FirmaProveedor`)
  son nuevos; `useFlujoConsentimiento` ahora recibe `onFirmar(ids, verbo)` para llevar al detalle. `EstadoCaso` suma
  In progress, Cancelled y Expired; `Procedimiento` suma `consentimiento`, `firmas`, `rubricas`, `nota`. Rollback ya no
  existe para procedimientos. Las variantes del prototipo son datos reales (casos c5 y c9, Unassigned); `?consent=<id>`
  abre el consentimiento de un procedimiento. Detalle en `clinical-mode.md` (2026-11-02). Sin Storybook todavía.

## 2026-10-30

### Insurance llena el alto del menú y scrollea adentro ([#112](https://github.com/JulianGerardi/red-dental-studio/pull/112))
- Insurance había quedado desactualizada frente a Treatments, Ledger y Documents (2026-10-25): scrolleaba la página
  entera y el menú del paciente se iba con ella. Ahora la tabla de planes y los dos paneles de abajo llenan el alto
  que deja el menú y scrollean adentro, igual que esas tres pantallas.
- De paso, **"Manage Subscription" baja al piso de su card** para quedar a la misma altura que Cancel/Save del
  panel de al lado.
- **Para el dev:** `src/pages/patients/Insurance.tsx` suma el wrapper `flex flex-col` y el mismo truco de
  `lg:relative/flex-1` + `lg:absolute/inset-0/overflow-y-auto` de `Treatments.tsx`; el botón Manage Subscription pasa
  de `mt-5` a `mt-auto`. Nuevo e2e en `tests/patient-dashboard.e2e.ts`. Detalle en `insurance.md` (2026-10-30).

## 2026-10-29

### Clinical Mode: el panel del examen estira el fondo hasta Findings ([#111](https://github.com/JulianGerardi/red-dental-studio/pull/111))
- En los exámenes (Extra Oral, Intra Oral, DentAssmt, los "Planned") el panel de la derecha quedaba corto frente a la
  lista de Findings y dejaba ver el gris de la página debajo. Ahora las dos columnas se estiran a la altura de la más
  alta y el fondo de cada panel (blanco, o el punteado de Extra/Intra Oral) llega hasta el borde.
- **Para el dev:** `ExamLayout` pasa de `lg:items-start` a `lg:items-stretch` y envuelve `children` en un `div
  flex-1`; `RegionExam`, `DentalAssessmentExam` y el `enConstruccion` de `ClinicalMode` suman `h-full`. Vitals
  (sin columna de Findings) no cambia. Detalle en `clinical-mode.md` (2026-10-29).

### Treatment Plan: Estimate details desde el Total Amount ([#110](https://github.com/JulianGerardi/red-dental-studio/pull/110))
- **CON-3710 / CON-2529.** El *Total Amount* del caso y el *Total amount* de las cards del Overview de Clinical Mode
  abren **Estimate details**: cinco totales y el desglose por visita y procedimiento (Amount charged, Allowable amount,
  Coverage %, Copayment, Deductible applied, Insurance portion, Insurance adjustment, Patient portion).
- Estados: Not calculated, Up to date, Update needed, Updating…, Update failed y Locked. Sólo se calcula en Planning
  (actualiza todas las alternativas del grupo); mover un procedimiento de visita la deja desactualizada y el caso
  muestra *Ins. est. update available*, que confirma con el modal de CON-2529.
- **Para el dev:** `components/clinical/EstimateDetails.tsx` (`EstimateDetails`, `PrototypeControls`, `situacionDe`,
  `estimacionEditable`) y `data/estimaciones.ts` (cálculo **mock** por categoría del CDT; el real es el de CON-2041).
  **`PrototypeControls` es de demo y no va a producto.** `PlanCard` pasa a `div` con un botón que la cubre y otro encima
  para el total. El `total` de cada caso ahora sale de la suma de sus fees. Storybook sin actualizar. Detalle en
  `clinical-mode.md` (2026-10-28).

### Clinical Mode: la tabla del Overview flota; Patient Dashboard termina en Address ([#109](https://github.com/JulianGerardi/red-dental-studio/pull/109))
- **Clinical Mode, Overview:** la Problem List / Procedures ya no va fija debajo del chart: se abre flotando desde el botón
  *View Problem List* (ícono de tabla), el mismo y en el mismo lugar que en los exámenes. La pantalla entra sin scroll en
  ventanas de ~1080px de alto.
- **Patient Dashboard:** la pantalla termina donde termina Address (el alto lo da el menú del paciente). Pending documents,
  Pending Task y Appointments scrollean adentro con alto fijo y cierran en la misma línea; Appointments ya no lleva
  "Show N more" desde `lg`, carga al scrollear.
- **Para el dev:** pieza nueva `ProblemListFlotante` (`components/clinical/ProblemListFlotante.tsx`), que `ExamLayout` y
  el Overview comparten. En `PatientDetail.tsx` la columna del medio es `lg:relative` con el contenido en `lg:absolute
  inset-0` y la fila lleva `lg:min-h-[56rem]`. Los e2e que usaban la tabla del Overview abren primero *View Problem
  List*. Storybook sin actualizar. Detalle en `clinical-mode.md` y `patient-dashboard.md` (2026-10-29).

### Pending Task/documents: vuelve el alto fijo, no salta al cambiar de tab ([#108](https://github.com/JulianGerardi/red-dental-studio/pull/108))
- Revierte el punto de "sin espacio en blanco" del PR anterior: cambiar de tab hacía crecer o achicar la card según
  cuántos ítems traía esa categoría. Pending Task y Pending documents vuelven al alto fijo del 2026-10-25 -se
  reparten el alto que deja el menú, sin acomodarse al total-, combinado con la carga al scrollear sin botón.
- **Para el dev:** `ui/show-more` pierde el modo de `cargarAlScroll` sin `llenarAlto` que se había sumado para esto
  (nadie más lo usaba); vuelve a tener sentido sólo junto con `enCaja` + `llenarAlto`, como en #105. Detalle en
  `patient-dashboard.md` (2026-10-29).

### Pending Task: tabs en vez de Filter; sin tab Activity; sin espacio en blanco ([#107](https://github.com/JulianGerardi/red-dental-studio/pull/107))
- Pending Task (Dashboard y Patient Dashboard) filtra por tipo con **tabs** en vez del Filter -vuelve el camino que
  el Dashboard había dejado por el embudo (2026-08-28)-. Pending documents cambia sus tabs de *All/Patient/Office* a
  **Overdue / Due this week / Later**, las mismas categorías que ya agrupaban la lista.
- Sale el tab *Pending Task / Activity* del Patient Dashboard (nunca tuvo una vista de Activity armada): el tab de
  tipo queda solo, a la derecha del título.
- Pending Task y Pending documents ya no fuerzan su alto al de Appointments: miden lo que pide su contenido, sin
  espacio de más, y recién pasado un alto máximo (~640px) entra el scroll interno.
- **Para el dev:** `ui/show-more` suma un modo de `cargarAlScroll` sin `llenarAlto` -sin alto fijo del que tirar,
  monta todas las filas de una (nada de tandas) y cap en `maxHeight`-; antes sólo tenía sentido junto con
  `llenarAlto`. `PendingDocuments` pierde la prop `llenar`. Detalle en `dashboard.md` y `patient-dashboard.md`
  (2026-10-29).

## 2026-10-28

### Pending documents: la misma funcionalidad de scroll que Pending Task ([#106](https://github.com/JulianGerardi/red-dental-studio/pull/106))
- El **Show more** de Pending documents se veía mal (no se notaba que había más cards). Ahora tiene la misma
  funcionalidad que Pending Task: sin botón, la caja arranca scrolleable y carga el resto sola al acercarse al final.
- **Para el dev:** `PendingDocuments.tsx` suma `cargarAlScroll={llenar}` a su `ShowMore` (mismo condicional que ya
  usaba `enCaja`/`llenarAlto`/`filas`). No hay prop ni componente nuevo: es la pieza de `ui/show-more` que se armó
  para el PR anterior. Detalle en `patient-dashboard.md` (2026-10-28).

### Patient Dashboard: Pending Task filtra por tipo y carga al scrollear ([#105](https://github.com/JulianGerardi/red-dental-studio/pull/105))
- Pending Task del Patient Dashboard suma el mismo **Filter** por tipo que ya usa el Dashboard (checkboxes Clinical
  Note / Lab Orders / Prescriptions / Referrals, nada tildado muestra todo), junto a los tabs Pending Task / Activity.
- La lista ya no tiene botón **"Show N more"**: la caja arranca scrolleable y, al acercarse al final, suma otra tanda
  de tareas sola, hasta mostrarlas todas.
- **Para el dev:** `ui/show-more` suma la prop `cargarAlScroll` (sólo tiene sentido junto con `enCaja` + `llenarAlto`);
  por ahora sólo la usa `PendingTaskList` del Patient Dashboard (`PatientDetail.tsx`) — Pending documents y el Pending
  Task del Dashboard siguen con el botón. El mock `TASKS` de `PatientDetail.tsx` pasa de ser las 9 tareas "Referrals"
  a repartirse entre los cuatro tipos. Detalle, anomalía de Jira anotada y qué validar con usuarios en
  `patient-dashboard.md` (2026-10-28).

### Extraoral e Intraoral: sin región elegida no se carga nada; New Procedure va a la región ([#104](https://github.com/JulianGerardi/red-dental-studio/pull/104))
- Como en red.dev: en Extra Oral e Intra Oral, Add Condition y Add Procedure sin región elegida en el gráfico no
  abren el drawer y avisan "Select at least one area on the chart to add a condition/procedure." (texto provisorio:
  no se pudo copiar el de red.dev).
- Add Procedure en esos exámenes ya no abre el New Procedure de diente: muestra las regiones elegidas como chips, sin
  alcance por diente ni Surfaces, y guarda el área de tratamiento Extra Oral / Intra Oral. Si se sacan todas las
  regiones dentro del drawer, no deja guardar.
- Se va "Not Localized" (lo pedían CON-1398/CON-1401; conflicto anotado en `clinical-mode.md`, 2026-10-28). La card
  del finding ya no muestra "Descriptors:" vacío.
- **Para el dev:** `ExamLayout` suma la prop `regiones` (`RegionesElegidas`) y `NewProcedureDrawer`, `regiones` /
  `onRemoveRegion`. Storybook sin actualizar (pendiente de que Julián lo pida).

### Edit Finding: el nombre sin el ícono del diente, que ya va en la fila del área ([#103](https://github.com/JulianGerardi/red-dental-studio/pull/103))
- En el Edit Finding de una condition en un diente, la fila del nombre ya no repite el ícono del diente: va una sola
  vez, en la fila **Tooth** que encabeza la rueda. Los tres Edit muestran ahora sólo nombre y estado arriba.
- **Para el dev:** `FilaNombre` (`clinical/dental/DatosHallazgo.tsx`) ya no recibe `alcances`; el ícono del área se
  pinta sólo con `FilaArea`. Anomalía (el Figma sí lo pone) en `clinical-mode.md` (2026-10-28). Storybook sin
  actualizar (pendiente de que Julián lo pida).

## 2026-10-27

### Las pestañas suben la mitad de lo que crece el panel al desplegarse ([#102](https://github.com/JulianGerardi/red-dental-studio/pull/102))
- Con la card de Patients abierta todo quedaba muy abajo y la pestaña de Confibot caía lejos. Ahora la columna del
  borde derecho sube la mitad de lo que crece el panel (siempre dentro de la ventana): en 1440×900 con Patients
  abierto, la pestaña de Confibot queda en y=637 en vez de 814.
- **Para el dev:** sólo `layout/DockFlotantes.tsx` (`top = baseY - crecimiento/2`). Documentado en `help.md`; Storybook
  sin actualizar (pendiente de que Julián lo pida).

### Confibot: el botón abre y cierra, con ícono de colapsar, y la hoja sin cruz desde md ([#101](https://github.com/JulianGerardi/red-dental-studio/pull/101))
- El ítem Confibot del sidebar abre y cierra el chat; activo muestra `PanelRightClose` (colapsar) en vez de `Bot` y el
  tooltip del rail dice "Hide Confibot".
- La cruz de la hoja de Confibot sólo queda en celular (`md:hidden`): desde md cierran el ítem del sidebar, la pestaña
  azul, Escape o clic afuera.
- **Para el dev:** `layout/Sidebar.tsx` y `help/Confibot.tsx`; `tests/confibot.e2e.ts` cierra con el sidebar en vez
  de la cruz. Detalle en `design-reference/figma/modulos/help.md` (2026-10-27). Storybook sin actualizar (pendiente
  de que Julián lo pida).

### El banner de avisos colapsado dice "pending notifications" ([#100](https://github.com/JulianGerardi/red-dental-studio/pull/100))
- Colapsado, el banner decía "4 pending tasks"; ahora dice "4 pending notifications" ("1 pending notification" en
  singular). Quedó afuera de lo publicado antes.
- **Para el dev:** sólo el texto en `NotificationBanner.tsx`. Documentado en `notifications.md`; la story del banner
  (`NotificationBanner.stories.tsx`) todavía dice "pending tasks" -Storybook sin actualizar, pendiente de que Julián lo
  pida-.

### Confibot: la pestaña azul queda pegada a la de Patients y la hoja se despliega abajo ([#99](https://github.com/JulianGerardi/red-dental-studio/pull/99))
- Con el chat abierto, la pestaña azul de Confibot ya no baja al final de la columna: queda pegada abajo de la de
  Patients (como en el default) y la hoja se despliega abajo de ella, así el botón de cerrar no se aleja. La card de
  Patients sigue empujando a la pestaña de Confibot hacia abajo.
- **Para el dev:** sólo cambia el orden de los hijos de `DockFlotantes` en `AppShell` (Patients, pestaña de Confibot,
  hoja de Confibot). `tests/confibot.e2e.ts` ajustado al nuevo orden. Documentado en `help.md`; Storybook sin
  actualizar (pendiente de que Julián lo pida).

### Clinical Mode: los Edit con el orden del mockup y "Edit Finding" también en el diente ([#98](https://github.com/JulianGerardi/red-dental-studio/pull/98))
- Los datos de arriba van en este orden: nombre con su estado → Creation date → Fee (sólo procedimientos) → Exams →
  Provider → el área de tratamiento al final, con su ícono en el cuadrado azul (CON-3700).
- El drawer de una condition en un diente se titula **Edit Finding** (antes "Edit Condition"): una condition
  cargada siempre es un finding. La fila **Tooth · "20 · Permanent"** es la cabecera de la card de la rueda de
  superficies; se fueron el título "Selected Area" y la cabecera interna.
- Edit Finding (diente y Extraoral/Intraoral) separa **General Information** y **Descriptors** en pestañas
  (`ui/tabs`), como Edit Procedure.
- **Para el dev:** el componente sigue llamándose `EditConditionDrawer` (sólo cambia el título); el área de
  tratamiento se lee con `areaDeTratamiento(finding)` y se pinta con `FilaArea` (`clinical/dental/DatosHallazgo.tsx`).
  Detalle en `design-reference/figma/modulos/clinical-mode.md` (2026-10-27). Storybook sin actualizar (pendiente de
  que Julián lo pida).

### Confibot y "currently being seen": columna en el borde derecho, como en las capturas ([#97](https://github.com/JulianGerardi/red-dental-studio/pull/97))
- Los dos recogidos viven ahora en una columna pegada al borde derecho. **Default:** las dos pestañas una abajo de
  la otra (Patients arriba, Confibot abajo). **Abrir Patients:** la card se despliega abajo de su pestaña y empuja a
  la de Confibot. **Abrir Confibot:** la hoja queda entre la pestaña de Patients (arriba) y la de Confibot (abajo de
  todo). Nada se pisa. Los paneles crecen en alto con una microanimación (~260ms, también al cerrar) y la columna se
  corre para arriba si no entra; el chevron de la pestaña gira al abrir.
- Recogido pasa a ser el estado por default en los dos (antes arrancaban como círculo arrastrable).
- **A validar:** el círculo arrastrable sigue en el código pero desde la pestaña no hay un clic para volver a él. Si
  ya no hace falta, se puede sacar (arrastre, botón de esconder, `useArrastrable`).
- **Para el dev:** `layout/DockFlotantes.tsx` (`DockFlotantes` + `PanelDock`); `AppShell` arma la columna con
  `PatientInSessionPopup`, `Confibot` y `ConfibotLanzador` en ese orden. Lo recogido se dibuja estático adentro de la
  columna (no `fixed`); lo demás no cambia. `tests/confibot.e2e.ts` reescrito para este flujo. Sin cambios de
  Storybook (la story de `PatientInSessionPopup` se ve recogida por el nuevo default hasta que se documente).
  Documentado en `help.md`.

### Confibot y "currently being seen": la hoja/card no tapa al otro flotante ([#96](https://github.com/JulianGerardi/red-dental-studio/pull/96))
- Al abrir Confibot, la pestaña de "currently being seen" quedaba encima de la hoja. Ahora cada flotante avisa el
  lugar que ocupa cerrado y la hoja/card del otro recorta su alto para no cruzarlo (8px de margen, mínimo 200px): con
  los dos en su lugar por default, el botón de Patients queda a la vista arriba de la hoja de Confibot.
- **Para el dev:** `altoSinPisar` y `RectFlotante` en `lib/useArrastrable.ts`; `ConfibotLanzador` y
  `PatientInSessionPopup` suman `onRect` y reciben `evitar` vía `AppShell` (props opcionales, Storybook compila sin
  cambios). El `z-[41]` de Patients queda de respaldo. Documentado en `help.md`; Storybook sin actualizar (pendiente
  de que Julián lo pida).

### Pestaña recogida: se queda al abrir y la hoja/card sale acoplada al borde ([#95](https://github.com/JulianGerardi/red-dental-studio/pull/95))
- Con Confibot o "currently being seen" recogidos en la pestaña del borde, abrir ya no los trae de vuelta al círculo:
  la pestaña se queda (chevron al revés y nombre a la vista) y la hoja o card sale pegada al borde derecho, arriba de
  la pestaña (abajo si la pestaña está en la mitad de arriba de la pantalla). Otro clic en la pestaña, Escape o un
  clic afuera la cierran.
- **A validar:** desde la pestaña ya no hay un clic para volver al círculo arrastrable. Propuesta si hace falta: un
  control chico en el encabezado ("Pin to screen").
- **Para el dev:** `Confibot` suma `acoplada` y `ConfibotLanzador` suma `onCerrar` (opcionales, Storybook compila sin
  cambios); `onTraer` ahora sólo abre el chat. El botón de la pestaña lleva `data-confibot-toggle`. En
  `PatientInSessionPopup` la lista se extrajo a `detalle` y se reusa en la card acoplada. `tests/confibot.e2e.ts`
  actualizado (la pestaña se llama "Open Confibot" / "Hide Confibot chat"). Documentado en `help.md`; Storybook sin
  actualizar (pendiente de que Julián lo pida).

### Confibot: la hoja no se sale de la pantalla y cierra con Escape o clic afuera ([#94](https://github.com/JulianGerardi/red-dental-studio/pull/94))
- Con el botón cerca de la mitad de la pantalla, la hoja de chat se iba por arriba y el botón de cerrar quedaba
  fuera de vista. Ahora el alto se achica al lugar libre (margen de 8px) y la lista de mensajes scrollea por dentro.
- La hoja cierra con Escape o con un clic afuera, como la card de "currently being seen". Ojo: un borrador sin
  enviar se pierde si se cierra así (lo ya enviado se guarda).
- **Para el dev:** el ítem *Confibot* del menú lateral lleva `data-confibot-toggle` para quedar excluido del clic
  afuera (su clic ya hace toggle). Documentado en `help.md`; Storybook sin actualizar (pendiente de que Julián lo
  pida).

### Confibot: el chat abre donde está el botón, no siempre abajo a la derecha ([#93](https://github.com/JulianGerardi/red-dental-studio/pull/93))
- La hoja de chat de Confibot ya no abre siempre en el mismo rincón fijo: abre anclada a donde esté el botón
  (arrastrado o no), creciendo hacia el lado con más lugar en pantalla, igual que la card de "currently being
  seen". En celular sigue siendo la hoja de abajo a todo el ancho.
- Como ahora puede abrir en cualquier parte, puede terminar pasando por donde está la pestaña de "currently being
  seen" (las dos caen cerca del borde derecho por default). Si se cruzan, "currently being seen" queda siempre
  visible y tocable arriba del chat, en vez de taparse del todo.
- **Para el dev:** `ConfibotLanzador` avisa su posición (`onPosicion`) y `AppShell` se la pasa a `Confibot`; las
  dos props son opcionales, Storybook sigue compilando sin tocar `Confibot.stories.tsx` (ahí la hoja sigue
  cayendo en el rincón fijo de siempre). `PatientInSessionPopup` sube de `z-30` a `z-[41]`. Documentado en
  `help.md`; Storybook sin actualizar (pendiente de que Julián lo pida).

### Confibot: cerrar el chat ya no remonta el botón; ícono y tooltip de esconder más claros ([#92](https://github.com/JulianGerardi/red-dental-studio/pull/92))
- Al cerrar el chat de Confibot, el círculo volvía a aparecer con la animación de "entra deslizándose desde el
  borde" cada vez. Ahora reaparece quieto en el mismo lugar, igual que la pestaña de "currently being seen".
- El botón de esconder (la flechita chica) cambia de una flecha simple a un ícono de "colapsar panel lateral", con
  un tooltip ("Tuck away" / "Hide") para dejar claro que esconde el widget a un costado, no lo cierra. Mismo cambio
  en los dos widgets.
- **Para el dev:** `ConfibotLanzador` suma una prop `oculto` -se queda montado pero sin dibujarse mientras el chat
  está abierto, en vez de que `AppShell` lo desmonte-, así no pierde la posición arrastrada ni reanima la entrada.
  Documentado en `help.md`.

### Pestaña recogida de Confibot y "currently being seen": ícono, un clic para abrir ([#91](https://github.com/JulianGerardi/red-dental-studio/pull/91))
- La pestaña escondida de los dos widgets ya no muestra el nombre siempre: va un ícono, y el nombre aparece recién
  al pasar el mouse. Al traerla de vuelta entra deslizándose desde el borde (no aparece de golpe ni se despliega
  desde un círculo), y ese mismo clic ya abre el chat o el popup -antes hacía falta un segundo clic sobre el botón
  de reposo-.
- **Para el dev:** de paso se corrigió un bug de `useArrastrable` (de la tanda anterior, #90): la posición por
  default se guardaba ya en el primer montaje, así que Confibot dejaba de apilarse arriba del FAB de "Appointment
  requests" en Scheduling (lo tapaba) apenas se visitaba cualquier otra pantalla antes. Ahora sólo persiste si ya
  había una posición guardada o si se arrastra de verdad. Documentado en `help.md` y `patients.md`; Storybook sin
  actualizar (pendiente de que Julián lo pida).

## 2026-10-26

### Confibot y "currently being seen": arrastrables, círculo en reposo, esconder al costado ([#90](https://github.com/JulianGerardi/red-dental-studio/pull/90))
- Los dos widgets flotantes se arrastran con mouse o touch a cualquier parte de la pantalla (se guarda la posición,
  no vuelve sola). En reposo son un círculo completo; abiertos (la card de "currently being seen", la hoja de
  Confibot) siguen con esquinas redondeadas. Confibot muestra sólo el ícono, sin el texto que aparecía al hover.
- Los dos se pueden esconder a una pestaña angosta pegada al costado derecho, a la altura donde se dejaron (antes
  Confibot se escondía pegado abajo; "currently being seen" no tenía esta opción).
- **Para el dev:** `useArrastrable` (nuevo, en `lib/`), compartido entre `ConfibotLanzador` y
  `PatientInSessionPopup`: pointer events, clampeado a la ventana, posición en localStorage. Cada componente maneja
  su propio estado de "recogido" (no comparten código ahí). Documentado en `help.md` y `patients.md`; Storybook sin
  actualizar (pendiente de que Julián lo pida).

### El título de la pestaña dice Confidentally ([#89](https://github.com/JulianGerardi/red-dental-studio/pull/89))
- La pestaña de la app decía `red-clone` (el nombre de la carpeta). Ahora dice `Confidentally`, como el sidebar.
- **Para el dev:** sólo `<title>` en `index.html`. Storybook no cambia: su pestaña sigue con el título que le pone
  Storybook por cada página.

### Favicon de la marca en la app y en Storybook ([#88](https://github.com/JulianGerardi/red-dental-studio/pull/88))
- La pestaña del navegador mostraba el rayo violeta por defecto de Vite. Ahora lleva la marca del sidebar (ícono
  `GalleryVerticalEnd` blanco sobre `#1a4da9`), en la app y en Storybook.
- **Para el dev:** `public/favicon.svg` cambia y se suman `public/favicon-32.png` y `public/apple-touch-icon.png`;
  `index.html` los enlaza. Storybook suma `staticDirs: ['../public']` y los PNG en `manager-head.html`. El título de la
  pestaña no cambia. Storybook sin actualizar (no hay stories nuevos).

## 2026-10-25

### Pending documents: la card llena su parte del alto, con "Show N more" y el scroll adentro de la lista ([#87](https://github.com/JulianGerardi/red-dental-studio/pull/87))
- Igual que Pending Task en el #85: las dos cards del centro del Patient Dashboard se reparten el alto que deja el menú,
  muestran las filas que entran enteras y *Show N more* abre el resto con scroll adentro, sin que la card crezca (antes
  Pending documents crecía y empujaba a Pending Task).
- **Para el dev:** `PendingDocuments` suma `llenar`; `ShowMore` con `filas` mide con la fila más alta de las dibujadas.
  Storybook sin actualizar.

### Tablas: el desplegable ya no lleva View full record ([#86](https://github.com/JulianGerardi/red-dental-studio/pull/86))
- El pie del detalle de una fila sale en Problem List, Procedures, Treatment Plan, Ledger y Billing: el desplegable ya
  tiene toda la información. En el Ledger queda sólo Apply credit. Sigue en el menú de los tres puntos de cada finding.
- **Para el dev:** `DetalleRegistro` y `DetalleMovimiento` / `LedgerRowDetail` pierden la prop `onVerTodo`; se elimina
  `VerRegistroCompleto` (`ui/detail-list`). Se pierde el atajo de un cargo de procedimiento del Ledger a Clinical Mode.

### Pending Task: la card llena el alto, con "Show N more" y el scroll adentro de la lista ([#85](https://github.com/JulianGerardi/red-dental-studio/pull/85))
- En el #84 Pending Task (Patient Dashboard) había pasado a mostrar todas sus tareas sin botón. Ahora la card sigue
  llenando el alto que deja el menú (sin hueco en blanco), muestra las tareas que entran enteras y *Show N more* abre
  el resto con scroll adentro de la lista, sin que la card crezca, como Appointments.
- **Para el dev:** `ShowMore` suma `filas` (selector de la fila, junto a `llenarAlto`, para listas agrupadas);
  `PendingTaskList` suma `llenarAlto`. En `PatientDetail.tsx` el mock de tareas pasa de 6 a 9 para que el botón exista.
  Treatments sigue sin *Show N more*. Storybook sin actualizar.

### Patient: Documents, Treatments y Ledger cierran al pie del menú; Pending Task y Treatments, completos y con scroll adentro ([#84](https://github.com/JulianGerardi/red-dental-studio/pull/84))
- Documents, Treatments y Ledger terminaban antes que el menú del paciente. Ahora la card de contenido llega al mismo
  nivel (Documents y Ledger con el pie de paginación abajo de la card).
- Pending Task (Patient Dashboard) y Treatments muestran todo de entrada, sin *Show N more*; la lista scrollea adentro de
  la card y, en Treatments, con un degradé abajo. Pending documents conserva su *Show 2 more*.
- **Para el dev:** `DataTable` suma la prop `llenar` (estira la tabla y deja el pie abajo, desde `lg`). Pending Task y
  Treatments usan un contenedor `lg:relative` con la lista en `lg:absolute lg:inset-0 overflow-y-auto`, así el alto de la
  fila lo sigue mandando el menú. Treatments ya no usa `ShowMore`. El e2e `patient-overview` pasa a esperar un solo
  *Show N more* y las 6 tareas. Storybook sin actualizar.

### Dashboard: la fila del turno no se rompe al expandir el menú lateral ([#83](https://github.com/JulianGerardi/red-dental-studio/pull/83))
- Con el menú expandido la lista de Appointments mide 381px, 3px por debajo del corte de 384px (`@sm`), y la fila saltaba de 86 a 139px: el provider
  ocupaba el renglón del medio y el botón (Check In / Check Out) quedaba solo en un cuarto renglón. Ahora el botón sube al renglón de Check In y los
  chips, y el provider queda último: 109px expandido; colapsado no cambia.
- **Para el dev:** una clase en `AppointmentRow` (`DashboardRows.tsx`): `order-last … @sm:order-none` en el provider; sólo afecta el layout angosto.

### Patient Dashboard: las tres columnas cierran al mismo nivel ([#82](https://github.com/JulianGerardi/red-dental-studio/pull/82))
- Pending Task (columna del medio) terminaba ~180px antes que el menú del paciente y Appointments, que llegan hasta el
  final de la página. Ahora la card llena el alto que le sobra y las tres columnas cierran juntas, como en la app de red.
- **Para el dev:** `PatientDetail.tsx`, la card de Pending Task suma `flex-1` (sólo crece; en celular no cambia nada).
  Documents, Treatments y Ledger tienen el mismo desnivel y no se tocaron. Storybook sin actualizar.

### La página termina a ras: sin el hueco de ~110px al final del scroll ([#80](https://github.com/JulianGerardi/red-dental-studio/pull/80))
- Comparado con la app de red, al final de cada página quedaban ~137px vacíos (en red, ~16px). Era la reserva de alto
  para el botón de Confibot, que desde que el contenido deja una columna a la derecha ya no hace falta en pantallas
  desde 640px. Ahora la página termina a 24px, igual que el padding de los costados; en celular se conserva la reserva.
- **Para el dev:** `AppShell`, `main`: `pb-24 sm:pb-28` pasa a `pb-24 sm:pb-0`. El botón de Confibot puede quedar sobre
  el padding interno de la última card (no tapa texto ni controles en las pantallas revisadas). Decisión en
  `figma/README.md` → Responsive (2026-10-25). Storybook sin actualizar.

## 2026-10-24

### Clinical Mode: Extraoral e Intraoral con el gráfico del Figma, Edit drawers y buscadores ([#79](https://github.com/JulianGerardi/red-dental-studio/pull/79))
- **Extraoral e Intraoral** muestran el PNG del Figma sin ninguna región marcada (`RegionDiagram`, base común;
  `ExtraOralDiagram`, `IntraOralDiagram` nuevo) con una zona clickeable por región. El SVG propio de #78 se descarta.
  La pestaña Intra Oral deja de ser placeholder (`IntraOralExam`, y `RegionExam` como examen común). Sin región
  elegida, Add Condition carga como "Not Localized".
- **Edit Procedure / Edit Condition / Edit Finding** con el diseño del Figma: `EditFindingDrawer` elige el drawer según
  el finding (procedimiento, condition en un diente, condition sin diente). Edit Finding suma Notes y Treatment Area
  (CON-2770). `DescriptorFields` pasa a control segmentado en toda la app. Pie: Cancel a la izquierda, Save a la derecha.
- **Buscadores**: `ui/search-picker` (`SearchPicker`, nuevo): nada hasta escribir, resultados en cards en un desplegable,
  lo vinculado en una card azul. En New Procedure el buscador es independiente de la lista del catálogo.
- **Para el dev:** `Finding.fee?` (Fee de Edit Procedure, de `precioUcr()` en `data/finanzas.ts`), `INTRAORAL_REGIONS`,
  token `--color-region-active`. `RegionConditionDrawer` recibe regiones como `string[]`. Storybook sin actualizar en
  esta tanda: las historias que eligen de una lista van a tener que escribir en el buscador.
- **Pendiente:** nombres del resto de las zonas del Intraoral, la rueda de superficies del Figma (BC/B/D/M/P/PC/O) vs.
  la nuestra, y los assets limpios de red.dev para reemplazar la reconstrucción de los PNG.

### Clinical Mode: guía visual de descriptores y Extraoral con gráfico de regiones ([#78](https://github.com/JulianGerardi/red-dental-studio/pull/78))
- **Guía visual de descriptores** (`DescriptorFields`, nuevo): doce filas de una sola elección —Quantity, Symmetry,
  Size, Shape, Borders, Colors, Surface, Consistency, Mobility, Pain, Bleeding, Exudate—, tomadas de la app real
  (grabaciones de pantalla en Extraoral e Intraoral). Se eligen al crear una condition (paso *Descriptors* en Add
  Condition) y se corrigen después desde Edit Finding, ya precargadas. Add/Edit Procedure no cambia.
- **Extraoral** deja el placeholder genérico: `ExtraOralDiagram` (gráfico de 4 vistas de cabeza, SVG propio, 7
  regiones clickeables con multi-selección) y `RegionConditionDrawer` (Add Condition por región, no por diente;
  catálogo de condición propio —Atrophy, Blister, Abscess—, con la misma guía de descriptores como paso 2).
- **Para el dev:** `Finding` suma `kind?: 'procedure' | 'condition'` y `descriptors?: Record<string, string>`.
  `ExamLayout` suma `onCondicion?: () => void` (reemplaza el `NewProcedureDrawer` genérico por el drawer propio de un
  examen) y el hook `useFindingsEstado`. `DrawerActions` suma `nextLabel` opcional (default "Next Step", no cambia
  ningún otro drawer).
- **Pendiente, sin inventar:** los límites exactos de cada región del gráfico (sin fuente vectorial real), el
  catálogo completo de condiciones de Extraoral/Intraoral, y si la card de un finding debería mostrar la condition en
  negrita como la app real (afectaría a todos los exámenes). Ver `figma/modulos/clinical-mode.md` (2026-10-22 y
  2026-10-24).

### Docs: Storybook al final de la tanda y la lógica de la app linkeada a Jira ([#76](https://github.com/JulianGerardi/red-dental-studio/pull/76))
- **Storybook al final.** Documentar en Storybook consume mucho crédito: ahora se hace como último paso, cuando Julián lo
  pide, después de que la app esté aprobada y publicada. Antes de eso sólo va la sección con fecha del `.md` del
  módulo. El "subilo" publica la app; el Storybook tiene su propio "subilo" al final. Sin cambios de código: `ds:check`
  sigue corriendo en el deploy con `continue-on-error`.
- **Jira.** La lógica de la app (reglas de negocio, estados, flujos) está en el proyecto `CON`; las historias de abril
  de 2026 son las más detalladas. Las del label `design-system` son de diseño y no se usan. Cada `.md` de módulo trae
  un bloque **Jira** con sus epics e historias, e `design-reference/jira.md` los indexa.
- **Para el dev:** sólo `CLAUDE.md`, `design-reference/jira.md` (nuevo) y el bloque **Jira** en
  `design-reference/figma/modulos/*.md` y en `design-reference/figma/README.md`. El mapeo historia → módulo salió de los
  títulos: si una historia quedó en el módulo equivocado, corregirla en `jira.md` y en el `.md` del módulo.

### Patients y toda la app: achicar el margen de la pestaña "Currently being seen" ([#77](https://github.com/JulianGerardi/red-dental-studio/pull/77))
- El margen que reserva `AppShell` para que la pestaña flotante no tape kebabs ni filas reales (PR #73) pasa de 64px a
  24px: los 64 se sumaban por encima del padding propio de la página en vez de contarlo, y dejaban una franja vacía a
  la derecha mucho más ancha que cualquier otro margen de la app.
- **Para el dev:** `AppShell.tsx`, `sm:pr-16` → `sm:pr-6` en el `<main>`. No se tocó `PatientInSessionPopup`.

## 2026-10-22

### New/Edit Patient según el Figma nuevo, archivar y reactivar relaciones, buscador de persona en desplegable ([#75](https://github.com/JulianGerardi/red-dental-studio/pull/75))
- **New Patient:** tres pasos General → Guardian → Demography; Guardian y Demography son opcionales y siempre están.
  **Edit Patient** (menú de la tabla y lápiz del dashboard del paciente): pestañas con los datos precargados y **Save Changes**
  desde cualquier sección; cambiar de pestaña no guarda; si falla algo en otra sección se marca la pestaña y se lleva al campo.
  New Patient ya no trae *Link a person that already exists* ni *Select Person* (el Figma nuevo no los dibuja). Las anomalías del
  Figma y cómo se resolvieron están en `modulos/patients.md`.
- **Relationships (CON-3958):** *Delete relationship* pasa a **Archive relationship** (no borra: queda en Archived); reactivar desde
  un drawer de revisión; Add Relationship avisa si ya hay una archivada (*Open reactivation*); Edit Relationship pide confirmar
  *Remove Guardian access*; filtro **Active / Archived** en la pantalla.
- **Buscador de persona:** las sugerencias flotan en un desplegable pegado al input y la elegida lleva una ✕ para quitarla.
- **Para el dev:** `NuevoPaciente` → `DatosPaciente` (store) y `usePatients().datosDe(id)`; `components/patients/PacienteCampos.tsx`
  (secciones + `useFormPaciente`), `pages/patients/EditPatientModal.tsx` nuevo, `NewPatientModal` pierde `title`/`forceGuardian`/`editId`;
  `components/patients/RelationshipDialogs.tsx`; `MenuAcciones` usa `onArchive`/`onReactivate` en vez de `onDelete`. Nuevos:
  `ui/section-notice`, `Tabs.alerta`, `Drawer.tabs`, `DateField.valorInicial`.

## 2026-10-20

### New Procedure: vincular un finding o un diagnóstico pide un procedimiento ya cargado ([#74](https://github.com/JulianGerardi/red-dental-studio/pull/74))
- El drawer de Add Procedure/Add Condition guardaba todo junto al final (Procedure, Surfaces, Link to finding, Link to
  diagnosis), así que nada quedaba cargado hasta terminar los cuatro pasos, aunque vincular pide un procedimiento que
  ya exista.
- Ahora el paso de Procedure (y Surfaces, si el procedimiento va en superficie) termina en **Save**: guarda el
  procedimiento ahí mismo, sin vínculos. Recién con eso guardado **aparecen** los pasos Link to finding y Link to
  diagnosis, para vincularlo. Existing sin superficie sigue igual (un solo paso, Save).
- **Para el dev:** `NewProcedureDrawer` separa `onSave` (crea el procedimiento y devuelve su id) de `onLink` (guarda
  `linked`/`diagnoses` sobre ese id, sin crear uno nuevo). Quien lo use tiene que devolver el id en `onSave` y pasar
  `onLink`.

### Buscar una persona se ve igual en toda la app, y la sombra del pie del drawer que no se disparaba ([#72](https://github.com/JulianGerardi/red-dental-studio/pull/72))
- **Buscar una persona** (Patient y Provider de New Appointment, Select Person de New Patient, Select Subscriber y
  Dependent Patient de Insurance) ya no es un menú flotante con una línea de texto: las sugerencias y la elegida son
  cards con avatar y hasta dos líneas de datos (DOB, email…), borde azul y un visto al elegir — el diseño de Add
  Relationship → Select person, ahora compartido. De paso corrige dos bugs en Select Subscriber (rótulo "Plan name"
  mal copiado, y la card de la elegida se mostraba siempre aunque no se hubiera elegido a nadie).
- **`ui/drawer`:** la sombra que avisa "seguís con scroll" (agregada el 2026-10-19) nunca se disparaba con ningún
  alto de ventana: el `ResizeObserver` se armaba con la ref del contenido todavía en `null`. Arreglado con ref por
  callback (`useState` en vez de `useRef`).
- **Para el dev:** `patients/form.tsx` suma `PersonSearchField` (junto a `SearchField`, con la prop `lineas`);
  `AddRelationshipDrawer` ahora lo usa en vez de tener su propio bloque de búsqueda. `ui/drawer` cambia
  `scroll`/`contenido` de `useRef` a `useState` + `ref={setScroll}`/`ref={setContenido}`.

### Margen reservado en AppShell para que "Currently being seen" no tape contenido en tablet ([#73](https://github.com/JulianGerardi/red-dental-studio/pull/73))
- Auditoría UX en tablet: la pestaña fija de "quién está en el sillón" (`PatientInSessionPopup`, borde derecho,
  centrada verticalmente) quedaba encima de kebabs, badges y filas reales en ocho pantallas (Dashboard, Patients,
  Patient Dashboard, Insurance, Ledger, Settings → Locations, Notifications, Help), porque de 640 a ~1500px el
  contenido llega hasta ese mismo borde.
- **Para el dev:** `AppShell` suma `sm:pr-16` al `main` -mismo mecanismo que ya reserva `pb-24 sm:pb-28` para
  Confibot-, así ningún panel o tabla llega nunca hasta donde flota la pestaña. No se tocó `PatientInSessionPopup`.

### El banner amarillo, borde sólo abajo ([#71](https://github.com/JulianGerardi/red-dental-studio/pull/71))
- `border` (las cuatro caras) pasa a `border-b`: arriba, a la izquierda y a la derecha el aviso ya está pegado al
  header, al rail y al borde de la ventana, así que esas caras no necesitan línea propia.

### El banner amarillo sin esquinas redondeadas, y colapsable ([#69](https://github.com/JulianGerardi/red-dental-studio/pull/69))
- Sin `rounded-lg`: con el aviso ya de punta a punta y sin padding, las esquinas redondeadas no correspondían.
- Nuevo: una flecha para **colapsar el aviso entero** a una tira angosta con el total ("4 pending tasks"), que se
  vuelve a abrir con un clic. Es distinto de la X que ya existía, que sólo oculta la tarea puntual que se esté
  mostrando (sigue sin leer en la campana); la flecha nueva no toca ninguna tarea, sólo el estado visual del aviso.
- **Para el dev:** `NotificationBanner` suma estado local `colapsado` (`useState`, no persiste entre sesiones);
  `ChevronUp` junto a la X cuando está abierto, tira con `ChevronDown` cuando está colapsado.

### Salas: más aire entre el encabezado y la primera card de la línea ([#70](https://github.com/JulianGerardi/red-dental-studio/pull/70))
- Al desplegar una sala, la primera card quedaba pegada a la línea que separa el encabezado de la línea del día; ahora hay 12px.
- **Para el dev:** `LineaDelDia` (`OperatoryCard.tsx`): `pt-1` pasa a `pt-3`.

## 2026-10-19

### Patients y Billing: la barra lateral termina a la altura de la tabla, sin hueco ni disparejo ([#68](https://github.com/JulianGerardi/red-dental-studio/pull/68))
- Recent Patients (Patients) y Find Patient (Billing) ya no adivinan un número fijo de filas: toman el alto medido de
  la columna de la tabla y muestran las que entren completas ahí, sin dejar hueco ni pasarse.
- **Para el dev:** `ui/show-more` suma `llenarAlto` (sólo junto con `enCaja`, sólo en el panel `flex-1` de verdad: mide
  la primera fila + `ResizeObserver` en vez de usar `limit` fijo). `children` tiene que devolver las filas sueltas, no
  envueltas en un único contenedor (`<ul>`). Piso de `min-h-[220px]` para cuando la tabla es muy corta.

### Pending Task con el diseño de Pending documents, Pending documents primero y salas con color ([#67](https://github.com/JulianGerardi/red-dental-studio/pull/67))
- **Pending Task** (Dashboard y Patient Dashboard) toma el diseño de Pending documents: grupos por tipo, filas en una caja
  con divisores y, en cada una, ícono del tipo, pills *Requested* y *Expired date*, vencimiento, documento y *Complete this
  Task*. En el Patient Dashboard, **Pending documents va primero** y Pending Task abajo.
- **Las salas vuelven a tener el color de su estado** (verde, azul, rojo) sobre el acordeón.
- **Para el dev:** `PendingTaskList` nuevo; `TaskRow` (`DashboardRows.tsx`) rehecho y sin `DocYVencida`; `OPERATORY_SURFACES`
  vuelve a `OperatoryCard.tsx`. `PatientDetail.tsx` usa `PendingTaskList` y cambia el orden de los dos bloques.

### El banner amarillo, sin el tope de ancho de la página ([#66](https://github.com/JulianGerardi/red-dental-studio/pull/66))
- Ajuste sobre el PR #62: el banner amarillo medía lo mismo que el `max-w-[1400px]/1800px` de `ANCHO_PAGINA` (el
  mismo tope que el título y las cards), así que en pantallas muy anchas seguía con aire a los costados en vez de ir
  de punta a punta de verdad. Ahora mide el 100% de la columna de contenido (sidebar aparte).
- **Para el dev:** `NotificationBanner` deja de usar `ANCHO_PAGINA`; es un único `<div role="status" className="w-full …">`, sin wrapper.

### Billing y Patients: título pegado al buscador ([#65](https://github.com/JulianGerardi/red-dental-studio/pull/65))
- Find Patient (Billing) y Today Appointments / Recent Patients (Patients): el encabezado del panel baja de 52 a 40px y
  el cuerpo arranca sin padding arriba. Today (Billing) usa la medida de las cards compactas de Patients.
- **Para el dev:** se aplica con `[&>header]:min-h-10` y `pt-0` en esos paneles (`TITULO_PEGADO` en `Billing.tsx`);
  `Panel` no cambia.

### Billing: todo a la vista sin scroll ([#63](https://github.com/JulianGerardi/red-dental-studio/pull/63))
- Find Patient muestra 3 pacientes y "Show N more" abre el resto con scroll adentro; Today pasa a filas compactas y las
  5 cards de arriba llevan menos padding. La tabla de Recent Billing Activity muestra 8 filas por página (antes 15).
- **Para el dev:** `Stat` suma la prop `compacta`; `BuscarPaciente` usa `ui/show-more` con `LIMITE_PACIENTES = 3`; el
  tamaño de página es `PAGINA_ACTIVIDAD = 8`. El e2e de Billing espera `Showing 1 to 8 of 21 entries`.

### Dashboard: anillo de sala, Patients today variable y Waiting Room filtrada sin hueco ([#60](https://github.com/JulianGerardi/red-dental-studio/pull/60))
- El anillo azul de la sala elegida ya no se corta contra el borde del scroll al elegir Operatory 1 (la primera de la
  tira). "Patients today" vuelve a variar por sala (12/10/4) en vez del número fijo e igual en las seis. Elegir una
  sala ya no repite su nombre en cada fila de Waiting Room (el chip del título ya lo dice) y el panel filtrado abraza
  sus filas en vez de dejar un hueco blanco enorme debajo.
- En New Appointment, paso 1: con poco alto de ventana el último campo quedaba cortado contra el pie sin ningún aviso.
  Arreglado en `ui/drawer` (vale para todos los drawers): el pie lleva una sombra elevada mientras el paso siga con
  scroll.
- New Appointment: las sugerencias de Patient y de los dos Provider llevan una segunda línea (fecha de nacimiento y
  email del paciente; email del provider), que antes faltaba.
- **Para el dev:** `OperatoryStrip` suma `scroll-p-1.5`; `dashboard-data.ts#salas()` recibe un array de números en vez
  de uno fijo; `AppointmentRow` suma la prop `ocultarOperatorio`; el wrapper de Waiting Room en `Dashboard.tsx` agrega
  `self-start` con sala elegida; `Drawer` mide con `ResizeObserver` si falta contenido por ver; `SearchField` suma la
  prop opcional `subtext` (sin ella no cambia nada para sus otros usos).

### El banner amarillo sin padding arriba ni a los costados ([#62](https://github.com/JulianGerardi/red-dental-studio/pull/62))
- El aviso de tareas pendientes va pegado al header y a los bordes del contenido de la página (antes tenía
  `px-4 pt-4 sm:px-6`). El ancho y el orden interno no cambiaron.
- **Para el dev:** `NotificationBanner` — el wrapper de `ANCHO_PAGINA` pasa a `px-0 pt-0`.

### Dashboard: salas como acordeón, Waiting Room independiente y fila de tres que entra en la pantalla ([#64](https://github.com/JulianGerardi/red-dental-studio/pull/64))
- **Rooms** pasa a ser la tercera de tres columnas, con el diseño del artifact: tocar una sala despliega la línea del
  día de esa sala (hora, paciente, motivo, profesional, Complete / Upcoming) y ya no filtra la Waiting Room. "Patients
  today" es la cantidad de turnos de la sala.
- **Waiting Room independiente**, con su propio Filter por operatorio.
- **Fila de tres que entra en la pantalla desde 1280px:** Appointments, Waiting Room y Rooms toman el alto de la ventana
  y scrollean adentro; abajo de 1280px sigue como antes. **Pending Task va abajo, a todo el ancho**, y su fila muestra
  el estado (Requested) en una pill debajo del tipo.
- **Para el dev:** `OperatoryStrip` se borra; `OperatoryList` + `OperatoryCard` (`turnos`, `abierta`, `onToggle`,
  `onSelect`) y `LineaDelDia`. `Panel` suma `scroll`; hook `useAltoRestante`. `TaskRow` usa `StatusPill` para el estado. `Appointment.motivo` (mock). `AppointmentRow`
  baja TR/CC junto a Check In con `@sm`. El e2e del Dashboard se reescribió (ya no hay Show more a 1440px).
  Además, `tests/scheduling-linked-visit.e2e.ts` busca las sugerencias por el comienzo del nombre: la segunda línea que
  sumó #60 las había roto.

### Dashboard: tocar un turno abre la ficha flotante ([#61](https://github.com/JulianGerardi/red-dental-studio/pull/61))
- La fila del turno (Appointments y Waiting Room) abre la ficha del paciente flotando al lado, como la card; antes sólo
  el nombre. El botón de acción, el kebab y los links no la abren. La ficha es la del Figma `4430:57474`, ya existente.
- **Para el dev:** `AppointmentRow` (`DashboardRows.tsx`) suma `onClick` en `[data-appt-row]` que llama a `onSelect`;
  ignora clics dentro de `button, a, [role=menu], [role=menuitem]`. El botón de acción hace `stopPropagation`.

### Patients: el scroll de Today Appointments y Recent Patients queda adentro de la caja ([#59](https://github.com/JulianGerardi/red-dental-studio/pull/59))
- Al abrir "Show N more", la lista ya no agranda el panel: mide lo mismo que cerrada y scrollea adentro, así la barra no
  se sale de la grilla de la tabla.
- **Para el dev:** `ShowMore` suma `enCaja`; lo pasan los dos paneles de `pages/Patients.tsx`. El resto de las listas
  conserva el crecimiento hasta `min(70vh, 640px)`.

### Clinical mode: ConfirmProcedureDialog y ClinicalNoteDialog pasan a ConfirmDialog ([#58](https://github.com/JulianGerardi/red-dental-studio/pull/58))
- Los dos rearmaban `Dialog` a mano (botones propios, colores sin token) en vez de usar `ui/confirm-dialog`, el patrón
  que ya sigue el resto de la app para una pregunta de sí/no. No es un pop up nuevo, es la corrección de dos piezas que
  no seguían el sistema ya definido.
- **Para el dev:** mismas props y comportamiento externo en los dos componentes. En `ConfirmProcedureDialog`
  (`clinical/dental/`) el checklist de condiciones vinculadas va como children de `ConfirmDialog`. En
  `ClinicalNoteDialog` (`ClinicalTopBar.tsx`), cerrar con Esc o clic afuera ahora también cuenta como "Remind me later".
  *Elements / ConfirmDialog* suma una fila en Specs › Where.

### Detalle del Ledger y Billing más corto, con un solo "View full record" ([#57](https://github.com/JulianGerardi/red-dental-studio/pull/57))
- En el detalle de una fila: los pies **View procedure / View payment / View adjustment** pasan a **View full record**,
  igual que en Procedures y en los findings. Se van **Adjustment reason** (ya es el título), **Payment methods** y las
  frases explicativas de debajo de Financial details y de las aplicaciones.
- **Para el dev:** `LedgerRowDetail` usa `VerRegistroCompleto` (`ui/detail-list`) y pierde `Motivo` y `MetodosDePago`. El
  e2e de Ledger busca ahora *View full record*.

### Billing: sin los saldos del garante ni la columna Balance ([#56](https://github.com/JulianGerardi/red-dental-studio/pull/56))
- Con un paciente elegido se van *Guarantor Unapplied Credits* y *Guarantor Open Balance*, y la tabla pierde la columna
  Balance (también el campo Balance del detalle de la fila y de *View full record*): son de la cuenta en todas las
  locations y la pantalla filtra por una. *Find Patient* sigue mostrando el Balance de cada paciente: queda a decidir.
- **Para el dev:** `ActividadReciente` pierde `creditos` y `saldo`; Billing pasa `saldo: undefined` al detalle y al
  registro completo. `creditosNoAplicados` y `saldoDe` quedan en `data/billing.ts` sin uso en la tabla.

### Patients: Today Appointments con el nombre como link ([#55](https://github.com/JulianGerardi/red-dental-studio/pull/55))
- El nombre de cada fila de *Today Appointments* lleva directo a la ficha del paciente, como ya hacía *Recent
  Patients*. El kebab sigue igual (Edit, Go to appointment).
- **Para el dev:** `AppointmentCardCompacta` (`dashboard/AppointmentCard.tsx`) pasa el nombre a `Link`; el id sale de
  `slug(appt.name)`, ahora exportado de `data/patientsStore.tsx` (el turno no trae el id del paciente). *Recent
  Patients* ya mostraba sólo 10 con scroll interno desde el 13 de octubre, no se tocó.

### Dashboard: la sala vuelve a ser opcional y quedan las salas con scroll horizontal ([#54](https://github.com/JulianGerardi/red-dental-studio/pull/54))
- Se deshace lo de #50 salvo el scroll: sin sala elegida por defecto; tocar una filtra sólo la Waiting Room y tocarla de
  nuevo (o el chip ✕) la suelta. Appointments muestra todas las salas y recupera su Filter. "Patients today" vuelve al 12
  fijo del dato. Se conserva la tira en una fila con scroll horizontal.
- **Para el dev:** `OperatoryStrip` `onElegir(sala | null)` (toca la elegida para soltar); `Dashboard.tsx` recupera `salas`
  y `salaEspera`. Datos: Operatory 6 Available y un turno de Sofia Chen en Operatory 4 se mantienen.

### Overview: el chart de DentAssmt de sólo lectura y Treatment Plan hasta abajo ([#53](https://github.com/JulianGerardi/red-dental-studio/pull/53))
- El chart del Overview de Clinical Mode es el mismo de DentAssmt, sin controles, con lo mismo cargado. La pieza de la
  última condición queda resaltada; la última condición cambia al cargar otra con Add Condition y *Show details* lleva
  al examen donde se cargó. Treatment Plan llega hasta el final de la tabla en desktop. Las caries oclusales salen en rojo.
- **Para el dev:** `OdontogramaOverview` / `OdontogramaLectura` (`clinical/OdontogramaOverview.tsx`),
  `dental/estadoOdontograma.ts` (estado compartido de la librería), `useUltimaCondicion()` en `ExamLayout`, `llena` en
  `TreatmentPlanList`. `Odontogram` ya no se usa en la app (queda en el Builder).

### La flecha de desplegar, en toda fila que se despliega ([#52](https://github.com/JulianGerardi/red-dental-studio/pull/52))
- El Ledger y Ledger Transactions (Patient Payment, Credit Adjustment, Post Payment) se desplegaban sin flecha; Billing,
  Problem List y Treatment Plan la tenían. Ahora todas llevan la misma flecha al inicio y el detalle arranca en la primera
  columna. Una fila que navega o abre un drawer sigue sin flecha.
- **Para el dev:** `RowChevron` nuevo en `ui/data-table.tsx`; lo usan DataTable (`rowDetail`), `TablaProcedimientos`,
  el Ledger y `LedgerAllocationTable`. `LedgerRowDetail` suma `sangria`. *Audit / Tables in the app* marca una tabla
  que se despliegue sin flecha.

### Dashboard: sala siempre elegida, "Patients today" que coincide y salas con scroll horizontal ([#50](https://github.com/JulianGerardi/red-dental-studio/pull/50))
- **La sala elegida filtra Appointments y Waiting Room** (antes sólo la sala de espera) y **siempre hay una**, la primera
  por defecto; tocar otra la cambia. El chip junto al título dice cuál. El filtro por operatorio de Appointments sale
  (lo reemplaza la sala); Pending Task conserva el suyo.
- **"Patients today" es la cantidad de turnos de esa sala** (era un 12 fijo): coincide con las cards que se ven.
- **Las salas van en una fila con scroll horizontal** (232px mínimo, snap) en lugar de "Show N more".
- **Para el dev:** `OperatoryStrip` pierde `ShowMore`; `elegida` es la sala mostrada y `onElegir(nombre)` la cambia (sin
  soltar). `Dashboard.tsx` calcula `patientsToday` de `dia.appointments`; se van `salas` (filtro) y `salaEspera`. Datos:
  Operatory 6 Available y un turno nuevo en Operatory 4. e2e en `tests/dashboard.e2e.ts`.

## 2026-10-18

### Topbar: locación, buscador y perfil más chicos ([#51](https://github.com/JulianGerardi/red-dental-studio/pull/51))
- Locación y buscador pasan de 32 a **28px** de alto (texto de 13 y 12px, íconos de 14px) y el botón del perfil de 40 a 32px
  (avatar de 28). La campana ya medía 28; el botón del menú sigue en 32.
- **Para el dev:** `h-7` en `LocationSelector.tsx` y en `GlobalSearch`; `Avatar size={28}` en `MenuCuenta`.

### Un solo avatar de persona en toda la app ([#49](https://github.com/JulianGerardi/red-dental-studio/pull/49))
- Pacientes, providers, empleados y la cuenta usan el avatar de la card de Appointments: cuadrado con esquinas
  redondeadas, azul con iniciales blancas. Se van los círculos (Patients, Employees, Relationships, panel del paciente)
  y el celeste del equipo. Esquina con el token nuevo `--radius-avatar` (27%, `rounded-avatar`).
- **Para el dev:** `<Avatar initials size photo />` de `ui/avatar` (se va `AvatarFallback`; tamaños 24 a 72 en
  `AVATAR_SIZES`). `PersonCell` pierde `tone`; `EditableAvatar` recibe `size` en vez de `avatarClassName`. No escribir
  avatares a mano. Storybook: *Elements / Avatars*.

### Topbar: el saludo un poco más separado del botón del menú ([#48](https://github.com/JulianGerardi/red-dental-studio/pull/48))
- Entre el botón de expandir el menú y el saludo hay 14px en lugar de 8. Nada más cambia.
- **Para el dev:** `gap-3.5` en el bloque izquierdo de `Topbar.tsx`.

### El icono 3D va sólo en el saludo, y el texto más chico ([#47](https://github.com/JulianGerardi/red-dental-studio/pull/47))
- El calendario del saludo ("Sunday - October 18, 2026") pasa a ser el emoji 📅, 3D como la manito. El campo de fecha y
  *Today* vuelven al icono lineal (lo de #43 se revierte). El saludo baja de 19 a 16px.
- **Para el dev:** se va `emojiFecha` de `ui/date-picker.tsx`; `Saludo.tsx` usa 📅 en vez de `CalendarDays`.


### Icono de calendario 3D en la fecha del Dashboard ([#43](https://github.com/JulianGerardi/red-dental-studio/pull/43))
- El campo de fecha ("Feb 28, 2026") y el botón *Today* usan el emoji 📅 / 🗓️ (3D, como la manito del saludo) en lugar
  del icono lineal. La tira de números, los formularios y el Date filter no cambian.
- **Para el dev:** `emojiFecha` en `ui/date-picker.tsx`; `DatePicker variant="toolbar"` lo usa. Para otro icono 3D, el
  mismo componente con el emoji que corresponda.

### Patients: barra lateral, Recent Patients de vuelta y sin el link "Patients ⌄" ([#44](https://github.com/JulianGerardi/red-dental-studio/pull/44))
- *New Patient* pasa a la fila del título; la barra lateral (*Today Appointments* / *Recent Patients*, de vuelta con
  los últimos 10) arranca a esa misma altura. Las dos listas usan `ui/show-more` (4 turnos, 3 pacientes): nunca queda
  una fila cortada. Se saca el link "Patients ⌄" de arriba, que no abría nada.
- **Para el dev:** `BotonVerTodos` se va de `pages/Patients.tsx`; para una lista larga nueva, `ui/show-more`.

### Dashboard: botón por panel, íconos de Pending Task a la derecha y más gente en la agenda ([#45](https://github.com/JulianGerardi/red-dental-studio/pull/45))
- **Appointments** siempre muestra **Check In** (verde) y **Waiting Room** siempre **Check Out** (azul): la acción la
  decide el panel. **Cancel** sale del Dashboard; si se quiere, va como opción del kebab.
- **Pending Task:** en angosto, el documento y *Expired date* van contra el borde derecho, alineados con el botón azul.
- **Día de la demo con más gente:** 6 en la sala de espera, repartidos entre las salas (el filtro por sala tiene a quién
  mostrar).
- **Para el dev:** `Dashboard.tsx` pasa `accion` según el panel; `dashboard-data` ya no trae `accion`. `AccionTurno`
  sigue aceptando `'Cancel'`. e2e actualizado en `tests/dashboard.e2e.ts`.

### Dashboard: Pending Task como tercera columna ([#40](https://github.com/JulianGerardi/red-dental-studio/pull/40))
- Appointments, Waiting Room y Pending Task se reparten el ancho desde 1280px. Entre 1024 y 1280, Pending Task queda
  abajo, a lo ancho; más angosto, una columna. Sin componentes nuevos: sólo la grilla de `pages/Dashboard.tsx`
  (`xl:grid-cols-3`; el panel lleva `lg:col-span-2 xl:col-span-1`).

## 2026-10-17

### Consent required al completar o empezar un procedimiento sin firma ([#46](https://github.com/JulianGerardi/red-dental-studio/pull/46))
- Nuevo diálogo **Consent required** para CON-3927, CON-3946 y CON-3950 (prototipo de Julián *Consent modals revised*):
  sale al tocar *Complete* en un caso aceptado de Treatment Plan y *Start* en la tabla Procedures del Overview, cuando el
  consentimiento del procedimiento no está firmado. Dos variantes: **No consent sent** (manda el documento y sigue, sin
  segunda confirmación) y **Signature pending** (sigue con la firma pendiente, con *View consent*); las dos ofrecen
  *Sign now* y *Cancel*. Si el caso todavía no se aceptó, no hay diálogo: aviso de error *Procedure cannot be updated*
  con *View case*.
- **Para el dev:** `clinical/ConsentRequiredDialog.tsx` (`ConsentRequiredDialog`, `consentimientoRequerido`,
  `avisarCasoNoListo`, `CASO_LISTO`); textos en `CONSENTIMIENTO_REQUERIDO` (`data/treatment-plan.ts`). `ui/confirm-dialog`
  suma `icon="warning"`, `otherAction` y `loading`. `aviso.ok/error/warn/info` aceptan `{ titulo, texto }` además de un
  string. Decisiones en `figma/modulos/clinical-mode.md`. No se pudieron leer los tickets de Jira en esta sesión (el
  conector de Atlassian no estaba conectado): conviene cotejar contra sus criterios de aceptación.

### New Appointment: visita linkeada a otro turno ([#41](https://github.com/JulianGerardi/red-dental-studio/pull/41))
- Si la visita del plan que se elige ya está linkeada a otro turno, su fila lo muestra (fecha, hora, estado e info) y
  Save pregunta *Move treatment visit?*: *Move visit* la mueve al turno nuevo; *Cancel* vuelve al drawer sin cambios.
  Es una pregunta, no un tercer paso: así el indicador siempre dice dos.
- **Para el dev:** `Visita.vinculada`, `TurnoVinculadoInfo` y `MoverVisitaDialog` en `TreatmentPlanPicker.tsx`.
  `ConfirmDialog` ahora devuelve el foco al botón que lo abrió (aplica a todas). Storybook: *Components / Scheduling /
  TreatmentPlanPicker* y *NewAppointmentModal*. e2e nuevo: `tests/scheduling-linked-visit.e2e.ts`.

### Scheduling: View rediseñado ([#39](https://github.com/JulianGerardi/red-dental-studio/pull/39))
- El filtro **View** tiene el diseño nuevo: Status en una fila, Providers con buscador y de a dos, Rooms al costado con *Current view* y pie con resumen,
  Cancel y Save. Es un popover bajo el botón: Save guarda la vista; Cancel, ✕, Escape o clic afuera la descartan. En tablet y celular se reacomoda.
- **Para el dev:** `ViewMenu` (en `ViewFiltersPanel.tsx`) reemplaza al panel absoluto y a `data-view-trigger`; `Scheduling` guarda `vista`
  (`VistaCalendario`) pero la grilla todavía no filtra. Sale `Group`; entran `OpcionFiltro`, `GrupoFiltro` y `SeccionFiltro`. Storybook:
  *Components / Scheduling / ViewFiltersPanel*.

### Patient Overview: Pending Task y Pending documents a la izquierda, Appointments en su columna ([#42](https://github.com/JulianGerardi/red-dental-studio/pull/42))
- El Overview del paciente pasa a dos columnas desde 1024px: a la izquierda Pending Task y debajo Pending documents; a
  la derecha Appointments (280px) del alto de las dos, con 7 turnos a la vista. Abajo de 1024px, una columna. Mismo
  contenido, otro orden.
- En una columna angosta, la fila de Pending documents baja el vencimiento y el botón a un segundo renglón en vez de
  aplastar el nombre.
- **Para el dev:** `PatientDetail.tsx` (grilla `lg:grid-cols-[minmax(0,1fr)_280px]`, `TOPE.turnosColumna` con `useMedia`);
  `PendingDocuments.tsx` (`basis-56` + `ml-auto`). Storybook: *Pages / Parts / Patient Overview* y *PendingDocuments →
  Narrow column*. Nuevo e2e `tests/patient-overview.e2e.ts`.

### Detalle del registro en Clinical Mode y Treatment Plan; detalle por tipo en Ledger y Billing ([#30](https://github.com/JulianGerardi/red-dental-studio/pull/30))
- **Clinical Mode:** el detalle de Procedures y Problem List ordena sus filas por importancia (Treatment, Procedure consent, Findings, Referral, Lab order; en un problema, Procedures, Treatment, Referral, Lab order, Source exam). *View full record* también sale del menú de cada finding de los exámenes y las filas de Treatment Plan se despliegan con el mismo detalle. Las pills van de a una por dato, chicas y con minúscula inicial.
- **Ledger y Billing:** la fila se despliega según su tipo (Procedure, Charge Adjustment, Patient Payment, Credit Adjustment) con Location, Financial details y las transacciones aplicadas; Billing lo muestra con un paciente elegido. Lo del cobro vive sólo ahí, no en Clinical Mode. Insurance Payment sigue con los datos de siempre.
- **Para el dev:** `ui/detail-list` (`ListaDetalle`, `FilaDetalle`…), `LedgerRowDetail` / `DetalleMovimiento` (lo usa Billing), `RecordDetail` con `registroDePlan`, `registroDeHallazgo` y `useVerRegistro`; Clinical Mode acepta `?case=` y `?procedure=`. Datos: `APLICACIONES` en `data/ledger.ts` y `APLICACIONES_BILLING` en `data/billing.ts`. Storybook: *Components / UI / DetailList*, *Ledger / LedgerRowDetail*, *Clinical / RecordDetail*, *Pages / Parts / Billing*.

### Dashboard: filas en cards, salas arriba con color y filtro, colores por acción y saludo animado ([#31](https://github.com/JulianGerardi/red-dental-studio/pull/31))
- **Filas en cards:** las de Appointments, Waiting Room y Pending Task (también el Pending Task del Patient Dashboard)
  van cada una en su card interna, con 12px entre una y otra.
- **Salas en una tira arriba** que llena el ancho (mínimo 232px por card; las que no entran, a "Show N more"), con el
  **color de su estado** (borde y fondo de su pill). **Tocar una sala filtra la Waiting Room**: la elegida lleva el
  anillo azul, las demás se apagan y el filtro va como chip junto al título. Las salas se llaman "Operatory 1…6", como
  en los turnos.
- **Appointments y Waiting Room a la par**, a todo el ancho desde 1024px. **Un color por acción:** Check In verde,
  Check Out azul, Cancel rojo. Link a **preguntas frecuentes** (Help) al lado de Today. Salen la fecha de arriba del
  título y la línea de alcance de la fecha.
- **Topbar:** "Hi! Dentist Sarah" se escribe y deja la fecha del día con un calendario, una vez por sesión.
- **Para el dev:** `Button` suma la variante `success`. `ACCION_TURNO` (`AppointmentCard`) mapea acción → variante y
  `AccionTurno` suma `'Check In'`. Nuevos: `dashboard/OperatoryStrip` (`elegida`, `onElegir`) y `layout/Saludo` (usa
  `sessionStorage` `saludo-visto`). `OperatoryCard` suma `enPagina` con `OPERATORY_SURFACES`, `seleccionada`,
  `atenuada` y `onClick` (botón con `aria-pressed`). `ListGroup` pone cada hijo en un `<li>` con `TARJETA_INTERNA`;
  `ShowMore` no lleva degradé si la lista abierta no scrollea; `AppointmentRow` pasa a columnas desde `@4xl`. Storybook:
  nuevas *Components / Dashboard / Operatory strip* y *Components / Layout / Greeting*. e2e en `tests/dashboard.e2e.ts`.

### Patient Dashboard sin huecos y breadcrumbs del paciente ([#37](https://github.com/JulianGerardi/red-dental-studio/pull/37))
- El menú del paciente baja hasta el final de la pantalla y Pending Task y Appointments terminan a la misma altura: el
  Overview cierra parejo, sin espacios grises.
- Las siete pantallas del paciente llevan **Patients / John Smith / sección** en lugar del "‹ Patients" (el Overview
  termina en el paciente; Edit Patient también lo tiene). Las de primer nivel (Patients, Billing, Dashboard, Settings,
  Profile…) no llevan; Profile mostraba un "Settings" suelto y ya no.
- **Para el dev:** componente nuevo `components/patients/PatientBreadcrumb` (`migasPaciente`), no armar el rastro a
  mano. `PatientSidePanel` va con `lg:self-stretch` (el contenedor ya no necesita `lg:items-start`). `Breadcrumb` suma
  foco visible y `aria-current`. Storybook: *Elements / Breadcrumb* (reemplaza a *Components / UI / Breadcrumb*) y
  *Components / Patients / PatientBreadcrumb*. e2e nuevo: `tests/patient-dashboard.e2e.ts`.
- Todos los breadcrumbs (también los de Settings) separan los tramos con **"/"** en lugar de la flecha.

## 2026-10-13

### Billing en el menú lateral, sin menú: sus tablas, sólo en Settings ([#36](https://github.com/JulianGerardi/red-dental-studio/pull/36))
- El ítem **Billing** del menú lateral va directo a su pantalla, sin menú flotante. **Fee Schedules, Carriers y Coverage
  Table** quedan sólo en Settings → Billing; ahí el ítem marcado es Settings.
- **Para el dev:** se borran `BillingItem` y `billingMenu` (`NavigationPreview`); Billing es un ítem más de `NAV` y
  `SettingsItem` queda activo en todo `/settings/*`. En *Elements / Navigation → States*: *Billing* y *Settings menu ·
  Billing tables*.

### Billing: bento con Find Patient arriba, la tabla hasta abajo y los botones del paciente dentro del panel ([#33](https://github.com/JulianGerardi/red-dental-studio/pull/33))
- Bento: izquierda los números y Recent Billing Activity; derecha Find Patient (a la altura de los números) y Today.
  Las dos columnas terminan juntas: la tabla muestra 15 filas por página y Find Patient scrollea adentro.
- Con un paciente, los botones de pago van arriba del título de su actividad y el bento guarda el alto del resumen.
- **Para el dev:** `Stat enFila` alinea etiqueta, número y bajada entre cards con subgrid. `AccionesPaciente` (con
  `ui/button` md, en el `top` del Panel) reemplaza a `EncabezadoBilling`. La columna derecha va absoluta desde `lg`
  y toma el alto de la izquierda (`--billing-alto` con paciente). Tres pacientes más en `data/billing.ts`.

### Notifications sin Pending ni Archived, el ojo y el banner de punta a punta ([#34](https://github.com/JulianGerardi/red-dental-studio/pull/34))
- Notifications queda con dos estados (sin leer y leída) y dos pestañas (*Inbox* y *Unread*): se van Pending, Archived,
  archivar y el menú ⋮ (sólo tenía acciones de archivar). La acción de la fila es un ojo: *Mark as read* / *Mark as
  unread*. El banner amarillo va de punta a punta del contenido en toda la app, con la X sola a la derecha.
- **Para el dev:** `EstadoNotificacion` es `'unread' | 'read'` y `Notificacion` ya no tiene `archivada`; el store pierde
  `archivar`. `delBanner` = tareas sin leer no ocultas. `NotificationBanner` pasa a `w-full` con la X en `ml-auto`. Las
  tareas pendientes de ejemplo quedan sin leer (Unread 8) y las archivadas se sacan.

### Confibot vuelve a flotar abajo a la derecha ([#35](https://github.com/JulianGerardi/red-dental-studio/pull/35))
- Vuelve el botón flotante de Confibot (el de antes de pasar al menú): se estira a "Confibot" con el mouse o el foco, se
  recoge con la flechita en una pestaña al pie y eso se recuerda entre visitas. En Scheduling se apila arriba de
  Appointment requests; no se dibuja con el chat o un CoachMark abiertos. El ítem del menú lateral se queda.
- **Para el dev:** `ConfibotLanzador` y `useConfibotRecogido()` en `help/Confibot.tsx`, montados por `AppShell`, que
  vuelve a reservar su alto al pie del `main` (`pb-24 sm:pb-28`). Una pantalla con su propio botón flotante abajo a la
  derecha llama a `useFabDePagina()` (`help/HelpProvider.tsx`) y Confibot se apila arriba. Token nuevo
  `dash-blue-glow`. Storybook: *Components / Help / Confibot*.

### Menú lateral en blanco ([#38](https://github.com/JulianGerardi/red-dental-studio/pull/38))
- El fondo del menú lateral pasa de gris (`#fafafa`) a **blanco**, en escritorio y en el panel del celular. El bloque del
  logo sigue azul; hover, ítem activo y menús flotantes no cambian.
- **Para el dev:** el `aside` de `Sidebar.tsx` usa `bg-white` en lugar de `bg-surface-subtle` (el token sigue en uso en
  otros lados). En *Elements / Navigation → Specs → Colors*.

### Edit Carrier: las dos casillas en la misma fila ([#32](https://github.com/JulianGerardi/red-dental-studio/pull/32))
- En Edit Carrier › *Information*, *Do not include Dental Diagnostic Codes* y *Do not bill Insurance* van lado a lado, cada
  una bajo una de las columnas de arriba (en el celular, apiladas). El drawer New Carrier no cambia.
- **Para el dev:** en una página con campos de a dos, las casillas van en el mismo `grid gap-4 sm:grid-cols-2`; en los
  drawers siguen apiladas.

### Listas largas con "Show more" y scroll: Dashboard, Patient Dashboard y Treatments ([#29](https://github.com/JulianGerardi/red-dental-studio/pull/29))
- Con muchas cards o mucha información se ven unos pocos y **"Show N more" abre el resto con scroll adentro**, sin
  estirar la página; "Show less" vuelve. Dashboard: 5 turnos, 5 en espera, 6 salas y 5 tareas. Patient Dashboard: 3
  tareas, 3 turnos y 4 documentos pendientes. Treatments: 4 planes. Con un día real (`?day=busy`) el Dashboard pasa de
  10.614px a 1.381px de alto.
- Turnos, sala de espera y tareas van en **filas** en lugar de las cards grandes, con el mismo contenido (TR, CC, Check
  In, Check Out o Cancel, Edit appointment; Requested, documento, Expired date, fechas, Complete this Task) y la hora en
  la caja gris de la card. Documents Manager toma el encabezado de las tablas por defecto (buscador de 36px con Search) y
  Last Update a la izquierda.
- **Para el dev:** componentes nuevos `ui/show-more` (`ShowMore`, *Elements / Show more*), `ui/list-group`
  (`ListGroup`, filas en caja con el tope) y `dashboard/DashboardRows` (`AppointmentRow`, `TaskRow`); usarlos para toda
  lista larga en vez de apilar cards. La acción del pie de la card de turno es `accionTurno` y la de la tarea
  `completarTarea` (card y fila hacen lo mismo). `SettingsPageHeader` acepta ir sin `bajada`. `DIA_CARGADO` en
  `dashboard-data.ts` (`?day=busy`). Dos reglas nuevas en `CLAUDE.md`: listas largas y "rediseñar no es cambiar el
  contenido".

## 2026-10-12

### Appointments del Patient Dashboard y solicitudes de Scheduling: una sola card ([#27](https://github.com/JulianGerardi/red-dental-studio/pull/27))
- Los turnos del Patient Dashboard recuperan la barra de 3px a la izquierda que tienen las solicitudes de *Appointment
  requests*, y las dos cards pasan a ser la misma: barra y pill del mismo color (Booked azul, Fulfilled verde, No Show
  ámbar, Cancelled rojo; ASAP rojo, lista de espera azul), avatar, nombre de hasta dos renglones y acciones con
  `ui/button` sm. El panel de solicitudes pasa a 280px, el ancho de la columna Appointments del paciente.
- **Para el dev:** componente nuevo `components/scheduling/TarjetaTurno.tsx` (`TarjetaTurno`, `BARRA_TONOS`), base de
  `PatientAppointmentCard` y `SolicitudCard`; no armar otra card de turno a mano. La solicitud deja la pill y los botones
  con hex en `style`. En *Elements / Appointment cards* y *Components / Scheduling / TarjetaTurno*.

### Fecha del Dashboard alineada con el filtro de Notifications ([#28](https://github.com/JulianGerardi/red-dental-studio/pull/28))
- El selector de fecha del Dashboard y el filtro de Notifications comparten campo y calendario. El Dashboard muestra
  "Feb 28, 2026" (antes 28-02-2026), con texto medium, hover gris y anillo de foco; los formularios siguen en dd-mm-aaaa.
  El `DatePicker` usa el popover de Radix (Escape, foco de vuelta al campo, se da vuelta si no entra) y hoy se marca en
  azul y negrita en los dos calendarios.
- **Para el dev:** `MonthCalendar` es el calendario de toda la app (no armar uno a mano); `fechaTriggerClasses` el campo.
  `DatePicker` suma `variant="toolbar"` para la fecha de una pantalla; `field` sigue por defecto en formularios. Los días
  llevan `aria-label` con la fecha completa. Página *Components / UI / DatePicker* con la estructura completa.

### Notifications: filtro de fecha y grupos por mes ([#26](https://github.com/JulianGerardi/red-dental-studio/pull/26))
- Con muchas notificaciones, un campo de fecha junto a las pestañas: un clic filtra un día, el segundo arma un rango;
  atajos (Today, Yesterday, Last 7/30/90 days), punto en los días con notificaciones y la ✕ para sacarlo. Las fechas
  acotan las pestañas, la lista y las acciones en lote; sin resultados, el vacío ofrece *Clear dates*. Lo de más de una
  semana se agrupa por mes, y Today / Yesterday / This week cuentan días de calendario.
- **Para el dev:** componente nuevo `ui/date-filter` (`DateFilter`, `DateFilterPanel`), en *Elements / Date filter*;
  usarlo para filtrar listas por fecha (el `DatePicker` sigue para campos de formulario). `grupoDe` devuelve un string
  (grupos por mes) y hay `fechaDe` / `diasAtras` en `data/notificaciones.ts`; el store suma `HISTORIAL` (datos de
  ejemplo). El `Token` del kit ya lee bien `primary` y `accent`.

## 2026-10-10

### Sombras más suaves (cards y pop ups) y Today Appointments con sombra ([#25](https://github.com/JulianGerardi/red-dental-studio/pull/25))
- Arreglo: en escritorio el panel *Today Appointments* de Patients se veía sin sombra. La barra lateral que lo envuelve
  tenía `overflow-hidden` y le recortaba la sombra; ahora se ve igual que los paneles del Dashboard. El alto sigue topado
  al de la tabla y la lista de turnos scrollea adentro, como antes.
- Sombras más suaves, en dos alturas. Las cards madre (paneles, cards de las pantallas del paciente, Settings, Clinical
  Mode, Billing y los números del Dashboard) quedan casi planas: sólo una sombra de contacto que marca el canto, en vez
  del halo gris al 25%. Los pop ups que flotan sobre la pantalla (el detalle del paciente de la card de turno, el
  selector de locación, filtros, Appointment requests, Patient in session, los flotantes de Clinical Mode, Confibot y
  CoachMark) llevan una sombra propia, un poco más alta, igual para todos.
- **Para el dev:** `--shadow-panel` cambia de valor, `shadow-stat` se borra (`StatCard` y `StatStrip` usan
  `shadow-panel`) y hay un token nuevo, `shadow-floating`, para los pop ups flotantes. Card madre: `shadow-panel` /
  `TARJETA_PANEL`; pop up flotante: `shadow-floating`; nunca una sombra a mano. Regla nueva en
  *Elements / Cards → Specs* (*Shadow room*): una card no va dentro de un contenedor con `overflow-hidden`; para topar el
  alto, el scroll va adentro de la card.

### Drawers: campos de a dos y del mismo ancho, Post payment y New Carrier ([#24](https://github.com/JulianGerardi/red-dental-studio/pull/24))
- Regla de Julián para toda la app: en los drawers los campos van de a dos y del mismo ancho. Post payment ordenado
  (fecha y monto, tipo y a quién se aplica) y más ancho, para que Ledger Transactions entre entera; la tabla sin ícono.
  New Carrier con las dos casillas una debajo de la otra. La regla se aplicó en unos 20 drawers y en los formularios del
  Ledger (cuatro columnas iguales, títulos sin ícono).
- **Para el dev:** `grid gap-4 sm:grid-cols-2` y cada campo llena su celda; nada de anchos fijos, `flex-wrap` ni tres por
  fila. Sólo Notes y la búsqueda de paciente o persona van a lo ancho. Casillas apiladas, `FieldLabel` y `control()`.
  `ui/drawer` suma `2xl` (1000px). Nuevo `npm run ds:campos` (con Storybook andando) mide los campos de todos los
  drawers. `data/clinicalItems.ts` pierde `ancho: 'full'`. Regla en *Components / UI / Drawer → Specs → Fields*.

## 2026-10-09

### Chips con la ✕ a la derecha en todo el sistema ([#23](https://github.com/JulianGerardi/red-dental-studio/pull/23))
- *Selected area* de New Procedure y de New Condition (Radiography) y las franjas de Working Hours de Locations pasan al
  `Chip` del design system: celeste, texto azul y la ✕ a la derecha (antes a la izquierda, con tamaños y azules
  distintos). El *+N* de Working Hours toma el mismo alto y color.
- **Para el dev:** regla nueva, la ✕ de un chip va siempre a la derecha; usar `ui/chip` y no armar chips a mano. No hay
  cambios de datos ni de comportamiento.

### Selects que se abren dentro de una tabla y Chip del design system ([#22](https://github.com/JulianGerardi/red-dental-studio/pull/22))
- Arreglo: en Fee Schedule By Location, Coordination Of Benefits y Deductible Type de las coverage tables la lista del
  select quedaba escondida (el marco de la tabla recortaba lo que sobresalía). Ahora se abre por encima.
- Chip nuevo para lo elegido que se puede sacar (celeste, texto azul, ✕ a la derecha): lo usan los procedimientos de
  Manage Exceptions (antes gris), los códigos de Consents y los filtros de Treatment.
- **Para el dev:** `TABLA_MARCO` ya no lleva `overflow-hidden` (las esquinas las redondean `TABLA_ENCABEZADO` y la última
  `TABLA_FILA`); no volver a recortar una tabla con selects adentro. Componente nuevo `ui/chip` (`Chip`, con `onRemove` y
  `removeLabel`), en *Elements / Chips*.

### Settings → Billing igual a red.dev: Fee Schedules, Carriers y Coverage Table ([#18](https://github.com/JulianGerardi/red-dental-studio/pull/18))
- Billing se rehízo desde `red.dev` (lógica, pantallas, campos y textos; estilo nuestro): Carriers → Edit Carrier
  (*Information* | *Insurance Plans / Employers*) → la página del plan con siete pestañas; Fee Schedules con versiones,
  Copy form y Bulk Edit; Coverage Table como plantillas con rangos y excepciones (asistente de 4 pasos).
- Correcciones de Julián: Fee Schedules es una tabla (Name, Type, Assignments, Effective, Last updated, Status, Actions:
  Edit, View assignments, Compare fees); *Non-zero fees — n / 26* en el editor; Bulk Edit sobre las filas tildadas;
  *Information* primero en todas las pestañas. Sin portada: `/settings/finance` redirige a Fee Schedules.
- **Para el dev:** datos nuevos en `data/finanzas.ts` (Arancel con `versiones`, `tipo`, `actualizado`, `asignados`;
  PlanSeguro con las siete secciones; TablaCobertura con `excepciones`) y store `data/finanzasStore.tsx`. Rutas
  `…/:id/edit` como red.dev (`/:id` redirige). Componentes en `components/finance/` (fields, RangesTable, MasterList,
  PlanFields, Assignments, CompareFeesDrawer y seis drawers); salieron CoverageBar, CoverageSummary, EditableAmount,
  PlansTable y los drawers viejos. `TextField` / `SelectField` suman `hideLabel`; `control()` se exporta. Relevamiento
  y anomalías en `design-reference/red-dev/settings-billing/` y `figma/modulos/settings-billing.md`.
- Segunda vuelta: breadcrumbs de Billing como el resto de Settings (sin *Edit*, el último no es link); Manage Exceptions
  ordenado y sin título repetido; Add Range avisa con un toast y lleva a la fila nueva; drawers sin títulos de sección que
  repitan el rótulo; **patrón único de tablas** en toda la app.
- **Para el dev (tablas):** usar `TABLA_MARCO`, `TABLA_ENCABEZADO`, `TABLA_FILA`, `TABLA_TEXTO` y `TABLA_LINK` de
  `lib/estilos.ts` en cualquier tabla; azul sólo para links, nada de `font-medium`/`text-ink` en celdas. `AmountCell` ya no
  es Medium; no usar `TextCell strong` en la app. `RangesTable` suma `nuevo` y `ExceptionsDrawer` suma `tabla`.

### Billing: cards como en Patients y la vista de un paciente ([#21](https://github.com/JulianGerardi/red-dental-studio/pull/21))
- Recent Billing Activity, Find Patient y Today son `Panel` (título sin ícono); los resultados de Find Patient y los
  números adentro de un panel son `InnerCard`.
- Elegir un paciente (fila o Find Patient) abre su vista: su card arriba de Find Patient (con animación), su nombre en
  el título, sólo sus movimientos, Patient View / Guarantor View y los botones de pago, que sin paciente no se ven. La
  X vuelve al resumen.
- Cada número de arriba y de Today tiene su círculo de info con el texto de red.dev. *Patient A/R* pasa a *Guarantor
  A/R* y *Patients with Open Balance* a *Guarantors with Open Charges*, como red.dev.
- **Para el dev:** componente nuevo `ui/info-tip` (`InfoTip`, sobre `HoverCard`); `Stat` acepta `info` y
  `StatBilling` también. `Panel` suma `top` y su encabezado pasa a `min-h-[52px] py-2 flex-wrap` (Dashboard y Patients no
  cambian). `PacienteBilling` suma `garante`; `grupoDeGarante()` y `VISTAS_PACIENTE` en `data/billing.ts`. `Billing.tsx`
  exporta `EncabezadoBilling`, `PacienteElegido`, `ResultadoPaciente`, `BuscarPaciente`, `ActividadReciente` y
  `Stat interna`. Animación `paciente-entra` en `index.css`. E2E nuevo: `tests/billing.e2e.ts`.

### Clinical Mode: View Problem List con lugar para toda la tabla ([#19](https://github.com/JulianGerardi/red-dental-studio/pull/19))
- El flotante de *View Problem List* de los exámenes pasa de 820px a **hasta 1240px**: desde 1024px la tabla entra
  entera (Status y Actions). Con una fila abierta llega hasta el borde de abajo y scrollea adentro; antes se salía de
  la pantalla.
- **Para el dev:** sólo cambia el `PopoverContent` de `clinical/ExamLayout.tsx` (ancho, `max-h` con
  `--radix-popover-content-available-height`, `overflow-y-auto` y `collisionPadding`). Storybook: *ExamLayout* suma
  *Problem list open*, *Problem list · row open* y Specs.

### Dashboard: Today a la altura del selector de fecha ([#20](https://github.com/JulianGerardi/red-dental-studio/pull/20))
- Today pasa a `Button` secondary md (32px, como el `DatePicker`); antes iba a mano en 36px y quedaba desalineado.
- La fila de fecha vive en `FiltroFecha` (exportado de `src/pages/Dashboard.tsx`). *Pages / Parts / Dashboard* pasa a
  Playground, Parts, States y Specs.
- **Para el dev:** un botón al lado de un input de 32px va en `md`, nunca un `<button>` a mano con `h-9`.

## 2026-10-08

### Clinical Mode: Lab Order con la tabla, el buscador, el filtro y los botones de la app ([#17](https://github.com/JulianGerardi/red-dental-studio/pull/17))
- Lab Order deja su tabla propia y usa la de la app (`DataTable`) en la card de la página: buscador, Filter que filtra
  por estado (con cantidad y color), *View History* y *New Prescription* con `ui/button`, el kebab estándar (*View
  order*, *Edit order*, *Cancel order* con Undo) y el pie con *Show* y paginación.
- **Para el dev:** `LabOrderPanel` recibe `ordenes` opcional. En `DataTable`, `filter.options` acepta `FilterOption`
  (cantidad y tono); los strings siguen andando. Ya no hay `FilterTrigger` suelto en Lab Order.

### Link de prueba general y rol de product designer ([#16](https://github.com/JulianGerardi/red-dental-studio/pull/16))
- Cada push a una rama que no sea `main` se publica en https://juliangerardi.github.io/red-dental-studio/prueba/ (app)
  y `/prueba/storybook/`, para ver los cambios antes de "subilo". Muestra sólo la última rama subida;
  `/prueba/version.txt` dice cuál. Publicar `main` ya no borra `/prueba` y escribe `/version.txt` con su commit.
- `CLAUDE.md`: las sesiones actúan como product designer senior, UX/UI y UX researcher.
- **Para el dev:** workflow nuevo `.github/workflows/deploy-preview.yml`; los dos deploys comparten `gh-pages` y el de
  prueba sólo toca `prueba/`.

### Clinical Mode: el detalle de la fila pasa de cards a lista ([#15](https://github.com/JulianGerardi/red-dental-studio/pull/15))
- El detalle desplegable de Problem List / Procedures deja las cards: es una lista de filas (título a la izquierda, datos
  a la derecha, una línea fina entre filas) en el orden Treatment, Lab order, Referral, Findings / diagnoses y Procedure
  consent; el problema sigue el mismo orden con Procedures y Source exam. Cada dato va en una línea.
- **Para el dev:** en `clinical/RecordDetail.tsx`, `FilaDetalle` reemplaza a `BloqueDetalle` y `SubtituloBloque`, y
  `FilasProcedimiento` / `FilasProblema` a `BloquesProcedimiento` / `BloquesProblema`. Sin cambios de datos ni de
  navegación.

### Clinical Mode: detalle desplegable en Problem List y Procedures ([#14](https://github.com/JulianGerardi/red-dental-studio/pull/14))
- Cada fila de la tabla del Overview se despliega como en el Ledger y muestra caso, visitas y turno, órdenes de
  laboratorio, derivaciones, hallazgos y diagnósticos, consentimiento y examen de origen, con links a cada pantalla.
  *View full record* abre un drawer de sólo lectura.
- **Para el dev:** nuevo `clinical/RecordDetail.tsx` (`DetalleRegistro`, `RegistroCompletoDrawer`, contexto
  `NavegacionClinica` que provee ClinicalMode). `DataTable` suma `defaultExpanded` y el detalle de fila queda en la parte
  visible cuando la tabla scrollea. `TONO_PROBLEMA` / `TONO_PROCEDIMIENTO` pasan a `RecordDetail`. Datos de los vínculos
  en `VINCULOS_PROCEDIMIENTO` y `DERIVACIONES_PROBLEMA` (`data/clinical-mode.ts`).

## 2026-10-07

### Consents: pie en angosto y Storybook con Parts y States ([#13](https://github.com/JulianGerardi/red-dental-studio/pull/13))
- Editor de Consents: el pie fijo hace wrap. En angosto (menos de ~370 px) Cancel y Save bajan juntos a una segunda
  línea y Preview queda solo arriba; antes, a 320 px, Preview quedaba cortado fuera de la pantalla.
- Storybook: *Pages › Parts › Consents* pasa a Playground, Parts, States y Specs (ya no hay historias sueltas); Specs
  corrige los paneles a sombra sin borde. **Para el dev:** sin cambios de API: `EditorTemplate` y `DrawerPreview` reciben
  lo mismo que en #6.

### Patients: estados de la card de Today Appointments ([#12](https://github.com/JulianGerardi/red-dental-studio/pull/12))
- Storybook: *Elements / Appointment cards → Patients list card: states* (kebab hover, menú abierto con Edit y Go to
  appointment, nombre largo y los 10 turnos). El Playground de *Patients list* abre el modal de Edit.
- `RowActionsMenu` suma `abierto` y `AppointmentCardCompacta` suma `menuAbierto`. **Para el dev:** son sólo para las
  stories (dejan el menú a la vista); no usarlas en pantallas. Sin cambios en la app.

### Navigation: comentarios de una línea ([#11](https://github.com/JulianGerardi/red-dental-studio/pull/11))
- `src/design-system/Navigation.stories.tsx`: dos comentarios largos pasan a una línea y apuntan a `design-system.md`.
  Sin cambios en la app ni en Storybook.

### Avisos al dev ([#10](https://github.com/JulianGerardi/red-dental-studio/pull/10))
- Nace este archivo. Desde ahora todo cambio entra por PR (incluidos el CLAUDE.md y la documentación), suma su entrada
  acá y pide revisión a jonatan784 y betsyMb.

### Navigation en Storybook ([#9](https://github.com/JulianGerardi/red-dental-studio/pull/9))
- *Elements / Navigation* pasa a Playground, Parts, States y Specs. Sin cambios en la app.

### Count, el globo de cuenta ([#8](https://github.com/JulianGerardi/red-dental-studio/pull/8))
- Nuevo `src/components/ui/count.tsx`: círculo con un dígito, píldora con dos, 20 px de alto; prop `active` para la
  card azul abierta. **Para el dev:** todo contador nuevo va con `Count`, no con un `<span>` a mano.
- Página *Elements / Counts* en Storybook.

### Sidebar de 176 px ([#7](https://github.com/JulianGerardi/red-dental-studio/pull/7))
- El menú expandido pasa de 234 a 176 px en escritorio (58 colapsado; en el celular sigue en 234).
- Settings ya no desborda el rail: se le sacó el `w-full`.

### Consents: preview en drawer ([#6](https://github.com/JulianGerardi/red-dental-studio/pull/6))
- La pantalla queda en dos columnas (Templates y editor). El preview se abre en un drawer (`DrawerPreview`, lg) desde
  el botón Preview del pie fijo del editor.
- e2e nuevo: `tests/consents.e2e.ts`.

### Contadores de las cards clínicas ([#5](https://github.com/JulianGerardi/red-dental-studio/pull/5))
- Patient Dashboard: los contadores de Allergies, Medical Conditions, Medication y Past Surgery pasan a globo redondo
  (desde #8, con `Count`).

### Patients: editar turnos ([#4](https://github.com/JulianGerardi/red-dental-studio/pull/4))
- Today Appointments muestra los 10 turnos y cada card tiene un kebab con Edit (abre `NewAppointmentModal` con los
  datos cargados) y Go to appointment. `AppointmentCard` suma `onEdit`.
- Se saca el panel Recent Patients.

### CLAUDE.md (directo a `main`, antes de esta regla)
- Instrucciones para las sesiones de Claude: carpeta `~/Desktop/Claude/red-clone`, links de localhost antes de
  publicar, todo documentado en Storybook antes de subir, "subilo" publica todo de una y respuestas en castellano.

## 2026-10-06 (directo a `main`)

### Cards
- Card sobre el fondo de la página: `TARJETA_PANEL` (sombra, **sin borde**). Card adentro de otra: `TARJETA_INTERNA` /
  `InnerCard`, con una línea de 0,5 px dibujada con sombra inset (`shadow-inner-card`). Las dos están en
  `src/lib/estilos.ts`. **Para el dev:** no usar `border` en cards; tablas y la grilla del calendario sí lo mantienen.

### Drawers con pasos
- New Location, New Employee, New Account, Manage Licenses y Add Relationship pasan a `ui/drawer`; las rutas `/new`
  abren el drawer sobre la lista.
- Los pasos muestran su nombre (nunca "Step") y entran con animación. Estado del formulario con `lib/useFormPasos`.

### Clinical
- New Procedure: paso nuevo *Link to diagnosis* para Planned (código y superficie). Surfaces depende del procedimiento
  elegido.
- Treatment Plan: en Planning, Pending y Presented no se muestran ni consentimiento ni turno.
- Treatment plans card: queda la opción A.

### Navegación y títulos
- El ícono de Billing del menú abre Fee Schedules, Carriers y Coverage Tables.
- Títulos de Settings, Confibot y Help con `ui/page-title`. El botón Columns usa el mismo estilo que los filtros
  (`filterTriggerClasses`).
