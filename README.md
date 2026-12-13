# QuantaCrypt AI

**AI-powered cybersecurity platform for modern businesses.**

QuantaCrypt AI is a planned, modular cybersecurity platform intended to help organizations improve visibility into security risks across repositories, infrastructure, credentials, AI agents, software supply chains, and business workflows.

> **Project status:** Planning and MVP definition. The Version 1 scanner is planned; features described here are not represented as already implemented.

## Founder & CEO

**Shraddha Pradip Sawarbandhe**

## Vision

Build an accessible cybersecurity platform that helps businesses identify security weaknesses, understand their potential impact, and take informed, authorized action.

## Core Security Modules

1. **Smart Data Exfiltration & Credential Guardian** — planned discovery and monitoring of sensitive data exposure, credential risks, and suspicious data movement.
2. **Cross-Platform Attack Path Prediction** — planned mapping of identities, assets, permissions, and possible attack paths across connected platforms.
3. **AI Agent & Shadow AI Security** — planned inventory, governance, and risk monitoring for AI agents, connected tools, and MCP servers.
4. **Software Supply Chain Protection** — dependency, package, repository, and CI/CD security. Version 1 begins with repository and dependency scanning.
5. **Deepfake & Business Fraud Protection** — planned support for fraud indicators, identity-verification workflows, and safer approval processes.

## Version 1 MVP: GitHub Security Scanner

The first development milestone is a read-only scanner for repositories that the user is authorized to access.

Planned capabilities:
- Connect to GitHub with user-authorized access.
- Scan selected repositories for exposed secrets.
- Inspect dependency manifests and lockfiles for known vulnerabilities.
- Present findings with severity, evidence references, and remediation guidance.
- Calculate a transparent, rule-based risk summary.
- Maintain scan history and a security dashboard.

A clean scan means only that the configured checks did not identify supported issues; it is not proof that a repository is secure.

## Planned Technology Stack

| Layer | Planned technology |
|---|---|
| Frontend | React, Vite |
| UI styling | Tailwind CSS |
| Backend | Python, FastAPI, Uvicorn |
| Database | PostgreSQL |
| Secret scanning | Gitleaks |
| Dependency scanning | OSV-Scanner |
| Additional scanning | Trivy, where appropriate |
| GitHub connectivity | GitHub REST API |
| Risk calculation | Transparent Python rules |
| Development | VS Code, Git, GitHub |

The stack is a design decision for the MVP, not a claim that these components are already integrated.

## Design Direction

The planned interface is a professional enterprise cybersecurity dashboard: dark navy foundation, electric-blue and cyan accents, clear information hierarchy, and subtle animations for scanning, radar, network activity, and status indicators. Animations must never imply live monitoring when no live data is being collected.

## Zero-Budget Development Principle

The project will prioritize local development and free/open-source tools. Free-tier limits, hosting requirements, and future operating costs must be checked before use. No paid service or subscription should be adopted without explicit approval from the project owner.

## Responsible Security Principles

- Scan only repositories and systems for which explicit authorization exists.
- Start with read-only access and least-privilege permissions.
- Do not publish, store, or display full secret values in findings.
- Protect tokens and credentials; never commit them to the repository.
- Require human approval before disruptive or irreversible actions.
- Keep audit records for security-relevant actions.
- Respect privacy, consent, platform terms, and applicable laws.
- Do not claim 100% protection or guaranteed detection.

## Documentation

- [Project Overview](PROJECT_OVERVIEW.md)
- [Technical Architecture](TECHNICAL_ARCHITECTURE.md)
- [MVP Roadmap](MVP_ROADMAP.md)
- [Features](FEATURES.md)
- [Security Policy](SECURITY.md)
- [Contributing Guide](CONTRIBUTING.md)

## Current Status

- Project concept and five modules: documented.
- Version 1 MVP scope: planned.
- Technology stack: selected for planning.
- UI/UX direction: defined.
- Implementation and testing: not yet completed.

## License

See [LICENSE](LICENSE). The repository currently includes an MIT license; review it before distributing or incorporating third-party components.
