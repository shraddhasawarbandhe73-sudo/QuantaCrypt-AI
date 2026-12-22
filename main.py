```python
from fastapi import FastAPI
from datetime import datetime, timezone

app = FastAPI(
    title="QuantaCrypt AI",
    description="AI-Powered Enterprise Cybersecurity Platform",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "project": "QuantaCrypt AI",
        "founder": "Shraddha Pradip Sawarbandhe",
        "status": "Backend is running",
        "version": "1.0.0",
        "message": "Welcome to QuantaCrypt AI"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "QuantaCrypt AI Backend",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }


@app.get("/api/v1")
def api_info():
    return {
        "api": "QuantaCrypt AI",
        "version": "v1",
        "status": "active",
        "modules": [
            "Smart Data Exfiltration & Credential Guardian",
            "Cross-Platform Attack Path Prediction",
            "AI Agent & Shadow AI Security",
            "Software Supply Chain Protection",
            "Deepfake & Business Fraud Protection"
        ]
    }
```