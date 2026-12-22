# red.dev · Lab order, Prescription y Referral en Clinical Mode (relevamiento 2026-12-22)

Recorrido de `red.dev.confidentally.com` con la sesión del environment (`RED_DEV_EMAIL`), sin guardar ni cambiar datos.
Capturas numeradas en esta carpeta (los números saltean los de nuestra app, que se mandaron en el chat). Textos tal cual.

**No se probó:** *New Referral* hoy (el botón está apagado sin encuentro abierto; la captura 08 es del 2026-11-28) y nada
que cambie datos (Request, Complete, Delete…).

## Rutas

| Ruta | Pantalla |
|---|---|
| `/patients/:id` | Patient Dashboard (sin card de documentos pendientes) |
| `/patients/:id` › *Clinical Mode* › *Lab order* / *Prescription* / *Referral* | Las tres listas, en pestañas |
| `/dashboard` | Dashboard, con *Pending Tasks* abajo |

## Lo relevado

- **01 · Lab order (tabla):** columnas *Provider, Laboratory, Status, Updated, Created, Expiration Date, Actions*. Sin
  columna de procedimientos. El documento es un ícono suelto (gris) en la fila, sólo con documento. Pie: "Showing 1 to
  10 of 15 lab orders".
- **03 · Prescription (lista de cards):** medicación y concentración ("clonazepam 1 G"), estado, *Created*, *Last
  Updated*, *Expiration date*, ⋮.
- **05 · Referral (lista de cards):** *Referring Provider*, *Referred Provider* con especialidad, estado, *Created*,
  *Last Updated*, *Expiration date*, y tres íconos sueltos: documento, tacho y ⋮. Sin procedimientos.
- **06 · ⋮ de una Referral Requested:** *Options* › Edit, Complete, Reject, Cancel. El documento **no** está en el menú.
  Completed: sólo Edit.
- **08 · New Referral:** *General Information* (Referral Provider\*, New Provider, Procedures, ASAP, Mandatory to
  continue treatment) y *Details* (Referral Note\*, Attachments). **Sin Expiration date** (CON-2322 tampoco lo pide).
- **11 · Pending Tasks del Dashboard:** el documento es un ícono rojo enmarcado ("View Lab Order document"), distinto
  del gris de la tabla (01).
- **13 · Patient Dashboard:** Allergies, Medical Conditions, Medication, Past Surgery, Insurance, Pending Task / Activity y
  Appointments. No tiene *Pending documents*.

## Qué se decidió (ver `figma/modulos/clinical-mode.md`, 2026-12-22)

Columna *Procedures* en Lab order y Referral; el PDF de la fila pasa al ⋮ (*View PDF*) en las tres; un solo ícono de
documento (el suelto de las tablas) también en Pending task y Pending documents. *Expiration date* en Referral quedó
afuera: no está en red.dev, en Jira ni en el backend. Lo que se aparta de red.dev está anotado ahí.
