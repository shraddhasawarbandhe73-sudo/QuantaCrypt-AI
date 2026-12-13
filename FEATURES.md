# QuantaCrypt AI — Feature Catalogue

**Status labels:** Planned = intended, not yet implemented. MVP = selected for Version 1 development.

## Version 1 — GitHub Security Scanner

| Feature | Scope | Status |
|---|---|---|
| GitHub connection | User-authorized repository access | MVP / Planned |
| Repository selection | Select repositories within granted access | MVP / Planned |
| Secret detection | Detect likely exposed credentials using Gitleaks | MVP / Planned |
| Dependency scanning | Identify known vulnerabilities in supported manifests/lockfiles using OSV-Scanner | MVP / Planned |
| Additional scanning | Evaluate Trivy for relevant checks | Planned |
| Findings dashboard | Display severity, affected location, and redacted evidence | MVP / Planned |
| Risk summary | Transparent rule-based prioritization | MVP / Planned |
| Remediation guide | Explain practical corrective steps | MVP / Planned |
| Scan history | Retain scan metadata and results safely | MVP / Planned |

## Module 1 — Smart Data Exfiltration & Credential Guardian
- Authorized sensitive-data discovery.
- Credential exposure and configuration checks.
- Suspicious data-movement indicators where telemetry is available.
- Credential usage and permission review through supported integrations.
- Risk scoring, alerting, and approved response workflows.

## Module 2 — Cross-Platform Attack Path Prediction
- Asset and identity inventory.
- Access and permission relationship mapping.
- Attack-path graph and potential blast-radius analysis.
- Clear separation of verified facts and inferred paths.
- Remediation recommendations and safe simulation.

## Module 3 — AI Agent & Shadow AI Security
- AI-agent, tool, and MCP-server inventory.
- Permission and identity review.
- Shadow AI indicators from authorized endpoint/browser/network telemetry.
- Behaviour and prompt-injection risk signals.
- AI data-access governance and audit reporting.

## Module 4 — Software Supply Chain Protection
- Malicious-package and suspicious dependency indicators.
- Dependency vulnerability analysis.
- GitHub repository and CI/CD security checks.
- SBOM import/generation support.
- Provenance and integrity verification.
- Remediation and release-risk reporting.

## Module 5 — Deepfake & Business Fraud Protection
- Audio/deepfake risk indicators.
- Executive impersonation signals.
- Payment and beneficiary-change verification workflows.
- Dual authorization for sensitive actions.
- Trusted-channel verification and evidence records.
- Fraud risk reporting.

## Capability and Data Honesty

Features that require endpoint agents, cloud permissions, network telemetry, email/payment integrations, or external threat-intelligence feeds will only be described as available after those integrations are implemented and tested. A detection indicator is not conclusive proof of an attack or a person's identity.
