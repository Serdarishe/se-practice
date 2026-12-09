# Implementation brief for Serdar Dundar’s TSIS 01 portfolio

Read `site/AGENTS.md` and the course brief. Build on the existing `tsis-01` checkout. Serdar handles Git commits and pushes in VS Code. Record separately what was implemented, tested locally, and verified on hosting.

## Public profile

- Serdar Dundar studies Computer Science at Kazakh-British Technical University in Almaty, 2024–2028.
- From June 2024 to August 2025, Serdar taught English at a private language centre.
- Keep the existing eight course descriptions from the three dictionaries, including Java OOP, Django and DRF, operating systems, computer architecture, Physics I, differential equations, electrical engineering and AI-driven software engineering. Present the descriptions as coursework. Keep the fall 2026 label on the last subject.
- Serdar speaks Turkish, Russian, Kazakh and English. He likes Kazakh pop, classic rock and indie, keeps aquarium fish, plays mobile and board games and is interested in cars.
- Name Folva and ProjectHUB as projects. Invite Serdar to confirm project descriptions, his contributions, technologies and public URLs before adding them. Mention participation in three hackathons. Await the names, work and results before adding further details.
- Publish GitHub at https://github.com/Serdarishe. A public email address is optional and awaits explicit owner approval. Use Serdar's supplied square portrait and localized alt text.
- Serdar is interested in web and mobile development and AI tools. His stated goal is to grow as a software engineer building mobile apps and useful AI tools.
- Ask for the previous school, other activities and awards. Keep unanswered details in this brief. Use only Serdar's personal details.

## Site and behaviour

Use a contemporary product-portfolio layout with an indigo hero, a luminous lime action and a light page around it. Group Serdar's original portrait, name, background and links in one composition. Present Folva and ProjectHUB on separate product spreads, with their real screenshots, keyboard-accessible previews and direct image links as a fallback. Support a dark theme and respect reduced motion. Use semantic HTML, an accessible mobile menu and a shared header. Serve Home, About, Projects, Activities, Plans, Contact and Privacy under `/kk/`, `/ru/` and `/en/`. Switch language on the equivalent page and use hreflang. Root chooses Accept-Language with English fallback. Include localized error pages.

Use PHP 8, PDO and MySQL or MariaDB on InfinityFree. The contact form collects name, email and message. Preserve input on validation errors and localize feedback. Use POST, CSRF, a honeypot, server limits and a rolling three-message hourly limit per network address. Store messages in the database. The privacy page explains contact data, pseudonymous rate limiting, sessions, the owner-only inbox and how to request deletion.

Implement an owner-only login and inbox. Store the configured password hash outside the public web root when supported. Use server-side sessions, rotation on login, idle expiry, generic credential errors, throttling, POST-only logout and deletion, and shared escaping. Include a protected local config, schema, a local hash helper, deployment guide, threat model and two editable diagrams. Keep the existing directly openable preview for local review.

## Verification

Verify dictionary parity, PHP syntax, routes, titles, language attributes, responsive navigation, theme persistence and reduced motion. Run contact and admin flows against a disposable database. Record hosting as pending until tested on the owner's free InfinityFree HTTPS hostname. List missing owner facts and leave Git history under the owner's control.
