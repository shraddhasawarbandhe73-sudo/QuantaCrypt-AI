from datetime import datetime, timezone


def analyze_ai_agents():

    # Demo inventory of AI tools used in an organization.
    # This is sample data, not live device discovery.

    ai_tools = [
        {
            "name": "ChatGPT",
            "category": "Generative AI",
            "approval_status": "Approved",
            "data_access": "Public Data",
            "risk_level": "Low"
        },
        {
            "name": "Unknown AI Assistant",
            "category": "AI Assistant",
            "approval_status": "Unauthorized",
            "data_access": "Company Data",
            "risk_level": "Critical"
        },
        {
            "name": "GitHub Copilot",
            "category": "AI Coding Assistant",
            "approval_status": "Approved",
            "data_access": "Source Code",
            "risk_level": "Medium"
        },
        {
            "name": "Unverified AI Chatbot",
            "category": "AI Chatbot",
            "approval_status": "Unauthorized",
            "data_access": "Sensitive Data",
            "risk_level": "Critical"
        }
    ]

    risk_scores = {
        "Low": 20,
        "Medium": 50,
        "High": 75,
        "Critical": 95
    }

    findings = []

    for tool in ai_tools:

        score = risk_scores.get(tool["risk_level"], 0)

        if tool["approval_status"] == "Unauthorized":
            findings.append({
                "tool": tool["name"],
                "issue": "Unauthorized AI tool detected",
                "risk_level": tool["risk_level"],
                "risk_score": score,
                "data_access": tool["data_access"]
            })

        elif tool["risk_level"] in ["High", "Critical"]:
            findings.append({
                "tool": tool["name"],
                "issue": "High-risk AI tool usage",
                "risk_level": tool["risk_level"],
                "risk_score": score,
                "data_access": tool["data_access"]
            })

    total_tools = len(ai_tools)

    approved_tools = sum(
        1 for tool in ai_tools
        if tool["approval_status"] == "Approved"
    )

    unauthorized_tools = sum(
        1 for tool in ai_tools
        if tool["approval_status"] == "Unauthorized"
    )

    high_risk_tools = sum(
        1 for tool in ai_tools
        if tool["risk_level"] in ["High", "Critical"]
    )

    recommendations = [
        "Maintain an approved AI tools inventory.",
        "Restrict unauthorized AI tools in the organization.",
        "Never share passwords, API keys or confidential data with unverified AI tools.",
        "Review AI tool permissions and data access regularly.",
        "Create an organization-wide AI usage policy."
    ]

    return {
        "status": "completed",
        "module": "AI Agent & Shadow AI Security",
        "analysis_type": "Rule-based demo analysis",
        "timestamp": datetime.now(timezone.utc).isoformat(),

        "total_ai_tools": total_tools,
        "approved_tools": approved_tools,
        "unauthorized_tools": unauthorized_tools,
        "high_risk_tools": high_risk_tools,

        "ai_tools": ai_tools,
        "security_findings": findings,
        "recommendations": recommendations,

        "important_note": (
            "This version uses predefined sample AI tools. "
            "It does not perform live device discovery, "
            "network monitoring or real-time Shadow AI detection."
        )
    }