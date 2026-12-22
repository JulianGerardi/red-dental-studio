# Pending tasks en red.dev (2026-12-22)

Relevado mirando el Dashboard de la clínica y la ficha de un paciente, sin guardar ni cambiar nada. Las capturas se le
mostraron a Julián en el chat y no se suben: tienen nombres de pacientes.

- **Dashboard:** una sola lista de tareas con pestañas por tipo (Clinical Notes, Lab Orders, Prescriptions, Referrals) y
  un filtro *All Providers*. La pestaña Clinical Notes lista encuentros *Fulfilled* con la nota sin firmar.
- **Ficha del paciente:** la misma lista, sin el filtro por provider.
- **Pending documents no existe** en ninguna de las dos pantallas: es una decisión nuestra.
- **Referral:** la columna de vencimiento repite la fecha de registro; no tiene fecha límite propia.
- **Menús (⋮):** siguen la máquina de estados. Lab order Requested: Edit, Delivered, Delayed, Reject, Cancel. Referral
  Pending: Edit, Request, Cancel, Delete.

**No se probó** (cambia datos): Fulfill, Sign, Request, Delivered, Activate ni las firmas de un consentimiento. Los textos
de Fulfill salen de CON-2248.
