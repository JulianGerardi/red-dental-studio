"""Case study pages, third version: product first, short copy, motion that follows the scroll.

Built from scratch for the portfolio (not on top of case2). Rules that keep it sharp:
- every raster is shown at most at half its pixel width (2x screens stay crisp), via --nw;
- videos come in two sizes: -hd (2880 px) for wide screens, the regular one (1440 px) for phones;
- motion only moves things (translate, opacity, clip-path), it never scales a screenshot.

Styles: assets/case.css. Behaviour: assets/case.js.
"""
from common import T, head, SPRITE, nav, crumbs_bar, footer, tail, arrow, PROJECTS, EMAIL, LINKEDIN, V

HAND_FONT = "https://fonts.googleapis.com/css2?family=Caveat:wght@600&amp;display=swap"


def _alt(alt_en, alt_es):
    return f'alt="{alt_en}" data-alt-es="{alt_es}"'


def img(p, name, w, h, alt_en="", alt_es="", cls="", lazy=True, cap=True):
    """cap: never wider than half its pixels (it's a 2x capture)."""
    c = f' class="{cls}"' if cls else ""
    st = f' style="--nw:{w // 2}px"' if cap else ""
    ld = ' loading="lazy" decoding="async"' if lazy else ' fetchpriority="high" decoding="async"'
    return f'<img{c} src="{p}assets/img/{name}.webp" width="{w}" height="{h}" {_alt(alt_en, alt_es)}{ld}{st}>'


def vid(p, name, w, h, label_en, label_es, hd=True):
    """A muted loop that plays while it's on screen (site.js). -hd for screens 900 px and up."""
    src = (f'<source src="{p}assets/video/{name}-hd.mp4" type="video/mp4" media="(min-width: 900px)">' if hd else "")
    poster = f"{name}-hd-poster" if hd else f"{name}-poster"  # one poster: the sharp one
    return (f'<video poster="{p}assets/img/{poster}.webp" width="{w}" height="{h}" muted loop playsinline preload="none" '
            f'data-autoplay aria-label="{label_en}" data-label-es="{label_es}">{src}'
            f'<source src="{p}assets/video/{name}.mp4" type="video/mp4"></video>')


def win(inner, nw, label="", cls="", speed=None):
    """A browser window around a screen or a video. nw: its widest crisp size in CSS px."""
    sp = f' data-speed="{speed}"' if speed is not None else ""
    lab = f'<span class="cs-win__url">{label}</span>' if label else ""
    return (f'<div class="cs-win {cls}" style="--nw:{nw}px"{sp}><div class="cs-win__bar" aria-hidden="true">'
            f'<i></i><i></i><i></i>{lab}</div><div class="cs-win__screen">{inner}</div></div>')


def phone(p, name, alt_en, alt_es, cls="", speed=None, lazy=True):
    sp = f' data-speed="{speed}"' if speed is not None else ""
    return (f'<figure class="cs-phone {cls}"{sp}><div class="cs-phone__in">'
            f'{img(p, name, 780, 1688, alt_en, alt_es, lazy=lazy, cap=False)}</div></figure>')


def piece(p, name, w, h, alt_en, alt_es, cls="", speed=None, lazy=True):
    sp = f' data-speed="{speed}"' if speed is not None else ""
    return f'<div class="cs-piece {cls}" style="--nw:{w // 2}px"{sp}>{img(p, name, w, h, alt_en, alt_es, lazy=lazy, cap=False)}</div>'


def panel(inner, tone="", cls="", attrs=""):
    t = f" cs-panel--{tone}" if tone else ""
    return f'<div class="cs-panel{t} {cls}"{attrs}>{inner}</div>'


def btn(href, en, es, ghost=False):
    ext = ' target="_blank" rel="noopener"' if href.startswith("http") else ""
    return f'<a class="btn{" btn--ghost" if ghost else ""}" href="{href}"{ext}>{T(en, es)} {arrow()}</a>'


# ---------- hero ----------
def hero(big, side_a, side_b, kicker, title, lead, links, stats, meta):
    """big / side_a / side_b: the three panels of the bento. title, lead: (en, es)."""
    return f"""  <header class="cs-hero" data-cs="hero">
    <div class="cs-bento">
      <div class="cs-bento__big">{big}</div>
      <div class="cs-bento__a">{side_a}</div>
      <div class="cs-bento__b">{side_b}</div>
    </div>
    <div class="cs-wrap cs-intro">
      <p class="cs-kicker cs-up" style="--k:2">{kicker}</p>
      <h1 class="cs-h1" data-cs-words>{T(*title)}</h1>
      <div class="cs-intro__side">
        <p class="cs-lead cs-up" style="--k:5">{T(*lead)}</p>
        <div class="cs-btns cs-up" style="--k:6">{links}</div>
      </div>
    </div>
    {stats}
    {meta}
  </header>
"""


def stats(items):
    """items: (number, prefix, suffix, en, es)."""
    li = "".join(f'<li class="cs-stat" data-cs-in style="--k:{i}"><b>{pre}<span data-count="{n}">{n}</span>{suf}</b><span>{T(en, es)}</span></li>'
                 for i, (n, pre, suf, en, es) in enumerate(items))
    return f'<ul class="cs-wrap cs-stats">{li}</ul>'


def meta(items):
    return '<dl class="cs-wrap cs-meta" data-cs-in>' + "".join(f"<div><dt>{k}</dt><dd>{v}</dd></div>" for k, v in items) + "</dl>"


# ---------- section ----------
def head_(n, label, title, lead=None, cls=""):
    """label, title, lead: (en, es). lead may use <b> for the key idea."""
    ld = f'<p class="cs-p" data-cs-in style="--k:2">{T(*lead)}</p>' if lead else ""
    return (f'<header class="cs-head {cls}"><p class="cs-label" data-cs-in><span>{n:02d}</span>{T(*label)}</p>'
            f'<h2 class="cs-h2" data-cs-words>{T(*title)}</h2>{ld}</header>')


def section(sid, inner, cls="", chapter=None):
    """chapter: (en, es) for the chapter pill at the bottom."""
    ch = f' data-chapter-en="{chapter[0]}" data-chapter-es="{chapter[1]}"' if chapter else ""
    return f'  <section class="cs-sec {cls}" id="{sid}"{ch}>\n{inner}\n  </section>\n'


# ---------- the problem, then the solution, then each stage: one line across ----------
def journey(p, problem, solution, stages):
    """problem / solution: (en, es) with <b>. stages: (name, w, h, n, en, es)."""
    cards = (f'<article class="cs-jcard cs-jcard--note cs-jcard--problem"><p class="cs-tag">{T("The problem", "El problema")}</p><p>{T(*problem)}</p></article>'
             f'<article class="cs-jcard cs-jcard--note cs-jcard--solution"><p class="cs-tag">{T("The solution", "La solución")}</p><p>{T(*solution)}</p></article>')
    for i, (name, w, h, n, en, es) in enumerate(stages):
        cards += (f'<figure class="cs-jcard cs-jcard--shot{" is-low" if i % 2 == 0 else ""}"><div class="cs-jcard__img">'
                  f'{img(p, name, w, h, en, es, cap=False)}</div><figcaption><span>{n}</span>{T(en, es)}</figcaption></figure>')
    return (f'<div class="cs-journey" data-cs="journey"><div class="cs-journey__pin"><div class="cs-journey__track">'
            f'<svg class="cs-journey__line" aria-hidden="true"><defs><linearGradient id="cs-grad" x1="0" x2="1" y1="0" y2="0">'
            f'<stop offset="0" stop-color="var(--cs-tint)"/><stop offset="1" stop-color="var(--cs-violet)"/></linearGradient></defs>'
            f'<path class="cs-journey__base"/><path class="cs-journey__draw" stroke="url(#cs-grad)"/></svg>'
            f'{cards}</div></div></div>')


# ---------- the statement: three lines, the fields around them ----------
def say(lines, pills):
    """lines: three (en, es); the second may use <s> and <em> (the handwritten fix).
    pills: five (en, es), the fields every asset needs."""
    ls = "".join(f'<p class="cs-say__line" data-k="{i}">{T(*l)}</p>' for i, l in enumerate(lines))
    # 15 pills: the five fields, then two more copies that only show up in the crowd
    pos0 = [(16, 22), (74, 18), (84, 64), (20, 74), (58, 82)]
    pos1 = [(12, 16), (70, 12), (88, 58), (14, 78), (54, 88), (36, 10), (90, 30), (6, 46), (30, 86), (78, 84),
            (48, 18), (94, 80), (24, 30), (66, 74), (4, 62)]
    rot1 = [-6, 4, -3, 5, -4, 7, -5, 3, -7, 6, 2, -4, 5, -2, 4]
    pos2 = [(26, 72), (50, 72), (74, 72), (38, 83), (62, 83)]
    pos2m = [(50, 64), (50, 72), (50, 80), (50, 88), (50, 96)]
    ps = ""
    for i in range(15):
        b = i % 5
        en, es = pills[b]
        x0, y0 = pos0[b]
        x1, y1 = pos1[i]
        x2, y2 = pos2[b]
        x2m, y2m = pos2m[b]
        o0 = 1 if i < 5 else 0
        o2 = 1 if i < 5 else 0
        ps += (f'<span class="cs-pill{" is-copy" if i >= 5 else ""}" aria-hidden="true" style="--x0:{x0}%;--y0:{y0}%;--o0:{o0};'
               f'--x1:{x1}%;--y1:{y1}%;--r1:{rot1[i]}deg;--x2:{x2}%;--y2:{y2}%;--x2m:{x2m}%;--y2m:{y2m}%;--o2:{o2};--d:{(i % 5) * 40 + (i // 5) * 90}ms">{T(en, es)}</span>')
    return (f'<div class="cs-say" data-cs="say" data-step="0"><div class="cs-say__pin">'
            f'<div class="cs-say__pills">{ps}</div><div class="cs-say__lines">{ls}</div>'
            f'<ol class="cs-say__dots" aria-hidden="true"><li></li><li></li><li></li></ol></div></div>')


# ---------- three cards: a piece of UI on top, one idea below ----------
def cards(items):
    """items: (visual_html, title_en, title_es, text_en, text_es)."""
    li = "".join(f'<article class="cs-card" data-cs-in style="--k:{i}"><div class="cs-card__vis">{vis}</div>'
                 f'<h3>{T(te, ts)}</h3><p>{T(xe, xs)}</p></article>'
                 for i, (vis, te, ts, xe, xs) in enumerate(items))
    return f'<div class="cs-wrap cs-cards">{li}</div>'


# ---------- versions: the same screen, pass after pass ----------
def versions(p, items):
    """items: (name, w, h, hand_en, hand_es, alt_en, alt_es)."""
    out = ""
    for i, (name, w, h, he, hs, ae, as_) in enumerate(items):
        if i:
            out += ('<svg class="cs-ver__arrow" viewBox="0 0 60 24" aria-hidden="true"><path d="M2 14 C 18 4, 36 22, 56 10" pathLength="1"/>'
                    '<path d="M48 5 L57 10 L49 17" pathLength="1"/></svg>')
        out += (f'<figure class="cs-ver" style="--k:{i}"><figcaption class="cs-hand">{T(he, hs)}</figcaption>'
                f'<div class="cs-ver__frame">{img(p, name, w, h, ae, as_, cap=False)}</div></figure>')
    return f'<div class="cs-versions" data-cs-in>{out}</div>'


# ---------- the end ----------
def outcome(text, by, links):
    return (f'<div class="cs-wrap cs-outcome"><p class="cs-label" data-cs-in>{T(*by)}</p>'
            f'<p class="cs-outcome__text words" data-words>{T(*text)}</p>'
            f'<div class="cs-btns" data-cs-in>{links}</div></div>')


def next_(p, current):
    files = [f for f, _ in PROJECTS]
    i = files.index(current)
    nf, nt = PROJECTS[(i + 1) % len(PROJECTS)]
    others = "".join(f'<li><a href="{f}">{t}</a></li>' for f, t in PROJECTS if f not in (current, nf))
    return f"""  <section class="cs-next">
    <div class="cs-wrap">
      <p class="cs-label">{T("Next project", "Próximo proyecto")}</p>
      <a class="cs-next__link" href="{nf}"><span>{nt}</span>{arrow("i-right")}</a>
      <div class="cs-next__row">
        <ul class="cs-next__more" aria-label="Other projects">{others}</ul>
        <div class="cs-btns"><a class="btn" href="mailto:{EMAIL}">{T("Let’s talk", "Hablemos")} {arrow()}</a>
          <a class="btn btn--ghost" href="{LINKEDIN}" target="_blank" rel="noopener">LinkedIn {arrow()}</a></div>
      </div>
    </div>
  </section>
"""


def pill_nav():
    return ('<nav class="cs-chapters" aria-label="Chapters" hidden><a class="cs-chapters__top" href="#main" aria-label="Top">'
            '<svg aria-hidden="true"><use href="#i-left"/></svg></a><span class="cs-chapters__n">01</span>'
            '<span class="cs-chapters__t"></span><span class="cs-chapters__bar"><i></i></span></nav>')


def page(p, fn, title, title_es, desc_en, desc_es, body, tint="#5fd9a3", noindex=False):
    css = f'<link rel="stylesheet" href="{HAND_FONT}">\n<link rel="stylesheet" href="{p}assets/{V("case.css")}">\n'
    return (head(f"{title} · Julián Gerardi", f"{title_es} · Julián Gerardi", desc_en, desc_es, p, noindex, extra_scripts=css, path=f"work/{fn}")
            + SPRITE + nav(p, on_home=False) + crumbs_bar(p, fn, title)
            + f'\n<main id="main" class="cs" style="--cs-tint:{tint}">\n' + body + next_(p, fn) + '</main>\n' + pill_nav() + footer(p)
            + tail(p, lightbox=False, extra=f'<script src="{p}assets/{V("case.js")}"></script>\n'))
