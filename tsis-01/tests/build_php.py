"""Prepare PHP dictionaries and copy the static portfolio assets into the public directory."""
import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "design" / "locales"
SITE = ROOT / "site"
LANGUAGES = ("kk", "ru", "en")

def build():
    interface = json.loads((SOURCE / "website.json").read_text(encoding="utf-8"))
    assert set(interface) == set(LANGUAGES)
    assert all(set(interface[code]) == set(interface["en"]) for code in LANGUAGES)
    dictionaries = {}
    for language in LANGUAGES:
        profile = json.loads((SOURCE / (language + ".json")).read_text(encoding="utf-8"))
        dictionaries[language] = {**profile, **interface[language]}
    baseline = dictionaries["en"]
    for language, dictionary in dictionaries.items():
        assert set(dictionary) == set(baseline), f"Missing or extra keys in {language}"
        assert set(dictionary["courses"]) == set(baseline["courses"]), f"Course IDs differ in {language}"

    destination = SITE / "app" / "lang"
    destination.mkdir(exist_ok=True)
    for language, dictionary in dictionaries.items():
        payload = json.dumps(dictionary, ensure_ascii=False, indent=2)
        content = "<?php\nreturn json_decode(<<<'TRANSLATIONS'\n" + payload + "\nTRANSLATIONS\n, true, flags: JSON_THROW_ON_ERROR);\n"
        (destination / (language + ".php")).write_text(content, encoding="utf-8")

    assets = SITE / "public" / "assets"
    assets.mkdir(exist_ok=True)
    for filename in (
        "portrait.webp", "folva-preview.webp", "projecthub-preview.webp", "style.css",
        "mark.svg", "glass-optics.svg", "portfolio.js", "portfolio.css", "presentation.js", "theme.js",
        "onest-regular.ttf", "onest-bold.ttf", "ONEST-LICENSE.txt",
    ):
        shutil.copyfile(SITE / filename, assets / filename)

if __name__ == "__main__":
    build()
