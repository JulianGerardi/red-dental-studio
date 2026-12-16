"""Mercado Play: a UX/UI challenge for Mercado Libre's free streaming service (case template, cs.py).

The screens are 1x exports from Figma (1440 px frames), so they're shown at most 720 px wide,
and the UI kit pieces at their own size: nothing is enlarged.
"""
from common import T, arrow
from mockups import ICO
import cs
import os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")

p = "../"
FN = "mercado-play.html"
FIGMA = "https://www.figma.com/design/MTQT0AwdScSnoRK3m3SHeB/Challenge---UX-UI?node-id=11-544"


def shot(name, w, h, ae, as_, lazy=True):
    return cs.img(p, name, w, h, ae, as_, lazy=lazy, cap=False)


QUOTES = [
    ("Tengo una conversación de WhatsApp conmigo misma para anotar todas las películas que me recomiendan mis compañeros de trabajo, así después puedo verlas en Meli Play.",
     "I keep a WhatsApp chat with myself to note down every film my co-workers recommend, so I can watch them on Meli Play later.", "Carla Gallardo", 21, "a"),
    ("Nunca me guío por las recomendaciones de los críticos de cine o por las opiniones de quienes no conozco.",
     "I never go by film critics’ recommendations or the opinions of people I don’t know.", "Virginia Lopez", 40, "a"),
    ("A veces la crítica puede ser útil, pero siempre prefiero formarme mi propia opinión sobre una película.",
     "Reviews can help sometimes, but I always prefer to make up my own mind about a film.", "Javier Torres", 32, "o"),
    ("Mi papá siempre se olvida el nombre de las series que me quiere recomendar, y termino teniendo que buscar los títulos o los actores en Google.",
     "My dad always forgets the names of the shows he wants to recommend, and I end up searching the titles or the actors on Google.", "Roberto Castro", 60, "o"),
    ("La tecnología no es mi fuerte. Cuando abro Meli Play, me gustaría tener un lugar con los contenidos destacados por mi familia.",
     "Technology isn’t my thing. When I open Meli Play, I’d like a place with the titles my family highlighted.", "Andres Zunino", 30, "o"),
    ("Creo que lo mejor es ver el tráiler y decidir si la película me atrae personalmente.",
     "I think the best thing is to watch the trailer and decide whether the film appeals to me.", "Laura Gómez", 64, "a"),
]
def state(name, w, h, label, disp=None):
    dw = disp or w
    return (f'<figure class="kd__st" data-reveal><div class="kd__img" style="--w:{dw}px"><img src="{p}assets/img/mp-kit-{name}.webp" width="{w}" height="{h}" alt="{label}" loading="lazy" decoding="async"></div>'
            f'<figcaption>{label}</figcaption></figure>')


def comp(title_en, title_es, text_en, text_es, states, cls=""):
    return (f'<article class="kd__comp {cls}"><header data-reveal><h3>{T(title_en, title_es)}</h3><p>{T(text_en, text_es)}</p></header>'
            f'<div class="kd__states">{"".join(states)}</div></article>')


kit_doc = (f'  <section class="kd" id="kit">\n    <div class="wrap">'
           f'<header class="kd__head"><div class="label" data-reveal>UI Kit</div><h2 class="lines">{T("Every component, every state.", "Cada componente, cada estado.")}</h2>'
           f'<p data-reveal>{T("The new pieces were documented in Figma with all their states, so development builds each one once. This is the UI Kit page, piece by piece.", "Las piezas nuevas se documentaron en Figma con todos sus estados, para que desarrollo construya cada una una sola vez. Esta es la página del UI Kit, pieza por pieza.")}</p>'
           f'<a class="btn btn--ghost kd__btn" href="https://www.figma.com/design/MTQT0AwdScSnoRK3m3SHeB/Challenge---UX-UI?node-id=11-291" target="_blank" rel="noopener" data-reveal>{T("Open the UI Kit in Figma", "Abrir el UI Kit en Figma")} {arrow()}</a></header>'
           + '<div class="kd__grid">'
           + comp("Save button", "Botón guardar", "Adds the title to My favourites. The tooltip explains it on hover.", "Agrega el título a Mis favoritos. El tooltip lo explica al pasar el mouse.",
                  [state("bm-tooltip", 159, 116, "Tooltip"), state("bm-default", 159, 64, "Default"), state("bm-active", 159, 64, "Activo"), state("bm-disabled", 159, 64, "Desabilitado")], "kd__comp--btn")
           + comp("Share button", "Botón compartir", "Opens the share modal. Same four states as the save button.", "Abre el modal para compartir. Los mismos cuatro estados que guardar.",
                  [state("sh-tooltip", 86, 116, "Tooltip"), state("sh-default", 64, 64, "Default"), state("sh-active", 66, 64, "Activo"), state("sh-disabled", 64, 64, "Desabilitado")], "kd__comp--btn")
           + comp("Share modal", "Modal para compartir", "An email or a link, and the promise in yellow: 100 points if the friend watches it all.", "Un mail o un enlace, y la promesa en amarillo: 100 puntos si el amigo la ve completa.",
                  [state("modal-default", 349, 372, "Default"), state("modal-mail", 349, 372, "Activo"), state("modal-sent", 349, 202, "Mensaje enviado")], "kd__comp--wide")
           + comp("Film card", "Card de peli", "Save and share on every card, and the comments of the people who recommended it, in place.", "Guardar y compartir en cada card, y los comentarios de quienes la recomendaron, en el lugar.",
                  [state("peli-default", 325, 585, "Default", 230), state("peli-bookmark", 325, 585, "Bookmark", 230), state("peli-active", 325, 618, "Activo · comentarios", 230), state("peli-norecos", 325, 585, "Sin recomendaciones", 230)], "kd__comp--wide")
           + comp("Top 10 card", "Card Top 10", "The ranking number grows into the card when it becomes active, with the trailer and “Ver ahora”.", "El número del ranking crece con la card al activarse, con el tráiler y “Ver ahora”.",
                  [state("serie-default", 426, 405, "Default", 300), state("serie-active", 782, 405, "Card activa", 552), state("serie-v1", 782, 405, "Card activa 1", 552), state("serie-v2", 782, 405, "Card activa 2", 552), state("serie-v3", 486, 405, "Card activa 3", 343)], "kd__comp--wide")
           + comp("Links and wide card", "Links y card ancha", "“Discover more” turns yellow on hover; the wide card keeps the same two actions.", "“Descubrí más” se vuelve amarilla al pasar el mouse; la card ancha mantiene las mismas dos acciones.",
                  [state("more-default", 260, 47, "Default"), state("more-hover", 260, 47, "Hover"), state("wide", 437, 240, "Card ancha")], "kd__comp--wide")
           + '</div></div>\n  </section>\n')

GIFT = ICO["gift"]
notif = ('<div class="mpn"><div class="mpn__head"><b>Notificaciones</b><span>×</span></div>'
         + "".join(f'<div class="mpn__item">{GIFT}<div><b>¡Felicitaciones!</b><span>Guido vio la peli que le recomendaste</span><em><u>Sumaste 213 puntos</u> para Mercado Envíos</em></div></div>' for _ in range(2))
         + '</div>')

b = cs.hero(
    cs.panel(cs.laptop(shot("mp-hero", 1440, 900, "Mercado Play home", "Home de Mercado Play", lazy=False), 720, "cs-hero__lap", speed=0.04), "tint", "cs-reveal cs-live"),
    cs.panel(cs.piece(p, "mp-kit-modal-mail", 349, 372, "Share modal with an email typed", "Modal para compartir con un mail", "cs-hero__piece", speed=0.1, lazy=False, scale=1), "violet", "cs-reveal"),
    cs.panel(cs.piece(p, "mp-kit-peli-bookmark", 325, 585, "Film card saved to favourites", "Card de peli guardada en favoritos", "cs-hero__piece", speed=0.08, lazy=False, scale=1), "", "cs-reveal"),
    T("Mercado Play · UX/UI challenge · 2026", "Mercado Play · Challenge UX/UI · 2026"),
    ("Recommendations between people, rewarded.", "Recomendaciones entre personas, con recompensa."),
    ("A challenge for Mercado Libre’s free streaming service: people recommend films to those who trust them, and earn points when a friend watches the whole thing.",
     "Un challenge para el streaming gratuito de Mercado Libre: la gente recomienda pelis a quien confía en ella y suma puntos cuando un amigo la ve completa."),
    cs.btn(FIGMA, "View in Figma", "Ver en Figma", True),
    cs.stats([(4, "−", "%", "usage in one month", "de uso en un mes"), (6, "", "", "users quoted", "personas citadas"),
              (4, "", "", "steps from sharing to the points", "pasos de compartir a sumar"), (100, "", "", "points per watched recommendation", "puntos por recomendación vista")]),
    cs.meta([(T("Role", "Rol"), "UX/UI Designer"), (T("Company", "Empresa"), "Mercado Libre · Challenge"),
             (T("Platform", "Plataforma"), "Web · desktop"), (T("Tools", "Herramientas"), "Figma")]))

b += cs.section("problem", cs.head_(1, ("The problem", "El problema"), ("Usage dropped 4% in a month.", "El uso cayó un 4% en un mes."),
                                    ("User Research surveyed people to understand why, and found <b>clear patterns in what they said</b>.",
                                     "User Research encuestó a la gente para entender por qué, y encontró <b>patrones claros en lo que decían</b>."), "cs-wrap")
                + cs.quotes([(en, es, f"{name} · {age}", f"{name} · {age} años") for es, en, name, age, g in QUOTES], "@MercadoPlay"),
                "", ("The problem", "El problema"))
b += cs.say([("Usage fell 4% in one month.", "El uso cayó un 4% en un mes."),
             ("People follow <s>critics</s> <em>friends</em>.", "La gente sigue a <s>los críticos</s> <em>sus amigos</em>."),
             ("So: let them recommend, and reward it.", "Entonces: que recomienden, y que sume.")],
            [("“A WhatsApp chat with myself”", "“Un chat de WhatsApp conmigo misma”"), ("“Never by the critics”", "“Nunca por los críticos”"),
             ("“My own opinion”", "“Mi propia opinión”"), ("“My dad forgets the names”", "“Mi papá se olvida los nombres”"),
             ("“What my family highlighted”", "“Lo que destacó mi familia”")])

b += cs.section("solution", cs.head_(2, ("The solution", "La solución"), ("Recommend, a friend watches, you earn.", "Recomendás, un amigo la ve, sumás."),
                                     ("Share a film from its card by email or with a link; <b>if the friend watches it all, you earn points</b> for benefits across Mercado Libre.",
                                      "Compartís una peli desde su card por mail o con un enlace; <b>si el amigo la ve completa, sumás puntos</b> para beneficios de Mercado Libre."), "cs-wrap")
                + cs.journey(p, ("Mercado Play wins on access, a Mercado Libre account is all it takes, and <b>loses on discovery</b>.",
                                 "Mercado Play gana en acceso, alcanza con la cuenta de Mercado Libre, y <b>pierde en descubrimiento</b>."),
                             ("Recommendations between people, <b>one click from the film</b>, and points when a friend watches it all.",
                              "Recomendaciones entre personas, <b>a un clic de la peli</b>, y puntos cuando un amigo la ve completa."),
                             [("piece", "mp-kit-peli-bookmark", 325, 585, "1", "Save or share from any card", "Guardar o compartir desde cualquier card", 1),
                              ("piece", "mp-kit-modal-mail", 349, 372, "2", "Send it to someone who trusts you", "Mandarla a alguien que confía en vos", 1),
                              ("piece", "mp-kit-modal-sent", 349, 202, "3", "Sent, one click from the film", "Enviada, a un clic de la peli", 1),
                              ("html", notif, "4", "Points when they watch it all", "Puntos cuando la ve completa")]),
                "cs-sec--journey", ("The solution", "La solución"))

b += cs.section("lofi", cs.head_(3, ("Low to high fidelity", "De baja a alta fidelidad"), ("Structure first, then colour.", "Primero la estructura, después el color."),
                                 ("The wireframes settle the hierarchy and where the new actions live; <b>the high fidelity keeps every block where it was</b>.",
                                  "Los wireframes definen la jerarquía y dónde viven las acciones nuevas; <b>la alta fidelidad mantiene cada bloque donde estaba</b>."), "cs-wrap")
                + cs.scrub(p, [("mp-lofi", 1440, 4319, "low fidelity", "baja fidelidad", "Home in low fidelity", "Home en baja fidelidad"),
                               ("mp-points", 1440, 4320, "high fidelity", "alta fidelidad", "Home in high fidelity", "Home en alta fidelidad")], "play.mercadolibre.com"),
                "", ("Fidelity", "Fidelidad"))

b += cs.section("states", cs.head_(4, ("Every state", "Cada estado"), ("Share, and see it pay off.", "Compartir, y ver que suma."),
                                   ("Saving confirms with a toast, sharing is a short modal, and <b>the bell tells you when a friend finished</b> what you shared.",
                                    "Guardar confirma con un toast, compartir es un modal corto, y <b>la campana avisa cuando un amigo terminó</b> lo que compartiste."), "cs-wrap")
                + cs.tabs([("Saved", "Guardado", "A toast confirms it at the top: “Agregaste a tu lista de favoritos”.",
                            "Un toast lo confirma arriba: “Agregaste a tu lista de favoritos”.", shot("mp-fav-top", 1440, 900, "Home with the saved toast", "Home con el toast de guardado")),
                           ("Share", "Compartir", "The modal over the film: an email or a link, and 100 points if it’s watched to the end.",
                            "El modal sobre la peli: un mail o un enlace, y 100 puntos si la ven completa.", shot("mp-share-top", 1440, 900, "Share modal over the home", "Modal para compartir sobre la home")),
                           ("Points", "Puntos", "The bell lists every friend who finished what you shared, with the points earned.",
                            "La campana lista a cada amigo que terminó lo que compartiste, con los puntos sumados.", shot("mp-points-top", 1440, 900, "Notifications with the points earned", "Notificaciones con los puntos sumados")),
                           ("My favourites and recommendations", "Mis favoritos y recomendados", "A page that keeps what you saved and what you shared, so recommending becomes a habit.",
                            "Una página que guarda lo que guardaste y lo que compartiste, así recomendar se vuelve un hábito.", shot("mp-recos-top", 1440, 900, "My favourites and my recommendations", "Mis favoritos y mis recomendados"))],
                          "laptop", 720, tone="tint"),
                "", ("Every state", "Cada estado"))

kit_grid = ('<div class="cs-wrap kd kd--cs"><div class="kd__grid">'
           + comp("Save button", "Botón guardar", "Adds the title to My favourites. The tooltip explains it on hover.", "Agrega el título a Mis favoritos. El tooltip lo explica al pasar el mouse.",
                  [state("bm-tooltip", 159, 116, "Tooltip"), state("bm-default", 159, 64, "Default"), state("bm-active", 159, 64, "Activo"), state("bm-disabled", 159, 64, "Desabilitado")], "kd__comp--btn")
           + comp("Share button", "Botón compartir", "Opens the share modal. Same four states as the save button.", "Abre el modal para compartir. Los mismos cuatro estados que guardar.",
                  [state("sh-tooltip", 86, 116, "Tooltip"), state("sh-default", 64, 64, "Default"), state("sh-active", 66, 64, "Activo"), state("sh-disabled", 64, 64, "Desabilitado")], "kd__comp--btn")
           + comp("Share modal", "Modal para compartir", "An email or a link, and the promise in yellow: 100 points if the friend watches it all.", "Un mail o un enlace, y la promesa en amarillo: 100 puntos si el amigo la ve completa.",
                  [state("modal-default", 349, 372, "Default"), state("modal-mail", 349, 372, "Activo"), state("modal-sent", 349, 202, "Mensaje enviado")], "kd__comp--wide")
           + comp("Film card", "Card de peli", "Save and share on every card, and the comments of the people who recommended it, in place.", "Guardar y compartir en cada card, y los comentarios de quienes la recomendaron, en el lugar.",
                  [state("peli-default", 325, 585, "Default", 230), state("peli-bookmark", 325, 585, "Bookmark", 230), state("peli-active", 325, 618, "Activo · comentarios", 230), state("peli-norecos", 325, 585, "Sin recomendaciones", 230)], "kd__comp--wide")
           + comp("Top 10 card", "Card Top 10", "The ranking number grows into the card when it becomes active, with the trailer and “Ver ahora”.", "El número del ranking crece con la card al activarse, con el tráiler y “Ver ahora”.",
                  [state("serie-default", 426, 405, "Default", 300), state("serie-active", 782, 405, "Card activa", 552), state("serie-v1", 782, 405, "Card activa 1", 552), state("serie-v2", 782, 405, "Card activa 2", 552), state("serie-v3", 486, 405, "Card activa 3", 343)], "kd__comp--wide")
           + comp("Links and wide card", "Links y card ancha", "“Discover more” turns yellow on hover; the wide card keeps the same two actions.", "“Descubrí más” se vuelve amarilla al pasar el mouse; la card ancha mantiene las mismas dos acciones.",
                  [state("more-default", 260, 47, "Default"), state("more-hover", 260, 47, "Hover"), state("wide", 437, 240, "Card ancha")], "kd__comp--wide")
           + '</div></div>')
b += cs.section("kit", cs.head_(5, ("UI kit", "UI kit"), ("Every component, every state.", "Cada componente, cada estado."),
                                ("The new pieces were documented in Figma with all their states, <b>so development builds each one once</b>.",
                                 "Las piezas nuevas se documentaron en Figma con todos sus estados, <b>para que desarrollo construya cada una una sola vez</b>."), "cs-wrap")
                + kit_grid + '<div class="cs-wrap cs-btns" data-cs-in style="margin-top:40px">' + cs.btn("https://www.figma.com/design/MTQT0AwdScSnoRK3m3SHeB/Challenge---UX-UI?node-id=11-291", "Open the UI kit in Figma", "Abrir el UI kit en Figma", True) + '</div>',
                "cs-sec--dark", ("UI kit", "UI kit"))

b += cs.section("outcome", cs.outcome(("From a 4% drop in usage to a reason to come back: the recommendations of someone you trust, and points for sharing them.",
                                       "De una caída del 4% en el uso a un motivo para volver: las recomendaciones de alguien de confianza, y puntos por compartirlas."),
                                      ("The outcome", "El resultado"), cs.btn(FIGMA, "See the file in Figma", "Ver el archivo en Figma")))

page = cs.page(p, FN, "Mercado Play", "Mercado Play",
               "UX/UI challenge for Mercado Play, Mercado Libre's free streaming service: social recommendations with rewards. By Julián Gerardi.",
               "Challenge de UX/UI para Mercado Play, el streaming gratuito de Mercado Libre: recomendaciones sociales con recompensa. Por Julián Gerardi.", b, "#f5d400")
open(os.path.join(ROOT, "work", FN), "w").write(page)
print(FN, len(page))
