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


def vid(p, name, w, h, label_en, label_es, hd=True, auto=True):
    """A muted loop that plays while it's on screen (site.js). -hd for screens 900 px and up.
    auto=False: case.js plays it instead (inside tabs, only while its tab is open)."""
    src = (f'<source src="{p}assets/video/{name}-hd.mp4" type="video/mp4" media="(min-width: 900px)">' if hd else "")
    poster = f"{name}-hd-poster" if hd else f"{name}-poster"  # one poster: the sharp one
    return (f'<video poster="{p}assets/img/{poster}.webp" width="{w}" height="{h}" muted loop playsinline preload="none" '
            f'{"data-autoplay" if auto else "data-tabvideo"} aria-label="{label_en}" data-label-es="{label_es}">{src}'
            f'<source src="{p}assets/video/{name}.mp4" type="video/mp4"></video>')


def win(inner, nw, label="", cls="", speed=None):
    """A browser window around a screen or a video. nw: its widest crisp size in CSS px."""
    sp = f' data-speed="{speed}"' if speed is not None else ""
    lab = f'<span class="cs-win__url">{label}</span>' if label else ""
    return (f'<div class="cs-win {cls}" style="--nw:{nw}px"{sp}><div class="cs-win__bar" aria-hidden="true">'
            f'<i></i><i></i><i></i>{lab}</div><div class="cs-win__screen">{inner}</div></div>')


SB = ('<svg viewBox="0 0 64 12" aria-hidden="true"><g fill="currentColor"><rect x="0" y="8" width="3" height="4" rx=".7"/><rect x="4.5" y="6" width="3" height="6" rx=".7"/>'
      '<rect x="9" y="3.5" width="3" height="8.5" rx=".7"/><rect x="13.5" y="1" width="3" height="11" rx=".7"/>'
      '<path d="M29.5 3.4a10.4 10.4 0 0 1 13.6 0l-1.5 1.6a8.2 8.2 0 0 0-10.6 0zM32.3 6.3a6.2 6.2 0 0 1 8 0l-1.5 1.6a4 4 0 0 0-5 0zM36.3 11.3l-1.9-2a2.7 2.7 0 0 1 3.8 0z"/>'
      '<rect x="46.6" y="1.4" width="14.8" height="9.2" rx="2.7" fill="none" stroke="currentColor" stroke-opacity=".4"/><rect x="48.2" y="3" width="11.6" height="6" rx="1.5"/>'
      '<path d="M62.5 4.5v3a1.5 1.5 0 0 0 0-3z" fill-opacity=".4"/></g></svg>')


def _sp(speed):
    return f' data-speed="{speed}"' if speed is not None else ""


def phone(p, name, alt_en, alt_es, cls="", speed=None, lazy=True, video=None, bar="light"):
    """A phone with a titanium frame, the island and a status bar over the screen.
    video: (name, label_en, label_es) plays a 780 × 1688 clip instead of the screen."""
    scr = (vid(p, video[0], 780, 1688, video[1], video[2], hd=False) if video
           else img(p, name, 780, 1688, alt_en, alt_es, lazy=lazy, cap=False))
    return (f'<figure class="cs-phone {cls}"{_sp(speed)}><div class="cs-phone__body"><div class="cs-phone__bezel">'
            f'<div class="cs-phone__screen cs-phone__screen--{bar}"><div class="cs-phone__bar" aria-hidden="true"><b>9:41</b>{SB}</div>{scr}'
            f'<i class="cs-phone__island" aria-hidden="true"></i></div></div></div></figure>')


def laptop(inner, nw, cls="", speed=None):
    """A laptop: lid with its bezel and camera, the screen, and the base. nw: the screen's widest crisp size."""
    return (f'<figure class="cs-laptop {cls}" style="--nw:{nw}px"{_sp(speed)}><div class="cs-laptop__lid"><i class="cs-laptop__cam" aria-hidden="true"></i>'
            f'<div class="cs-laptop__screen">{inner}</div></div><div class="cs-laptop__base" aria-hidden="true"><i></i></div></figure>')


def tablet(p, name, w, h, alt_en, alt_es, cls="", speed=None, lazy=True):
    return (f'<figure class="cs-tablet {cls}" style="--nw:{w // 2}px"{_sp(speed)}><div class="cs-tablet__body"><div class="cs-tablet__screen">'
            f'{img(p, name, w, h, alt_en, alt_es, lazy=lazy, cap=False)}</div></div></figure>')


ARROW = ('<svg class="cs-note__arrow" viewBox="0 0 80 56" aria-hidden="true"><path d="M74 6 C 52 4, 22 14, 10 44" pathLength="1"/>'
         '<path d="M3 32 L10 46 L22 38" pathLength="1"/></svg>')


def note(en, es, cls=""):
    """A handwritten note with a drawn arrow. Place it with a class (position, arrow direction)."""
    return f'<span class="cs-note {cls}" aria-hidden="true">{ARROW}<span class="cs-hand">{T(en, es)}</span></span>'


def piece(p, name, w, h, alt_en, alt_es, cls="", speed=None, lazy=True, scale=2):
    """scale: pixels per CSS px of the capture (2 for 2x, 1 for a 1x export)."""
    sp = _sp(speed)
    return f'<div class="cs-piece {cls}" style="--nw:{w // scale}px"{sp}>{img(p, name, w, h, alt_en, alt_es, lazy=lazy, cap=False)}</div>'


def panel(inner, tone="", cls="", attrs=""):
    """tone: tint, violet, mint or none; add "cs-live" to cls for the slow moving glow."""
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
def journey(p, problem, solution, stages, tags=None):
    """problem / solution: (en, es) with <b>. stages, each one of:
    (name, w, h, n, en, es) a screen · ("step", n, title_en, title_es, text_en, text_es) a step in words ·
    ("piece", name, w, h, n, en, es, scale) a piece of UI · ("html", inner, n, en, es) anything else.
    tags: ((en, es), (en, es)) to rename the two notes."""
    t1, t2 = tags or (("The problem", "El problema"), ("The solution", "La solución"))
    cards = (f'<article class="cs-jcard cs-jcard--note cs-jcard--problem"><p class="cs-tag">{T(*t1)}</p><p>{T(*problem)}</p></article>'
             f'<article class="cs-jcard cs-jcard--note cs-jcard--solution"><p class="cs-tag">{T(*t2)}</p><p>{T(*solution)}</p></article>')
    for i, st in enumerate(stages):
        low = " is-low" if i % 2 == 0 else ""
        if st[0] == "step":
            _, n, te, ts, xe, xs = st
            cards += (f'<article class="cs-jcard cs-jcard--note cs-jcard--step{low}"><p class="cs-tag"><span>{n}</span></p>'
                      f'<h3>{T(te, ts)}</h3><p>{T(xe, xs)}</p></article>')
            continue
        if st[0] == "piece":
            _, name, w, h, n, en, es, sc = st
            vis = f'<div class="cs-jcard__img cs-jcard__img--piece">{piece(p, name, w, h, en, es, scale=sc)}</div>'
        elif st[0] == "html":
            _, inner, n, en, es = st
            vis = f'<div class="cs-jcard__img cs-jcard__img--piece">{inner}</div>'
        else:
            name, w, h, n, en, es = st
            vis = f'<div class="cs-jcard__img">{img(p, name, w, h, en, es, cap=False)}</div>'
        cards += f'<figure class="cs-jcard cs-jcard--shot{low}">{vis}<figcaption><span>{n}</span>{T(en, es)}</figcaption></figure>'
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


# ---------- a video in a window, on a panel that opens as it arrives (sized so the title above stays in view) ----------
def show(p, name, label_en, label_es, url, tone="tint", w=2880, h=1800, hd=True):
    return ('<div class="cs-wrap">' + panel(win(vid(p, name, w, h, label_en, label_es, hd=hd), w // 2, url, "cs-show__win"),
                                             tone, "cs-show cs-live", ' data-cs="expand"') + '</div>')


# ---------- several screens in one device; the scroll moves from one to the next ----------
def _tablist(items):
    return "".join(f'<button class="cs-tab" type="button" role="tab" aria-selected="{"true" if i == 0 else "false"}" data-i="{i}">'
                   f'<span class="cs-tab__n">{i + 1:02d}</span><span class="cs-tab__t">{T(it[0], it[1])}</span>'
                   f'<span class="cs-tab__x">{T(it[2], it[3])}</span><i class="cs-tab__bar" aria-hidden="true"></i></button>'
                   for i, it in enumerate(items))


def _steps(n, inner):
    """A tall box whose content stays pinned while the scroll walks through n steps (case.js)."""
    return f'<div class="cs-steps" data-cs="steps" style="--n:{n}"><div class="cs-steps__pin">{inner}</div></div>'


def tabs(items, device="laptop", nw=1000, url="", tone="tint", flip=False):
    """items: (title_en, title_es, text_en, text_es, screen_html). The screens share one aspect ratio.
    The section stays pinned and each screen takes its turn as the page scrolls; a click jumps to it."""
    screens = "".join(f'<div class="cs-tabs__screen{" is-on" if i == 0 else ""}" data-i="{i}" role="tabpanel">{it[4]}</div>'
                      for i, it in enumerate(items))
    if device == "phone":
        dev = (f'<figure class="cs-phone cs-tabs__phone"><div class="cs-phone__body"><div class="cs-phone__bezel"><div class="cs-phone__screen cs-phone__screen--light">'
               f'<div class="cs-phone__bar" aria-hidden="true"><b>9:41</b>{SB}</div><div class="cs-tabs__stack">{screens}</div>'
               f'<i class="cs-phone__island" aria-hidden="true"></i></div></div></div></figure>')
    else:
        dev = laptop(screens, nw) if device == "laptop" else win(screens, nw, url)
    dots = '<ol class="cs-tabs__dots" aria-hidden="true">' + "<li></li>" * len(items) + "</ol>"
    return _steps(len(items), f'<div class="cs-wrap cs-tabs{" cs-tabs--flip" if flip else ""}"><div class="cs-tabs__list" role="tablist">{_tablist(items)}{dots}</div>'
                  + panel(dev, tone, "cs-tabs__vis cs-live") + '</div>')


# ---------- a diagram that builds itself, one piece per step ----------
def flow(items, cards, tone="tint"):
    """items: (title_en, title_es, text_en, text_es); cards: HTML pieces carrying data-at="step"."""
    dots = '<ol class="cs-tabs__dots" aria-hidden="true">' + "<li></li>" * len(items) + "</ol>"
    return _steps(len(items), f'<div class="cs-wrap cs-tabs cs-tabs--flow"><div class="cs-tabs__list" role="tablist">{_tablist(items)}{dots}</div>'
                  + panel(f'<div class="cs-flow">{cards}</div>', tone, "cs-tabs__vis cs-flow__panel cs-live") + '</div>')


# ---------- the home: a project's preview, as the same bento as its case ----------
def preview(big, a, b, tint):
    return f'<div class="cs wl-cs" style="--cs-tint:{tint}"><div class="wl-bento">{big}{a}{b}</div></div>'


# ---------- phones that open like a fan as they arrive ----------
def fan(center, left, right, notes="", tone="tint"):
    return '<div class="cs-wrap">' + panel(f'<div class="cs-fan__in">{left}{right}{center}{notes}</div>', tone, "cs-fan cs-live", ' data-cs="fan"') + '</div>'


# ---------- long pages that scroll inside their window while the section scrolls ----------
def scrub(p, pages, url, nw=720):
    """pages: (name, w, h, hand_en, hand_es, alt_en, alt_es); one or two, side by side."""
    cols = "".join(f'<figure class="cs-scrub__col">{f"<figcaption class=cs-hand>{T(he, hs)}</figcaption>" if he else ""}'
                   f'<div class="cs-win cs-scrub__win" style="--nw:{nw}px"><div class="cs-win__bar" aria-hidden="true"><i></i><i></i><i></i><span class="cs-win__url">{url}</span></div>'
                   f'<div class="cs-scrub__view">{img(p, name, w, h, ae, as_, cap=False)}</div></div></figure>'
                   for name, w, h, he, hs, ae, as_ in pages)
    return (f'<div class="cs-scrub{" cs-scrub--two" if len(pages) > 1 else ""}" data-cs="scrub"><div class="cs-scrub__pin">'
            f'<div class="cs-wrap">{panel(f"<div class=cs-scrub__row>{cols}</div>", "tint", "cs-scrub__panel cs-live")}</div></div></div>')


# ---------- text on one side, a visual on the other ----------
def split(head_html, visual, extra="", flip=False):
    return (f'<div class="cs-wrap cs-split{" cs-split--flip" if flip else ""}">{head_html}'
            f'{f"<div class=cs-split__btn data-cs-in style=--k:3>{extra}</div>" if extra else ""}<div class="cs-split__vis">{visual}</div></div>')


# ---------- what people said ----------
def quotes(items, tag=""):
    """items: (text_en, text_es, who_en, who_es)."""
    li = "".join(f'<blockquote class="cs-quote" data-cs-in style="--k:{i % 3}">{f"<span class=cs-quote__at>{tag}</span>" if tag else ""}'
                 f'<p>{T(te, ts)}</p><footer>{T(we, ws)}</footer></blockquote>' for i, (te, ts, we, ws) in enumerate(items))
    return f'<div class="cs-wrap cs-quotes">{li}</div>'


# ---------- a notification, drawn in HTML ----------
def notif(mark, title, sub, when="now", cls=""):
    """mark: a letter or an SVG for the app icon; title / sub: (en, es)."""
    return (f'<div class="cs-notif {cls}" aria-hidden="true"><span class="cs-notif__ic">{mark}</span>'
            f'<span class="cs-notif__tx"><b>{T(*title)}</b><span>{T(*sub)}</span></span><em>{when}</em></div>')


# ---------- a desktop and a phone, together ----------
def duo(big, small, tone="tint", notes=""):
    return '<div class="cs-wrap">' + panel(f'<div class="cs-duo__big">{big}</div><div class="cs-duo__small">{small}</div>{notes}', tone, "cs-duo cs-live", ' data-cs="expand"') + '</div>'


# ---------- small clips in a grid, each with a line and its spec ----------
def clips(p, items, w=1440, h=900):
    """items: (name, title_en, title_es, text_en, text_es, spec)."""
    li = "".join(f'<figure class="cs-clip" data-cs-in style="--k:{i % 2}">' + panel(win(vid(p, n, w, h, te, ts, hd=False), w // 2), "tint" if i % 3 == 0 else "violet" if i % 3 == 1 else "mint", "cs-clip__vis")
                 + f'<figcaption><h3>{T(te, ts)}</h3><p>{T(xe, xs)}</p><code>{spec}</code></figcaption></figure>'
                 for i, (n, te, ts, xe, xs, spec) in enumerate(items))
    return f'<div class="cs-wrap cs-clips">{li}</div>'


# ---------- the NDA gate (site.js checks the password against the hash) ----------
def gate(cid, hash_, email):
    return f"""  <section class="cs-wrap cs-gate" data-gate="{cid}" data-hash="{hash_}">
    <div class="gate">
      <span class="gate__icon"><svg aria-hidden="true"><use href="#i-lock"/></svg></span>
      <h2>{T("This case study is under NDA", "Este caso está bajo NDA")}</h2>
      <p>{T("The client and product details are confidential. Enter the password to read the process, the decisions and every screen.", "El cliente y los detalles del producto son confidenciales. Ingresá la contraseña para ver el proceso, las decisiones y todas las pantallas.")}</p>
      <form>
        <label class="sr-only" for="nda-password">Password</label>
        <input id="nda-password" name="password" type="password" autocomplete="current-password" data-ph-en="Password" data-ph-es="Contraseña" placeholder="Password">
        <button class="btn" type="submit">{T("Unlock case study", "Desbloquear caso")}</button>
      </form>
      <p class="gate__error" role="alert" aria-live="polite" data-err-empty-en="Type the password to open the case study." data-err-empty-es="Escribí la contraseña para abrir el caso." data-err-wrong-en="That password is not right. Check it and try again." data-err-wrong-es="La contraseña no es correcta. Revisala y probá de nuevo."></p>
      <p class="gate__ask">{T("No password? Write to", "¿No tenés la contraseña? Escribime a")} <span>{email}</span> {T("and I’ll send it to you.", "y te la paso.")}</p>
    </div>
  </section>
"""


def aside(en, es):
    """A quiet line with an info icon."""
    return f'<p class="cs-wrap cs-aside" data-cs-in><svg aria-hidden="true"><use href="#i-info"/></svg><span>{T(en, es)}</span></p>'


# ---------- three cards: a piece of UI on top, one idea below ----------
def cards(items, cols=3):
    """items: (visual_html, title_en, title_es, text_en, text_es)."""
    li = "".join(f'<article class="cs-card" data-cs-in style="--k:{i}"><div class="cs-card__vis">{vis}</div>'
                 f'<h3>{T(te, ts)}</h3><p>{T(xe, xs)}</p></article>'
                 for i, (vis, te, ts, xe, xs) in enumerate(items))
    return f'<div class="cs-wrap cs-cards{" cs-cards--2" if cols == 2 else ""}">{li}</div>'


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
