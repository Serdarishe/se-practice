# Serdar Dundar · Personal portfolio

See [PHP setup and InfinityFree deployment](DEPLOY.md) for the seven-page PHP edition, contact form and owner inbox. The instructions below apply to the static preview.

Open `index.html` to read the Russian edition, `kk.html` for Kazakh or `en.html` for English. For normal origin-scoped language switching, run `python -m http.server 8741 --bind 127.0.0.1 --directory site` from the parent `tsis-01` directory. Browse to http://127.0.0.1:8741/.

## Editing

Edit `../design/page.html` for markup and `../design/locales/{ru,kk,en}.json` for text. Run `python tests/build_pages.py` from `tsis-01/` with Python 3.10 or newer. Each language has a static entry point and its own metadata. Native disclosures work with scripting disabled. The script adds local search, current-section tracking and same-tab transfer of expanded course IDs on a language change.

The hero displays Serdar's original photograph in a CSS 3:4 crop. The portfolio pairs the Folva and ProjectHUB screenshots with different visual treatments. The screenshots open in a keyboard-accessible dialog, with direct image links as the fallback. The hero, links and course disclosures respect reduced-motion preferences.

## Testing and release

From `tsis-01/`, run `python tests/check_tsis.py` and `python tests/validate_submission.py`. The browser suite is `node tests/browser.cjs`. It uses an installed Playwright, Chrome via `CHROME_PATH`, and Playwright WebKit. `AXE_PATH` enables a local axe-core 4.10.3 script. It expects the preview on port 8741 and writes evidence under `evidence/local/`.

For the static edition on InfinityFree, upload the three HTML files and their assets to `htdocs/`: `style.css`, `app.js`, `presentation.js`, `theme.js`, `mark.svg`, `glass-optics.svg`, `portrait.webp`, both project previews, both Onest TTF files and `ONEST-LICENSE.txt`. After activation, visit the public HTTPS URL and record the results in the report.

Both editions follow the device theme on the first visit. The sun/moon toggle saves a manual preference on the device. Direct file previews also carry the choice between language pages because browser storage for local files can vary.

Add `.glass-surface` to a navigation bar or panel to use the theme-aware glass treatment. It uses both pseudo-elements and can be positioned by the host layout. Adjust `--glass-radius` for the host shape. Keep an actual backdrop behind the component so it can sample the page. The SVG refraction affects only the top rim where supported, with a CSS-glass fallback and an opaque surface for higher contrast or reduced transparency.

## Sources

Onest is served locally in two weights under the [SIL Open Font License](ONEST-LICENSE.txt).

The Folva screenshot shows a fresh browser build with demo data. The ProjectHUB screenshot shows its onboarding component rendered in isolation, without signing in or accessing a Firebase account.

The profile content comes from Serdar Dundar. The template, illustrations, CSS and scripts were created for this project. System fonts load from the device. The original reference screenshots are not redistributed. GitHub is the sole external destination.
