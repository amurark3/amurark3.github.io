"""Build the transit-map site in portfolio-site/ from portfolio-v2/index.html.

The racing-line page is the single source of copy: every chapter, the F1 AI block, the
awards, the skills and the contact details are read from it, so a copy fix made there
reaches both pages after `python3 portfolio-concepts/build.py`.

portfolio-site/ is what gets deployed (Netlify). Its own files are css/concept.css and
js/concept.js; everything else in it is written by this script.
"""
import html
import pathlib
import re
import shutil

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT.parent / "portfolio-v2"
OUT = ROOT.parent / "portfolio-site"
SITE_URL = "https://aditya-murarka.netlify.app/"
S = re.S

# The stations of the route map, in order. The last one is the current role.
CHAPTERS = [
    {"id": "y2015", "short": "Manipal", "year": 2015, "line": "edu"},
    {"id": "y2019", "short": "Nineleaps", "year": 2019, "line": "work"},
    {"id": "y2022", "short": "Walmart", "year": 2022, "line": "work"},
    {"id": "y2024", "short": "ASU", "year": 2024, "line": "edu"},
    {"id": "y2026", "short": "Pure Health", "year": 2026, "line": "work"},
]
LINE_NAMES = {"edu": "Education", "work": "Industry"}
FONTS = {"transit": "family=Overpass:wght@400..900"}


def grab(pattern: str, text: str, group: int = 1) -> str:
    m = re.search(pattern, text, S)
    if not m:
        raise ValueError(f"Not found in the source page: {pattern[:60]}")
    return m.group(group)


def read_source() -> dict:
    s = (SRC / "index.html").read_text()
    s = s.replace("btn--red", "btn--primary")
    src = {
        "intros": re.findall(r'<p class="hero__intro[^"]*">(.*?)</p>', s, S),
        "status": grab(r'<p class="hero__status">(.*?)</p>', s),
        "actions": grab(r'(<p class="actions">.*?</p>)', s),
        "img": grab(r'(<img src="images/portrait\.jpg"[^>]*>)', s),
        "description": grab(r'<meta name="description" content="([^"]*)"', s),
        "prizes": grab(r'(<ol class="prizes">.*?</ol>)', s),
        "contact": grab(r'(<section class="contact".*?</section>)', s),
        "f1_ctx": grab(r'<p class="f1__ctx">(.*?)</p>', s),
        "f1_body": grab(r'<div class="f1__body">(.*?)</div>', s).strip(),
    }
    skills = grab(r'(<section class="skills".*?</section>)', s, 1)
    src["skillsets"] = skills[skills.index('<ul class="skillsets">'):skills.rindex("</ul>") + 5]
    chapters = []
    for meta in CHAPTERS:
        li = grab(rf'<li class="chapter[^"]*" id="{meta["id"]}">(.*?)\n        </li>', s)
        body = li[li.index('<div class="chapter__body">') + len('<div class="chapter__body">'):li.rindex("</div>")]
        when = grab(r'<p class="chapter__when">(.*?)</p>', body)
        place_m = re.search(r'<span class="chapter__place">(.*?)</span>', when)
        current = '<p class="chapter__now">' in body
        rest = re.sub(r'\s*<p class="chapter__now">.*?</p>', "", body, count=1, flags=S)
        rest = re.sub(r'\s*<p class="chapter__when">.*?</p>', "", rest, count=1, flags=S)
        rest = re.sub(r"\s*<h2>.*?</h2>", "", rest, count=1, flags=S)
        rest = re.sub(r'\s*<p class="chapter__role">.*?</p>', "", rest, count=1, flags=S)
        chapters.append({
            **meta,
            "dates": re.sub(r"\s*<span.*?</span>", "", when).strip(),
            "place": place_m.group(1) if place_m else "",
            "title": grab(r"<h2>(.*?)</h2>", body),
            "role": grab(r'<p class="chapter__role">(.*?)</p>', body),
            "rest": dedent(rest),
            "current": current,
        })
    src["chapters"] = chapters
    return src


def dedent(block: str) -> str:
    lines = block.strip("\n").split("\n")
    indents = [len(ln) - len(ln.lstrip()) for ln in lines if ln.strip()]
    cut = min(indents) if indents else 0
    return "\n".join(ln[cut:] if ln.strip() else "" for ln in lines).strip()


def indent(block: str, n: int) -> str:
    pad = " " * n
    return "\n".join(pad + ln if ln.strip() else "" for ln in block.split("\n"))


def story(ch: dict) -> str:
    place = f' <span class="story__place">{ch["place"]}</span>' if ch["place"] else ""
    return f"""<p class="story__when">{ch["dates"]}{place}</p>
<h2>{ch["title"]}</h2>
<p class="story__role">{ch["role"]}</p>
<div class="story__rest">
{indent(ch["rest"], 2)}
</div>"""


def project(src: dict) -> str:
    return f"""<section class="band project" id="project" aria-labelledby="project-title">
  <div class="wrap">
    <h2 id="project-title" class="band__title">Personal project</h2>
    <div class="f1" id="f1">
      <div class="f1__head">
        <h3>F1 AI</h3>
        <p class="f1__ctx">{src["f1_ctx"]}</p>
      </div>
      <div class="f1__body">
{indent(dedent(src["f1_body"]), 8)}
      </div>
    </div>
  </div>
</section>"""


def hero(src: dict, extra_class: str = "") -> str:
    intros = "\n".join(f'      <p class="hero__intro">{p}</p>' for p in src["intros"])
    return f"""<section class="hero{extra_class}" id="top" aria-labelledby="hero-title">
  <div class="wrap hero__grid">
    <div class="hero__text">
      <h1 id="hero-title">Aditya<br>Murarka</h1>
{intros}
      <p class="hero__status">{src["status"]}</p>
      {src["actions"].strip()}
    </div>
    <figure class="hero__portrait">
      {src["img"]}
    </figure>
  </div>
</section>"""


def bands(src: dict) -> str:
    return f"""<section class="band" id="awards" aria-labelledby="awards-title">
  <div class="wrap">
    <h2 id="awards-title" class="band__title">Awards</h2>
{indent(dedent(src["prizes"]), 4)}
  </div>
</section>

<section class="band" id="skills" aria-labelledby="skills-title">
  <div class="wrap">
    <h2 id="skills-title" class="band__title">Skills</h2>
{indent(dedent(src["skillsets"]), 4)}
  </div>
</section>

{dedent(src["contact"])}"""


def page(concept: str, src: dict, main: str, scripts: str) -> str:
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aditya Murarka, software engineer</title>
  <meta name="description" content="{src["description"]}">
  <meta name="theme-color" content="#f8f7f3">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Aditya Murarka, software engineer">
  <meta property="og:description" content="{src["description"]}">
  <meta property="og:url" content="{SITE_URL}">
  <meta property="og:image" content="{SITE_URL}images/og-image.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="canonical" href="{SITE_URL}">
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?{FONTS[concept]}&display=swap">
  <link rel="stylesheet" href="css/base.css">
  <link rel="stylesheet" href="css/concept.css">
</head>
<body class="concept-{concept}">
  <a class="skip" href="#main">Skip to content</a>

  <header class="nav">
    <div class="wrap nav__row">
      <a class="nav__name" href="#top">Aditya Murarka</a>
      <nav class="nav__links" aria-label="Sections"><a href="#journey">Experience</a><a href="#project">F1 AI</a><a href="#awards">Awards</a><a href="#skills">Skills</a><a class="nav__cta" href="#contact">Contact</a></nav>
    </div>
  </header>

  <main id="main">
{indent(main, 4)}
  </main>

  <footer class="foot">
    <div class="wrap foot__row">
      <p>© 2026 Aditya Murarka</p>
      <p>San Jose, California</p>
    </div>
  </footer>

{scripts}
  <script data-goatcounter="https://personal-portfolio.goatcounter.com/count"
          async src="https://gc.zgo.at/count.js"></script>
</body>
</html>
"""


# Transit map ---------------------------------------------------------------

def transit(src: dict) -> str:
    items = []
    for ch in src["chapters"]:
        now = '<span class="station__now">Current role</span>' if ch["current"] else ""
        label = "Now" if ch["current"] else ch["year"]
        items.append(f"""<li class="station station--{ch["line"]}{' station--current' if ch["current"] else ''}" id="{ch["id"]}" data-line="{ch["line"]}" data-short="{ch["short"]}" data-year="{label}">
  <div class="station__sign"><p class="station__year">{ch["year"]}</p><p class="station__tags">{now}<span class="station__line">{LINE_NAMES[ch["line"]]}</span></p></div>
  <div class="story">
{indent(story(ch), 4)}
  </div>
</li>""")
    stations = "\n\n".join(items)
    main = f"""{hero(src)}

<section class="journey" id="journey" aria-label="Career, 2015 to now">
  <div class="wrap journey__grid">
    <div class="map" aria-hidden="true">
      <ul class="map__legend">
        <li class="legend legend--edu">Education</li>
        <li class="legend legend--work">Industry</li>
      </ul>
      <div class="map__frame"><svg class="map__svg"></svg></div>
    </div>
    <ol class="stations">
{indent(stations, 6)}
    </ol>
  </div>
</section>

{project(src)}

{bands(src)}"""
    return page("transit", src, main, '  <script src="js/content.js" defer></script>\n  <script src="js/concept.js" defer></script>')


def open_in_new_tab(html: str) -> str:
    """Open external sites and PDFs in a new tab; leave section and mailto links alone."""
    return re.sub(
        r'(<a\b[^>]*\bhref="(?:https?://[^"]*|[^":#]*\.pdf)")',
        r'\1 target="_blank" rel="noopener"',
        html,
    )


def main() -> None:
    src = read_source()
    out = OUT
    for sub in ("css", "js", "images"):
        (out / sub).mkdir(parents=True, exist_ok=True)
    shutil.copy(ROOT / "shared" / "base.css", out / "css" / "base.css")
    shutil.copy(ROOT / "shared" / "content.js", out / "js" / "content.js")
    for f in ("favicon.svg", "Aditya_Murarka_Resume.pdf", "images/portrait.jpg"):
        shutil.copy(SRC / f, out / f)
    (out / "index.html").write_text(open_in_new_tab(transit(src)))
    print("built", out / "index.html")


if __name__ == "__main__":
    main()
