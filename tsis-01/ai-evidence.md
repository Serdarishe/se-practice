# TSIS 01 · AI evidence

These are actual Codex coordinator-to-agent exchanges from 7 December 2026. The responses below are the agent’s complete returned answers. The prototype code is preserved at `c409a78:tsis-01/site/index.html`. The evaluations are the implementing assistant’s assessments for the owner to review. The checkout moved from `work/repo` to `outputs/se-practice` during CP4.

## Exchange 1

| Field | Value |
| --- | --- |
| Phase | planning |
| Tool and model | Codex delegated agent, GPT-6 (exact variant not displayed) |
| Date | 2026-12-07 |
| Context given | Inherited task, owner’s profile, attached references and files named in the prompt. |

### Prompt

```text
Review the planning constraints in work/starter/tsis-01/README.md and the user's supplied facts. Return four concrete acceptance risks for the portfolio. Keep the full response under 110 words. Do not edit files.
```

### Response

```text
- A language switch can translate the visible text while leaving the title, metadata or control labels behind. Test each language from a deep-linked section and confirm the section stays open.
- The references show phones. Test the desktop composition independently and check long Kazakh course titles at narrow widths.
- The screenshots establish subjects studied and career goals. Present them as coursework and aspirations. A public contact channel still needs owner confirmation.
- Local screenshots cannot establish a successful launch. Capture all five required screenshots on the public HTTPS subdomain and record the separate human usability test.
```

### My evaluation

These risks became tests for translated metadata and long labels. Coursework and aspirations appear separately. Serdar approved the public GitHub contact in a later message.

## Exchange 2

| Field | Value |
| --- | --- |
| Phase | implementation |
| Tool and model | Codex delegated agent, GPT-6 (exact variant not displayed) |
| Date | 2026-12-07 |
| Context given | Inherited task, owner’s profile, attached references and files named in the prompt. |

### Prompt

```text
Implement the first usable prototype in work/repo/tsis-01/site/ using report.md sections 2–4 and the supplied profile. Write a single semantic index.html with a working no-JS Russian profile, names and dates, eight course disclosures, profile and approved GitHub contact, header and hero. Use the stable section IDs overview, studies, profile and contact. Use minimal inline CSS for this initial prototype. I will add the visual design and translations in CP4. Do not commit. Return a brief inventory and cite the file as the complete code output.
```

### Response

```text
The complete prototype is in `site/index.html`. It includes the Russian profile, eight expandable course descriptions, teaching dates, interests, career goals, GitHub contact and privacy text. All sections work without JavaScript. A static check found eight disclosures, no duplicate IDs and no broken internal links.
```

### My evaluation

The unchanged HTML was captured in c409a78. The Russian prototype established the navigation and course disclosures before the final responsive artwork, search and language editions were introduced.

## Exchange 3

| Field | Value |
| --- | --- |
| Phase | testing |
| Tool and model | Codex delegated agent, GPT-6 (exact variant not displayed) |
| Date | 2026-12-07 |
| Context given | Inherited task, owner’s profile, attached references and files named in the prompt. |

### Prompt

```text
Review the actual CP3 file work/repo/tsis-01/site/index.html against AC-01 through AC-06. Give four specific browser test cases for CP4, including a language-switch edge case and a failure mode. Keep the complete response under 100 words. Do not edit files.
```

### Response

```text
1. Open a fresh page at 320 px. Verify Serdar Dundar, КБТУ and 2024–2028 are visible. Tab to Java and press Enter to read its scope. Check for horizontal overflow (AC-01, AC-02, AC-05).
2. Search for `zzzz`, verify the localized empty state, then clear. Expect eight courses (AC-03).
3. Open `#studies`, expand Java, then switch Russian → Kazakh → English. Check the fragment, expanded course, title and search label after each switch (AC-04).
4. Disable JavaScript. Follow the contact link and verify the Russian fallback explains local search and links to `https://github.com/Serdarishe` (AC-06).
```

### My evaluation

Tests T-01 through T-10 implement these checks. The fallback case uses Kazakh to verify generated non-default text and the approved contact in a page served without JavaScript.

## Exchange 4

| Field | Value |
| --- | --- |
| Phase | debugging |
| Tool and model | Codex delegated agent, GPT-6 (exact variant not displayed) |
| Date | 2026-12-07 |
| Context given | Inherited task, owner’s profile, attached references and files named in the prompt. |

### Prompt

```text
Debug locale switching in outputs/se-practice/tsis-01/site/app.js and style.css. At #studies on a long page the user has to scroll up to reach the language controls. Explain how that can change the destination and propose one accessible correction and a regression test. Read only; under 100 words.
```

### Response

```text
`trackSection()` rewrites every language link’s fragment on scroll. Returning to the header from `#studies` can change the destination to `#overview`. Keep the language switcher visible in a sticky header, with enough scroll padding to keep headings and keyboard focus visible beneath it.

Regression test: at 390 px, open `#studies`, expand Java, and use the language switcher without leaving the section. Verify the translated page keeps `#studies`, Java stays expanded, and the heading remains visible below the header.
```

### My evaluation

Scrolling back to the former header reproduced the incorrect overview fragment. The sticky header and the viewport-specific scroll offset were added, then T-07 exercised the actual links.

## Exchange 5

| Field | Value |
| --- | --- |
| Phase | refactoring |
| Tool and model | Codex delegated agent, GPT-6 (exact variant not displayed) |
| Date | 2026-12-07 |
| Context given | Inherited task, owner’s profile, attached references and files named in the prompt. |

### Prompt

```text
Inspect outputs/se-practice/tsis-01/tests/build_pages.py and design/locales/*.json. Find one concrete duplicated translation or fragile data assumption to refactor. Include one low-cost verification after the change. Read only, under 75 words.
```

### Response

```text
`build_pages.py` filters `values` to strings, while each dictionary stores `courses` as a list. The `values["courses"]` heading branch is therefore unreachable, and all three heading translations live in Python. Add a `courses_heading` string to each dictionary and remove the fallback. Regenerate the pages and check that each `#studies` heading matches its dictionary.
```

### My evaluation

The generated heading now comes from the same locale dictionary as the surrounding controls. T-06 loads and compares the final heading to the expected value in every language.

## Exchange 6

| Field | Value |
| --- | --- |
| Phase | review |
| Tool and model | Codex delegated agent, GPT-6 (exact variant not displayed) |
| Date | 2026-12-07 |
| Context given | Inherited task, owner’s profile, attached references and files named in the prompt. |

### Prompt

```text
Review the current outputs/se-practice/tsis-01 website against sections 2–4, security, accessibility and maintainability. Inspect generated HTML, CSS, interactions and build script. Give a prioritized list of at most five specific findings or suggestions, identifying evidence or how to verify each. Include any improvement that is optional or has a trade-off. Read only and keep the full response under 160 words.
```

### Response

```text
1. At the bottom of the page, `#contact` may never reach `trackSection()`’s 180 px marker. Switch languages from the footer at 1440×900 and check the destination. Handle the bottom-of-page case explicitly.
2. The sticky header can cover focused controls during reverse keyboard navigation. Tab past the course list, then Shift+Tab through it at 390 px. Set scroll padding on the root if focus disappears behind the header.
3. `build_pages.py` assigns course IDs by list position. Reordering one translation silently associates the wrong course with an expanded disclosure. Key translations by stable course ID and verify matching ID sets.
4. Search currently uses string comparisons and `textContent`. Verify that typing literal angle brackets gives a normal empty state and sends no network requests.
5. Optional: a restrictive Content Security Policy could prevent future external scripts or connections. Its maintenance cost is updating the policy when legitimate integrations change.
```

### My evaluation

The footer case and course ID validation were addressed in code. The search case ran against a quiescent page to exclude favicon traffic; the evidence now measures only the search interaction.

## Exchange 7

| Field | Value |
| --- | --- |
| Phase | review |
| Tool and model | Codex delegated agent, GPT-6 (exact variant not displayed) |
| Date | 2026-12-07 |
| Context given | Inherited task, owner’s profile, attached references and files named in the prompt. |

### Prompt

```text
Recheck the current site against requirements FR-02 and FR-07, security, accessibility and maintainability after the course-ID, sticky-header and locale-link changes. Read outputs/se-practice/tsis-01/site/app.js, site/style.css and tests/build_pages.py. State one residual limitation for the report. Do not edit files. Stay under 80 words.
```

### Response

```text
Source review confirms the generator enforces the same eight course IDs per language and escapes translated text. Search stays in the browser. The sticky header, scroll padding, visible focus and reduced-motion rule support keyboard navigation. Locale links track the current section, including the footer. One limitation remains: with JavaScript disabled, visitors can read all three pages and expand courses, but switching languages returns them to the top.
```

### My evaluation

The no-script navigation limitation is disclosed in the report. T-10 directly checks the fallback and T-07 and T-15 separately exercise the normal scripted language-switching experience.
