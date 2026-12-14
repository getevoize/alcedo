# Security policy

Alcedo stores vendor sessions and drives a browser on vendor sites for its users, so we take vulnerabilities seriously.

## Reporting a vulnerability

Report it privately through [GitHub's private vulnerability reporting](https://github.com/getevoize/alcedo/security/advisories/new). Please don't open a public issue, pull request, or discussion about it.

Include what an attacker could do, the steps to reproduce it, and the affected version or commit. We confirm receipt, keep you updated while we work on a fix, and credit you in the advisory unless you prefer otherwise.

## Supported versions

Alcedo is in early development. Only the latest commit on `main` receives security fixes.

## Especially in scope

- Reading or using another user's vendor sessions or invoices
- Making the runner's browser reach a domain its provider doesn't declare
- Passwords, sessions, or personal data ending up in logs, fixtures, or error reports
- Provider definitions that can execute code or exfiltrate data
