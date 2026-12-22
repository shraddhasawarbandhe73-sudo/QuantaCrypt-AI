from datetime import datetime, timezone

from fastapi import HTTPException
from pydantic import BaseModel, Field
from typing import Optional


class FraudAnalysisRequest(BaseModel):
    transaction_type: str = Field(
        default="invoice",
        description="invoice, payment, or vendor"
    )

    claimed_company: str = Field(default="")
    sender_email: str = Field(default="")
    sender_domain: str = Field(default="")
    known_company_domain: str = Field(default="")

    invoice_number: str = Field(default="")
    amount: float = Field(default=0, ge=0)
    currency: str = Field(default="INR")

    urgent_payment: bool = False
    bank_account_changed: bool = False
    unusual_request: bool = False

    attachment_extension: Optional[str] = None


def analyze_business_fraud(data: FraudAnalysisRequest):

    risk_score = 0
    findings = []
    recommendations = []

    transaction_type = data.transaction_type.lower().strip()

    if transaction_type not in ["invoice", "payment", "vendor"]:
        raise HTTPException(
            status_code=400,
            detail="Invalid transaction type. Use invoice, payment, or vendor."
        )

    # 1. Email and domain checks
    sender_domain = data.sender_domain.lower().strip()
    known_domain = data.known_company_domain.lower().strip()

    if sender_domain and known_domain:
        if sender_domain != known_domain:
            risk_score += 35

            findings.append({
                "risk": "High",
                "category": "Domain Mismatch",
                "description": (
                    "Sender domain does not match the known company domain."
                )
            })

            recommendations.append(
                "Verify the sender using the company's official contact details."
            )

    # 2. Urgent payment request
    if data.urgent_payment:
        risk_score += 20

        findings.append({
            "risk": "Medium",
            "category": "Urgent Payment Request",
            "description": "The request contains an urgent payment instruction."
        })

        recommendations.append(
            "Confirm urgent payment requests through a separate trusted channel."
        )

    # 3. Bank account change
    if data.bank_account_changed:
        risk_score += 35

        findings.append({
            "risk": "High",
            "category": "Bank Account Change",
            "description": "A change in payment bank account was reported."
        })

        recommendations.append(
            "Verify new bank details directly with the verified vendor."
        )

    # 4. Unusual business request
    if data.unusual_request:
        risk_score += 20

        findings.append({
            "risk": "Medium",
            "category": "Unusual Request",
            "description": "The request has been marked as unusual."
        })

        recommendations.append(
            "Ask an authorized employee to review this request."
        )

    # 5. Suspicious attachment extensions
    suspicious_extensions = [
        ".exe", ".js", ".bat", ".cmd", ".scr", ".vbs", ".ps1"
    ]

    extension = (data.attachment_extension or "").lower().strip()

    if extension in suspicious_extensions:
        risk_score += 30

        findings.append({
            "risk": "High",
            "category": "Suspicious Attachment",
            "description": (
                f"The attachment extension {extension} can contain executable code."
            )
        })

        recommendations.append(
            "Do not open the attachment until it has been safely inspected."
        )

    # 6. Amount review
    if data.amount >= 100000:
        risk_score += 10

        findings.append({
            "risk": "Medium",
            "category": "High Transaction Amount",
            "description": (
                "The transaction amount is high and should receive additional review."
            )
        })

        recommendations.append(
            "Confirm the transaction amount with an authorized approver."
        )

    risk_score = min(risk_score, 100)

    if risk_score >= 70:
        risk_level = "Critical"
        decision = "High Risk - Manual Verification Required"

    elif risk_score >= 40:
        risk_level = "High"
        decision = "Suspicious - Review Before Proceeding"

    elif risk_score >= 20:
        risk_level = "Medium"
        decision = "Caution - Additional Verification Recommended"

    else:
        risk_level = "Low"
        decision = "No Major Warning Signs Detected"

    if not findings:
        findings.append({
            "risk": "Low",
            "category": "No Major Warning Signs",
            "description": (
                "No suspicious indicators were identified by the configured rules."
            )
        })

    if not recommendations:
        recommendations.append(
            "Continue following your organization's normal verification process."
        )

    return {
        "status": "completed",
        "module": "Deepfake & Business Fraud Protection",
        "analysis_type": "Rule-Based Business Fraud Risk Analysis",
        "scan_time": datetime.now(timezone.utc).isoformat(),

        "transaction_type": transaction_type,
        "claimed_company": data.claimed_company,
        "invoice_number": data.invoice_number,

        "risk_score": risk_score,
        "risk_level": risk_level,
        "decision": decision,

        "total_findings": len(findings),
        "findings": findings,

        "recommendations": recommendations,

        "disclaimer": (
            "This is a rule-based risk assessment, not proof of fraud. "
            "A low-risk result does not guarantee that a transaction is safe. "
            "Deepfake image, audio, and video detection is not included in this MVP."
        )
    }