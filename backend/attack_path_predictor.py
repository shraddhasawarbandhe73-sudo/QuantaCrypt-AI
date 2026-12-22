from datetime import datetime, timezone


# Demo organization assets.
# These are sample records, not live network discoveries.

ASSETS = [
    {
        "id": "ASSET-001",
        "name": "Employee Workstation",
        "type": "Endpoint",
        "platform": "Windows",
        "exposure": "Internal",
        "risk": "Medium",
        "issues": ["Weak endpoint protection"]
    },
    {
        "id": "ASSET-002",
        "name": "Application Server",
        "type": "Server",
        "platform": "Linux",
        "exposure": "Internet",
        "risk": "High",
        "issues": ["Unpatched software"]
    },
    {
        "id": "ASSET-003",
        "name": "Company Database",
        "type": "Database",
        "platform": "Linux",
        "exposure": "Internal",
        "risk": "Critical",
        "issues": ["Excessive access permissions"]
    },
    {
        "id": "ASSET-004",
        "name": "Cloud Storage",
        "type": "Cloud",
        "platform": "Cloud",
        "exposure": "Public",
        "risk": "High",
        "issues": ["Public access configuration"]
    }
]


# Illustrative connections between assets.
# These represent possible access relationships,
# not verified network connections.

CONNECTIONS = [
    {
        "source": "ASSET-001",
        "target": "ASSET-002",
        "relationship": "Application access"
    },
    {
        "source": "ASSET-002",
        "target": "ASSET-003",
        "relationship": "Database access"
    },
    {
        "source": "ASSET-002",
        "target": "ASSET-004",
        "relationship": "Cloud storage access"
    }
]


RISK_SCORES = {
    "Low": 20,
    "Medium": 45,
    "High": 75,
    "Critical": 95
}


def calculate_asset_risk(asset):
    score = RISK_SCORES.get(asset["risk"], 20)

    if asset["exposure"] == "Internet":
        score += 10

    if asset["exposure"] == "Public":
        score += 15

    if asset["issues"]:
        score += len(asset["issues"]) * 5

    return min(score, 100)


def get_risk_level(score):
    if score >= 85:
        return "Critical"
    if score >= 65:
        return "High"
    if score >= 40:
        return "Medium"
    return "Low"


def analyze_attack_paths():
    asset_lookup = {
        asset["id"]: asset
        for asset in ASSETS
    }

    analyzed_assets = []

    for asset in ASSETS:
        score = calculate_asset_risk(asset)

        analyzed_assets.append({
            **asset,
            "risk_score": score,
            "calculated_risk": get_risk_level(score)
        })

    attack_paths = []

    for connection in CONNECTIONS:
        source = asset_lookup.get(connection["source"])
        target = asset_lookup.get(connection["target"])

        if not source or not target:
            continue

        source_score = calculate_asset_risk(source)
        target_score = calculate_asset_risk(target)

        path_score = round(
            (source_score + target_score) / 2
        )

        attack_paths.append({
            "source": source["name"],
            "target": target["name"],
            "relationship": connection["relationship"],
            "risk_score": path_score,
            "risk_level": get_risk_level(path_score),
            "recommendation": (
                "Review access permissions, apply security updates, "
                "and enforce least-privilege access."
            )
        })

    high_risk_paths = sum(
        1 for path in attack_paths
        if path["risk_level"] in ("High", "Critical")
    )

    return {
        "status": "completed",
        "module": "Cross-Platform Attack Path Analysis",
        "analysis_type": "Rule-based demo analysis",
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "total_assets": len(analyzed_assets),
        "total_connections": len(CONNECTIONS),
        "total_attack_paths": len(attack_paths),
        "high_risk_paths": high_risk_paths,
        "assets": analyzed_assets,
        "attack_paths": attack_paths,
        "message": (
            "Potential attack paths identified for security review."
            if attack_paths
            else "No attack paths identified in the supplied demo data."
        )
    }