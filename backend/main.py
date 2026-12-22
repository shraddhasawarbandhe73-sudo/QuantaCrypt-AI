from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime, timezone
import os

from backend.security_scanner import scan_repository
from backend.credential_guardian import scan_credentials
from backend.attack_path_predictor import analyze_attack_paths
from backend.ai_agent_security import analyze_ai_agents
from backend.software_supply_chain import analyze_software_supply_chain
from backend.business_fraud_protection import (
    FraudAnalysisRequest,
    analyze_business_fraud
)

app = FastAPI(title="QuantaCrypt AI", version="1.0.0")

frontend_origin = os.getenv(
    "FRONTEND_ORIGIN",
    "http://localhost:5173"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[frontend_origin],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "project": "QuantaCrypt AI",
        "founder": "Shraddha Pradip Sawarbandhe",
        "status": "Backend is running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }


@app.post("/security/scan")
def security_scan():
    return scan_repository()


@app.post("/security/credentials/scan")
def credential_scan():
    return scan_credentials()


@app.post("/security/attack-path/analyze")
def attack_path_analysis():
    return analyze_attack_paths()


@app.post("/security/ai-agents/analyze")
def ai_agent_security():
    return analyze_ai_agents()


@app.post("/security/supply-chain/analyze")
def software_supply_chain_analysis():
    return analyze_software_supply_chain()


@app.post("/security/business-fraud/analyze")
def business_fraud_analysis(data: FraudAnalysisRequest):
    return analyze_business_fraud(data)
