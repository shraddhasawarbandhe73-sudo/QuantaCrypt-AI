# QuantaCrypt AI — MVP Roadmap

## Guiding Constraint

Build and test locally using free/open-source tools wherever practical. Do not introduce paid services or subscriptions without the project owner's explicit approval.

## Phase 0 — Planning and Documentation
- [x] Define project concept and five modules.
- [x] Select Version 1 MVP direction.
- [x] Select a proposed technology stack.
- [x] Define dashboard design direction.
- [ ] Review and maintain project documentation.

## Phase 1 — Development Foundation
- [ ] Confirm local development environment.
- [ ] Create the agreed project folder structure.
- [ ] Initialize frontend and backend projects.
- [ ] Add configuration examples without real credentials.
- [ ] Establish basic tests and Git workflow.

## Phase 2 — GitHub Authorization
- [ ] Decide the least-privilege GitHub authorization approach.
- [ ] Implement secure authorization and token handling.
- [ ] List only repositories the user has authorized.
- [ ] Test access denial and revoked-access scenarios.

## Phase 3 — Repository Scanning
- [ ] Implement scan-job orchestration.
- [ ] Integrate Gitleaks for secret detection.
- [ ] Integrate OSV-Scanner for supported dependency manifests.
- [ ] Evaluate Trivy for additional relevant checks.
- [ ] Normalize findings and redact secret values.

## Phase 4 — Risk and Reporting
- [ ] Define transparent severity rules.
- [ ] Build finding details and remediation guidance.
- [ ] Add scan history.
- [ ] Add report export only after validating safe data handling.

## Phase 5 — Dashboard
- [ ] Build overview cards using real scan data.
- [ ] Build repository scanner page.
- [ ] Build findings and vulnerability pages.
- [ ] Add subtle, state-driven animations.
- [ ] Add responsive layouts and accessibility checks.

## Phase 6 — Testing and Review
- [ ] Test against intentionally vulnerable sample repositories.
- [ ] Verify that test secrets are synthetic and never real credentials.
- [ ] Test permission boundaries and token revocation.
- [ ] Test redaction, error handling, and rate limits.
- [ ] Document limitations and known issues.

## Later Modules

After Version 1 is stable, evaluate the modules in this order:
1. Smart Data Exfiltration & Credential Guardian.
2. Cross-Platform Attack Path Prediction.
3. AI Agent & Shadow AI Security.
4. Expand Software Supply Chain Protection.
5. Deepfake & Business Fraud Protection.

The sequence may change after feasibility, privacy, integration, and user validation reviews.

## Release Gate

Do not describe the MVP as production-ready until functional testing, security review, privacy review, and deployment checks have been completed.
