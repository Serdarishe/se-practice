"""Regenerate the deployable UTF-8 pages from the common template and dictionaries."""
import json
from html import escape
from pathlib import Path
from string import Template

ROOT = Path(__file__).resolve().parents[1]
DESIGN = ROOT / "design"
FILES = {"ru": "index.html", "kk": "kk.html", "en": "en.html"}
NAMES = {"ru": "Русский", "kk": "Қазақша", "en": "English"}
COURSE_IDS = ("java", "django", "os", "architecture", "physics", "equations", "electrical", "ai")
PATHS = {
    "book": "M3 4h6a4 4 0 0 1 3 1.5A4 4 0 0 1 15 4h6v15h-6a4 4 0 0 0-3 1.5A4 4 0 0 0 9 19H3z M12 5.5v15",
    "uni": "m2 9 10-6 10 6-10 6z M5 11v6q7 6 14 0v-6 M22 9v7",
    "pin": "M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0z M14.5 10a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0",
    "cal": "M4 6h16v15H4z M4 10h16 M8 3v5 M16 3v5",
    "search": "M17 10a7 7 0 1 1-14 0a7 7 0 0 1 14 0 M15 15l6 6",
    "job": "M3 7h18v13H3z M8 7V4h8v3 M3 12q9 4 18 0 M11 14h2",
    "globe": "M22 12a10 10 0 1 1-20 0a10 10 0 0 1 20 0 M2 12h20 M12 2q-9 10 0 20q9-10 0-20",
    "fish": "M3 12q8-12 15-3l4-3v12l-4-3Q11 24 3 12z M8 11h.1",
}
def icon(path):
    return f'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="{path}"/></svg>'

def build():
    template = Template((DESIGN / "page.html").read_text(encoding="utf-8"))
    for code, filename in FILES.items():
        content = json.loads((DESIGN / "locales" / f"{code}.json").read_text(encoding="utf-8"))
        values = {k: escape(v) for k, v in content.items() if isinstance(v, str)}
        values.update({f"{k}_svg": icon(v) for k, v in PATHS.items()})
        values["code"] = code
        links = []
        for locale in ("kk", "ru", "en"):
            current = ' aria-current="page"' if locale == code else ""
            links.append(f'<a href="{FILES[locale]}" hreflang="{locale}" lang="{locale}" aria-label="{NAMES[locale]}"{current}>{locale.upper()}</a>')
        values["locale_links"] = "".join(links)
        values["spoken_chips"] = "".join(f"<li>{escape(text)}</li>" for text in content["spoken"])
        rows = []
        if set(COURSE_IDS) != set(content["courses"]):
            raise ValueError(f"Unexpected course IDs for {code}")
        for course_id in COURSE_IDS:
            course = content["courses"][course_id]
            term = f'<span class="term">{values["term"]}</span>' if course_id == "ai" else ""
            rows.append(f'<details id="course-{course_id}"><summary><span>{escape(course["name"])}</span><span aria-hidden="true" class="expand"></span></summary><p>{escape(course["description"])} {term}</p></details>')
        values["course_rows"] = "\n".join(rows)
        (ROOT / "site" / filename).write_text(template.substitute(values), encoding="utf-8")

if __name__ == "__main__":
    build()
