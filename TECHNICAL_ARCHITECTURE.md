# QuantaCrypt AI — Technical Architecture (Planned)

## 1. Architecture Overview

The planned MVP uses five logical layers:

1. **Frontend:** React + Vite dashboard.
2. **Backend API:** Python + FastAPI.
3. **Scanning and risk engine:** Python orchestration of selected open-source scanners and deterministic risk rules.
4. **Integration layer:** GitHub API and repository content access authorized by the user.
5. **Data layer:** PostgreSQL for users, scan metadata, findings, and audit events.

## 2. Version 1 Data Flow

1. A user signs in to the application.
2. The user authorizes GitHub access using the minimum required permissions.
3. The user selects a repository they are allowed to scan.
4. The backend requests only the repository data needed for the selected checks.
5. Secret and dependency scanners analyze the authorized content.
6. The backend normalizes results and removes or masks secret values.
7. A rule-based engine assigns severity and explains the factors used.
8. The dashboard displays findings, scan status, and remediation guidance.

## 3. Planned Components

### Frontend
- React
- Vite
- Tailwind CSS
- Pages: Home, Login/Register, Dashboard, Repository Scanner, Findings, Vulnerabilities, Alerts, Reports, Settings.
- Animations: subtle radar/scanning/status effects. Visual effects must be driven by real application state and must not imply nonexistent telemetry.

### Backend
- Python
- FastAPI
- Uvicorn
- Responsibilities: authentication, GitHub authorization flow, scan orchestration, result normalization, risk calculation, report APIs, and audit events.

### Database
- PostgreSQL
- Planned entities: users, organizations, GitHub installations/connections, repositories, scan jobs, findings, vulnerability records, risk summaries, and audit events.
- Do not store raw secret values. Store redacted evidence and safe fingerprints only where justified.

### Scanning Tools
- Gitleaks: secret detection.
- OSV-Scanner: dependency vulnerability scanning against supported manifests/lockfiles.
- Trivy: optional additional checks where its supported scan modes are relevant.
- Scanner versions and configuration should be recorded with each scan.

### GitHub Integration
- GitHub REST API for repository metadata and authorized access.
- Prefer a GitHub App or narrowly scoped authorization model for a deployed product.
- Do not request broad organization permissions when repository-level access is sufficient.
- Never place access tokens in source code, frontend bundles, logs, or committed configuration files.

## 4. Risk Scoring

The MVP should begin with transparent rules rather than opaque AI claims. Each finding should include:
- Finding type
- Severity and source
- Affected file/package or resource reference
- Evidence summary with secrets redacted
- Scanner and database/version information where available
- Suggested remediation
- Confidence/limitations when relevant

A combined score is a prioritization aid, not a guarantee or certification of security.

## 5. Security Controls

- TLS for network traffic in deployed environments.
- Secure session handling and password hashing using established libraries.
- Least-privilege GitHub permissions.
- Secret redaction in logs and API responses.
- Input validation and safe file handling.
- Rate limiting and abuse protection for exposed endpoints.
- Audit logging for authentication, integrations, and scans.
- Human approval before any write action; Version 1 is read-only.

## 6. Local-First Development

Initial development and testing should run on the project owner's computer. Public hosting, managed databases, and production operations may introduce costs or free-tier limits. Verify current terms before deployment and obtain approval before using any paid service.

## 7. Known Limitations

- A repository scan cannot inspect systems or assets outside the authorized scope.
- Scanner coverage depends on file types, configuration, tool versions, and available metadata.
- A clean result does not prove the absence of vulnerabilities or exposed secrets.
- GitHub activity monitoring is limited to events and permissions actually available through the integration.
- No production-readiness claim should be made until security testing, privacy review, and operational testing are complete.
