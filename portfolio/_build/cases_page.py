"""Confidentally, Confidentally UI and GRILL, on the case template (cs.py).

Confidentally is under NDA: only the dashboard, the patient dashboard, scheduling, the buttons and
the way into Clinical Mode are shown, on invented data, and never a link to the live app.
"""
from common import T, EMAIL
from builder_ui import builder, I
import cs
import os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")

p = "../"
DS = "https://juliangerardi.github.io/red-dental-studio/storybook/?path=/docs/welcome--docs"
BUILDER = "https://juliangerardi.github.io/red-dental-studio/storybook/?path=/docs/builder--docs"
GRILL_EMP = "https://claude.ai/code/artifact/b8691278-bb38-469f-89b1-a323dd661d5d"
GRILL_TEAM = "https://claude.ai/code/artifact/44a2be1f-d2b3-462a-acbd-382cd5c76347"


def write(fn, title, de, ds, body, tint, noindex=False):
    page = cs.page(p, fn, title, title, de, ds, body, tint, noindex)
    open(os.path.join(ROOT, "work", fn), "w").write(page)
    print(fn, len(page))


def shot(name, w, h, ae, as_, lazy=True):
    return cs.img(p, name, w, h, ae, as_, lazy=lazy, cap=False)


# ======================= Confidentally (NDA) =======================
FN = "confidentally.html"
b = cs.hero(
    cs.panel(cs.laptop(shot("cn-dashboard", 2000, 1250, "Dashboard with appointments, waiting room and operatories", "Dashboard con turnos, sala de espera y consultorios", lazy=False), 1000, "cs-hero__lap", speed=0.04)
             + cs.notif('C', ("Elias Calvo checked in", "Elias Calvo llegó"), ("Waiting room · Operatory 2", "Sala de espera · Consultorio 2"), "9:41", "cs-hero__nt"),
             "tint", "cs-reveal cs-live"),
    cs.panel(cs.phone(p, "cn-m-dashboard", "The dashboard on a phone", "El dashboard en el celular", "cs-hero__phone", speed=0.1, lazy=False), "violet", "cs-reveal"),
    cs.panel(cs.tablet(p, "cn-t-patient", 2000, 1390, "Patient dashboard on a tablet", "Ficha del paciente en una tablet", "cs-hero__tab", speed=0.08, lazy=False), "", "cs-reveal"),
    T("Confidentally · Product redesign · 2026", "Confidentally · Rediseño de producto · 2026"),
    ("One product for everyone in a dental clinic.", "Un producto para todos en una clínica dental."),
    ("A practice platform redesigned from the front desk to the dental chair, and rebuilt as a prototype the whole team can click through.",
     "Una plataforma para clínicas rediseñada de la recepción al sillón, y reconstruida como un prototipo que todo el equipo puede recorrer."),
    cs.btn("confidentally-ui.html", "Its design system", "Su design system", True),
    cs.stats([(50, "", "+", "screens working in the browser", "pantallas funcionando en el navegador"),
              (139, "", "", "documented pieces", "piezas documentadas"),
              (481, "", "", "live examples", "ejemplos en vivo"),
              (44, "", "", "anomalies found and cited", "anomalías encontradas y citadas")]),
    cs.meta([(T("Role", "Rol"), "Lead Product Designer"), (T("Client", "Cliente"), T("Confidential · US", "Confidencial · EE. UU.")),
             (T("Platform", "Plataforma"), T("Web app · desktop, tablet, phone", "Web app · escritorio, tablet, celular")),
             (T("Tools", "Herramientas"), "Figma, Claude Code, React, Storybook")]))
b += cs.gate("nda-content", "dd113f6caa9a677a96e4c3a57f6dd18ea4a3e421f85fe9e4a70a3c2f9bd278fb", EMAIL)
b += '  <div id="nda-content" hidden>\n'
b += cs.aside("Everything shown here is my redesign running on invented data. No real patient, clinic or client information appears in this case study.",
              "Todo lo que se ve acá es mi rediseño funcionando con datos inventados. No aparece información real de pacientes, clínicas ni del cliente.")

b += cs.section("challenge", cs.head_(1, ("The challenge", "El desafío"), ("A product that grew module by module.", "Un producto que creció módulo por módulo."),
                                      ("Each area had been designed on its own: <b>screens didn’t share a grid</b>, cards were rewritten by hand and Spanish slipped into English modals.",
                                       "Cada área se había diseñado por separado: <b>las pantallas no compartían grilla</b>, las tarjetas se reescribían a mano y se colaba español en modales en inglés."), "cs-wrap")
                + cs.journey(p, ("For people who keep the app open all day, <b>small breaks add up</b> to slower work and more errors.",
                                 "Para quien tiene la app abierta todo el día, <b>los cortes chicos suman</b> trabajo más lento y más errores."),
                             ("<b>One coherent system</b> from the front desk to the dental chair, without slowing down anyone who already knows the product.",
                              "<b>Un sistema coherente</b> de la recepción al sillón, sin frenar a nadie que ya conoce el producto."),
                             [("step", "1", "Inventory the live product", "Relevar el producto", "Every route mapped at 1440 × 900 and rated by complexity.", "Cada ruta relevada a 1440 × 900 y clasificada por complejidad."),
                              ("step", "2", "Audit the Figma file", "Auditar el Figma", "<b>44 anomalies</b>, numbered so the team could cite them.", "<b>44 anomalías</b>, numeradas para que el equipo las pueda citar."),
                              ("step", "3", "Agree on conventions", "Acordar convenciones", "An 11 px floor for text in cards; two and three columns from 1024 px.", "Un mínimo de 11 px para texto en tarjetas; dos y tres columnas desde 1024 px."),
                              ("step", "4", "Rebuild it as a prototype", "Reconstruirlo como prototipo", "React and Tailwind on mock data, built with Claude Code, on any screen.", "React y Tailwind con datos de prueba, hecho con Claude Code, en cualquier pantalla."),
                              ("step", "5", "Turn it into a system", "Convertirlo en sistema", "Every piece in Confidentally UI, with the reason behind it.", "Cada pieza en Confidentally UI, con el porqué detrás.")],
                             (("The problem", "El problema"), ("The goal", "El objetivo"))),
                "cs-sec--journey", ("The challenge", "El desafío"))

b += cs.say([("44 anomalies across six modules.", "44 anomalías en seis módulos."),
             ("Small breaks <s>don’t matter</s> <em>add up</em>.", "Los cortes chicos <s>no importan</s> <em>suman</em>."),
             ("So: audit first, then design, then build.", "Entonces: primero auditar, después diseñar, después construir.")],
            [("30-02-2026", "30-02-2026"), ("5.87 px text", "texto de 5,87 px"), ("#0056ef ≠ #1d56bc", "#0056ef ≠ #1d56bc"),
             ("THUR × 7", "THUR × 7"), ("No “Add Relationship”", "Sin “Add Relationship”")])

b += cs.section("screens", cs.head_(2, ("Key screens", "Pantallas clave"), ("Designed around the moment each person is in.", "Diseñado alrededor del momento de cada persona."),
                                    ("Each screen is organised around one role: <b>the front desk in the morning, the dentist at the chair</b>.",
                                     "Cada pantalla se organiza alrededor de un rol: <b>la recepción a la mañana, el odontólogo en el sillón</b>."), "cs-wrap")
                + cs.tabs([("Dashboard", "Dashboard", "Appointments, the waiting room and the operatories side by side, driven by one date control.",
                            "Turnos, sala de espera y consultorios uno al lado del otro, con un solo control de fecha.",
                            shot("cn-dashboard", 2000, 1250, "Dashboard with appointments, waiting room and operatories", "Dashboard con turnos, sala de espera y consultorios")),
                           ("Patient dashboard", "Ficha del paciente", "Identity and the two main actions stay in reach; clinical accordions show their counts before they open.",
                            "La identidad y las dos acciones principales quedan a mano; los acordeones clínicos muestran sus cantidades antes de abrirse.",
                            shot("cn-patient", 2000, 1250, "Patient dashboard with side panel and clinical accordions", "Ficha del paciente con panel lateral y acordeones clínicos")),
                           ("Scheduling", "Agenda", "Day, week and month share one legend with seven appointment states.",
                            "Día, semana y mes comparten una leyenda con siete estados de turno.",
                            shot("cn-scheduling", 2000, 1250, "Weekly calendar with appointments by status", "Calendario semanal con turnos por estado")),
                           ("Entering Clinical Mode", "Entrar a Clinical Mode", "One click into a full-screen view; while the chart loads, the screen says what it’s preparing.",
                            "Un clic a una vista a pantalla completa; mientras carga el odontograma, la pantalla dice qué está preparando.",
                            cs.vid(p, "cf-clinical", 1440, 900, "Entering Clinical Mode from the patient dashboard", "Entrar a Clinical Mode desde la ficha del paciente", hd=False, auto=False))],
                          "laptop", 1000), "", ("Key screens", "Pantallas clave"))

b += cs.section("motion", cs.head_(3, ("In motion", "En movimiento"), ("Click through it, on any screen.", "Recorrelo, en cualquier pantalla."),
                                   ("Two walks through the prototype as it runs today: <b>the front desk and the chair</b> on a desktop, and the same product on a phone.",
                                    "Dos recorridos por el prototipo tal como funciona hoy: <b>la recepción y el sillón</b> en escritorio, y el mismo producto en el celular."), "cs-wrap")
                + cs.duo(cs.win(cs.vid(p, "cf-tour", 1440, 900, "A morning at the front desk, then the chair", "Una mañana en la recepción, después el sillón", hd=False), 1440, "Confidentally"),
                         cs.phone(p, "", "", "", video=("cf-tour-m", "The same product, on the phone", "El mismo producto, en el celular")), "tint",
                         cs.note("the same flow, on a phone", "el mismo flujo, en el celular", "cs-note--right")),
                "", ("In motion", "En movimiento"))

b += cs.section("buttons", cs.head_(4, ("Micro-interactions", "Microinteracciones"), ("Buttons that answer, quietly.", "Botones que responden, en voz baja."),
                                    ("Small, fast and the same across the app, written once in CSS and React and <b>turned off when the system asks for reduced motion</b>.",
                                     "Chicas, rápidas e iguales en toda la app, escritas una vez en CSS y React y <b>apagadas cuando el sistema pide menos movimiento</b>."), "cs-wrap")
                + cs.clips(p, [("cf-b-checkin", "Check in", "Check in", "On hover, the ring the card uses for focus, in green, and an arrow that steps forward.",
                                "Con el mouse encima, el anillo de foco de la card, en verde, y una flecha que avanza.", "outline-offset 0 → 2px · 220ms"),
                               ("cf-b-encounter", "Start encounter and Clinical Mode", "Start encounter y Clinical Mode", "Two main actions, two answers: a green ring, and a blue gradient that keeps running.",
                                "Dos acciones principales, dos respuestas: un anillo verde, y un degradé azul que corre.", "degradado-corre · 2400ms linear"),
                               ("cf-b-tabs", "Tabs that travel", "Pestañas que viajan", "The active tab is one layer that travels to the next one.",
                                "La pestaña activa es una capa que viaja hasta la siguiente.", "transform + width · 320ms"),
                               ("cf-b-schedule", "Day, week, month", "Día, semana, mes", "The same layer in the scheduling control: one piece moving, not three buttons.",
                                "La misma capa en el control de la agenda: una pieza que se mueve, no tres botones.", "CapaActiva · 320ms")]),
                "", ("Micro-interactions", "Microinteracciones"))

b += cs.section("tablet", cs.head_(5, ("Tablet", "Tablet"), ("Built for a finger, not only a mouse.", "Pensado para el dedo, no sólo para el mouse."),
                                   ("Dentists carry a tablet between chairs: every screen was walked at 820 and 1180 px, and <b>nothing appears only on hover</b>.",
                                    "Los odontólogos llevan una tablet de un sillón a otro: cada pantalla se recorrió a 820 y 1180 px, y <b>nada aparece sólo al pasar el mouse</b>."), "cs-wrap")
                + '<div class="cs-wrap">' + cs.panel(cs.tablet(p, "cn-t-scheduling", 2000, 1390, "Weekly calendar on a tablet", "Agenda semanal en una tablet", "cs-tablets__a")
                                                     + cs.tablet(p, "cn-t-patient", 2000, 1390, "Patient dashboard on a tablet", "Ficha del paciente en una tablet", "cs-tablets__b")
                                                     + cs.note("bigger touch areas, only on touch", "áreas táctiles más grandes, sólo con el dedo", "cs-tablets__n cs-note--up cs-note--right"),
                                                     "violet", "cs-tablets cs-live", ' data-cs="fan"') + '</div>',
                "", ("Tablet", "Tablet"))

b += cs.section("phone", cs.head_(6, ("On the phone", "En el celular"), ("Designed for the phone, not shrunk to fit.", "Diseñado para el celular, no achicado."),
                                  ("Below 768 px the app gets its own layout: <b>a bar at the bottom</b>, sheets that rise from below and one card per row.",
                                   "Debajo de 768 px la app tiene su propio diseño: <b>una barra al pie</b>, hojas que suben desde abajo y una card por fila."), "cs-wrap")
                + cs.fan(cs.phone(p, "cn-m-patient", "Patient dashboard on a phone", "Ficha del paciente en el celular", "cs-fan__c"),
                         cs.phone(p, "cn-m-dashboard", "Dashboard on a phone", "Dashboard en el celular", "cs-fan__l"),
                         cs.phone(p, "cn-m-scheduling", "The day as a list by hour", "El día como lista por hora", "cs-fan__r"),
                         cs.note("the day, as a list", "el día, como lista", "cs-fan__n2"), "tint"),
                "", ("On the phone", "En el celular"))

b += cs.section("system", cs.split(cs.head_(7, ("Design system", "Design system"), ("Confidentally UI keeps the redesign from drifting.", "Confidentally UI evita que el rediseño se desvíe."),
                                            ("The design system went from Figma to code with Claude Code and lives in Storybook, where developers take each component. <b>It has its own case study.</b>",
                                             "El design system pasó de Figma al código con Claude Code y vive en Storybook, de donde los devs toman cada componente. <b>Tiene su propio caso.</b>"), "cs-split__text"),
                                   cs.panel(cs.win(shot("ds-welcome", 1600, 1000, "Confidentally UI, the welcome page", "Confidentally UI, la página de inicio"), 800, "Confidentally UI"), "violet", "cs-show cs-live", ' data-cs="expand"'),
                                   cs.btn("confidentally-ui.html", "Read the design system case", "Ver el caso del design system")),
                "", ("Design system", "Design system"))

b += cs.section("outcome", cs.outcome(("Developers get components that already exist in code, product gets a prototype to test with clinics, and design gets one place where every decision is written down.",
                                       "Desarrollo recibe componentes que ya existen en código, producto un prototipo para probar con clínicas, y diseño un solo lugar donde cada decisión queda escrita."),
                                      ("The outcome", "El resultado"),
                                      cs.btn(DS, "Open the design system", "Abrir el design system") + cs.btn("confidentally-ui.html", "Read the design system case", "Ver el caso del design system", True)))
b += "  </div>\n"
write(FN, "Confidentally", "Redesign of a dental practice platform. Case study by Julián Gerardi.", "Rediseño de una plataforma para clínicas dentales. Caso de Julián Gerardi.", b, "#3f7ae0", noindex=True)


# ======================= Confidentally UI =======================
FN = "confidentally-ui.html"
b = cs.hero(
    cs.panel(cs.win(shot("ds-welcome", 1600, 1000, "Confidentally UI, the welcome page", "Confidentally UI, la página de inicio", lazy=False), 800, "Confidentally UI · Storybook", "cs-hero__win", speed=0.04),
             "tint", "cs-reveal cs-live"),
    cs.panel(cs.piece(p, "ds-crop-search", 1100, 891, "Search results for the word turno", "Resultados de búsqueda para la palabra turno", "cs-hero__piece", speed=0.1, lazy=False), "violet", "cs-reveal"),
    cs.panel(cs.piece(p, "ds-crop-describe", 731, 393, "The Builder building a screen from a description", "El Builder armando una pantalla desde una descripción", "cs-hero__piece cs-hero__piece--wide", speed=0.08, lazy=False), "", "cs-reveal"),
    T("Confidentally UI · Design system · 2026", "Confidentally UI · Design system · 2026"),
    ("A living design system, read from the app’s own code.", "Un design system vivo, leído del código de la app."),
    ("Every button, table and screen of the app, working and explained, plus a Builder that assembles new screens from the real components.",
     "Cada botón, tabla y pantalla de la app, funcionando y explicado, más un Builder que arma pantallas nuevas con los componentes reales."),
    cs.btn(DS, "Open the design system", "Abrir el design system") + cs.btn(BUILDER, "Try the Builder", "Probar el Builder", True),
    cs.stats([(139, "", "", "pieces", "piezas"), (32, "", "", "screens", "pantallas"), (481, "", "", "live examples", "ejemplos en vivo"),
              (174, "", "", "documentation pages", "páginas de documentación")]),
    cs.meta([(T("Role", "Rol"), "Design system lead"), (T("Product", "Producto"), "Confidentally"),
             (T("Built with", "Hecho con"), "Figma, Claude Code, Storybook"), ("AI", T("Gemini API in the Builder", "Gemini API en el Builder"))]))

b += cs.section("problem", cs.head_(1, ("The problem", "El problema"), ("The same thing, built several ways.", "Lo mismo, hecho de varias formas."),
                                    ("Screen titles at three sizes, an appointment card repeated by hand, colours typed as hex. <b>Design and development needed one answer.</b>",
                                     "Títulos de pantalla en tres tamaños, una tarjeta de turno repetida a mano, colores escritos en hexadecimal. <b>Diseño y desarrollo necesitaban una respuesta.</b>"), "cs-wrap"),
                "", ("The problem", "El problema"))
b += cs.say([("Titles at 20, 24 and 36 px.", "Títulos de 20, 24 y 36 px."),
             ("Which one do I use? <s>Ask around.</s> <em>Look it up.</em>", "¿Cuál uso? <s>Preguntar.</s> <em>Buscarlo.</em>"),
             ("One answer, read from the code.", "Una respuesta, leída del código.")],
            [("20 px", "20 px"), ("24 px", "24 px"), ("36 px", "36 px"), ("#0056ef", "#0056ef"), ("#1d56bc", "#1d56bc")])

SW = "".join(f'<i class="cs-sw" style="background:{c}"></i>' for c in ("#1d56bc", "#16a34a", "#f59e0b", "#18181b"))
flow_cards = (
    '<svg class="cs-flow__wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'
    '<path data-at="1" d="M22 20 C 34 20, 40 28, 54 28"/><path data-at="2" d="M54 28 C 56 46, 34 48, 28 62"/>'
    '<path data-at="3" d="M28 62 C 44 70, 56 62, 72 58"/><path data-at="4" d="M72 58 C 84 52, 90 34, 86 16"/></svg>'
    # 1 · the Figma file
    f'<div class="cs-fc cs-fc--figma" data-at="0"><div class="cs-fc__h"><span class="cs-fc__ic">{I["comp"]}</span>{T("Figma file", "Archivo de Figma")}<small>{T("the source", "la fuente")}</small></div>'
    f'<div class="cs-fc__row"><b>Variables</b><span>{T("Colour, type, radius", "Color, tipografía, radios")}</span><em>{SW}</em></div>'
    f'<div class="cs-fc__row"><b>Components</b><span>{T("Buttons, fields, cards", "Botones, campos, tarjetas")}</span>'
    f'<em><i class="cs-mini" style="background:#1d56bc;color:#fff">Primary</i><i class="cs-mini" style="box-shadow:inset 0 0 0 1px #d4d4d8">Cancel</i></em></div>'
    f'<div class="cs-fc__row"><b>Styles</b><span>{T("Text and effects", "Textos y efectos")}</span><em style="font:600 20px/1 var(--font-sans)">Aa</em></div></div>'
    # 2 · Claude Code reads both
    f'<div class="cs-fc cs-fc--claude" data-at="1"><div class="cs-fc__h"><span class="cs-fc__ic">{I["spark"]}</span>Claude Code<small>{T("reads both", "lee los dos")}</small></div>'
    f'<pre class="cs-fc__term"><span class="p">›</span> {T("Compare the Figma file with src/components", "Compará el Figma con src/components")}\n'
    f'<span class="ok">✓</span> {T("139 components, named as in Figma", "139 componentes, con los nombres de Figma")}\n'
    f'<span class="ar">→</span> Button: {T("5 variants · 28, 32, 36 px", "5 variantes · 28, 32, 36 px")}</pre>'
    f'<span class="cs-fc__pill">human in the loop · {T("I review every decision", "reviso cada decisión")}</span></div>'
    # 3 · the real code of the button
    '<div class="cs-fc cs-fc--code" data-at="2"><div class="cs-fc__h"><span class="cs-fc__ic">&lt;/&gt;</span>React + Tailwind<small>src/components/ui/button.tsx</small></div>'
    '<pre class="cs-fc__code"><span class="k">export const</span> <span class="n">BUTTON_VARIANTS</span> = {\n'
    "  primary: <span class=\"s\">'bg-dash-blue text-white …'</span>,\n"
    "  secondary: <span class=\"s\">'border border-line bg-white …'</span>,\n"
    "  ghost: <span class=\"s\">'text-ink-soft …'</span>,\n"
    "  link: <span class=\"s\">'text-dash-blue …'</span>,\n"
    "  destructive: <span class=\"s\">'bg-dash-bad-fg …'</span>,\n}\n"
    '<span class="k">export const</span> <span class="n">BUTTON_SIZES</span> = {\n'
    "  sm: <span class=\"s\">'h-7 …'</span>,  <span class=\"c\">// 28 px</span>\n"
    "  md: <span class=\"s\">'h-8 …'</span>,  <span class=\"c\">// 32 px</span>\n"
    "  lg: <span class=\"s\">'h-9 …'</span>,  <span class=\"c\">// 36 px</span>\n}</pre></div>"
    # 4 · Storybook documents it
    + '<div class="cs-fc cs-fc--sb" data-at="3">' + cs.win(shot("ds-buttons", 1600, 1000, "Buttons documentation page in Storybook", "Página de botones en Storybook"), 800, "Confidentally UI · Storybook") + '</div>'
    # 5 · who takes it from there
    + f'<div class="cs-fc cs-fc--use" data-at="4">'
    f'<div class="cs-use"><span class="cs-fc__ic" style="background:#1f8a6a">{I["users"]}</span><b>{T("Developers", "Devs")}</b><span>{T("take each piece", "toman cada pieza")}</span></div>'
    f'<div class="cs-use"><span class="cs-fc__ic" style="background:#1d56bc">{I["box"]}</span><b>App</b><span>{T("50+ screens", "50+ pantallas")}</span></div>'
    f'<div class="cs-use"><span class="cs-fc__ic" style="background:#5b45e0">{I["spark"]}</span><b>{T("AI Builder", "Builder con IA")}</b><span>{T("new screens", "pantallas nuevas")}</span></div>'
    f'<span class="cs-fc__ci">{T("Audit in CI flags drift", "La auditoría en CI avisa desvíos")}</span></div>')
b += cs.section("pipeline", cs.head_(2, ("How it’s made", "Cómo se hizo"), ("From Figma to Storybook, through Claude Code.", "De Figma a Storybook, pasando por Claude Code."),
                                     ("Storybook imports the same components the app uses, so <b>when the code changes, the documentation changes with it</b>.",
                                      "Storybook importa los mismos componentes que usa la app, así que <b>cuando cambia el código, cambia la documentación</b>."), "cs-wrap")
                + cs.flow([("Figma", "Figma", "Tokens, components and styles are designed and named in one Figma file: one source for the whole product.",
                            "Tokens, componentes y estilos se diseñan y se nombran en un archivo de Figma: una sola fuente para todo el producto."),
                           ("Claude Code", "Claude Code", "It compares the Figma file with the app’s components and proposes each piece. I review every decision.",
                            "Compara el Figma con los componentes de la app y propone cada pieza. Yo reviso cada decisión."),
                           ("React + Tailwind", "React + Tailwind", "139 pieces in code, with the same names, variants and states as in Figma.",
                            "139 piezas en código, con los mismos nombres, variantes y estados que en Figma."),
                           ("Storybook", "Storybook", "Each one documented, with live examples, guidelines and an audit.",
                            "Cada una documentada, con ejemplos en vivo, guías y una auditoría."),
                           ("Devs, the app and the Builder", "Devs, la app y el Builder", "The app imports the same components, and the AI Builder assembles new screens from them.",
                            "La app importa los mismos componentes, y el Builder con IA arma pantallas nuevas con ellos.")],
                          flow_cards, "violet"),
                "", ("How it’s made", "Cómo se hizo"))

b += cs.section("structure", cs.head_(3, ("Structure", "Estructura"), ("From the smallest decision to the whole screen.", "De la decisión más chica a la pantalla entera."),
                                      ("I hid Storybook’s own chrome and designed a documentation site on top: <b>six sections, one search, the same page for every piece</b>.",
                                       "Oculté la interfaz de Storybook y diseñé encima un sitio de documentación: <b>seis secciones, un buscador, la misma página para cada pieza</b>."), "cs-wrap")
                + cs.tabs([("Foundations", "Foundations", "Colours, type, radius and shadows, read from the app’s CSS, each token in light and dark.",
                            "Colores, tipografía, radios y sombras, leídos del CSS de la app, cada token en claro y oscuro.",
                            shot("ds-colors", 1600, 1000, "Colour tokens with light and dark values", "Tokens de color con valores claro y oscuro")),
                           ("Elements", "Elements", "Ten standard pieces, from the page header to the patient menu.",
                            "Diez piezas estándar, del encabezado al menú del paciente.",
                            shot("ds-buttons", 1600, 1000, "Buttons documentation page with status cards", "Página de documentación de botones con tarjetas de estado")),
                           ("Components", "Components", "128 pieces by module, from Clinical to Billing.",
                            "128 piezas por módulo, de Clinical a Billing.",
                            shot("ds-components", 1600, 1000, "Components overview grouped by module", "Resumen de componentes agrupados por módulo")),
                           ("Audit", "Audit", "What the code does today that departs from the standard, measured by scripts.",
                            "Lo que hoy hace el código que se aparta del estándar, medido con scripts.",
                            shot("ds-audit", 1600, 1000, "Audit overview", "Resumen de auditoría")),
                           ("Builder", "Builder", "Where the pieces come together into new screens.",
                            "Donde las piezas se juntan en pantallas nuevas.",
                            shot("ds-builder-built", 1600, 1000, "The Builder with a screen built", "El Builder con una pantalla armada"))],
                          "browser", 800, "Confidentally UI · Storybook", "violet"),
                "", ("Structure", "Estructura"))

ann = ('<div class="cs-annot">' + cs.win(shot("ds-buttons", 1600, 1000, "Buttons documentation page with status cards", "Página de documentación de botones con tarjetas de estado"), 800, "Elements · Buttons")
       + cs.note("three answers, before scrolling", "tres respuestas, antes de scrollear", "cs-annot__n1") + '</div>')
b += cs.section("anatomy", cs.split(cs.head_(4, ("A component page", "Una página de componente"), ("Three questions answered before anyone scrolls.", "Tres preguntas respondidas antes de scrollear."),
                                             ("<b>Is it ready</b>, <b>where is it used</b> (counted in the code) and <b>why it looks like this</b>. Specs are measured from the rendered component, not typed by hand.",
                                              "<b>Si está lista</b>, <b>dónde se usa</b> (contado en el código) y <b>por qué se ve así</b>. Las medidas se toman del componente dibujado, no se escriben a mano."), "cs-split__text"),
                                    cs.panel(ann, "tint", "cs-show cs-live", ' data-cs="expand"')),
                "", ("A component page", "Una página de componente"))

b += cs.section("from-code", cs.split(cs.head_(5, ("Designed from the code", "Diseñado desde el código"), ("I measured the button before I designed it.", "Medí el botón antes de diseñarlo."),
                                               ("Five variants and <b>28, 32 and 36 px</b>: the looks and heights the code already used most. One appointment appears in four places, and <b>each place gets the card that serves it</b>.",
                                                "Cinco variantes y <b>28, 32 y 36 px</b>: los aspectos y alturas que el código ya usaba más. Un turno aparece en cuatro lugares, y <b>cada lugar tiene la tarjeta que le sirve</b>."), "cs-split__text"),
                                      cs.panel(cs.win(shot("ds-appt-cards", 1600, 1000, "Appointment cards documentation page", "Página de documentación de tarjetas de turno"), 800, "Elements · Appointment cards"),
                                               "violet", "cs-show cs-live", ' data-cs="expand"'), flip=True),
                "", ("Designed from the code", "Diseñado desde el código"))

srch = ('<div class="cs-annot cs-annot--piece">' + cs.piece(p, "ds-crop-search", 1100, 891, "Search results for the word turno", "Resultados de búsqueda para la palabra turno")
        + cs.note("“turno” is in no file name", "“turno” no está en ningún nombre", "cs-annot__n2") + '</div>')
b += cs.section("search", cs.split(cs.head_(6, ("Search", "Buscador"), ("Search in the words people actually use.", "Buscar con las palabras que la gente usa."),
                                            ("The search reads names, descriptions, examples and Spanish synonyms: <b>“turno” finds every appointment component</b>, though none is called that.",
                                             "El buscador lee nombres, descripciones, ejemplos y sinónimos en español: <b>“turno” encuentra todos los componentes de turnos</b>, aunque ninguno se llame así."), "cs-split__text"),
                                   cs.panel(srch, "tint", "cs-pad cs-live")),
                "", ("Search", "Buscador"))

b += cs.section("builder", cs.head_(7, ("Builder with AI", "Builder con IA"), ("An AI that builds screens with the system’s own components.", "Una IA que arma pantallas con los componentes del propio sistema."),
                                    ("Describe “a patients screen with metrics, the table and today’s appointments” and it searches <b>379 pieces and 33 blocks</b> and builds it block by block. Code, PNG and a share link, with nothing uploaded.",
                                     "Describís “una pantalla de pacientes con métricas, la tabla y los turnos del día” y busca entre <b>379 piezas y 33 bloques</b> y la arma bloque por bloque. Código, PNG y un link para compartir, sin subir nada."), "cs-wrap")
                + builder(), "", ("Builder with AI", "Builder con IA"))

b += cs.section("governance", cs.head_(8, ("Governance", "Gobierno"), ("The system tells you when the code drifts.", "El sistema avisa cuando el código se desvía."),
                                       ("Audit pages list colours without a token and pieces written outside the components; <b>a check in CI reports hard-coded colours</b>.",
                                        "Las páginas de Audit listan colores sin token y piezas escritas fuera de los componentes; <b>un chequeo en CI reporta colores escritos a mano</b>."), "cs-wrap")
                + cs.tabs([("Audit", "Audit", "Duplicates, missing states and pieces outside the system, counted.",
                            "Duplicados, estados faltantes y piezas fuera del sistema, contados.",
                            shot("ds-audit", 1600, 1000, "Audit overview", "Resumen de auditoría")),
                           ("Colour tokens", "Tokens de color", "Every colour with its light and dark value, and where it’s used.",
                            "Cada color con su valor claro y oscuro, y dónde se usa.",
                            shot("ds-colors", 1600, 1000, "Color tokens with light and dark values", "Tokens de color con valores claro y oscuro"))],
                          "laptop", 800, tone="tint", flip=True),
                "", ("Governance", "Gobierno"))

b += cs.section("outcome", cs.outcome(("Published next to the app, updated from the code and shared by design, development and product. A new screen starts from real components, not a blank frame.",
                                       "Publicado junto a la app, actualizado desde el código y compartido por diseño, desarrollo y producto. Una pantalla nueva arranca de componentes reales, no de un frame en blanco."),
                                      ("The outcome", "El resultado"),
                                      cs.btn(DS, "Open the design system", "Abrir el design system") + cs.btn(BUILDER, "Try the Builder", "Probar el Builder", True)
                                      + cs.btn("confidentally.html", "Read the product case", "Ver el caso del producto", True)))
write(FN, "Confidentally UI", "A living design system with search and an AI Builder. Case study by Julián Gerardi.", "Un design system vivo con buscador y un Builder con IA. Caso de Julián Gerardi.", b, "#5b8def")


# ======================= GRILL =======================
FN = "grill.html"
b = cs.hero(
    cs.panel(cs.laptop(shot("g-corp-hoy", 1600, 1000, "GRILL Team, summary of the day", "GRILL Team, resumen del día", lazy=False), 800, "cs-hero__lap", speed=0.04),
             "tint", "cs-reveal cs-live"),
    cs.panel(cs.phone(p, "g-emp-m-app", "Order of the day with the cutoff countdown", "Pedido del día con la cuenta regresiva", "cs-hero__phone", speed=0.1, lazy=False), "mint", "cs-reveal"),
    cs.panel(cs.phone(p, "g-emp-m-dark-app", "Order of the day in dark mode", "Pedido del día en modo oscuro", "cs-hero__phone", speed=0.08, lazy=False, bar="dark"), "", "cs-reveal"),
    T("GRILL Empresas · Product design · 2026", "GRILL Empresas · Diseño de producto · 2026"),
    ("Lunch for companies, ordered from the phone.", "Almuerzos para empresas, pedidos desde el celular."),
    ("Two connected web apps for a kitchen in Mercedes: one for the people who eat, one for the team that cooks.",
     "Dos web apps conectadas para una cocina de Mercedes: una para quienes comen y otra para el equipo que cocina."),
    cs.btn(GRILL_EMP, "Try the employee app", "Probar la app de empleados") + cs.btn(GRILL_TEAM, "Try the kitchen panel", "Probar el panel de cocina", True)
    + f'<p class="cs-demo">{T("Demo: sign in with any email and password.", "Demo: ingresá con cualquier email y contraseña.")}</p>',
    cs.stats([(2, "", "", "connected apps", "apps conectadas"), (12, "", "", "screens", "pantallas"), (59, "", "", "dishes in the menu", "platos en la carta"),
              (2, "", "", "themes, light and dark", "temas, claro y oscuro")]),
    cs.meta([(T("Role", "Rol"), T("Product designer, UX/UI", "Diseñador de producto, UX/UI")), (T("Client", "Cliente"), "GRILL · Mercedes, AR"),
             (T("Platform", "Plataforma"), T("Mobile web + desktop panel", "Web mobile + panel de escritorio")), (T("Tools", "Herramientas"), "Figma, Claude Code, React")]))

b += cs.section("problem", cs.head_(1, ("The problem", "El problema"), ("Everything lived on paper and in WhatsApp.", "Todo vivía en papel y en WhatsApp."),
                                    ("Each company covers a daily amount per employee; each employee chooses. The kitchen gathers it all, counts, labels and delivers, <b>every day before 11:30</b>.",
                                     "Cada empresa cubre un monto diario por empleado; cada empleado elige. La cocina junta todo, cuenta, etiqueta y reparte, <b>todos los días antes de las 11:30</b>."), "cs-wrap"),
                "", ("The problem", "El problema"))
b += cs.say([("Orders on WhatsApp. Tickets on paper.", "Pedidos por WhatsApp. Comandas en papel."),
             ("The kitchen’s morning: <s>a pile of paper</s> <em>a checklist</em>.", "La mañana de la cocina: <s>una pila de papeles</s> <em>una lista de tareas</em>."),
             ("And ordering lunch takes less than a minute.", "Y pedir el almuerzo lleva menos de un minuto.")],
            [("Kitchen tickets", "Comandas"), ("Orders per company", "Pedidos por empresa"), ("New accounts", "Altas de empleados"),
             ("Monthly closing", "Cierre del mes"), ("Tray labels", "Etiquetas")])

b += cs.section("users", cs.head_(2, ("Two users", "Dos usuarios"), ("Same orders, two very different mornings.", "Los mismos pedidos, dos mañanas muy distintas."), None, "cs-wrap")
                + cs.cards([(cs.phone(p, "g-emp-m-app", "The employee app", "La app de empleados", "cs-card__phone"),
                             "Employee · phone", "Empleado · celular",
                             "A minute between meetings, before the cutoff: when is the next delivery, how much the company covers, which side dish.",
                             "Un minuto entre reuniones, antes del cierre: cuándo es la próxima entrega, cuánto cubre la empresa, qué guarnición."),
                            (cs.laptop(shot("g-corp-dark-cocina", 1600, 1000, "Kitchen ticket in dark mode", "Comanda en modo oscuro"), 800, "cs-card__lap"),
                             "Kitchen team · desktop", "Equipo de cocina · escritorio",
                             "The whole morning, hands busy: how many of each dish, a label per tray, the run by company and what to bill.",
                             "Toda la mañana, con las manos ocupadas: cuántos de cada plato, una etiqueta por bandeja, el reparto y qué facturar.")], 2),
                "", ("Two users", "Dos usuarios"))

b += cs.section("employees", cs.head_(3, ("Employee app", "App de empleados"), ("Order lunch in a few taps.", "Pedir el almuerzo en pocos toques."),
                                      ("From the phone, between meetings, <b>in under a minute</b>. The copy talks the way people in Mercedes do: “Elegí”, “Tocá”, “¿La olvidaste?”.",
                                       "Desde el celular, entre reuniones, <b>en menos de un minuto</b>. Los textos hablan como se habla en Mercedes: “Elegí”, “Tocá”, “¿La olvidaste?”."), "cs-wrap")
                + cs.tabs([("The cutoff comes first", "Primero, el cierre", "The next delivery and a countdown to 10:30; after it, the order goes to the next one.",
                            "La próxima entrega y una cuenta regresiva a las 10:30; después, el pedido pasa a la siguiente.",
                            shot("g-emp-m-app", 780, 1688, "Order of the day with the cutoff countdown", "Pedido del día con la cuenta regresiva")),
                           ("Choosing is one step", "Elegir es un paso", "A sheet for the side and a note for the kitchen; the button carries the price.",
                            "Una hoja para la guarnición y una nota para la cocina; el botón lleva el precio.",
                            shot("g-emp-m-modal", 780, 1688, "Side dish sheet with a note for the kitchen", "Hoja de guarnición con nota para la cocina")),
                           ("The full menu, one link away", "La carta, a un link", "59 dishes in 9 categories, filtered by gluten-free and vegetarian.",
                            "59 platos en 9 categorías, con filtros sin TACC y vegetariano.",
                            shot("g-emp-m-carta", 780, 1688, "Full menu by category", "Carta completa por categoría")),
                           ("My orders", "Mis pedidos", "The week or the month day by day, with a summary to download.",
                            "La semana o el mes día por día, con un resumen para descargar.",
                            shot("g-emp-m-historial", 780, 1688, "Order history by week", "Historial de pedidos por semana"))],
                          "phone", tone="mint"),
                "", ("Employee app", "App de empleados"))

b += cs.section("kitchen", cs.head_(4, ("Kitchen panel", "Panel de cocina"), ("The kitchen’s morning, as a checklist.", "La mañana de la cocina, como lista de tareas."),
                                    ("GRILL Team runs the day: <b>from the summary to the delivery run</b>, with the same orders the employees placed.",
                                     "GRILL Team maneja el día: <b>del resumen al reparto</b>, con los mismos pedidos que hicieron los empleados."), "cs-wrap")
                + cs.tabs([("Summary of the day", "Resumen del día", "Units, orders and companies with the departure time, and a card per job.",
                            "Unidades, pedidos y empresas con el horario de salida, y una tarjeta por tarea.", shot("g-corp-hoy", 1600, 1000, "Summary of the day", "Resumen del día")),
                           ("Kitchen ticket", "Comanda", "Every order added up by dish and side, ticked as it’s cooked, in dark mode.",
                            "Todos los pedidos sumados por plato y guarnición, tildados a medida que se cocinan, en modo oscuro.", shot("g-corp-dark-cocina", 1600, 1000, "Kitchen ticket in dark mode", "Comanda en modo oscuro")),
                           ("Labels", "Etiquetas", "Labels that fit the real 70 × 25.4 mm sheet; “Start from” reuses a half-used one.",
                            "Etiquetas que calzan en la hoja real de 70 × 25,4 mm; “Empezar desde” reutiliza una a medio usar.", shot("g-corp-etiquetas", 1600, 1000, "Tray labels", "Etiquetas de bandejas")),
                           ("Delivery run", "Reparto", "By company, with trays per person and a checklist per stop.",
                            "Por empresa, con bandejas por persona y una lista por parada.", shot("g-corp-reparto", 1600, 1000, "Delivery run by company", "Reparto por empresa")),
                           ("Orders", "Pedidos", "Any period and status, with the amount to invoice each company.",
                            "Cualquier período y estado, con el monto a facturar a cada empresa.", shot("g-corp-pedidos", 1600, 1000, "Orders and amounts", "Pedidos y montos")),
                           ("Companies and employees", "Empresas y empleados", "A registration code per company; block an account or make someone admin.",
                            "Un código de registro por empresa; bloquear una cuenta o hacer admin a alguien.", shot("g-corp-empleados", 1600, 1000, "Companies and employees", "Empresas y empleados"))],
                          "laptop", 800, tone="tint", flip=True),
                "", ("Kitchen panel", "Panel de cocina"))

b += cs.section("access", cs.head_(5, ("Access", "Acceso"), ("Two doors, each one explained.", "Dos puertas, cada una explicada."),
                                   ("Employees don’t sign up on their own: <b>their company creates the account</b>, and the login says who to ask. The kitchen has its own entrance.",
                                    "Los empleados no se registran solos: <b>la cuenta la crea su empresa</b>, y el login dice a quién pedirla. La cocina tiene su propia entrada."), "cs-wrap")
                + cs.duo(cs.win(shot("g-corp-login", 1600, 1000, "Internal login for the kitchen panel", "Login interno del panel de cocina"), 800, "GRILL Team · Acceso interno"),
                         cs.phone(p, "g-emp-m-login", "Employee login", "Login de empleados"), "mint",
                         cs.note("the employee’s door", "la puerta del empleado", "cs-note--right")),
                "", ("Access", "Acceso"))

b += cs.section("outcome", cs.outcome(("Both apps share the GRILL wordmark, the lime accent and the same components, so the kitchen and its clients read the same order the same way.",
                                       "Las dos apps comparten el logo de GRILL, el verde lima y los mismos componentes, así la cocina y sus clientes leen el mismo pedido de la misma forma."),
                                      ("The outcome", "El resultado"),
                                      cs.btn(GRILL_EMP, "Try the employee app", "Probar la app de empleados") + cs.btn(GRILL_TEAM, "Try the kitchen panel", "Probar el panel de cocina", True)))
write(FN, "GRILL Empresas", "Corporate lunch ordering for a kitchen in Mercedes, Buenos Aires. Case study by Julián Gerardi.",
      "Pedidos de almuerzo para empresas de una cocina en Mercedes, Buenos Aires. Caso de Julián Gerardi.", b, "#9cbf3b")
