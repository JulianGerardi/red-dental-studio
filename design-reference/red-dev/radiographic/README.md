# red.dev · Clinical Mode › Radiographic (relevamiento 2026-11-30)

Recorrido de `red.dev.confidentally.com/patients/:id/clinical-mode/exams?exam=<Radiographic>` con la sesión de Julián,
sin guardar ni cambiar datos. Lo que necesita un encuentro activo (marcar, cambiar estados, borrar) se leyó del código
de red.dev (chunks públicos de `/_next/static/chunks/`). Capturas numeradas en esta carpeta; textos tal cual.

No se probó en pantalla (pide encuentro activo o cambia datos): marcar un punto y su formulario, Add Exam, borrar una
placa, Cancel / Pause / Complete encounter. El botón del encuentro no se pudo capturar: en la ubicación Abril no hay
paciente con encuentro.

## Grilla (01)

- Acciones: *View Problem List* · *+ Add Exam* (apagado sin encuentro).
- Cada card es un **estudio**: primera placa, fecha (createdAt) y providers. Orden: el más nuevo primero.
- Vacío: "There are no results for this exam".
- Sin dentición cargada: card flotante *Initial Patient Dentition* — "Choose one of the options to continue." —
  *Permanent dentition* / *Primary dentition* (con *Recommended* según la edad, < 18 primaria).

## Visor (02–05)

- Drawer *Radiographic*: placa (h-96), zoom 50–300 % (botones ±25, rueda ±10, sin arrastre), miniaturas del estudio con
  tacho al pasar el mouse y *+* (abre *Uploads Files*).
- Puntos azules; tooltip (03): *Estado: ACTIVE* · *Location: …* · *Tooth: …* · *Last Update:2026-05-14 19:08hs*; pendiente:
  *Pendiente* / *Sin condición* / *Eliminar punto*.
- Clic en la placa: punto pendiente + formulario: *Treatment Area* (Tooth, Range, Quadrant, Arch, Mouth, *Anatomical
  landmarks* → *Location*, 38 opciones), *Teeth* con el selector gráfico, condición, superficies, descriptores. Guarda:
  "The condition has been successfully saved to the exam."
- Pestañas *Findings* / *Review exam*; *No Finding*.
- Card del finding: pill de estado, fecha, kebab; *Exams: Radiographic*, *Tooth: 5*, *Surfaces: D, O, M* o *Location: …*.
- Menú *Actions* (04): Edit · Start Monitoring · Start Treatment · Mark as Treated · Mark as Externally Treated · Mark as
  No Treat. Needed · Mark as Patient Declined · Mark as Clinic Declined · Discard · Delete. Sin encuentro (05), todo
  apagado: "You do not have permission to update findings in this location. You cannot perform actions without an
  active encounter."

## Review y No Finding (06, 07)

- Vacío (06): *No reviews* / "No reviews registered for this exam." · botón *+ Review Exam*.
- Diálogo (07): *Review Exam* — "Are you sure you want to review this exam?" — *Review** (placeholder *Add review*, hasta
  250) — *Cancel* / *Confirm*. Éxito: "Exam has been successfully reviewed." Uno por provider por día: *Reviewed* —
  "You have already reviewed this exam."; sin findings: "This exam cannot be reviewed because no conditions are
  registered."
- *No Finding*: *Mark as No Findings* — "Are you sure you want to mark this exam as No Findings?". Apagado: "This exam
  cannot be marked as No Findings because conditions are already present." / "You have already marked this exam as No
  Findings."

## Subida (08)

- Drawer *Create exam* (Add Exam) / *Uploads Files* (+ del visor): *Drag and drop your files* · "PDF, JPG, PNG, up to
  10MB" · *Select File* · *or upload from URL* · *Add file URL* · *Upload* · lista con *Uploading* / *Completed* ·
  *Continue*. Éxito: "Success: The exam has been successfully saved." Error de URL: "Network error or CORS block. Please
  ensure the URL is valid and allows cross-origin requests."

## Borrar una placa (CON-1541)

- Con findings: "This image cannot be deleted" / "It has associated clinical findings. Please remove all associated
  conditions before deleting the image." (*Cancel*).
- Sin findings: "Do you want to delete this image?" / "This action can’t be undone. The image will be permanently removed
  from the patient’s medical record." (*Cancel* / *Confirm*). Éxito: "The image has been successfully deleted." La última
  placa borra el estudio.

## Encuentro (botón, leído del código)

Planned: *Start Encounter* (menú *Cancel Encounter*, motivo obligatorio, 21 motivos) · In progress: *Complete Encounter*
(menú *Pause Encounter*, *Discharge Patient*) · On hold: *Resume Encounter* (menú *Discharge Patient*) · Completed:
*Completed* apagado · sin encuentro: no hay botón. Aviso: "The encounter has been updated to …". Al completar: *Encounter
Completed* — "The encounter has been completed successfully. Would you like to review and sign the Clinical Note now?" —
*Remind me later* / *Review and sign*.

Decisiones que salieron de acá: `design-reference/figma/modulos/clinical-mode.md` (2026-11-30, primera a octava vuelta).
