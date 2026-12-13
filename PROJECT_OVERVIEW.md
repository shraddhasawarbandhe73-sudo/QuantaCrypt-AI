# QuantaCrypt AI — Project Overview

## 1. Project Identity

- **Name:** QuantaCrypt AI
- **Founder & CEO:** Shraddha Pradip Sawarbandhe
- **Category:** Cybersecurity software
- **Initial target market:** Businesses, beginning with small and growing organizations
- **Initial development constraint:** ₹0 budget; prioritize local development and free/open-source tooling

## 2. Problem and Vision

Organizations use code repositories, cloud services, credentials, employee accounts, AI tools, and third-party software dependencies. Security visibility is often fragmented across these systems.

QuantaCrypt AI aims to provide a modular place to discover selected risks, explain why they matter, and guide authorized remediation.

## 3. Five Core Modules

### 3.1 Smart Data Exfiltration & Credential Guardian
Planned capabilities include authorized sensitive-data discovery, credential exposure checks, unusual data-movement indicators, risk scoring, and integrations for approved credential rotation or revocation. Actual monitoring depends on available telemetry and permissions.

### 3.2 Cross-Platform Attack Path Prediction
Planned capabilities include asset and identity inventory, permission relationship mapping, attack-path graph analysis, potential blast-radius estimation, safe analysis, and remediation guidance. Findings must distinguish verified relationships from inferred possibilities.

### 3.3 AI Agent & Shadow AI Security
Planned capabilities include AI-agent and MCP-tool inventory, permission review, behaviour indicators, prompt-injection risk signals, and AI-related data-access governance. Shadow AI visibility depends on endpoint, browser, DNS, network, or other authorized telemetry; it cannot be assumed to be complete in every environment.

### 3.4 Software Supply Chain Protection
Planned capabilities include dependency vulnerability checks, suspicious package indicators, repository and CI/CD security checks, SBOM support, provenance/integrity checks, and remediation guidance. Version 1 starts with repository secret and dependency scanning.

### 3.5 Deepfake & Business Fraud Protection
Planned capabilities include audio/deepfake risk indicators, impersonation signals, payment-change verification workflows, dual approval, trusted-channel verification, evidence handling, and fraud reporting. Voice similarity, caller ID, or email appearance alone cannot prove identity.

## 4. Version 1 MVP

The first milestone is a read-only GitHub Security Scanner:
1. User-authorized GitHub connection.
2. Repository selection.
3. Secret scanning.
4. Dependency vulnerability scanning.
5. Finding severity and evidence references.
6. Transparent risk summary.
7. Remediation guidance and scan history.

## 5. Intended Users

- Small and medium-sized businesses
- Software development teams
- Organizations using GitHub repositories
- Security-conscious founders and IT administrators

## 6. Product Principles

- Authorization before access.
- Least privilege by default.
- Read-only first.
- Evidence-backed findings.
- Clear distinction between detected facts and risk estimates.
- Human approval for high-impact actions.
- Privacy and secure handling of credentials.
- Honest communication of limitations.

## 7. Project Status

This document describes the intended product and roadmap. It does not claim that the planned modules or integrations are already built, deployed, or validated.
