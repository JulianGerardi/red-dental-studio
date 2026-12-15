"""Strike: the UX/UI challenge for a multi-asset security exercise (case study, third version).

Every visual comes from the working prototype (React, captured at 2x) or the Figma file; the
copy is one title and one or two lines per section.
"""
from common import T
import cs
import os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")

p = "../"
FN = "strike.html"
TINT = "#4fd1d9"  # Strike's cyan
FIGMA = "https://www.figma.com/design/RQ4BFatIeCviomq82cULeH/Challenge---Strike?node-id=17-6908"
FIGMA_DS = "https://www.figma.com/design/RQ4BFatIeCviomq82cULeH/Challenge---Strike?node-id=2-2"
PROTO = "https://juliangerardi.github.io/Strike-Challenge/"
CODE = "https://github.com/JulianGerardi/Strike-Challenge"

# ---------- hero: a bento of the product ----------
big = cs.panel(
    cs.win(cs.img(p, "s-assets-selected", 2000, 1250, "Select the assets, three selected", "Seleccionar los activos, tres elegidos", lazy=False, cap=False),
           1000, T("Strike · New exercise", "Strike · Nuevo ejercicio"), "cs-hero__win", speed=0.04)
    + cs.piece(p, "st-kit-p-toast", 704, 90, "Applied two changes to the assets", "Se aplicaron dos cambios a los activos", "cs-hero__toast", speed=0.16, lazy=False),
    "tint", "cs-reveal")
side_a = cs.panel(cs.phone(p, "s-m-bulk", "Bulk edit on a phone", "Edición masiva en el celular", "cs-hero__phone", speed=0.1, lazy=False), "violet", "cs-reveal")
side_b = cs.panel(cs.piece(p, "st-kit-p-chat", 760, 1080, "Strike Bot, the assistant", "Strike Bot, el asistente", "cs-hero__chat", speed=0.08, lazy=False), "", "cs-reveal")

b = cs.hero(big, side_a, side_b,
            T("Strike · UX/UI challenge · 2026", "Strike · Challenge UX/UI · 2026"),
            ("One guided flow to test many assets at once.", "Un flujo guiado para probar muchos activos a la vez."),
            ("A cybersecurity platform asked for one exercise across a website, an app and an API. Shared settings once, exceptions only where they matter.",
             "Una plataforma de ciberseguridad pidió un solo ejercicio para un sitio, una app y una API. La configuración compartida una vez, las excepciones solo donde importan."),
            cs.btn(PROTO, "Open the prototype", "Abrir el prototipo") + cs.btn(FIGMA, "View in Figma", "Ver en Figma", True),
            cs.stats([(5, "", "", "stages in one stepper", "etapas en un solo stepper"),
                      (40, "3 → ", "", "assets, the same flow", "activos, el mismo flujo"),
                      (15, "", "", "steps in the guided tour", "pasos en el tour guiado"),
                      (40, "< ", " s", "for the whole happy path", "para todo el happy path")]),
            cs.meta([(T("Role", "Rol"), "UX/UI Designer"),
                     (T("Scope", "Alcance"), T("Analysis, flows, UI, design system, prototype", "Análisis, flujos, UI, design system, prototipo")),
                     (T("Platform", "Plataforma"), T("Web app · desktop and phone", "Web app · desktop y celular")),
                     (T("Tools", "Herramientas"), "Figma, Claude Code, React")]))

# ---------- 01 the challenge: problem → solution → every stage, on one line ----------
b += cs.section("challenge", cs.head_(1, ("The challenge", "El desafío"), ("Many assets, one exercise.", "Muchos activos, un solo ejercicio."),
                                      ("An e-commerce is a website, an app and an API: <b>one ecosystem</b>, yet each asset needs its own credentials, limits and VPN.",
                                       "Un e-commerce es un sitio, una app y una API: <b>un mismo ecosistema</b>, pero cada activo necesita sus credenciales, límites y VPN."), "cs-wrap")
                + cs.journey(p,
                             ("Strike tested each asset on its own. Setting up forty by hand <b>repeats work</b> and hides what’s still missing.",
                              "Strike probaba cada activo por separado. Configurar cuarenta a mano <b>repite trabajo</b> y esconde lo que falta."),
                             ("One exercise with <b>shared defaults</b>. Every asset inherits them, and only the exceptions are set by hand.",
                              "Un ejercicio con <b>valores compartidos</b>. Cada activo los hereda, y solo las excepciones se cargan a mano."),
                             [("st-j-details", 1120, 840, "1", "Define the exercise", "Definir el ejercicio"),
                              ("st-j-assets", 1120, 840, "2", "Select the assets", "Elegir los activos"),
                              ("st-j-bulk", 1140, 855, "3", "Shared settings, in bulk", "Configuración compartida, en masa"),
                              ("st-j-drawer", 1120, 840, "3", "One asset, its own value", "Un activo, su propio valor"),
                              ("st-j-review", 1120, 840, "4", "Review and create", "Revisar y crear"),
                              ("st-j-created", 1200, 900, "✓", "Created, ready to coordinate", "Creado, listo para coordinar")]),
                "cs-sec--journey", ("The challenge", "El desafío"))

# ---------- the statement ----------
b += cs.say([("With three assets, one by one works.", "Con tres activos, uno por uno funciona."),
             ("With forty, one by one <s>works</s> <em>doesn’t scale</em>.", "Con cuarenta, uno por uno <s>funciona</s> <em>no escala</em>."),
             ("So: decide once, and set only the exceptions.", "Entonces: decidir una vez, y cargar solo las excepciones.")],
            [("Credentials", "Credenciales"), ("Rate limit", "Límite de solicitudes"), ("VPN", "VPN"),
             ("Testing window", "Ventana de prueba"), ("Excluded tests", "Tests excluidos")])

# ---------- 02 the flow ----------
b += cs.section("flow", cs.head_(2, ("The flow", "El flujo"), ("Five stages, one stepper.", "Cinco etapas, un stepper."),
                                 ("The stepper keeps the whole flow in sight: where you are and what’s left. <b>The happy path runs in under 40 seconds.</b>",
                                  "El stepper mantiene todo el flujo a la vista: dónde estás y qué falta. <b>El happy path corre en menos de 40 segundos.</b>"), "cs-wrap")
                + '<div class="cs-wrap">' + cs.panel(cs.win(cs.vid(p, "st-flow", 2880, 1800, "The prototype, from the list of exercises to a new one", "El prototipo, del listado de ejercicios a uno nuevo"),
                                                           1440, T("Strike · Exercises", "Strike · Ejercicios"), "cs-show__win"), "tint", "cs-show", ' data-cs="expand"') + '</div>',
                "", ("The flow", "El flujo"))

# ---------- 03 decisions ----------
b += cs.section("decisions", cs.head_(3, ("Decisions", "Decisiones"), ("Decide once, differ where it matters.", "Decidir una vez, diferenciar donde importa."),
                                      ("The exercise defaults sit above the table, so each asset <b>only shows what’s different</b>.",
                                       "Los valores del ejercicio quedan arriba de la tabla, así cada activo <b>solo muestra lo distinto</b>."), "cs-wrap")
                + cs.cards([
                    (cs.piece(p, "st-kit-p-in-rateLimit", 784, 194, "Rate limit, inherited", "Límite de solicitudes, heredado", "cs-card__a")
                     + cs.piece(p, "st-kit-p-cu-rateLimit", 784, 354, "Rate limit, custom", "Límite de solicitudes, propio", "cs-card__b"),
                     "Inherited or custom, always explicit", "Heredado o propio, siempre explícito",
                     "Every field says if it inherits the default, with the value in brackets, or has its own.",
                     "Cada campo dice si hereda el valor del ejercicio, entre paréntesis, o si tiene uno propio."),
                    (cs.piece(p, "st-kit-p-segmented-apply", 420, 72, "Keep current, apply new or reset", "Mantener, aplicar nuevo o volver al valor", "cs-card__mid cs-card__m1")
                     + cs.piece(p, "st-kit-p-toast", 704, 90, "Applied two changes to the assets", "Se aplicaron dos cambios a los activos", "cs-card__mid cs-card__m2"),
                     "Bulk changes, on purpose", "Cambios masivos, deliberados",
                     "Pick the fields, see the impact, confirm. Credentials never change in bulk.",
                     "Elegir los campos, ver el impacto, confirmar. Las credenciales nunca cambian en masa."),
                    (cs.piece(p, "st-kit-p-readiness-c", 538, 600, "Readiness: ready", "Preparación: listo", "cs-card__mid cs-card__tall"),
                     "Problems before, not after", "Los problemas antes, no después",
                     "A readiness check counts what’s missing before the exercise exists.",
                     "Un chequeo de preparación cuenta lo que falta antes de que exista el ejercicio.")]),
                "", ("Decisions", "Decisiones"))

# ---------- 04 bulk edit ----------
b += cs.section("bulk", cs.head_(4, ("Bulk edit", "Edición masiva"), ("Many assets, one change.", "Muchos activos, un solo cambio."),
                                 ("<b>Keep, apply new or reset</b>, field by field. The confirmation lists what will change, and a toast closes the loop.",
                                  "<b>Mantener, aplicar nuevo o volver al valor</b>, campo por campo. La confirmación lista lo que cambia y un aviso cierra el circuito."), "cs-wrap")
                + '<div class="cs-wrap">' + cs.panel(cs.win(cs.vid(p, "st-m-bulk", 2880, 1800, "Bulk edit: keep, apply new or reset, then confirm", "Edición masiva: mantener, aplicar nuevo o volver al valor, y confirmar"),
                                                           1440, T("Strike · Configure assets", "Strike · Configurar activos"), "cs-show__win"), "violet", "cs-show", ' data-cs="expand"') + '</div>',
                "", ("Bulk edit", "Edición masiva"))

# ---------- 05 the prototype: text on one side, the bot on the other ----------
b += cs.section("prototype",
                '<div class="cs-wrap cs-split">'
                + cs.head_(5, ("The prototype", "El prototipo"), ("A prototype that explains itself.", "Un prototipo que se explica solo."),
                           ("Built with Claude Code in React. <b>Strike Bot</b> answers how the feature works and starts a <b>15-step tour</b> on the real controls.",
                            "Hecho con Claude Code en React. <b>Strike Bot</b> responde cómo funciona y arranca un <b>tour de 15 pasos</b> sobre los controles reales."),
                           "cs-split__text")
                + f'<div class="cs-split__btn" data-cs-in style="--k:3">{cs.btn(PROTO, "Open the prototype", "Abrir el prototipo")}</div>'
                + cs.panel(cs.win(cs.vid(p, "st-m-bot", 2880, 1800, "Strike Bot and its guided tour", "Strike Bot y su tour guiado"), 1440, "Strike", "cs-show__win"),
                           "", "cs-show cs-split__vis", ' data-cs="expand"')
                + '</div>', "", ("The prototype", "El prototipo"))

# ---------- 06 process: three passes of the same screen ----------
b += cs.section("process", cs.head_(6, ("Process", "Proceso"), ("From a sketch to high fidelity.", "Del boceto a la alta fidelidad."),
                                    ("The same screen in three passes: structure, then real copy in greyscale, then <b>Strike’s cyan</b>.",
                                     "La misma pantalla en tres pasadas: estructura, después textos reales en grises, después <b>el cian de Strike</b>."), "cs-wrap")
                + '<div class="cs-wrap">' + cs.panel(cs.versions(p, [
                    ("s-sketch", 1180, 811, "sketch", "boceto", "Configure assets, sketch", "Configure assets, boceto"),
                    ("s-lofi", 1180, 811, "low fidelity", "baja fidelidad", "Configure assets, low fidelity", "Configure assets, baja fidelidad"),
                    ("s-configure", 2000, 1250, "high fidelity", "alta fidelidad", "Configure assets, high fidelity", "Configure assets, alta fidelidad")]), "", "cs-pad") + '</div>',
                "", ("Process", "Proceso"))

# ---------- 07 on the phone ----------
b += cs.section("phone", cs.head_(7, ("On the phone", "En el celular"), ("The same flow, in a pocket.", "El mismo flujo, en el bolsillo."),
                                  ("Tables keep their columns and scroll sideways; <b>drawers and dialogs fill the screen</b>.",
                                   "Las tablas mantienen sus columnas y se desplazan de costado; <b>paneles y diálogos ocupan la pantalla</b>."), "cs-wrap")
                + '<div class="cs-wrap">' + cs.panel(
                    cs.phone(p, "s-m-list", "Exercise list on a phone", "Listado de ejercicios en el celular", speed=0.05)
                    + cs.phone(p, "s-m-bulk", "Bulk edit on a phone", "Edición masiva en el celular", "is-up", speed=-0.08)
                    + cs.phone(p, "s-m-review", "Review on a phone", "Revisión en el celular", speed=0.1),
                    "tint", "cs-phones", ' data-cs="float"') + '</div>',
                "", ("On the phone", "En el celular"))

# ---------- 08 design system: the pieces, on dark ----------
cols = [
    [("st-kit-p-tour-card", 616, 408, "Guided tour, step 1 of 15", "Tour guiado, paso 1 de 15"),
     ("st-kit-p-in-window", 784, 194, "Testing window, inherited", "Ventana de prueba, heredada"),
     ("st-kit-p-badges", 294, 392, "Status and type badges", "Badges de estado y tipo")],
    [("st-kit-p-confirm", 1240, 962, "Confirm bulk changes", "Confirmar cambios masivos"),
     ("st-kit-p-btn-create", 354, 96, "Primary button", "Botón primario"),
     ("st-kit-p-cu-window", 784, 354, "Testing window, custom", "Ventana de prueba, propia"),
     ("st-kit-p-segmented-apply", 420, 72, "Segmented control", "Control segmentado")],
    [("st-kit-p-readiness-c", 538, 600, "Readiness", "Preparación"),
     ("st-kit-p-f-date-filled", 826, 144, "Date field", "Campo de fecha"),
     ("st-kit-p-toast", 704, 90, "Toast", "Aviso")],
]
kit = "".join(f'<div class="cs-kit__col" data-speed="{s}">' + "".join(cs.piece(p, *it) for it in col) + "</div>"
              for col, s in zip(cols, (0.06, -0.06, 0.12)))
b += cs.section("system", cs.head_(8, ("Design system", "Design system"), ("One system, every state.", "Un sistema, cada estado."),
                                   ("Colours, type and components in Figma, with their variants. <b>The prototype uses the same tokens.</b>",
                                    "Colores, tipografía y componentes en Figma, con sus variantes. <b>El prototipo usa los mismos tokens.</b>"), "cs-wrap")
                + f'<div class="cs-wrap"><div class="cs-kit" data-cs="float">{kit}</div>'
                + f'<div class="cs-btns" data-cs-in>{cs.btn(FIGMA_DS, "Open the design system in Figma", "Abrir el design system en Figma", True)}</div></div>',
                "cs-sec--dark", ("Design system", "Design system"))

# ---------- outcome ----------
b += cs.section("outcome", cs.outcome(("Shared decisions are made once, and the differences between assets stay explicit.",
                                       "Las decisiones compartidas se toman una vez, y las diferencias entre activos quedan explícitas."),
                                      ("The outcome", "El resultado"),
                                      cs.btn(PROTO, "Open the prototype", "Abrir el prototipo") + cs.btn(FIGMA, "See the file in Figma", "Ver el archivo en Figma", True)
                                      + cs.btn(CODE, "See the code on GitHub", "Ver el código en GitHub", True)))

page = cs.page(p, FN, "Strike", "Strike",
               "UX/UI challenge for Strike: a guided flow to create a security exercise across many assets, with a working prototype. By Julián Gerardi.",
               "Challenge de UX/UI para Strike: un flujo guiado para crear un ejercicio de seguridad sobre varios assets, con prototipo funcional. Por Julián Gerardi.", b, TINT)
open(os.path.join(ROOT, "work", FN), "w").write(page)
print(FN, len(page))
