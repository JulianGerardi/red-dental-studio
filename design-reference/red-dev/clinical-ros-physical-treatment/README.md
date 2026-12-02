# red.dev · ROS, Physical y Treatment (relevado 2026-12-02)

Paciente de prueba *Aa harta Test*, sin encuentro activo. Solo se miró: no se marcó, guardó ni empezó nada.

## Rutas

- `/patients/<id>/clinical-mode/exams?exam=<id del examen>` (ROS y Physical son exámenes con id propio).
- `/patients/<id>/clinical-mode/treatment`.

## ROS y Physical (mismo componente)

Capturas 01–03. Panel de la izquierda con **Findings** / **Review exam** (vacíos: "No findings · No findings registered
for this exam."). Arriba, **Add Procedure** (deshabilitado sin encuentro) y **View Problem List**; no hay Add Condition
ni No Findings (CON-2810).

- Categorías en pills redondeadas, la elegida en `primary-light` (el resto sin fondo).
- Arriba a la derecha, dos switches: **Mark Category as Negative** y **Negative All Categories**. Cada uno se ve
  prendido cuando todas las condiciones (de la categoría o de todas) están en Negative; al apagarlo, vuelve a lo
  guardado. Es una derivación, por eso se apaga solo cuando algo pasa a Positive (CON-2305).
- Tabla **Conditions · Results · Description**, condiciones en orden alfabético.
  - Results: dos pestañas, **Negative** (activa en rojo, `destructive`) = finding Discarded, **Positive** (activa en
    verde, `success`) = finding Active.
  - Description: textarea "Add description (Max. 300 characters)". Al salir del campo con texto, si la condición no
    tenía resultado queda en **Positive**.
- **Save** abajo al centro, deshabilitado sin encuentro (con tooltip). Al guardar: "Success · The condition has been
  successfully saved to the exam."
- Qué se carga al abrir: los findings del examen, salvo In treatment y Externally treated. Active, Monitoring, No
  treatment needed, Patient declined y Clinic declined se ven como Positive; el resto como Negative.

### Categorías y condiciones

**ROS** (12): General (Abnormal weight gain, Abnormal weight loss) · H.E.E.N.T (Diplopia, Headache) · Cardiovascular
(Chest pain, Palpitations) · Respiratory (Hemoptysis, Productive cough) · Gastrointestinal (Nausea) ·
Genitourinary/Renal (Polyuria, Urinary incontinence) · Musculoskeletal (Arthritis, Joint swelling, Muscle pain, Muscle
weakness) · Skin/Integumentary (Pain of skin, Xeroderma) · Neurological (Amnesia, Paresthesia, Seizure, Tremor) ·
Psychiatric (Hallucinations, Paranoid disorder, Psychotic disorder, Suicidal thoughts) · Endocrine (Disorder of thyroid
gland, Hyperglycemia) · Hematologic (Blood coagulation disorder, Easy bruising).

**Physical** (10): General Appearance (Generally unwell, Obese) · H.E.E.N.T (Headache, Ptosis of eyelid) · Neck
(Tenderness of neck, Trachea displaced) · Cardiovascular (Bradycardia, Irregular heart rate) · Chest and Lungs (Chest
dull to percussion, Shallow breathing) · Abdomen (Abdominal lump, Abdominal tenderness) · Musculoskeletal (Joint
swelling, Muscle weakness) · Neurological (Paresthesia, Seizure) · Skin (Eruption of skin) · Psychiatric
(Hallucinations, Suicidal thoughts).

Compartidas entre los dos: Headache, Joint swelling, Muscle weakness, Paresthesia, Seizure, Hallucinations, Suicidal
thoughts. Positive en los dos = una sola fila en la Problem List con los dos orígenes (CON-2295) y las descripciones
concatenadas (CON-2497).

### Jira

CON-1404 (crear findings), CON-1406 (editar desde el formulario), CON-1412 (eliminar), CON-1452 (Status y Note),
CON-2305, CON-2295, CON-2497, CON-2996 (Negative all categories), CON-2810 (sin No Findings), CON-1836 (layout),
CON-1747 (orden), CON-1768 (descripción por condición).

## Treatment

Captura 04: sin encuentro, un aviso tapa la pantalla: **No Active Encounter Found** · "You cannot proceed without an
active encounter. Please ensure the patient has an open encounter and try again." Detrás: buscador de secciones a la
izquierda; Workflows, Progress y Treatment plans a la derecha.

Del código (chunks públicos):

- Tipos de pregunta: Text, Number, **Range number**, Date, Yes no, Check, Multiple option one selection, Multiple option
  Multiple selection, **One teeth selection** (pieza + superficies) y **Multiple tooth selection** (varias piezas, cada
  una con sus superficies; "Apply to unset" copia las superficies a las piezas sin elegir). El dibujo de piezas tiene
  **Permanent / Pediatric** con un contador de piezas elegidas en cada botón.
- Textos: "Search a section by Name", "No sections found", "Filter by Code or Description", "No workflows found",
  "No workflows started yet", "Save Step", "Step Saved", "Encounter required" · "Start an encounter for this patient
  before saving workflow answers.", "You do not have permission to manage workflow submissions in this location."
- Narrativa: **Create Narrative** / **Review Narrative**; sin pasos guardados: "You must save at least one workflow step
  to generate the narrative." Editor "AI Narrative Editor" (System Instructions, User Input, AI Narrative Response),
  "Modified - Review changes before applying", "Original Clinical Draft", Discard Changes / Apply Changes.

## Con encuentro (capturas 08–16)

Julián pidió abrir un encuentro: se creó un turno de hoy (Booked, 10:00, Room 2, *New patient exam*) para *Aa harta Test*,
se hizo Check In y Start Encounter. **Quedó abierto en red.dev** y con estos findings guardados: Abnormal weight gain
(Active) y Abnormal weight loss (Discarded) en ROS; Headache en ROS y en Physical (un solo finding, Exam "ROS, Physical",
notas "ROS note test" / "Physical note test").

- Marcar no guarda: Save se habilita. Al guardar, el panel muestra los findings del examen (también los Discarded), con
  estado, fecha, nombre y *Exams:*; ícono de nota cuando tiene.
- El ⋮ del finding: Edit, Start Monitoring, Start Treatment, Mark as Treated, Mark as Externally Treated, Mark as No
  Treat. Needed, Mark as Patient Declined, Mark as Clinic Declined, Discard, Delete.
- Mark Category as Negative pone todo en Negative; pasar uno a Positive la desmarca.
- La misma condición Positive en ROS y Physical: un solo finding, Problem List con Exam "ROS, Physical" y las dos notas.
- Treatment: Workflows con el código en un pill y el nombre; Progress con una card por workflow empezado y *Continue
  Session*; Treatment plans vacío (*No active treatment plans*). Paneles redimensionables. Preguntas vistas: Multiple
  option one/multiple selection, Text, Yes no, Check (casilla al lado del texto), Number (campo de 300 px) y preguntas
  con *RULE: Equals yes*. Un workflow Draft apaga Create Narrative.
