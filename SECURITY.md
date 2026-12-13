# Security Policy

## Supported Project Status

QuantaCrypt AI is currently in planning/MVP definition. The security controls below describe project expectations; they should not be interpreted as proof that the application is already secure or production-ready.

## Reporting a Vulnerability

Please do not publish sensitive vulnerability details, credentials, private keys, or exploitable proof-of-concept material in a public issue.

For a responsible report, contact the project maintainer through a private channel listed in the repository owner's GitHub profile. Include:
- A concise description and affected component.
- Steps to reproduce in an authorized test environment.
- Potential impact.
- Any suggested mitigation.

Do not include real user data or live secrets in the report.

## Security Principles

- Only access repositories, accounts, devices, and systems with explicit authorization.
- Use least-privilege permissions.
- Version 1 is intended to be read-only.
- Never commit API keys, passwords, access tokens, private keys, or production secrets.
- Use environment variables or an appropriate secret manager for local development.
- Redact secret values from findings, logs, and reports.
- Do not run destructive tests against systems without written authorization.
- Require human approval for high-impact actions.
- Keep dependencies and scanners updated.
- Respect privacy, consent, applicable laws, and platform terms.

## Scope and Limitations

Security scans can produce false positives and false negatives. Results depend on scanner coverage, configuration, permissions, and the data available at scan time. A clean scan is not a guarantee that a system is secure.

## Third-Party Tools

QuantaCrypt AI may integrate open-source tools such as Gitleaks, OSV-Scanner, and Trivy. Each tool retains its own license, documentation, and security-reporting process. Review third-party licenses and advisories before redistribution or production use.
