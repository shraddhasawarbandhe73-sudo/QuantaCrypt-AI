import json
import os
import subprocess
from pathlib import Path
from datetime import datetime, timezone


PROJECT_ROOT = Path(__file__).resolve().parent.parent
FRONTEND_DIR = PROJECT_ROOT / "frontend"


def run_npm_command(arguments):
    try:
        result = subprocess.run(
            (["cmd", "/c", "npm.cmd"] if os.name == "nt" else ["npm"]) + arguments,
            cwd=str(FRONTEND_DIR),
            capture_output=True,
            text=True,
            timeout=120
        )

        output = result.stdout.strip()

        if not output:
            return None, result.stderr.strip() or "No output received."

        return json.loads(output), None

    except subprocess.TimeoutExpired:
        return None, "npm command timed out."

    except json.JSONDecodeError:
        return None, "Could not parse npm JSON response."

    except FileNotFoundError:
        return None, "Node.js or npm was not found."

    except Exception as error:
        return None, str(error)


def analyze_software_supply_chain():

    package_file = FRONTEND_DIR / "package.json"
    lock_file = FRONTEND_DIR / "package-lock.json"

    if not package_file.exists() or not lock_file.exists():
        return {
            "status": "error",
            "message": "package.json or package-lock.json is missing."
        }

    try:
        with open(package_file, "r", encoding="utf-8") as file:
            package_data = json.load(file)

        with open(lock_file, "r", encoding="utf-8") as file:
            lock_data = json.load(file)

    except Exception as error:
        return {
            "status": "error",
            "message": str(error)
        }

    dependencies = lock_data.get("packages", {})

    inventory = []

    for name, details in dependencies.items():

        if not name.startswith("node_modules/"):
            continue

        inventory.append({
            "name": name.replace("node_modules/", "", 1),
            "version": details.get("version", "Unknown"),
            "license": details.get("license", "Not specified"),
            "direct": (
                name.replace("node_modules/", "", 1)
                in package_data.get("dependencies", {})
                or name.replace("node_modules/", "", 1)
                in package_data.get("devDependencies", {})
            )
        })

    audit_data, audit_error = run_npm_command(
        ["audit", "--json"]
    )

    outdated_data, outdated_error = run_npm_command(
        ["outdated", "--json"]
    )

    vulnerabilities = []
    counts = {
        "critical": 0,
        "high": 0,
        "moderate": 0,
        "low": 0,
        "info": 0
    }

    if audit_data:
        audit_vulnerabilities = audit_data.get(
            "vulnerabilities", {}
        )

        for name, details in audit_vulnerabilities.items():

            severity = details.get("severity", "unknown").lower()

            if severity in counts:
                counts[severity] += 1

            vulnerabilities.append({
                "package": name,
                "severity": severity,
                "is_direct": details.get("isDirect", False),
                "affected_range": details.get("range", "Unknown"),
                "fix_available": details.get("fixAvailable", False)
            })

    outdated_packages = []

    if outdated_data:
        for name, details in outdated_data.items():

            if not isinstance(details, dict):
                continue

            outdated_packages.append({
                "package": name,
                "current": details.get("current", "Unknown"),
                "wanted": details.get("wanted", "Unknown"),
                "latest": details.get("latest", "Unknown")
            })

    recommendations = []

    if counts["critical"] > 0:
        recommendations.append(
            "Immediately investigate and fix critical vulnerabilities."
        )

    if counts["high"] > 0:
        recommendations.append(
            "Prioritize updating packages with high severity vulnerabilities."
        )

    if vulnerabilities:
        recommendations.append(
            "Review affected dependency versions and available security fixes."
        )
    else:
        recommendations.append(
            "No known vulnerabilities were reported by npm audit."
        )

    if outdated_packages:
        recommendations.append(
            "Review outdated packages and plan safe updates."
        )

    recommendations.append(
        "Run dependency security audits regularly."
    )

    return {
        "status": "completed",
        "module": "Software Supply Chain Protection",
        "analysis_type": "NPM dependency security audit",
        "scan_time": datetime.now(timezone.utc).isoformat(),

        "total_dependencies": len(inventory),
        "direct_dependencies": sum(
            1 for item in inventory if item["direct"]
        ),

        "vulnerability_counts": counts,
        "total_vulnerabilities": len(vulnerabilities),

        "vulnerabilities": vulnerabilities,
        "outdated_packages": outdated_packages,
        "total_outdated_packages": len(outdated_packages),

        "dependency_inventory": inventory,
        "recommendations": recommendations,

        "audit_error": audit_error,
        "outdated_scan_error": outdated_error,

        "important_note": (
            "This module scans the frontend npm dependency lockfile. "
            "It does not scan Python dependencies, operating systems, "
            "or external infrastructure. npm audit requires network access "
            "to retrieve current vulnerability information."
        )
    }