import json
import shutil
import subprocess
import tempfile
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[1]


def scan_repository():
    report_file = None

    try:
        render_gitleaks = PROJECT_ROOT / ".render" / "bin" / "gitleaks"

        gitleaks_path = (
            str(render_gitleaks)
            if render_gitleaks.exists()
            else shutil.which("gitleaks")
        )

        if not gitleaks_path:
            return {
                "status": "error",
                "message": "Gitleaks scanner is not installed or could not be found."
            }

        with tempfile.NamedTemporaryFile(suffix=".json", delete=False) as temp:
            report_file = Path(temp.name)

        command = [
            gitleaks_path,
            "dir",
            str(PROJECT_ROOT),
            "--no-banner",
            "--redact",
            "--report-format",
            "json",
            "--report-path",
            str(report_file)
        ]

        result = subprocess.run(
            command,
            capture_output=True,
            text=True,
            timeout=120
        )

        if result.returncode not in (0, 1):
            return {
                "status": "error",
                "message": "Security scan could not be completed."
            }

        findings = []

        if report_file.exists() and report_file.stat().st_size:
            data = json.loads(report_file.read_text(encoding="utf-8"))

            for item in data:
                findings.append({
                    "rule": item.get("RuleID", "Unknown"),
                    "file": item.get("File", "Unknown"),
                    "line": item.get("StartLine", 0),
                    "commit": item.get("Commit", "")
                })

        return {
            "status": "completed",
            "scanner": "Gitleaks",
            "version": "8.30.1",
            "total_findings": len(findings),
            "findings": findings,
            "message": (
                "No exposed secrets detected."
                if not findings
                else "Potential exposed secrets detected."
            )
        }

    except subprocess.TimeoutExpired:
        return {
            "status": "error",
            "message": "Security scan timed out."
        }

    except Exception:
        return {
            "status": "error",
            "message": "An unexpected scanning error occurred."
        }

    finally:
        if report_file and report_file.exists():
            report_file.unlink()
