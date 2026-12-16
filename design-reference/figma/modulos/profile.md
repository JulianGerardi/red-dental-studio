# My profile

**Jira:** no hay historia de "My profile" (CON-10, "Category My profile", está cancelada; revisado el 2026-12-03). Las
reglas de la contraseña salen de [CON-2899](https://confidetally.atlassian.net/browse/CON-2899).

## Pantalla nueva: los datos de quien inició sesión (2026-12-03)

Pedido de Julián con un video: en el menú de cuenta del header, **Profile** tiene que llevar a una pantalla donde el
usuario cambie su perfil y edite su información personal. Hasta ahora iba a `/settings/account`, que es la ficha de la
**clínica** (nombre, subdominio, dirección del consultorio), no la de la persona; 2.0 hace lo mismo a propósito.

- **red.dev no la tiene desarrollada.** Julián dio el ok para seguir sin comparativo ("si no pasa nada porque en red no
  está desarrollado sigamos adelante").
- **Ruta `/profile`, título "My profile".** Armada como Edit Patient y la ficha de un empleado: card con la foto editable,
  el nombre y el cargo en una pill, y debajo General, Contact y Address en cards apiladas, con un solo *Save changes*.
  General son los campos de Edit Patient sin el portal (First, Middle, Last, Email, Birthdate); Contact y Address son
  los mismos componentes (`CamposContacto`, `CamposDireccion`) con las mismas validaciones (`useFormPaciente` en modo
  edición, secciones General, Contact y Address). Si falta algo, lleva al campo.
- **El cargo se ve y no se edita:** lo asigna la clínica en Settings → Employees (rol y locations no son del usuario).
- **La foto se aplica al elegirla**, igual que en Edit Patient y la ficha de un empleado, y usa la misma clave que la
  ficha de Sarah Stone (`employee-photo:sarah-stone`): cambiarla en un lado la cambia en el otro.
- **Save changes y Cancel vuelven a donde estaba** (o al Dashboard si se entró directo por la URL), con el toast
  "Your profile has been updated.".
- **El header se actualiza:** nombre, iniciales, foto y el saludo ("Hi! Dentist Sarah") salen del perfil
  (`src/data/perfil.ts`, en memoria como el resto de los datos).
- **Password, card aparte con su propio botón "Update password".** Se confirma con la contraseña actual y no se mezcla
  con *Save changes*. Reglas y textos de CON-2899: mínimo 12 caracteres y un carácter especial ("Please choose a stronger
  password. It must be at least 12 characters long and include a special character."), y "Passwords do not match". La
  ayuda debajo de la nueva lo dice antes del error. Para esto `TextField` suma `clave` (tapa el texto) y `autoComplete`.

**Para validar con usuarios:** si cambiar el email debería pedir una verificación (hoy se guarda directo), y si falta
algo que un odontólogo cambie seguido (la firma para documentos, CON-2860/CON-2862, es lo primero que sumaría).
