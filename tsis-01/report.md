# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Serdar Dundar
**Group:**
**Date:** 2026-12-07

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| Setting | Choice |
| --- | --- |
| Vibe-coding platform and plan | Codex desktop using existing access. No purchase for this project. Account plan requires owner verification. |
| Assistant | Codex |
| Exact model | GPT-6 (exact variant not displayed) |
| Stack | Static HTML, CSS and vanilla JavaScript with native details and Canvas 2D. |
| Languages | Kazakh kk, Russian ru and English en |
| Hosting | InfinityFree free subdomain and HTTPS planned. |

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| Topic | Baseline |
| --- | --- |
| Target audience | Classmates, instructors and collaborators interested in Serdar’s CS studies. |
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
| Profile and structure | US-01, US-06 | must | 1 | Planned |
| Course explorer and visual composition | US-02, US-03, US-05 | must | 1 | Planned |
| Language and interaction review | US-04, NFR-03 | must | 2 | Planned |
| Public launch verification | NFR-05 | must | 2 | Requires hosting |

### 2.5 Checkpoints

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-07 | Local checkpoint being prepared | GitHub profile approved | Set baseline and disclosure decisions before writing site code. |
| CP2 Design |  |  |  |  |
| CP3 Prototype |  |  |  |  |
| CP4 Quality |  |  |  |  |
| CP5 Launch |  |  |  |  |

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Name, CS studies and dates | planned | planned | planned | Serdar Dundar, supplied profile and chat | Owner provided for this portfolio. |
| Eight course descriptions | planned | planned | planned | Serdar Dundar, supplied profile and chat | Owner provided for this portfolio. |
| Teaching experience and languages | planned | planned | planned | Serdar Dundar, supplied profile and chat | Owner provided for this portfolio. |
| Hobbies and career direction | planned | planned | planned | Serdar Dundar, supplied profile and chat | Owner provided for this portfolio. |
| Contact profile | planned | planned | planned | Serdar Dundar, supplied profile and chat | Owner provided for this portfolio. |
| Abstract landscape and monogram | n/a | n/a | n/a | Original procedural artwork for this site | Project-generated; no reference pixels reused. |

### 3.2 Personal details

| Detail | Decision | Why |
| --- | --- | --- |
| Name, degree, city of university and dates | public | Identify the author's educational setting. |
| Coursework and teaching period | public | Explain experience without grades or employer identities. |
| Languages, music, games, aquarium fish and vehicles | public | Owner supplied these personal interests. |
| GitHub profile | public | Serdar approved this contact in chat. |
| School, awards and named projects | omitted | No verified facts supplied. |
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

Serdar approved https://github.com/Serdarishe. A profile link lets visitors choose to leave the portfolio. The site needs no contact database or private email address.

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

Home `#overview` → `#studies` (search and expand coursework) → `#profile` (teaching, languages, interests and direction) → `#contact` (GitHub and privacy).

| Wireframe | File in design/ |
| --- | --- |
| Desktop | wireframe-desktop.puml |
| Mobile | wireframe-mobile.puml |

### 4.2 Diagrams

| Diagram | Kind | File in design/ |
| --- | --- | --- |
| Behaviour | sequence | sequence.mmd |
| Structure | component | components.puml |

### 4.3 Architecture

| Area | Design |
| --- | --- |
| Page or component structure | Semantic header, hero with original landscape, coursework explorer, personal profile and footer. |
| Navigation | Anchor links target stable section IDs, with a skip link for keyboard visitors. |
| Language switching | A validated locale selects equivalent text keys. Stable course IDs preserve disclosure state. |
| Storage | Read language from URL; queries stay in the browser and never leave the page. |

### 4.4 Design decisions

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | One static document | Three separately maintained pages | Shared anchors reduce drift; translation updates require a small script. |
| 2 | Procedural terrain inspired by the university city | A downloaded photograph | Original visual requires no photo rights; cap drawing work and respect motion preferences. |
| 3 | Public GitHub contact | Collect messages in a form | No inbox to maintain; contacting Serdar involves another website. |

### 4.5 Reused components

| Component | Where used | Licence |
| --- | --- | --- |
| System typeface | All text | Provided by visitor's OS, no font file redistributed. |
| Original interface artwork and CSS | Landscape, panels and controls | Created for this project. No third-party template, font or icon package bundled. |

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** c409a78

The exact initial generation prompt supplied to the implementation agent after requirements and design were committed:

```text
Implement the first usable prototype in work/repo/tsis-01/site/ using report.md sections 2–4 and the supplied profile. Write a single semantic index.html with a working no-JS Russian profile, names and dates, eight course disclosures, profile and approved GitHub contact, header and hero. Use the stable section IDs overview, studies, profile and contact. Use minimal inline CSS for this initial prototype. I will add the visual design and translations in CP4. Do not commit. Return a brief inventory and cite the file as the complete code output.
```

Risks at CP3 included missing locale selection and course search, untested narrow widths, and a still-unprovisioned public address.

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
