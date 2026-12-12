# Portfolio development

## Scope

Maintain Serdar Dundar's public KBTU portfolio in Kazakh, Russian and English. Keep fact changes tied to owner-provided information. The PHP release serves public pages from `public/` and isolates configuration and message access in `app/`. See DEPLOY.md and SECURITY.md.

## Commands

Run from the parent `tsis-01/` directory:

```sh
python tests/build_pages.py
python tests/build_php.py
python -m http.server 8741 --bind 127.0.0.1 --directory site
python tests/check_tsis.py
python tests/validate_submission.py
```

## Conventions

Edit one shared template and three UTF-8 dictionaries. Keep explicit course IDs stable. Use native semantic controls, external project CSS and vanilla JavaScript. Keep credentials, raw personal documents and identifying numbers outside the repository. The project owner handles manual Git commits and pushes.

## Acceptance criteria

The 320px and desktop layouts must fit the viewport in every language. A visitor can open all eight course descriptions with a keyboard, search locally and clear an empty result. Locale changes must keep the current section when scripting is available. Test the deployed HTTPS address separately from localhost.
