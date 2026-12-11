<!-- Índice general: design-reference/figma/README.md -->

# Relationships & Billing — hallazgos del Figma

**Jira** (funcionamiento de la app; índice en [jira.md](../../jira.md)):

- Epics: CON-2879 Relationship · CON-3958 [Relationship] Guardian & Guardian · CON-3973 Ordenar historias de
  [Relationship] Guardian & Guardian
  ([historias](https://confidetally.atlassian.net/issues?jql=parent%20in%20%28CON-2879%2CCON-3958%2CCON-3973%29%20AND%20issuetype%20%21%3D%20Bug%20AND%20status%20%21%3D%20Cancelled%20AND%20%28labels%20is%20EMPTY%20OR%20labels%20%21%3D%20%22design-system%22%29%20ORDER%20BY%20created%20DESC))
- Historias de abril: CON-2858
  ([Jira](https://confidetally.atlassian.net/issues?jql=key%20in%20%28CON-2858%29%20ORDER%20BY%20key%20ASC))
- Vigentes (noviembre): CON-4000 corregir la implementación anterior (sin Archive/Reactivate), CON-3999 borrado físico,
  CON-3985 funciones opcionales, CON-3174 contacto al crear/seleccionar Guardian o Guarantor. Las de archivar
  (CON-3918, CON-3959 a CON-3962, CON-3971, CON-3975) están canceladas.

Sección `3751:76507`, 6 frames:

| Nodo | Frame | Estado |
|---|---|---|
| `3712:60564` | Relationships & Billing (Populated) | ✅ hecho |
| `3712:59142` | Relationships & Billing (Empty State) | ✅ hecho |
| `3716:61372` | Add Relationship Modal (Search Person) | ✅ hecho |
| `3716:62815` | Add Relationship Modal (Existing Person Selected) | ✅ hecho |
| `3716:63601` | Add Relationship Modal (New Person Form) | ✅ hecho |
| `3716:81940` | Edit Relationship Modal | ✅ hecho |

Se llega desde el ítem **Relationships & Billing** del panel lateral
(`/patients/:id/relationships`).

## Especificación

Card: borde `#e4e4e7`, `px-5 py-4`. Header con avatar circular de 40px en
`#1d56bc`, nombre 15px bold + rol 12px gris, badges outline
(`Legal contact` azul, `Financial contact` verde `#1a804d`, `Household` azul) y
kebab a la derecha. Debajo, un divisor y una fila de campos con icono:
Date of Birth, Phone, Email, Contact Address.

Las cards de **Household/Same Guarantor Patients** son iguales pero con sólo dos
campos (Date of Birth y Email) y sin kebab.

## Add Relationship

Pese al nombre de las capas, **no es un modal**: los tres frames reemplazan el
contenido de la página, con una única card "Find or create person" y
Cancel/Save por fuera. Y no son tres pantallas: son **estados del mismo
formulario**.

1. **Search Person** (`3716:61372`) — sólo el buscador, el checkbox de la
   derecha y el bloque "Assign relationship role" reducido a Role +
   Relationship to Patient.
2. **New Person Form** (`3716:63601`) — el checkbox tildado despliega General
   Information (Country\*, Number\*, Email\*), "Adress Information"
   (Adress line 1\*/2\*, Country\*, Region\*, City\*, Postal Code\*) y
   Direction.
3. **Existing Person Selected** (`3716:62815`) — igual que el anterior, más la
   card de la persona elegida con borde azul: avatar cuadrado `MM`, nombre,
   `DOB:` y `Email:`.

Grilla de dos columnas, gap 20. La card del checkbox arranca a la altura del
input, no del label.

### Anomalías 37 a 43

37. **"Adress"** en el título de sección y en los dos labels, sin la doble D.
38. **Adress line 1 y 2 son selects.** Una dirección escrita a mano no puede
    salir de un desplegable; los otros campos libres (Number, Email, Postal
    Code) sí son inputs.
39. **"Country" aparece dos veces**, una en General Information y otra en
    Adress Information, sin distinguir a qué se refiere cada una.
40. **Direction usa dos preposiciones distintas** para la misma relación
    invertida: "is Guardian **for** John Smith" y "is Guardian **of** Michael
    Miller".
41. **El estado New Person nombra a "Michael Miller"** en las dos opciones de
    Direction, cuando por definición todavía no hay ninguna persona elegida.
42. **No hay botón que lleve a esta pantalla.** Ni el frame poblado ni el vacío
    muestran un "Add relationship"; el kebab de las cards tampoco tiene menú
    dibujado. Se agregó un botón primario junto al título y una entrada
    "Edit relationship" en el kebab — ver Desviaciones.
43. ~~**El texto del checkbox se reutiliza como label de Role.**~~
    **Corregido en el Figma el 2026-08-26.** Ahora el de "Find or create
    person" dice "Add New Person" y los dos de Role dicen **Guardian** y
    **Guarantor**.

## Edit Relationship

Esta **sí** es un modal (`3716:81940`, ancho 780), y se abre encima de la
pantalla anterior. Dos cards: **Person**, con la card de la persona en borde
azul, y **Relationship**, con la aclaración "The direction of this relationship
cannot be changed. To update this, delete the relationship and create a new
one.", Role\* y Relationship to Patient\*. Sin Direction, coherente con esa
aclaración.

El texto da por sentado que **borrar una relación es posible**, pero el borrado
no está diseñado en ningún frame. Por eso el kebab despliega sólo "Edit
relationship".

## Add Relationship pasa a drawer (2026-10-06)

Como en Confidentally 2.0 (`AddRelationshipDrawer`): drawer lg con tres pasos. **Person** (buscar por nombre o Add New
Person con First, Last Name y Email; con la casilla tildada el buscador se deshabilita), **Contact** (General Information
y Adress Information, con los textos del Figma) y **Relationship** (Guardian y/o Guarantor, Direction con las dos frases
armadas con la persona, los roles y el paciente, y Relationship to Patient). Se abre desde el botón y el estado vacío de
Relationships & Billing; `/patients/:id/relationships/new` abre la lista con el drawer abierto. La relación nueva entra
primera, con Legal contact (Guardian) y/o Financial contact (Guarantor). `DIRECTORIO` y `PersonaSeleccionada` se mudaron
al archivo del drawer. Design system: *Components / Patients / AddRelationshipDrawer*.

## Un solo avatar de persona (2026-10-18)

El avatar de cada card deja el círculo de 40px del Figma (ver *Especificación*) y pasa al cuadrado con esquinas
redondeadas de `ui/avatar`, mismo tamaño y color. Las cards de Add relationship ya eran cuadradas. Regla en
`../README.md`.

## "Select person" pasa a `PersonSearchField`, compartido por toda la app (2026-10-20)

Julián: "cuando busco un patient el parte de appointment o en cualquier buscador de la app el diseño debe ser el mismo
que tenemos en add relationship cuando pongo: select person". Buscar una persona se veía distinto según la pantalla:
acá (y en los modales de Insurance) las sugerencias ya eran cards con avatar, DOB y email, y la elegida quedaba con
borde azul y un visto; en New Appointment (Patient, Primary/Additional Provider) y en New Patient (Select Person del
guardián) la misma búsqueda usaba `ui/SearchField`, un menú flotante sin avatar con una sola línea de texto por
sugerencia.

Se extrajo el diseño de acá a `PersonSearchField` (`patients/form.tsx`, al lado de `SearchField`): mismo campo, pero
las sugerencias y la elegida son las cards de Add Relationship -avatar, nombre y hasta dos líneas (`lineas`, como
"DOB: …" / "Email: …")- en vez de un menú flotante, sin resultados mientras no se escribe nada. `AddRelationshipDrawer`
pasa a usarlo (ya no tiene su propio bloque de búsqueda); también se armó con New Appointment, New Patient y los dos
buscadores de persona de Insurance (Select Subscriber, Dependent Patient) — ver `scheduling.md`, `patients.md` e
`insurance.md` (2026-10-20). Fuera de alcance: `PlanFields.tsx` → "Contact" (un contacto de la aseguradora, con su
propia `X` para vaciar al lado, no un buscador de paciente/provider) y los dos displays fijos de
`ManageSubscriptionModal` (muestran al suscriptor/dependiente ya elegido, sin buscador).

**Para el dev:** *Elements / Fields → States → Person search* documenta el campo nuevo y sus estados (vacío,
escribiendo, elegido, deshabilitado). Ver `design-system.md` (2026-10-20).

## Archivar, reactivar y quitar el acceso de Guardian (CON-3958, 2026-10-22)

> **Retirado el 2026-11-03** (ver la sección de esa fecha): archivar, reactivar, el filtro Active/Archived y el aviso
> de Add Relationship ya no existen. Sigue vigente el pop up *Remove Guardian access* de Edit Relationship.

Historias de Jira CON-3958 (Julián pegó los textos; el ticket pide login y no se pudo abrir desde acá, así que todo sale de lo que pegó):

- **Archive relationship** reemplaza a *Delete relationship*: la relación no se borra, sale de la lista vigente y queda en **Archived**. Pide
  confirmación (`ConfirmDialog`, *Archive relationship*): *Are you sure you want to archive the relationship between [persona] and [paciente]?*; si
  la relación tiene el rol Guardian, suma *[persona] will no longer have guardian access to [paciente]'s profile.* y, **si era su último vínculo de guardián
  activo**, *[His/Her] user account for this practice will be deactivated because [she/he] has no other active guardian relationships.* Botones Cancel /
  Archive relationship. Una relación sólo Guarantor no tiene acceso que quitar: queda la pregunta. No es destructivo (se recupera): botón primario, no rojo.
  El toast conserva *Undo*.
- **Reactivar**: una relación archivada sólo ofrece *Reactivate relationship* en su menú. Abre un drawer para **revisarla** antes de activarla (la persona, sus
  roles, el vínculo, cuándo se archivó) y, con Guardian, qué recupera: *[persona] will have guardian access to [paciente]'s profile again.* y, si le habían dado de
  baja el usuario, *[His/Her] user account for this practice will be reactivated.* (esa línea es la inversa de la del ticket, **no está en el ticket**: para validar).
- **Add Relationship detecta una archivada**: al elegir a alguien que ya tiene una relación archivada con el paciente, debajo del buscador aparece
  *An archived relationship already exists between [paciente] and [persona].* con **Open reactivation**, que cierra el alta y abre la revisión. Es un aviso:
  **no bloquea** seguir (para validar: ¿conviene bloquear el duplicado?).
- **Edit Relationship: quitar Guardian**: abre con los roles y el vínculo que ya tiene la relación. Si se destilda Guardian y se guarda, antes de revocar aparece
  *Remove Guardian access* (pop up, no un mensaje arriba): *[persona] will no longer have guardian access to [paciente].* + la línea de la cuenta si era su último
  vínculo; Cancel vuelve al formulario, **Remove Guardian** guarda. Sumé la validación de siempre en Add: al menos un rol. La bajada ya no dice "delete the
  relationship and create a new one" sino "archive".
- **Filtro en Relationships & Billing**: `Active (n) | Archived (n)` (`ui/tabs`) debajo del título; arranca en Active. Archived muestra las archivadas (con la pill
  *Archived* y *Archived on*) o *No archived relationships*; Household/Same Guarantor Patients sólo se ve en Active (no se archiva).
- **Pronombres**: his/her sale del género de la persona (mock: `GENERO` en `RelationshipDialogs.tsx`); sin dato, "Their… they have".
- **Mock**: dos cards de Jessica Miller (guardián las dos: archivar la primera no desactiva su usuario, la segunda sí) y Michael Miller **archivada** (para ver Archived
  y el aviso de Add Relationship). "Último vínculo de guardián" = otra relación activa con el mismo nombre y rol Guardian.

**Para el dev:** `MenuAcciones` ahora recibe `archivada`, `onArchive` y `onReactivate` (no más `onDelete`); `PersonaCard` suma `onArchive`/`onReactivate` y `archivadaEl`.
Pop ups nuevos en `components/patients/RelationshipDialogs.tsx`; `AddRelationshipDrawer` suma `archivadas` y `onReactivar`; `EditRelationshipModal` suma `inicial`,
`ultimaDeGuardian`, `paciente` y `onGuardar`. Storybook: *Pages / Parts / Relationships* (cards, menús y pop ups), *Pages → Patient Relationships Archived* y *Components /
Patients / AddRelationshipDrawer → Archived Relationship Found*, *EditRelationshipModal → Remove Guardian access*.

## El buscador de persona: sugerencias en un desplegable y ✕ para quitar (2026-10-21)

Julián, sobre `PersonSearchField` (ver 2026-10-20): "esa card debe estar situada en el mismo desplegable del input" y "tengo que tener la opción de eliminar esa opción que elegí".
Las sugerencias dejaron de empujar los campos de abajo: flotan en un desplegable pegado al input (como `SearchField`, con la misma sombra y cierre al tocar afuera), con la
card de cada persona adentro. La elegida sigue debajo del input -es el valor del campo, no algo transitorio- y la tilde verde se cambió por una **✕** que la quita y deja el campo
vacío para buscar a otra (no aparece con el campo deshabilitado). Vale para Add Relationship, New Appointment (Patient, Primary y Additional Provider) y los modales de Insurance.

## CON-4000 · Sin archivado, Delete con confirmación y Contact sólo cuando falta (2026-11-03)

Julián: "lo de archivado no va más" y "siempre que se agregue una relación primero debería verse si se crea una persona
→ carga contacto; si selecciona una persona existente, sólo si no tiene cargados los datos de contacto se muestra ese
paso". En Jira, las historias de archivar están canceladas y CON-4000 pide "Eliminar Archive y Reactivate de los flujos"
y "Retirar filtros Active/Archived".

- **Fuera el archivado:** sin *Archive relationship* ni *Reactivate relationship*, sin el filtro `Active | Archived`, sin
  la pill *Archived* / *Archived on* y sin el aviso *An archived relationship already exists* de Add Relationship. El mock
  de Michael Miller archivada se quitó (la lista vuelve a las dos cards de Jessica Miller del Figma).
- **Vuelve Delete relationship** (CON-3999, borrado físico): ítem rojo en el kebab y confirmación *Delete Relationship* /
  *Are you sure you want to remove this relationship? This action cannot be undone.* / Cancel · **Delete** (botón rojo).
  Como no se puede deshacer, el toast ya no ofrece *Undo*. Si se borran todas, *No related contacts* con Add Relationship.
- **Edit Relationship** vuelve al texto del Figma: "…delete the relationship and create a new one."
- **Paso Contact condicional** (CON-3174, regla 4: "si la persona ya existe, se debe validar si tiene contacto; en caso
  contrario, solicitar completarlo"): persona nueva → Person · Contact · Relationship; persona existente sin teléfono o
  dirección → los tres pasos, con el email que ya tiene precargado; persona existente con contacto → Person ·
  Relationship, y la card nueva toma su teléfono y dirección. El indicador de pasos se ajusta solo al elegir.
- **Mock:** `PersonaDirectorio` suma `telefono` y `direccion` opcionales (`data/personas.ts`). Michael y Jessica Miller
  los tienen; **Robert Miller no**, para ver el paso Contact.

**Pendiente (no pedido en esta tanda, está en CON-4000/CON-3985/CON-3999):** roles opcionales (sacar *Choose at least
one role*), relación duplicada (*This person already has a relationship with this patient.*), los bloqueos de Delete
(menor sin Guardian/Guarantor, actividad financiera o de Guardian, permiso) y que CON-3985 pide contacto sólo si se
asigna Guardian o Guarantor (hoy el paso no depende de los roles porque los roles se eligen después).

**Para validar con usuarios:** si recepción entiende por qué a veces hay dos pasos y a veces tres, y si conviene mostrar
en el paso Person que la persona "ya tiene contacto cargado".

## Sin botón "Ver estado vacío" (2026-11-12)

Pedido de Julián al revisar CON-4137: el botón de demo "Ver estado vacío" / "Ver poblado" (en castellano, al lado de
*Add Relationship*) no va. Se saca junto con su vacío propio ("No relationships yet"). Queda el vacío real de la lista
("No related contacts"), que aparece al borrar todas las relaciones; Household no cambia.

## CON-4139 · Segunda comparativa con red.dev: link al paciente, ⋮ abierto y Edit a 560 (2026-11-12)

Comparativa de diseño con red.dev (pantalla, menú ⋮, Edit, Delete y los pasos de Add). Lo que red.dev tiene de diseño y
nos faltaba se suma acá; lo demás queda en el ticket para que red.dev se alinee al sistema.

- **Nombre como link a la ficha** cuando la persona también es paciente (`pacienteId` en `Persona`): azul `dash-blue`,
  subrayado al hover y foco visible. En el mock lo tienen las de Household (por definición son pacientes); quien no es
  paciente sigue en negro.
- **⋮ marcado mientras su menú está abierto** (`data-[state=open]:bg-surface-muted` en `ui/row-actions-menu`): se sabe
  de qué fila es el menú. Aplica a todas las tablas y cards.
- **Edit Relationship a 560 px**, como Add: era 480 y en el mismo flujo cambiaba el ancho del drawer.
- Se quedan como están (y el ticket le pide a red.dev alinearse): menú sin encabezado "Actions", Delete con los botones
  juntos a la derecha y el destructive del sistema, select a ancho completo, casilla sin tildar en gris, etiqueta Role.
- Funcional, sin cambio de lógica: Edit no cambia la dirección (red.dev sí, con radios); el título de Household en
  red.dev lleva el nombre del garante ("Pat five Test's Household").
- **Buscador de persona** (`PersonSearchField`): red.dev lo cambió. El nuestro sigue siendo la referencia (Julián,
  2026-11-11); se le suma lo único que tenía red.dev y faltaba: la **✕ para borrar lo escrito** mientras se busca
  ("Clear <label>"). Aplica a todos los buscadores de persona.
- **`PersonaSeleccionada`** (Person en Edit Relationship y en los modales de Insurance) pasa a ser la misma card que deja
  el buscador al elegir: `PersonaFila` con DOB y email como chips, en vez de "DOB:" y "Email:" sueltos.

## Campo vacío: *This field is required.* (2026-11-16)

1. *Add Relationship* sin persona elegida decía *Select a person or tick the option to create a new one.*; ahora *This
   field is required.* (`OBLIGATORIO`, regla en [figma/README.md › Validación](../README.md)). El checkbox para crear
   una persona nueva queda justo arriba. *Choose at least one role.* y *Choose who is responsible for whom.* no
   cambian: son grupos de opciones, no un campo.

## CON-4139 · Comentario de Abril: nombres siempre link y ⋮ en Household (2026-11-18)

Abril Viola, en el ticket (comentario 31318): "todos los nombres son links para ir al perfil del otro paciente" y "en
household deberiamos tambien agregar 3 puntitos de acciones" (es lo que pide CON-4113, *Acciones a nivel household*).

- **Todos los nombres son link** a la ficha de esa persona (`/patients/:pacienteId`), con el estilo de 2026-11-12 (azul
  `dash-blue`, subrayado al hover, foco visible). Sale la variante en negro para quien "no es paciente". En el mock las
  relaciones de Jessica Miller apuntan a `patient-0004` y `patient-0005`, y la que se agrega con *Add Relationship* a
  un id propio.
- **⋮ en las cards de Household**, el mismo menú que las relaciones: *Edit relationship* y *Delete relationship*. Al
  editar, la pill *Household* se queda (la da el Guarantor compartido, no los roles). Al borrar, la card sale con la
  misma confirmación.
- **Household vacío** (al borrar todas): *No household patients* / *No other patients share this patient's guarantor.*,
  en vez de dejar el título sin nada abajo.

**Para validar con Abril/usuarios:** si en Household *Delete relationship* tiene sentido (el household sale del
Guarantor, no de una relación cargada) o si ahí el menú debería llevar otras acciones; la captura de CON-4113 no se pudo
abrir desde acá.

## Tablet: recorrido con el dedo (2026-12-11)

Recorrido de tablet con Julián, a 820 y 1180 con toque. Las cards, el ⋮ (36 px de toque), *Edit*, *Delete* y el alta
entera funcionan con el dedo: las filas de *Guardian* / *Guarantor* y de *Direction* se tocan en todo su ancho (41 y
44 px) y las opciones del select miden 36. Lo que se corrigió vale para toda la app (README, *Tablet táctil ·
Formularios con el dedo*): *Number*, *Email* y *Postal code* abren el teclado que corresponde y la ✕ del drawer se toca
en 36 px. Sin probar: el teclado en pantalla tapando el pie del drawer (necesita un iPad real).

