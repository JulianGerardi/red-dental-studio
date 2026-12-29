<!-- Índice general: design-reference/figma/README.md -->

# Treatments — hallazgos del Figma

**Jira** (funcionamiento de la app; índice en [jira.md](../../jira.md)):

- Epics: CON-1138 Cases · CON-2709 Cases 2 · CON-2982 [Post Demo] Cases · CON-3939 Treatment & Case · CON-3207
  Treatment / Workflow · CON-3695 Caso y estimaciones final MVP · CON-2140 Documents 2.0
  ([historias](https://confidetally.atlassian.net/issues?jql=parent%20in%20%28CON-1138%2CCON-2709%2CCON-2982%2CCON-3939%2CCON-3207%2CCON-3695%2CCON-2140%29%20AND%20issuetype%20%21%3D%20Bug%20AND%20status%20%21%3D%20Cancelled%20AND%20%28labels%20is%20EMPTY%20OR%20labels%20%21%3D%20%22design-system%22%29%20ORDER%20BY%20created%20DESC))
- Historias de abril: CON-2861
  ([Jira](https://confidetally.atlassian.net/issues?jql=key%20in%20%28CON-2861%29%20ORDER%20BY%20key%20ASC))

Sección **"Patient Profile — Treatment Plan & Documents"** (`3763:254355`), 4 frames:

| Nodo | Frame | Estado |
|---|---|---|
| `3768:803852` | Treatment Plan (Populated) | ✅ hecho |
| `3769:808875` | Treatment Plan (Empty State) | ✅ hecho |
| `3769:812962` | Treatment Plan (Empty State — Mislabeled Insurance Copy) | no replicado, ver abajo |
| `3768:794930` | Patient Profile — Documents (Default) | ✅ hecho |

Se llega desde el ítem **Treatments** del panel lateral del perfil
(`/patients/:id/treatments`).

## Breadcrumb y título iguales (2026-11-27)

Sin historia de Jira. Regla transversal en `../README.md` (*Regla: breadcrumb y título van de la mano*). Los títulos del paciente usan el nombre de su menú: *Treatment plan* → **Treatments**, *Documents manager* → **Documents**.

## Especificación de la card

Header blanco: avatar `#eff4ff` con iniciales `#0056ef`, nombre 13px bold +
"Patient" 11px gris, badge de estado a la derecha.
Cuerpo `#fafafa`: código `TO01 - Acute / Emergency` 11px gris, nombre del
tratamiento 13px bold `#0056ef`, barra de progreso de 3px
(**verde `#28c563`**, **roja `#ef4444`** si está cancelado) y la nota debajo.
Footer blanco: "Created On" y "Total Amount" con iconos en `#0056ef`.

Badges: Completed `#1a804d`/`#f0fcf5`, Expired `#b22626`/`#fff2f2` (en la app, gris desde el 2026-12-29: README, *Un color por estado*).

## Anomalías nuevas (29 a 32)

29. **El título dice "Treatments plan"** (plural + singular) mientras el
    breadcrumb dice "Treatment plan". No coinciden entre sí.
30. **El breadcrumb termina en un chevron suelto**, sin nada después.
31. **Una card tiene badge "Expired" pero la nota dice "Cancelled"** — dos
    vocabularios para el mismo estado.
32. **El propio archivo admite un bug en el nombre de una capa:**
    `Treatment Plan (Empty State — Mislabeled Insurance Copy)`. Es una variante
    del estado vacío con copy de seguros pegado por error. **No se replicó**: se
    tomó el estado vacío correcto (`3769:808875`), porque replicar un frame que
    el propio diseño marca como equivocado no aporta.


---

## Documents

**La pantalla real es la sección `3753:80194`**, no el frame `3768:794930` que
está dentro de esta sección. Ese último repite el layout de Overview con
Documents activo y **no contiene ningún documento** — es una vista de perfil, no
el manager. La implementación usa `3753:80195`.

### Documents Manager (`3753:80195`)

Panel lateral + widget "Documents Manager": toolbar con buscador de 265×32 y un
botón de descarga a la derecha, y tabla de archivos con checkbox, icono de
archivo en `#1d56bc`, nombre, badge de firma y fecha.

Badges: `Signed` verde `#1a804d`/`#f0fcf5`, `Pending Signature` ámbar
`#99660d`/`#fffaf0`.

### El banner de garante quedó fuera
El banner del frame `3768:794930` **pertenece a otro flujo** (paciente menor sin
garante) y no va en Documents. Se conserva sin usar en
`src/components/patients/GuarantorBanner.tsx` para engancharlo cuando ese flujo
exista.

### Anomalías nuevas (33 a 36)

33. **El frame `3768:794930` se llama "Documents" pero no contiene documentos**:
    repite el contenido de Overview.
34. **El banner dice "This patient is a minor"** mientras el perfil del mismo
    frame dice **50 years**.
35. **Capas muertas declaradas en el propio nombre**: `Legacy Sidebar (Hidden,
    Unused)` —una versión vieja del panel lateral— y `Action Button (Hidden)`,
    ambas ocultas dentro del frame de Documents. También hay un `search-row`
    suelto en `x=1407` con 1px de ancho, fuera del canvas.
36. **El footer de la tabla de documentos dice "Showing 3 of 15 referrals"** —
    otra instancia del mismo `table/referral-table` sin relabelar (ver anomalía 13).

## Treatments con "Show more" (2026-10-12)

Regla de listas largas (ver `dashboard.md`, *Elements / Show more*): se ven los primeros 4 planes (dos filas de la
grilla) y "Show 4 more" abre el resto con scroll adentro; el degradé de abajo va del color de la página porque las
cards están sobre el fondo gris.

## Documents Manager alineado a las tablas por defecto (2026-10-12)

Julián: "la tabla de documents manager no está alineada a las tablas que tenemos por default". Se apartaba del patrón
de Locations y Employees en tres cosas, y ahora lo sigue:

- **Encabezado:** `SettingsPageHeader` (título con la acción alineada, sin bajada porque el Figma no la trae) y el
  buscador compartido `SettingsSearch`: campo de 36px y hasta 320px con el botón **Search** al lado (antes un campo
  propio de 265×32 sin botón).
- **Descarga:** el botón de descarga va alineado con el título, como la acción principal de las otras tablas.
- **Last Update** alineada a la izquierda como el resto de las columnas (estaba a la derecha).

Desviación deliberada sobre el Figma (`3753:80195`), que traía el buscador de 265×32.

## Un solo avatar de persona (2026-10-18)

El avatar del header de la card deja el `#eff4ff` / `#0056ef` del Figma (ver *Especificación de la card*) y pasa a
`ui/avatar` de 36px: azul con iniciales blancas, como el resto de la app. Regla en `../README.md`.

## Estimate details del Treatment Plan (2026-10-28)

**CON-3710, CON-2529** (epic CON-3695). La pantalla vive en Clinical Mode › Treatment Plan: ver
`clinical-mode.md` › *Treatment Plan: Estimate details desde el Total Amount (2026-10-28)*.

## Acciones del procedimiento y su consentimiento (2026-11-02)

**CON-4052** (epic CON-3939), con **CON-2980**. Vive en Clinical Mode › Treatment Plan y Procedures: ver
`clinical-mode.md` › *CON-4052: acciones del procedimiento y su consentimiento (2026-11-02)*.

## CON-4137 · "Treatment Plan" y sin botón de demo (2026-11-12)

Al comparar Treatments con red.dev para CON-4137:

- **Título "Treatment Plan".** El Figma decía "Treatments plan" (se había copiado tal cual); red.dev dice "Treatment Plan",
  que es lo correcto. Se usa ese.
- **Se va "Ver estado vacío".** Era un botón de demo, en castellano, para alternar entre la lista y el vacío. El vacío
  ("No accepted treatment plans") queda en el código y se ve cuando el paciente no tiene planes; hoy los datos de ejemplo
  siempre traen planes, así que en la app no aparece.

## CON-4143 · Documents: nombres reales y Rows per page (2026-11-12)

Comparativa con red.dev (ticket CON-4143, asignado a Abril). Las dos pantallas ya eran casi iguales.

1. **Nombres de documento**: la tabla repetía 12 veces el "Isacc Cihtepin.doc" del Figma. Ahora usa los nombres como los
   arma red.dev (*Procedure Consent - D2950 Core buildup…*, *Informed Consent for Dental Treatment – Endodontic
   Treatment*, *Informed Refusal of Dental Treatment – Implant Option*), con procedimientos y casos de John Smith y las
   fechas de más nueva a más vieja. Un nombre largo se trunca y muestra el completo con _title_.
2. **Rows per page** (10, 20 o 50), como red.dev: `DataTable` ya lo tenía (`pageSizeOptions`). Arranca en 10, como red.dev
   (antes 8).
3. **Sin cambiar**:
   - Download queda siempre habilitado y avisa si no hay nada elegido. red.dev lo deshabilita con un _title_ nativo, que
     no se ve con teclado ni con lector.
   - El buscador con botón *Search* sigue el patrón del sistema.
   - La fecha queda en formato "Oct 27, 2026".
4. **A validar con usuarios**: si se espera que la fila abra el documento (vista previa, CON-2911). Hoy no hace nada en
   ninguna de las dos apps.

## Tablas estandarizadas v2 (2026-11-24)

Pie, alineación, fechas y avatar con las reglas comunes de todas las tablas: ver `design-reference/figma/README.md`
(*Tablas estandarizadas v2*, 2026-11-24).

## CON-4143 · Documents normalizada con las reglas de tablas (2026-11-30)

Julián: *"corregí y normalizá esta sección de acuerdo a los lineamientos de las tablas y como lo armamos"*. Se revisó contra
*Patterns / Tables*, *Tablas estandarizadas v2* (README, 2026-11-24) y la tabla hermana con selección, Clinical notes
(`PatientSummaryPanel`, clinical-mode.md, 4ª vuelta del 2026-11-28).

1. **Sin ícono y con la columna *Format* (PDF)** (Julián, mirando red.dev: *"yo le sacaría el ícono porque no usamos
   íconos en tabla, por ahí sumarle una columna que diga pdf"*). red.dev pone el ícono en una caja azul en cada fila; acá
   se va (también el "ícono neutro" del punto 5 de *Tablas v2*, que esto reemplaza) y el tipo de archivo pasa a su
   columna, después de Name. El nombre va con `TextCell` (trunca y muestra el completo con _title_).
2. **Download como en Clinical notes y red.dev**: botón `secondary` con texto, **apagado hasta elegir** y con la cantidad
   (*Download (2)*); al bajar avisa *Download started*. Antes era sólo el ícono, siempre habilitado, con el toast *Select
   at least one document to download.*: corrige el punto 3 de CON-4143 del 2026-11-12, para que las dos tablas con
   selección se comporten igual. El pie sigue diciendo *2 selected ·*. Queda en la fila del título (2026-10-12).
3. **Signature a 160 px** (era 200): entra *Pending signature* en md y le deja más lugar al nombre.

Queda para decidir:

- **⋮ con *View document*.** CON-2911 (Done) pide la vista previa del documento con *Sign*; Clinical notes ya abre su nota
  desde el ⋮ en `ui/document-viewer`. Para Documents hay hoja de *Procedure consent* (`hojaConsentimientoProcedimiento`),
  pero no hay datos de los casos de John Smith (*Endodontic Treatment*, *Crown Option*, *Implant Option*) para armar la de
  *Informed consent / refusal*: no se inventaron.
- **El paciente fijo.** Las pestañas de la ficha (Treatments, Insurance, Ledger, Documents) dicen *John Smith* en el rastro
  y el panel aunque la URL sea de otro paciente (`/patients/abril-viola/...`). Es de todas, no de esta tabla.
- **Que *PDF* abra el documento.** Hoy es texto. Sería el link natural a la hoja (las plantillas de `src/pdfs`), con la
  misma falta de datos de los casos que el ⋮.

red.dev (revisado el 2026-11-30, paciente *Aaa Test Aaa*): además de consentimientos lista *Prescription - <id>*,
*Clinical Note - <paciente>* y *Treatment Consent - <caso>*; *Last Update* a la derecha (acá a la izquierda, regla de
fechas) y sin orden por fecha. Tocar la fila no hace nada.


## Documents: la tabla como todas, sin blanco antes del pie (2026-12-04)

Julián: "que los ítems lleguen al final, porque quedó espacio en blanco", y después: "tiene que tener el mismo diseño de
paginación que todas las tablas". La tabla tenía `llenar`: se estiraba al alto del menú del paciente y el pie quedaba
abajo, con ~110px de blanco después de la fila 10. Sin `llenar`, como el Ledger y el resto: de a 10 (10/25/50) y el pie
pegado a la última fila. Probado y descartado: poner las filas que entran (11 o 12) cambiaba Rows per page.
