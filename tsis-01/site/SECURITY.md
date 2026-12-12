# Security and privacy

| Asset or threat | Control |
| --- | --- |
| Messages, owner credentials and database access | Messages live in MySQL. The app config is excluded from Git. Keep it outside the web root where the host supports that. The upload layout includes an Apache deny rule for the private app directory. |
| Credential guessing | One configured owner. PHP password hashes, generic credential errors and five sign-in attempts per address in 15 minutes. Use a unique password. |
| Spam and concurrent requests | A honeypot, server-side length and email validation, a three-per-hour rolling limit, and an InnoDB row lock while consuming a slot. |
| CSRF | A session-bound random token on contact, login, deletes and logout. Delete and logout require POST. |
| XSS and SQL injection | Escape user-supplied output and use PDO prepared statements for data. A same-origin Content Security Policy limits resource loading and framing. |
| Session theft and fixation | Use strict cookie-only sessions, rotate the ID on login, enable HTTPS-only cookies on hosting, set HttpOnly and SameSite=Lax, expire idle owner sessions after 30 minutes and destroy the session on logout. |
| IP privacy | The limiter hashes the network address with a private HMAC key. The app stores only the resulting fingerprint and recent timestamps. Old throttle rows are pruned opportunistically and may persist until the next request. Hosting access logs are managed separately by the provider. |

Shared hosting administrators have infrastructure access. There is no two-factor authentication, malware filtering, or protection against high-volume distributed abuse. Different people behind the same network address share a quota. Protect the hosting account, verify that requesting `/app/config.php` gives 403 or 404 on the public domain, and keep credentials and real visitor messages out of screenshots and exports. Delete contact messages manually from the private inbox when appropriate or on a verified request.
