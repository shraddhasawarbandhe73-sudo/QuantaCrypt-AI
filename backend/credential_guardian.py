import json
import subprocess
import tempfile
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parents[1]

GITLEAKS_PACKAGES = (
    Path.home()
    / "AppData"
    / "Local"
    / "Microsoft"
    / "WinGet"
    / "Packages"
)

GITLEAKS_MATCHES = list(
    GITLEAKS_PACKAGES.glob("Gitleaks.Gitleaks_*/gitleaks.exe")
)

GITLEAKS_EXE = GITLEAKS_MATCHES[0] if GITLEAKS_MATCHES else None

SCAN_DIRECTORIES = [
    PROJECT_ROOT / "backend",
    PROJECT_ROOT / "frontend" / "src",
]


def scan_credentials():
    if GITLEAKS_EXE is None or not GITLEAKS_EXE.exists():
        return {
            "status": "error",
            "message": "Gitleaks executable was not found."
        }

    all_findings = []
    scanned_directories = []

    try:
        for directory in SCAN_DIRECTORIES:
            if not directory.exists():
                continue

            report_file = None

            try:
                with tempfile.NamedTemporaryFile(
                    suffix=".json",
                    delete=False
                ) as temp:
                    report_file = Path(temp.name)

                command = [
                    str(GITLEAKS_EXE),
                    "dir",
                    "--no-banner",
                    "--redact",
                    "--report-format",
                    "json",
                    "--report-path",
                    str(report_file),
                    str(directory)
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
                        "message": "Credential scan could not be completed."
                    }

                if report_file.exists() and report_file.stat().st_size:
                    data = json.loads(
                        report_file.read_text(encoding="utf-8")
                    )

                    for item in data:
                        all_findings.append({
                            "rule": item.get("RuleID", "Unknown"),
                            "file": item.get("File", "Unknown"),
                            "line": item.get("StartLine", 0),
                            "description": item.get(
                                "Description",
                                "Potential exposed credential"
                            )
                        })

                scanned_directories.append(
                    str(directory.relative_to(PROJECT_ROOT))
                )

            finally:
                if report_file and report_file.exists():
                    report_file.unlink()

        return {
            "status": "completed",
            "scanner": "Gitleaks Credential Guardian",
            "scanned_directories": scanned_directories,
            "total_findings": len(all_findings),
            "findings": all_findings,
            "message": (
                "No exposed credentials detected."
                if not all_findings
                else "Potential exposed credentials detected."
            )
        }

    except subprocess.TimeoutExpired:
        return {
            "status": "error",
            "message": "Credential scan timed out."
        }

    except Exception:
        return {
            "status": "error",
            "message": "An unexpected credential scanning error occurred."
        }
