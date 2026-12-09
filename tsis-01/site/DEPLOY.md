# PHP portfolio setup and deployment

The PHP edition provides seven pages in each of Kazakh, Russian and English, locale-aware navigation, browser-side coursework search, a theme switch, a MySQL contact form and a private owner inbox. It requires PHP 8.1+ with PDO MySQL, MySQL or MariaDB with InnoDB, and Apache rewriting on the hosted version. CSS uses system fonts. The MIT license covers the code. The portrait is supplied for display on Serdar's site.

| Where | Purpose |
| --- | --- |
| `public/` | Front controller, Apache rules and generated public assets |
| `app/` | Controller helpers, page renderer, configuration and generated dictionaries |
| `database/schema.sql` | Messages and two throttle tables |
| `tools/make_hash.php` | Local CLI password hash generator |
| `docs/` | Editable process and component diagrams |
| `SECURITY.md` | Threat model and hosting limitations |

## Run locally

From `tsis-01/` run `python tests/build_php.py`. It checks locale parity, builds the three PHP dictionaries and copies shared assets to `site/public/assets/`. Edit translations under `design/locales/`. Create a database and import `site/database/schema.sql`. Copy `site/app/config.example.php` to `site/app/config.php` and supply the database information, an owner login address, a password hash, and a random rate-limit key. The owner login address stays private.

Provide a password on standard input to `php tools/make_hash.php` and put only its output in config. Generate an independent secret with `php -r 'echo bin2hex(random_bytes(32)), PHP_EOL;'`. Set `secure_cookies` to false only for local loopback HTTP. From `tsis-01/site/` run:

```sh
php -S 127.0.0.1:8000 -t public router.php
```

Open http://127.0.0.1:8000/. PHP serves most pages without configuration. Contact and sign-in need the database and private config. For the standalone static preview, open `index.html`.

For the HTTP regression suite, use a fresh disposable database with a configured test owner. Set `TSIS_QA_URL` to the loopback base URL and `TSIS_QA_PASSWORD` to its test password in the local environment, and run `python tests/php_http.py` from `tsis-01/`. The test owner address is `owner@example.test`. The suite posts sample messages, intentionally tests both rate limits and deletes a sample message.

## Deploy to InfinityFree

1. Create a free subdomain and enable HTTPS in the hosting dashboard. Create a MySQL database and import `database/schema.sql` through phpMyAdmin.
2. Build the locale and asset files. Upload the contents of `public/` to `htdocs/`, including the hidden `.htaccess`. Put `app/` beside `htdocs/` if your account permits it and adapt this sibling layout so the controller resolves `../app`. Otherwise upload it as `htdocs/app/` with its deny-all `.htaccess`. When using the supplied ZIP, extract its contents directly into `htdocs/`.
3. Verify `https://YOUR-SUBDOMAIN/app/config.example.php` returns 403 or 404 before adding private configuration. Create `app/config.php` on the host through the secure account panel using the hosting database hostname and credentials. Use HTTPS-only cookies and enable an HTTPS redirect pointing to your actual domain.
4. Check each public page and language switch, send one test message, sign in at `/admin/login.php`, verify the message, delete it and sign out. Check that logged-out access to `/admin/inbox.php` returns to login. Keep credentials and message contents out of screenshots.

No mail service is used. Check the public site and host-specific security rules before recording CP5.
