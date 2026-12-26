from datetime import datetime, timezone
from typing import Literal
from uuid import uuid4

from pydantic import BaseModel, Field


class IncidentRequest(BaseModel):
    title: str = Field(min_length=3, max_length=150)
    source: str = Field(min_length=2, max_length=100)
    description: str = Field(min_length=10, max_length=3000)
    affected_asset: str = Field(min_length=2, max_length=150)
    severity: Literal["Low", "Medium", "High", "Critical"]


class ApprovalRequest(BaseModel):
    incident_id: str
    action: Literal[
        "Notify security team",
        "Disable affected account",
        "Isolate affected device",
        "Block suspicious IP"
    ]
    approved_by: str = Field(min_length=2, max_length=150)


incidents = {}


def create_incident_brief(data: IncidentRequest):
    incident_id = str(uuid4())

    risk_details = {
        "Low": "Limited potential impact. Continue monitoring.",
        "Medium": "Possible security impact. Investigation is recommended.",
        "High": "Significant security risk. Prompt investigation is required.",
        "Critical": "Severe potential impact. Immediate security team attention is required."
    }

    impact = (
        f"The incident may affect {data.affected_asset}. "
        "The actual impact must be verified by the security team."
    )

    recommended_actions = [
        "Review the reported security event",
        "Verify the affected asset and activity",
        "Preserve relevant security logs",
        "Notify the authorized security team"
    ]

    incident = {
        "incident_id": incident_id,
        "title": data.title,
        "source": data.source,
        "description": data.description,
        "affected_asset": data.affected_asset,
        "severity": data.severity,
        "risk_assessment": risk_details[data.severity],
        "potential_impact": impact,
        "recommended_actions": recommended_actions,
        "requires_human_approval": True,
        "status": "Pending review",
        "created_at": datetime.now(timezone.utc).isoformat(),
        "approval": None
    }

    incidents[incident_id] = incident

    return {
        "project": "QuantaCrypt AI",
        "module": "CYBERSHIELD AI - Voice Security Assistant",
        "incident": incident,
        "voice_briefing": (
            f"Security alert. {data.title}. "
            f"Severity: {data.severity}. "
            f"{risk_details[data.severity]} {impact}"
        ),
        "note": (
            "This is rule-based incident briefing. "
            "No phone call or automatic remediation is performed."
        )
    }


def approve_incident_action(data: ApprovalRequest):
    incident = incidents.get(data.incident_id)

    if not incident:
        return {
            "success": False,
            "message": "Incident not found or unavailable."
        }

    if incident["approval"] is not None:
        return {
            "success": False,
            "message": "An approval has already been recorded."
        }

    incident["approval"] = {
        "action": data.action,
        "approved_by": data.approved_by,
        "approved_at": datetime.now(timezone.utc).isoformat()
    }

    incident["status"] = "Approved - action not executed"

    return {
        "success": True,
        "incident_id": data.incident_id,
        "status": incident["status"],
        "approval": incident["approval"],
        "message": (
            "Approval recorded. No security action was executed. "
            "A verified response integration is required."
        )
    }


def get_incident(incident_id: str):
    return incidents.get(incident_id)
