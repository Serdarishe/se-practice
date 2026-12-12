# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Serdar Dundar
**Group:** Monday, 16:00–19:00
**Date:** 2026-12-07

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| Setting | Choice |
| --- | --- |
| Vibe-coding platform and plan | Codex desktop on a paid plan, as confirmed by the owner. |
| Assistant | Codex |
| Exact model | GPT-6 (exact variant not displayed) |
| Stack | PHP 8, PDO and MySQL or MariaDB, plus CSS and vanilla JavaScript. A static edition supports direct file preview. |
| Languages | Kazakh kk, Russian ru and English en |
| Hosting | Free InfinityFree subdomain `serdar-dundar.great-site.net`. The owner opened the Russian homepage of the initial upload in Chrome. The final release still needs verification. |

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| Topic | Baseline |
| --- | --- |
| Target audience | Classmates, instructors and collaborators interested in Serdar’s studies and projects. |
| User goals | Identify the author, inspect coursework, distinguish experience from goals and reach the public profile. |
| Scope | One responsive portfolio with three languages, searchable coursework, profile and interests. |
| Constraints | Free hosting, HTTPS, only owner-supplied facts, no third-party photos or tracking. |
| Risks | Translations may alter a course title. Narrow widths may clip text. Hosting requires account activation. |
| Exclusions | Grades, certificates, home address, private contacts, school history and achievements without a source. |

### 2.2 Requirements

| ID | Functional requirement |
| --- | --- |
| FR-01 | Identify Serdar, KBTU, degree, Almaty and study period. |
| FR-02 | Present eight course topics with descriptions. |
| FR-03 | Search course titles and descriptions, clear a query and show a localized empty state. |
| FR-04 | Open a course description with a native disclosure. |
| FR-05 | Show English teaching role and dates, four languages and personal interests. |
| FR-06 | Describe mobile and AI tools as future goals. |
| FR-07 | Switch kk/ru/en while keeping the current section. Translate metadata and controls. |
| FR-08 | Link to the approved public GitHub profile and explain visitor privacy. |

| ID | Quality | Measurable requirement |
| --- | --- | --- |
| NFR-01 | responsiveness | No horizontal overflow at 320, 390, 768 and 1440 CSS pixels. |
| NFR-02 | usability | From the top reach the coursework and profile sections with one navigation action. |
| NFR-03 | accessibility | Keyboard-operable course disclosures and search; motion respects reduced-motion preference. |
| NFR-04 | privacy | Zero analytics, external embeds or submitted queries. |
| NFR-05 | security | User input stays in text/search operations; verify HTTPS on the deployed page. |
| NFR-06 | performance | Initial first-party assets smaller than 500 KB. |
| NFR-07 | maintainability | A single presentation shared across all three dictionaries. |

### 2.3 User stories and acceptance criteria

| ID | User story |
| --- | --- |
| US-01 | As a classmate I want the degree and university to identify Serdar. |
| US-02 | As a recruiter I want to inspect a course to understand its scope. |
| US-03 | As a visitor I want to search coursework to find a subject quickly. |
| US-04 | As a multilingual visitor I want to change language without losing my section. |
| US-05 | As a phone user I want to read the same portfolio at a narrow width. |
| US-06 | As a collaborator I want a safe public contact and an explanation of data use. |

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | a fresh visit | I open the homepage | I see Serdar Dundar, KBTU and the study period |
| AC-02 | US-02 | the coursework list | I open Java | I can read its scope |
| AC-03 | US-03 | a search with no matches | I clear the query | all eight subjects return |
| AC-04 | US-04 | the coursework section | I choose another language | the section stays current and title and controls change |
| AC-05 | US-05 | a phone-width viewport | I read the portfolio | all sections fit without sideways scrolling |
| AC-06 | US-06 | the profile section | I inspect the contact and privacy copy | I find the approved GitHub URL and an explanation of local search |

### 2.4 Backlog

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Profile and structure | US-01, US-06 | must | 1 | Implemented locally |
| Course explorer and visual composition | US-02, US-03, US-05 | must | 1 | Implemented locally |
| Language and interaction review | US-04, NFR-03 | must | 2 | Implemented locally |
| Public launch verification | NFR-05 | must | 2 | Requires hosting |

### 2.5 Checkpoints

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-07 | 8480ed7 | Public GitHub contact confirmed | Recorded baseline, backlog, stories and privacy decisions. Local history only. |
| CP2 Design | 2026-12-07 | 7e07324 | — | Added desktop/mobile wireframes and editable sequence/component sources. |
| CP3 Prototype | 2026-12-07 | c409a78, 401f406 | — | Preserved original HTML, then recorded its prompt and risks. |
| CP4 Quality | 2026-12-10 | 537e821 | Owner committed manually in VS Code. | Added three editions, artwork, search, tests and review evidence. A friend tested the hosted site. Owner translation review is pending. |
| CP5 Launch | 2026-12-10 | a7ea0be | — | Published the site on the free subdomain, configured the contact form, captured the desktop, phone and language screenshots and pushed the release tag. |

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Name, education and dates | yes | yes | yes | Serdar Dundar, supplied profile and programme confirmation | The portfolio uses Computer Technology and Software, the English name in the [KBTU programme list](https://kbtu.edu.kz/images/price_2025_2026_kbtu_2.pdf). |
| Eight course descriptions | yes | yes | yes | Serdar Dundar, supplied profile and chat | Owner provided for this portfolio. |
| Teaching experience and languages | yes | yes | yes | Serdar Dundar, supplied profile and chat | Owner provided for this portfolio. |
| Hobbies and career direction | yes | yes | yes | Serdar Dundar, supplied profile and chat | Owner provided for this portfolio. |
| Contact profile | yes | yes | yes | Serdar Dundar, supplied profile and chat | Owner provided for this portfolio. |
| Portrait | n/a | n/a | n/a | Original photo supplied by Serdar Dundar | Supplied for this portfolio. The site uses a 3:4 crop. |
| Monogram and icons | n/a | n/a | n/a | Original artwork for this site | Project-generated. |

### 3.2 Personal details

| Detail | Decision | Why |
| --- | --- | --- |
| Name, degree, city of university and dates | public | Identify the author's educational setting. |
| Coursework and teaching period | public | Explain experience without grades or employer identities. |
| Languages, music, games, aquarium fish and vehicles | public | Owner supplied these personal interests. |
| GitHub profile | public | Serdar approved this contact in chat. |
| Folva, ProjectHUB and participation in three hackathons | public | Serdar supplied the names and count. The local project source confirms the descriptions and technology choices. Folva commits f2c5134 and 3907f6b record the work on the spending indicator. |
| School, awards, individual contribution to ProjectHUB and hackathon outcomes | omitted | Details awaiting confirmation. |
| Student ID, grades, phone, address, credentials and documents | omitted | Unnecessary for a public portfolio. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong | Mitigation |
| --- | --- | --- |
| Oversharing | Typed contact details could spread. | Publish the approved GitHub profile only. |
| Copyright | Reference art could be copied. | Draw a new mathematical landscape; use references only for colour and surface treatment. |
| False claims | Subjects could be marketed as delivered projects. | Use course headings and clear future tense for goals. |
| Bias in generated text | Language lists could imply proficiency or nationality. | List supplied language names without ranks or national flags. |
| Account security | Deployment could expose credentials. | Host only static public assets; keep credentials out of source and screenshots. |

### 3.4 Contact method

Serdar approved https://github.com/Serdarishe for both editions. The static preview uses GitHub as its contact method. In the PHP edition, the form saves the visitor’s name, email address, message and submission time in MySQL. Only the signed-in site owner can read or delete those messages through the private inbox. The privacy page explains what the form stores and how to request deletion.

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Portfolio — index.html (ru), kk.html, en.html
├── #overview   Name, degree, university city and study period
├── #studies    Filterable list of eight expandable subjects
├── #projects   Folva, ProjectHUB and hackathon participation
├── #profile    Teaching experience, languages, technical interests and future plans
│   └── Beyond coursework: music and interests
└── #contact    GitHub and visitor privacy
```

| Wireframe | File in design/ |
| --- | --- |
| Desktop | wireframe-desktop.puml |
| Mobile | wireframe-mobile.puml |

### 4.2 Diagrams

| Diagram | Kind | Editable source | Rendered diagram |
| --- | --- | --- | --- |
| Behaviour | Sequence, CP2 language switching | [sequence.mmd](design/sequence.mmd) | [View SVG](design/sequence.svg) |
| Structure | Component, CP2 prototype | [components.puml](design/components.puml) | [View SVG](design/components.svg) |
| Hosted contact form and inbox | Sequence | [contact-sequence.mmd](site/docs/contact-sequence.mmd) | [View SVG](site/docs/contact-sequence.svg) |
| Hosted PHP architecture | Structure | [php-components.mmd](site/docs/php-components.mmd) | [View SVG](site/docs/php-components.svg) |

### 4.3 Architecture

| Area | Released local design |
| --- | --- |
| Page or component structure | One template generates ru, kk and en HTML. CSS and JavaScript are shared. Header, hero, facts, course explorer, profile and footer have identical section anchors. |
| Navigation | Native section links and a sticky language switch. Keyboard users can skip the header; the first hero button jumps to coursework. |
| Language switching | Translated static files carry their own lang, title and description. The controller attaches the section fragment to locale links. It transfers only expanded course IDs to the next same-tab page. |
| Storage | Session storage is best-effort and transient. Search strings stay in the input. No cookies, visitor accounts, server-side storage or analytics in the site source. |

CP4 introduced generated pages so that every edition stays readable without scripts. The owner later removed the mountain grid from the hero. The hero now shows a portrait supplied by Serdar alongside the introduction. The earlier illustration is in `design/terrain.webp`.

### 4.4 Design decisions

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Generate three pages from one template | Client-only translations | Adds a build step for editors. Every locale has accessible body text and metadata in its HTML response. |
| 2 | Use a CSS gradient in the hero | Keep the earlier mountain illustration | The first screen loads without a background image and puts more emphasis on the introduction. |
| 3 | Use the approved GitHub profile | Run a contact inbox | The visitor leaves the site; no private message data is collected by the portfolio. |

### 4.5 Reused components

| Component | Where used | Licence |
| --- | --- | --- |
| Onest and system fallback | All text | Onest regular and bold are served locally under the SIL Open Font License, included in `site/ONEST-LICENSE.txt`. |
| Original interface artwork and CSS | Monogram, panels and controls | Created for this project. No third-party template or icon package bundled. |

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** c409a78

The exact initial generation prompt supplied to the implementation agent after requirements and design were committed:

```text
Implement the first usable prototype in work/repo/tsis-01/site/ using report.md sections 2–4 and the supplied profile. Write a single semantic index.html with a working no-JS Russian profile, names and dates, eight course disclosures, profile and approved GitHub contact, header and hero. Use the stable section IDs overview, studies, profile and contact. Use minimal inline CSS for this initial prototype. I will add the visual design and translations in CP4. Do not commit. Return a brief inventory and cite the file as the complete code output.
```

Risks at CP3 included missing locale selection and course search, untested narrow widths, and a still-unprovisioned public address.

### 5.2 Clean-up of the generated code

| Looked for | What was found and changed |
| --- | --- |
| Unused code | Removed an unreachable heading fallback after moving the heading into the dictionaries. |
| Placeholder text | Checked generated text against the source course list. Each of the eight native disclosures has a real description. |
| Fabricated claims | Reconciled teaching dates and course descriptions with the supplied profile. The portfolio names Folva and ProjectHUB and records participation in three hackathons. Roles, technologies, results and language proficiency levels await confirmation. |
| Exposed secrets | Only the public GitHub profile appears in the page. The course checker separately scans site files. |
| Unnecessary packages | The hosted files use no packages or CDN. Rendering the artwork and automated QA are local development tasks. |

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Home | navigation | Басты бет | Главная | Overview |
| Studies | navigation | Пәндер | Учёба | Coursework |
| Hero action | button | Пәндерді көру | Посмотреть предметы | Explore coursework |
| Search | content | Пәнді іздеу | Найти предмет | Find a subject |
| Clear | button | Іздеуді тазарту | Очистить поиск | Clear search |
| No matches | validation | Пән табылмады. Басқа сөзді енгізіп көріңіз. | Предметы не найдены. Попробуй другое слово. | No subjects found. Try a different word. |
| Title suffix | metadata | Жеке портфолио | Личное портфолио | Personal portfolio |
| Contact | content | Байланыс | Контакт | Contact |
| Languages | content | Сөйлейтін тілдерім | Языки общения | Languages I speak |

### 6.2 Review and encoding

| Area | Evidence |
| --- | --- |
| How I reviewed the translations | Assistant drafted and compared copies with source facts and checked dictionary-to-page parity. Student language review is pending. |
| How the switch keeps the visitor on the same page | It carries the current section as a fragment to the matching static locale and restores course IDs from session storage. T-07 and T-15 cover this. |
| lang attribute per language | ru, kk and en are set by the page generator. |
| UTF-8 and Kazakh letters checked on the deployed site | Local UTF-8 text was verified in Chrome and WebKit. Hosted font rendering awaits the public URL. |

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01 | T-01 | PASS |
| AC-02 | FR-02, FR-04, NFR-03 | T-02, T-10 | PASS |
| AC-03 | FR-03, NFR-05 | T-03, T-04, T-13 | PASS |
| AC-04 | FR-07, NFR-07 | T-06, T-07, T-15 | PASS |
| AC-05 | NFR-01, NFR-02 | T-08 | PASS |
| AC-06 | FR-08, NFR-04 | T-05, T-10, T-13 | PASS |

### 7.2 Executed tests

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Open the Russian homepage | Name, university and study dates appear | Verified H1, university and 2024–2028. | PASS | Chrome |
| T-02 | navigation | Activate coursework then expand Java with Enter | URL targets studies and shows Java scope | Course anchor reached; Enter opened the Java scope. | PASS | Chrome |
| T-03 | forms | Enter PYTHON | Django is the only match | One Django result matched a term in its description. | PASS | Chrome |
| T-04 | error handling | Enter zzzz and clear the input | Empty feedback, eight restored and focus kept | Empty message displayed; clear restored eight rows and input focus. | PASS | Chrome |
| T-05 | links | Resolve every fragment and inspect contact in each locale | All targets exist, approved URL is exact | All internal anchor IDs resolve and the approved GitHub destination matches in three pages. | PASS | Chrome |
| T-06 | language switching | Compare DOM to locale sources | Matching metadata, labels, titles and messages | Metadata, course names, headings, search and empty messages match three UTF-8 dictionaries. | PASS | Chrome |
| T-07 | language switching | Expand Java and switch RU → KK → EN at 390px | Same section and disclosure, heading visible | RU → KK → EN retained #studies, expanded Java and visible heading. | PASS | Chrome 390px |
| T-08 | responsive layout | Inspect each language at four widths | No horizontal overflow, correct column count | All 12 viewport/locale combinations fit; one/two-column layouts confirmed. | PASS | Chrome |
| T-09 | accessibility | Use first Tab, Enter and reduced motion | Visible skip action, animation disabled | First Tab reached the skip link; Enter navigated; reduced-motion disabled hero animation. | PASS | Chrome |
| T-10 | error handling | Turn off scripts and use Kazakh page | Content, disclosures and external contact still work | Kazakh content, native Java disclosure, languages and contact available with JS off. | PASS | Chrome, JS disabled |
| T-11 | links | Fetch initial assets over local HTTP | All succeed, under 500 KB total | Five assets returned 200. Total 291300 bytes. | PASS | Chrome request client |
| T-12 | browser compatibility | Search and change language in WebKit | Django result and English page | WebKit 26.5 filtered Kazakh coursework and navigated to English. | PASS | WebKit |
| T-13 | forms | Search for literal angle brackets | No requests, errors or markup injection | Search produced zero requests or runtime exceptions. Input remained plain text. | PASS | Chrome |
| T-14 | accessibility | Run axe WCAG 2/2.1 A/AA tags on three pages | Zero reported violations | All three locales returned zero WCAG A/AA violations in the automated scan. | PASS | axe-core 4.10.3 / Chrome |
| T-15 | navigation | Scroll to bottom and switch language | Contact fragment retained | Locale switch at the bottom of the page retained the contact section. | PASS | Chrome 1440px |
| T-16 | deployed-site | Open the assigned InfinityFree URL over HTTPS | The live portfolio loads with a trusted HTTPS certificate | The owner’s browser displayed InfinityFree’s DNS Resolution Error after upload. A later request from the audit environment also could not resolve the hostname. | FAIL | Owner’s Chrome on Windows, then curl on 2026-12-10 |
| T-17 | deployed-site | Open the updated Russian homepage on InfinityFree | The public page shows the revised Folva introduction, portrait and new theme icon | The owner’s screenshot shows all three on `serdar-dundar.great-site.net/ru/`. | PASS | Owner’s Chrome on Windows, 2026-12-10 |
| T-18 | deployed-site | Request `/app/config.example.php` on InfinityFree | A visitor cannot reach the configuration template | The owner’s browser was redirected to InfinityFree’s 403 Forbidden page. | PASS | Owner’s Chrome on Windows, 2026-12-10 |
| T-19 | forms, deployed-site | Submit a test contact message and sign in to the owner inbox | The inbox displays the message written through the public form | The owner’s screenshot shows the test message in the Russian inbox on InfinityFree after sign-in. Deletion and logged-out access were not observed in this run. | PASS | Owner’s Chrome on Windows, 2026-12-10 (Almaty) |
| T-20 | language switching, deployed-site | Open the public English and Kazakh homepage routes | Both show localized navigation and introductory copy | Owner screenshots show the correct active language, navigation and introductory text at `/en/` and `/kk/`. See evidence/lang-en.png and evidence/lang-kk.png. T-17 covers the Russian homepage. | PASS | Owner’s Chrome on Windows |
| T-21 | responsive layout, deployed-site | Open the public Russian homepage on the owner’s phone | Header, introduction and portrait look centered within the mobile viewport | The page fit the phone, but the angled portrait and offset shadow looked skewed. Retested in T-22. | FAIL | Owner’s iPhone on mobile data |
| T-22 | responsive layout, deployed-site | Reload the Russian homepage on the phone after uploading the mobile layout and versioned CSS | The closed header fits one row, the menu icon is visible and the portrait is upright | The owner’s screenshot shows all three on the public mobile homepage. See evidence/launch-mobile.png. | PASS | Owner’s iPhone on mobile data, 2026-12-10 (Almaty) |
| T-23 | navigation, language switching, deployed-site | Follow the menu and footer destinations in all three languages and switch from Russian Projects to English | All 21 pages render with the correct language, a heading, UTF-8 and a language switch that preserves the page | Seven pages per language showed the expected heading, lang and UTF-8. Switching from Russian Projects opened English Projects. | PASS | In-app browser over HTTPS |
| T-24 | links, deployed-site | Inspect live styles, fonts and images, toggle the theme and open and close the Folva preview | The assets render, the theme changes and the preview dialog opens and closes | Both stylesheets and Onest weights loaded. All three main images decoded. Theme switching and the Folva dialog worked. | PASS | In-app browser over HTTPS |
| T-25 | forms, deployed-site | Try an empty contact submission in each language and open the inbox without signing in | Required fields block submission and the inbox redirects to login | In kk, ru and en all three required fields were invalid and focus moved to Name. The public inbox URL redirected to owner login. | PASS | Fresh in-app browser session over HTTPS |
| T-26 | forms, deployed-site | Delete the disposable contact message from the owner inbox | The test message disappears from the inbox | The owner confirmed the test message was deleted. | PASS | Owner’s browser on InfinityFree |
| T-27 | forms, deployed-site | Sign out and reopen the owner inbox URL | The browser returns to the sign-in page | The owner confirmed that logout worked and the inbox required sign-in again. | PASS | Owner’s browser on InfinityFree |

T-01 through T-15 cover the static preview. The PHP edition was also checked locally on PHP 8.4.28 and MariaDB 11.4.10. The HTTP tests passed on all 21 localized pages and three localized 404s. They verified root language negotiation, form validation and preserved input, CSRF, network rate limits, owner login and session rotation, message output escaping, deletion, logout and rejection of unauthenticated inbox access. Chrome verified twelve viewport and language combinations, the keyboard menu, theme persistence, language-switch routes and coursework search. T-16 records the separate public HTTPS attempt.

### 7.3 Automated checks

| Tool | What it checked | Result |
| --- | --- | --- |
| Playwright | Real browser interactions, static files and four viewport widths | 15 local checks passed. See evidence/local/browser-results.json. |
| axe-core 4.10.3 | WCAG 2 and 2.1 A/AA automated checks | Zero violations for each language. Each scan reported 26 passed rules and two rules requiring manual inspection, including contrast. |
| Course checker and validator | Repository structure and declared facts | See section 9.3 and submission.yml for the current working-tree results. |

```text
PASS T-08 All 12 viewport/locale combinations fit; one/two-column layouts confirmed.
PASS T-15 Locale switch at the bottom of the page retained the contact section.
```

Earlier runs exposed an overflow on the Kazakh interests card at 320px. Allowing the flex child to shrink and wrapping its heading corrected it. The first network-count test included the favicon. Waiting for network idle isolates traffic caused by typing. Edge and Firefox could not launch in the local Windows sandbox, so the independent second-engine run used WebKit.

### 7.4 Manual user test

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| A friend | The test brief asked them to open the mobile menu, go to About, find the Django course, switch languages and open Contact on the hosted site. | Serdar reported that everything worked and the friend had no difficulties. | No changes were needed based on this feedback. |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Verified in browser | T-16 records an earlier failed request. T-23 through T-25 ran over HTTPS without a browser certificate warning. |
| Input validation | Local text filter | Course search uses string comparison. T-13 verified a literal angle bracket query and zero requests. |
| Secret handling | Hosted directory protection checked | The PHP app uses an ignored config file. The direct request to the example file reached InfinityFree’s forbidden page in T-18. Keep the real configuration on the host. |
| Authentication | Owner-only inbox | T-19 verified successful sign-in and message retrieval on InfinityFree. A local HTTP run verified session rotation, logout and denial of unauthenticated access. |
| Graceful failure | Tested | T-04 covers a zero-match search. T-10 covers JS disabled. The hero text is rendered directly in HTML. |
| Backup of source files | Working checkout | CP1–CP3 are in local Git history. The owner controls the CP4 commit and remote backup. |

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

| Context | How it was given |
| --- | --- |
| Requirements | Reviewed the archive and the handout against eight FR and seven NFR before writing HTML. |
| Repository map | The agent saw the starter and the implementation checkout. The checkout was later moved to the user's VS Code folder. |
| Constraints | Supplied profile, reference style, responsive desktop and phone layouts, privacy boundaries, free hosting and owner-confirmed GitHub. |
| Relevant files | Initial generation used report sections 2–4. Follow-up reviews named the renderer, dictionaries, CSS, HTML and JS. |

### 8.2 The agentic review

The two review responses and supporting implementation exchanges are recorded in `ai-evidence.md`. Final verification prompt:

```text
Recheck the current site against requirements FR-02 and FR-07, security, accessibility and maintainability after the course-ID, sticky-header and locale-link changes. Read outputs/se-practice/tsis-01/site/app.js, site/style.css and tests/build_pages.py. State one residual limitation for the report. Do not edit files. Stay under 80 words.
```

### 8.3 Suggestions and decisions

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Keep language controls reachable at the current section. | accepted | Returning to a non-sticky header changed the destination. | T-07, site/style.css |
| 2 | Move the translated course heading into its dictionary. | accepted | The default was unreachable and split the text sources. | T-06, tests/build_pages.py |
| 3 | Use stable course IDs across language files. | accepted | Reordering one language must not attach the wrong disclosure state. | COURSE_IDS validation; T-07 |
| 4 | Verify that typing triggers no network requests. | corrected | An immediate request counter included the initial favicon. Wait for the document to settle before measuring search. | T-13 |
| 5 | Add a restrictive CSP at this stage. | rejected | The site loads its own `app.js`. Search filters the course list locally, and none of the pages load third-party scripts. Check the headers and any scripts added by InfinityFree before setting the release policy. | site/index.html, site/app.js; T-11 and T-13 |
| 6 | Handle the footer separately when tracking the section. | accepted | At the bottom the footer can remain below the visual marker. | T-15 |

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| Field | Value |
| --- | --- |
| Public URL (https://…) | https://serdar-dundar.great-site.net/ |
| Final commit | a7ea0be7c166ba20550481d1230b86697fbb6ce3 |
| Release tag | tsis-01-release |
| Launch date | 2026-12-10 |
| Pull request | https://github.com/Serdarishe/se-practice/pull/19 |
| Hosting limitations | The owner created the free subdomain, uploaded the PHP archive and imported all three MySQL tables. An earlier audit request could not resolve the domain. The owner’s browser and the in-app browser later loaded the revised site. The directory protection and hosted contact-form checks passed. |
| Known limitations | With scripts disabled, switching locale opens the equivalent page at the top. Safari on an actual iPhone has not been tested. |

### 9.2 Checks on the deployed site

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | T-17 and T-20 show the three homepages. T-23 checked lang, UTF-8 and language controls on all 21 hosted pages. |
| Every navigation path | PASS | T-23 loaded the six menu destinations and the privacy footer destination in each language. Switching languages on Projects kept the visitor on that page. |
| Every asset (images, fonts, styles) | PASS | T-24 confirmed the portrait, both project images, both Onest weights and both versioned stylesheets. The theme switch and preview dialog exercised the hosted scripts. |
| Every form | PASS | T-19 verified contact submission and owner sign-in. T-25 checked required fields in all three languages and guest access denial. T-26 and T-27 verified deletion and logout on the host. |
| Mobile layout | PASS | T-22 confirmed the corrected closed header and portrait on the hosted Russian homepage. Local Chrome and WebKit checks covered all three languages at 320, 375, 393 and 1440 px, including menu opening and focus return on Escape. The phone screenshot does not show the open menu. |

### 9.3 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| L1 | The owner confirmed using a paid Codex plan. This does not meet the course requirement to use free AI access. InfinityFree hosting was free. |

The tag `tsis-01-release` identifies the release commit. The follow-up documentation records the release hash and the checker results.

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

В самом начале я просто хотел сделать нормальный сайт-портфолио, который можно было бы использовать не только для сдачи задания, но и в будущем. В первой версии у меня уже были основные разделы, информация обо мне, мои навыки и проекты. Но когда я посмотрел на результат, мне не особо понравилось, как всё выглядело. Сайт был слишком обычным, и в нём не хватало чего-то личного. Поэтому я решил ещё поработать над ним, чтобы это было действительно моё портфолио, а не просто сайт, сделанный ради оценки.

По ходу работы я несколько раз менял дизайн, потому что некоторые вещи в процессе выглядели не так, как я изначально представлял. Где-то менял цвета, где-то расположение элементов, а какие-то детали вообще убирал. Также решил добавить реальные скриншоты своих проектов Folva и ProjectHUB. Мне кажется, так намного лучше, потому что человек может сразу увидеть, над чем я работал. В описании Folva я отдельно написал про свой вклад в проект, чтобы было понятно, чем именно я занимался. Ещё решил сделать сайт на трёх языках: русском, казахском и английском. Это заняло дополнительное время, но я думаю, что для портфолио это полезная вещь.

После того как я загрузил сайт, я решил открыть его со своего телефона. Там я заметил небольшую проблему с кнопкой меню. Сама кнопка была на месте, но значка внутри неё не было видно. Сначала было непонятно, почему так происходит, ведь стили уже были обновлены. Как оказалось, браузер всё ещё использовал старый CSS-файл, который сохранился в кеше. Чтобы исправить это, Codex добавил версию в адрес CSS-файла, благодаря чему браузер загрузил новые стили. Потом я снова открыл сайт на том же телефоне и сделал скриншот, чтобы убедиться, что проблема действительно исчезла. В итоге значок начал нормально отображаться. Хорошо, что я решил проверить сайт с телефона, иначе мог бы вообще не заметить эту ошибку.

Также после публикации я проверил контактную форму. Просто написал «Тест TSIS», отправил сообщение и проверил входящие в админке сайта. Сообщение там появилось, значит, форма действительно работает. Ещё я скинул ссылку на сайт другу и попросил его посмотреть, всё ли понятно и удобно. Он сказал, что никаких проблем у него не возникло. Мне было интересно узнать мнение другого человека, потому что я сам уже привык к своему сайту и знаю, где что находится. Конечно, это не значит, что на сайте вообще нет ошибок. Можно ещё проверить его на других телефонах, браузерах и устройствах с разными размерами экрана.

В целом мне понравилось работать над этим заданием, потому что в итоге у меня остался сайт, который я реально могу использовать дальше и дополнять новыми проектами. Если бы я делал всё заново, то начал бы проверять мобильную версию намного раньше. Особенно после первой публикации сайта. До этого я не особо задумывался о том, что из-за кеша пользователь может видеть старую версию сайта, даже если я уже всё исправил. Теперь буду учитывать такие моменты в следующих проектах.
