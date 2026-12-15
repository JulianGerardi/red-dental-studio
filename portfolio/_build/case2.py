"""Case study, second version: an editorial page that leads with the work.

Big rounded stages on a soft tint hold clean mockups (plain screenshots with a
hairline and a long soft shadow, no browser chrome); every section is a number,
a short title, one or two lines, and then the visual. Motion is quiet: things
rise in when they enter, mockups drift a little with the scroll, the curve
between problem and solution draws itself, counters count, a strip of screens
slides on its own and one statement lights up word by word.

A stage is a box with its own aspect ratio; each item inside sits at a position
and width in % of it (--x, --y, --w), with an optional phone layout (--mx, --my,
--mw) and a drift factor. Sizes inside use cqw, so a stage looks the same at any
width.
"""
from common import T, head, SPRITE, nav, crumbs_bar, footer, tail, arrow, video, PROJECTS, EMAIL, LINKEDIN


def img(p, name, w, h, alt_en="", alt_es="", lazy=True):
    ld = ' loading="lazy"' if lazy else ' fetchpriority="high"'
    return (f'<img src="{p}assets/img/{name}.webp" width="{w}" height="{h}" alt="{alt_en}" data-alt-es="{alt_es}"'
            f'{ld} decoding="async">')


def _pos(x, y, w, z=1, i=0, drift=0.0, m=None, hide_m=False, extra=""):
    st = f"--x:{x}%;--y:{y}%;--w:{w}%;--z:{z};--i:{i}"
    if m:
        st += f";--mx:{m[0]}%;--my:{m[1]}%;--mw:{m[2]}%"
    cls = "c2-it" + (" c2-it--desk" if hide_m else "") + (f" {extra}" if extra else "")
    d = f' data-drift="{drift}"' if drift else ""
    return cls, st, d


def shot(p, name, w, h, x, y, width, alt_en="", alt_es="", z=1, i=0, drift=0.0, m=None, hide_m=False, lazy=True, body=""):
    """A plain screenshot (or a video, with body=) at a position in the stage."""
    cls, st, d = _pos(x, y, width, z, i, drift, m, hide_m)
    inner = body or img(p, name, w, h, alt_en, alt_es, lazy)
    return f'<div class="{cls}" style="{st}"{d}><div class="c2-in"><figure class="c2-shot" style="--ar:{w}/{h}">{inner}</figure></div></div>'


def phone(p, name, x, y, width, alt_en="", alt_es="", z=2, i=0, drift=0.0, m=None, hide_m=False, body=""):
    cls, st, d = _pos(x, y, width, z, i, drift, m, hide_m)
    inner = body or img(p, name, 780, 1688, alt_en, alt_es)
    return f'<div class="{cls}" style="{st}"{d}><div class="c2-in"><figure class="c2-phone">{inner}</figure></div></div>'


def piece(p, name, w, h, x, y, width, alt_en="", alt_es="", z=3, i=0, drift=0.0, m=None, hide_m=False):
    """A component cut out of the UI, floating as a card."""
    cls, st, d = _pos(x, y, width, z, i, drift, m, hide_m)
    return f'<div class="{cls}" style="{st}"{d}><div class="c2-in"><figure class="c2-piece">{img(p, name, w, h, alt_en, alt_es)}</figure></div></div>'


def stage(items, tint, ar="16/9", m_ar=None, cls="", label=""):
    st = f"--ar:{ar}" + (f";--mar:{m_ar}" if m_ar else "")
    al = f' role="group" aria-label="{label}"' if label else ""
    return f'<div class="c2-stage c2-stage--{tint} {cls}" style="{st}" data-reveal{al}>{"".join(items)}</div>'


def stats(items, cls=""):
    """[(number, suffix, prefix, label_en, label_es)]"""
    cards = "".join(
        f'<div class="c2-stat" style="--k:{k}"><b>{pre}<span data-count="{n}"{f" data-suffix={chr(34)}{suf}{chr(34)}" if suf else ""}>{n}{suf}</span></b>'
        f'<span>{T(e, s)}</span></div>' for k, (n, suf, pre, e, s) in enumerate(items))
    return f'<div class="c2-stats {cls}" data-reveal>{cards}</div>'


def meta(items):
    return '<dl class="c2-meta" data-reveal>' + "".join(f"<div><dt>{k}</dt><dd>{v}</dd></div>" for k, v in items) + "</dl>"


def hero(stage_html, kicker, title_en, title_es, lead_en, lead_es, links="", stats_html="", meta_html=""):
    btns = f'<div class="c2-btns" data-reveal>{links}</div>' if links else ""
    return f"""  <header class="c2-hero">
    <div class="c2-wide">{stage_html}</div>
    <div class="c2-col c2-intro">
      <p class="c2-kicker" data-reveal>{kicker}</p>
      <h1 class="c2-title split">{T(title_en, title_es)}</h1>
      <p class="c2-lead" data-reveal>{T(lead_en, lead_es)}</p>
      {btns}
      {stats_html}
      {meta_html}
    </div>
  </header>
"""


def sec(n, label, title_en, title_es, lead_en="", lead_es="", body="", sid="", narrow=False):
    i = f' id="{sid}"' if sid else ""
    lead = f'<p class="c2-lead">{T(lead_en, lead_es)}</p>' if lead_en else ""
    wrap = "c2-col" if narrow else "c2-wide"
    return f"""  <section class="c2-sec"{i}>
    <div class="c2-col c2-head" data-reveal><p class="c2-kicker"><span class="c2-n">{n:02d}</span>{label}</p><h2>{T(title_en, title_es)}</h2>{lead}</div>
    <div class="{wrap} c2-body">{body}</div>
  </section>
"""


def notes(problem_en, problem_es, solution_en, solution_es):
    """Problem and solution as two notes, joined by a line that draws itself."""
    return f"""<div class="c2-notes" data-reveal>
  <svg class="c2-notes__line" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true"><path d="M210 120 C 200 300, 470 300, 600 200" pathLength="1"/></svg>
  <div class="c2-note c2-note--a"><span>{T("The problem", "El problema")}</span><p>{T(problem_en, problem_es)}</p></div>
  <div class="c2-note c2-note--b"><span>{T("The solution", "La solución")}</span><p>{T(solution_en, solution_es)}</p></div>
</div>"""


def trio(items):
    """[(title_en, title_es, text_en, text_es)]"""
    return '<div class="c2-trio">' + "".join(
        f'<div class="c2-card" data-reveal style="--k:{k}"><h3>{T(a, b)}</h3><p>{T(c, d)}</p></div>' for k, (a, b, c, d) in enumerate(items)) + "</div>"


def say(en, es, tint):
    """One statement on a full-width tint; its words light up with the scroll."""
    return f"""  <section class="c2-say c2-say--{tint}">
    <p class="c2-say__t words" data-words>{T(en, es)}</p>
  </section>
"""


def rail(p, items, label=""):
    """A strip of screens that slides on its own. items: [(name, w, h, cap_en, cap_es)]"""
    def card(n, w, h, ce, cs, hidden=False):
        a = ' aria-hidden="true"' if hidden else ""
        return (f'<figure class="c2-rcard"{a}><div class="c2-rcard__img">{img(p, n, w, h, "" if hidden else ce, "" if hidden else cs)}</div>'
                f'<figcaption>{T(ce, cs)}</figcaption></figure>')
    one = "".join(card(*it) for it in items)
    two = "".join(card(*it, hidden=True) for it in items)
    al = f' aria-label="{label}"' if label else ""
    return f'<div class="c2-rail" data-reveal role="region"{al}><div class="c2-rail__track">{one}{two}</div></div>'


def quote(en, es, who):
    return f'  <section class="c2-quote" data-reveal><blockquote>{T(en, es)}</blockquote><p>{who}</p></section>\n'


def more(p, current):
    links = "".join(f'<li><a href="{f}">{t}<span aria-hidden="true">{arrow("i-right")}</span></a></li>'
                    for f, t in PROJECTS if f != current)
    return f"""  <section class="c2-more">
    <p class="c2-more__h" data-reveal>{T("Other projects", "Otros proyectos")}</p>
    <ul data-reveal>{links}</ul>
    <div class="c2-cta" data-reveal><b>{T("Want to work together?", "¿Trabajamos juntos?")}</b>
      <a class="btn" href="mailto:{EMAIL}">{T("Let’s talk", "Hablemos")} {arrow()}</a>
      <a class="btn btn--ghost" href="{LINKEDIN}" target="_blank" rel="noopener">LinkedIn {arrow()}</a></div>
  </section>
"""


def page(p, fn, title, title_es, desc_en, desc_es, body, tint, noindex=False):
    return (head(f"{title} · Julián Gerardi", f"{title_es} · Julián Gerardi", desc_en, desc_es, p, noindex, path=f"work/{fn}")
            + SPRITE + nav(p, on_home=False) + crumbs_bar(p, fn, title)
            + f'\n<main id="main" class="case c2 c2--{tint}">\n' + body + more(p, fn) + '</main>\n' + footer(p) + tail(p, lightbox=False))
