"""Strike: the UX/UI challenge for a multi-asset security exercise (case study v2).

Every visual comes from the working prototype (React, captured at 2x) or the Figma file; the
copy is one title and one or two lines per section.
"""
from common import T, arrow, video
import case2 as c
import os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")

p = "../"
FN = "strike.html"
TINT = "strike"
FIGMA = "https://www.figma.com/design/RQ4BFatIeCviomq82cULeH/Challenge---Strike?node-id=17-6908"
FIGMA_DS = "https://www.figma.com/design/RQ4BFatIeCviomq82cULeH/Challenge---Strike?node-id=2-2"
PROTO = "https://juliangerardi.github.io/Strike-Challenge/"
CODE = "https://github.com/JulianGerardi/Strike-Challenge"


def link(href, en, es, ghost=False):
    return f'<a class="btn{" btn--ghost" if ghost else ""}" href="{href}" target="_blank" rel="noopener">{T(en, es)} {arrow()}</a>'


# ---------- hero: the flow at a glance ----------
hero_stage = c.stage([
    c.shot(p, "s-assets-selected", 2000, 1250, 6, 9, 68, "Select the assets, three selected", "Seleccionar los activos, tres elegidos", i=0, drift=0.03, m=(4, 6, 92), lazy=False),
    c.phone(p, "s-m-bulk", 75, 12, 18.5, "Bulk edit on a phone", "Edición masiva en el celular", z=3, i=1, drift=-0.07, m=(58, 34, 36)),
    c.piece(p, "st-kit-p-readiness-c", 538, 600, 2.5, 50, 19, "Readiness panel", "Panel de preparación", z=4, i=2, drift=-0.11, hide_m=True),
    c.piece(p, "st-kit-p-toast", 704, 90, 44, 84, 30, "Changes applied", "Cambios aplicados", z=4, i=3, drift=0.05, m=(4, 86, 62)),
], TINT, "16/9", "4/5", "c2-stage--hero", "Strike prototype")

b = c.hero(hero_stage, T("Strike · UX/UI challenge · 2026", "Strike · Challenge UX/UI · 2026"),
           "One guided flow to test many assets at once.", "Un flujo guiado para probar muchos activos a la vez.",
           "A cybersecurity platform asked for one exercise across a website, an app and an API. Shared settings once, exceptions only where they matter, delivered as a working prototype.",
           "Una plataforma de ciberseguridad pidió un solo ejercicio para un sitio, una app y una API. La configuración compartida una vez, las excepciones solo donde importan, entregado como prototipo funcional.",
           link(PROTO, "Open the prototype", "Abrir el prototipo") + link(FIGMA, "View in Figma", "Ver en Figma", True),
           c.stats([(5, "", "", "stages in one stepper", "etapas en un solo stepper"),
                    (40, "", "3 → ", "assets, the same flow", "activos, el mismo flujo"),
                    (15, "", "", "steps in the guided tour", "pasos en el tour guiado"),
                    (40, " s", "< ", "for the whole happy path", "para todo el happy path")]),
           c.meta([(T("Role", "Rol"), "UX/UI Designer"), (T("Scope", "Alcance"), T("Analysis, flows, UI, design system, prototype", "Análisis, flujos, UI, design system, prototipo")),
                   (T("Platform", "Plataforma"), T("Web app · desktop and phone", "Web app · desktop y celular")), (T("Tools", "Herramientas"), "Figma, Claude Code, React")]))

# ---------- 01 the problem ----------
b += c.sec(1, T("The problem", "El problema"), "Many assets, one exercise.", "Muchos activos, un solo ejercicio.",
           "An e-commerce is a website, an app and an API: one ecosystem, yet each asset needs its own credentials, limits and VPN.",
           "Un e-commerce es un sitio, una app y una API: un mismo ecosistema, pero cada activo necesita sus credenciales, límites y VPN.",
           c.notes("Strike tested each asset on its own. Setting up forty by hand repeats work and hides what’s still missing.",
                   "Strike probaba cada activo por separado. Configurar cuarenta a mano repite trabajo y esconde lo que falta.",
                   "One exercise with shared defaults. Every asset inherits them, and only the exceptions are set by hand.",
                   "Un ejercicio con valores compartidos. Cada activo los hereda, y solo las excepciones se cargan a mano."),
           "problem", narrow=True)
b += c.say("Clear with three assets. Efficient with forty.", "Claro con tres activos. Eficiente con cuarenta.", TINT)

# ---------- 02 the flow ----------
flow_stage = c.stage([
    c.shot(p, "", 1440, 900, 8, 7, 84, body=video(p, "st-flow", 1440, 900, "The prototype, from the list of exercises to a new one", "El prototipo, del listado de ejercicios a uno nuevo"), m=(4, 8, 92)),
], TINT, "16/10", "16/11")
stages = [("s-details", 2000, 1819, "1 · Define the exercise", "1 · Definir el ejercicio"),
          ("s-assets-selected", 2000, 1250, "2 · Select the assets", "2 · Elegir los activos"),
          ("s-bulk", 2000, 1250, "3 · Shared settings", "3 · Configuración compartida"),
          ("s-drawer-custom", 2000, 1250, "3 · One asset, its own value", "3 · Un activo, su propio valor"),
          ("s-review", 2000, 2272, "4 · Review and create", "4 · Revisar y crear"),
          ("s-created", 2000, 1250, "Created, first in the list", "Creado, primero en el listado")]
b += c.sec(2, T("The flow", "El flujo"), "Five stages, one stepper.", "Cinco etapas, un stepper.",
           "The stepper keeps the whole flow in sight: where you are and what’s left. The happy path runs in under 40 seconds.",
           "El stepper mantiene todo el flujo a la vista: dónde estás y qué falta. El happy path corre en menos de 40 segundos.",
           flow_stage + c.rail(p, stages, "The stages of the flow"), "flow")

# ---------- 03 decisions ----------
dec_stage = c.stage([
    c.shot(p, "s-configure", 2000, 1250, 5, 10, 60, "Configure assets with the exercise defaults on top", "Configure assets con los valores del ejercicio arriba", i=0, drift=0.03, m=(4, 5, 92)),
    c.piece(p, "st-kit-p-in-rateLimit", 784, 194, 67, 20, 29, "Rate limit, inherited", "Límite de solicitudes, heredado", i=1, drift=-0.06, m=(8, 50, 84)),
    c.piece(p, "st-kit-p-cu-rateLimit", 784, 354, 67, 44, 29, "Rate limit, custom", "Límite de solicitudes, propio", i=2, drift=-0.1, m=(8, 69, 84)),
], TINT, "16/9", "3/4")
b += c.sec(3, T("Decisions", "Decisiones"), "Decide once, differ where it matters.", "Decidir una vez, diferenciar donde importa.",
           "The exercise defaults sit above the table, so each asset only has to show what’s different.",
           "Los valores del ejercicio quedan arriba de la tabla, así cada activo solo muestra lo distinto.",
           dec_stage + c.trio([
               ("Inherited or custom, always explicit", "Heredado o propio, siempre explícito",
                "Every field says if it inherits the default, with the value in brackets, or has its own.",
                "Cada campo dice si hereda el valor del ejercicio, entre paréntesis, o si tiene uno propio."),
               ("Bulk changes, on purpose", "Cambios masivos, deliberados",
                "Pick the fields, see the impact, confirm. Credentials never change in bulk.",
                "Elegir los campos, ver el impacto, confirmar. Las credenciales nunca cambian en masa."),
               ("Problems before, not after", "Los problemas antes, no después",
                "A readiness check counts what’s missing before the exercise exists.",
                "Un chequeo de preparación cuenta lo que falta antes de que exista el ejercicio.")]), "decisions")

# ---------- 04 bulk edit ----------
bulk_stage = c.stage([
    c.shot(p, "", 1440, 900, 10, 8, 80, body=video(p, "st-m-bulk", 1440, 900, "Bulk edit: keep, apply new or reset, then confirm", "Edición masiva: mantener, aplicar nuevo o volver al valor, y confirmar"), m=(4, 8, 92)),
], TINT, "16/10", "16/11")
b += c.sec(4, T("Bulk edit", "Edición masiva"), "Many assets, one change.", "Muchos activos, un solo cambio.",
           "Keep, apply new or reset, field by field. The confirmation lists what will change, and a toast closes the loop.",
           "Mantener, aplicar nuevo o volver al valor, campo por campo. La confirmación lista lo que cambia y un aviso cierra el circuito.",
           bulk_stage, "bulk")

# ---------- 05 the prototype ----------
bot_stage = c.stage([
    c.shot(p, "", 1440, 900, 5, 8, 68, body=video(p, "st-m-bot", 1440, 900, "Strike Bot and its guided tour", "Strike Bot y su tour guiado"), i=0, drift=0.03, m=(4, 6, 92)),
    c.shot(p, "", 960, 420, 57, 62, 39, body=video(p, "st-m-smiley", 960, 420, "The animated smiley in the header", "El smiley animado del header"), z=3, i=1, drift=-0.08, m=(12, 60, 80)),
], TINT, "16/9", "4/5")
b += c.sec(5, T("The prototype", "El prototipo"), "A prototype that explains itself.", "Un prototipo que se explica solo.",
           "Built with Claude Code in React. Strike Bot answers how the feature works and starts a 15-step tour on the real controls.",
           "Hecho con Claude Code en React. Strike Bot responde cómo funciona la funcionalidad y arranca un tour de 15 pasos sobre los controles reales.",
           bot_stage + f'<div class="c2-btns" data-reveal>{link(PROTO, "Open the prototype", "Abrir el prototipo")}</div>', "prototype")

# ---------- 06 process ----------
proc_stage = c.stage([
    c.shot(p, "s-sketch", 1180, 811, 3, 8, 30, "Configure assets, sketch", "Configure assets, boceto", i=0, drift=0.05, m=(10, 3, 80)),
    c.shot(p, "s-lofi", 1180, 811, 35, 20, 30, "Configure assets, low fidelity", "Configure assets, baja fidelidad", i=1, drift=0.0, m=(10, 35, 80)),
    c.shot(p, "s-configure", 2000, 1250, 67, 32, 30, "Configure assets, high fidelity", "Configure assets, alta fidelidad", i=2, drift=-0.05, m=(10, 67, 80)),
], TINT, "16/7.4", "5/9")
b += c.sec(6, T("Process", "Proceso"), "From a sketch to high fidelity.", "Del boceto a la alta fidelidad.",
           "The same screen in three passes: structure, then real copy in greyscale, then Strike’s cyan.",
           "La misma pantalla en tres pasadas: estructura, después textos reales en grises, después el cian de Strike.",
           proc_stage, "process")

# ---------- 07 on the phone ----------
phone_stage = c.stage([
    c.phone(p, "s-m-list", 17, 11, 20, "Exercise list on a phone", "Listado de ejercicios en el celular", i=0, drift=0.05, m=(3, 22, 30)),
    c.phone(p, "s-m-bulk", 40, 6, 20, "Bulk edit on a phone", "Edición masiva en el celular", i=1, drift=-0.04, m=(35, 10, 30)),
    c.phone(p, "s-m-review", 63, 15, 20, "Review on a phone", "Revisión en el celular", i=2, drift=0.07, m=(67, 26, 30)),
], TINT, "16/9", "4/5")
b += c.sec(7, T("On the phone", "En el celular"), "The same flow, in a pocket.", "El mismo flujo, en el bolsillo.",
           "Tables keep their columns and scroll sideways; drawers and dialogs fill the screen.",
           "Las tablas mantienen sus columnas y se desplazan de costado; paneles y diálogos ocupan la pantalla.",
           phone_stage, "phone")

# ---------- 08 design system ----------
ds_stage = c.stage([
    c.piece(p, "st-kit-p-stepper-2", 2576, 144, 6, 8, 60, "Stepper, step 2", "Stepper, paso 2", i=0, drift=0.04, m=(4, 5, 92)),
    c.piece(p, "st-kit-p-depth", 2488, 276, 6, 18, 60, "Testing depth options", "Opciones de profundidad", i=1, drift=0.03, m=(4, 12, 92)),
    c.piece(p, "st-kit-p-confirm", 1240, 962, 6, 37, 28, "Confirm bulk changes", "Confirmar cambios masivos", i=2, drift=-0.03, m=(4, 25, 56)),
    c.piece(p, "st-kit-p-readiness-c", 538, 600, 37, 37, 21, "Readiness", "Preparación", i=3, drift=-0.07, m=(63, 25, 33)),
    c.piece(p, "st-kit-p-toast", 704, 90, 6, 82, 30, "Toast", "Aviso", i=4, drift=0.04, m=(4, 90, 70)),
    c.piece(p, "st-kit-p-badges", 294, 392, 72, 8, 11, "Badges", "Badges", i=2, drift=-0.06, hide_m=True),
    c.piece(p, "st-kit-p-cu-window", 784, 354, 66.5, 38, 27, "Testing window, custom", "Ventana de prueba, propia", i=3, drift=0.05, m=(4, 64, 60)),
    c.piece(p, "st-kit-p-in-window", 784, 194, 66.5, 61, 27, "Testing window, inherited", "Ventana de prueba, heredada", i=4, drift=0.08, hide_m=True),
    c.piece(p, "st-kit-p-btn-create", 354, 96, 66.5, 78, 14, "Primary button", "Botón primario", i=5, drift=0.02, hide_m=True),
], TINT, "16/9", "4/5")
b += c.sec(8, T("Design system", "Design system"), "One system, every state.", "Un sistema, cada estado.",
           "Colours, type and components in Figma, with their variants. The prototype uses the same tokens.",
           "Colores, tipografía y componentes en Figma, con sus variantes. El prototipo usa los mismos tokens.",
           ds_stage + f'<div class="c2-btns" data-reveal>{link(FIGMA_DS, "Open the design system in Figma", "Abrir el design system en Figma", True)}</div>', "system")

# ---------- outcome ----------
b += c.quote("Shared decisions are made once, and the differences between assets stay explicit.",
             "Las decisiones compartidas se toman una vez, y las diferencias entre activos quedan explícitas.",
             T("The outcome: a repetitive task turned into one flow.", "El resultado: una tarea repetitiva convertida en un solo flujo."))
b += (f'  <div class="c2-col c2-btns c2-btns--center" data-reveal>{link(PROTO, "Open the prototype", "Abrir el prototipo")}'
      f'{link(FIGMA, "See the file in Figma", "Ver el archivo en Figma", True)}{link(CODE, "See the code on GitHub", "Ver el código en GitHub", True)}</div>\n')

page = c.page(p, FN, "Strike", "Strike",
              "UX/UI challenge for Strike: a guided flow to create a security exercise across many assets, with a working prototype. By Julián Gerardi.",
              "Challenge de UX/UI para Strike: un flujo guiado para crear un ejercicio de seguridad sobre varios assets, con prototipo funcional. Por Julián Gerardi.", b, TINT)
open(os.path.join(ROOT, "work", FN), "w").write(page)
print(FN, len(page))
