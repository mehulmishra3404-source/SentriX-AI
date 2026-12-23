"""
SentriX AI
FastAPI Entry Point
"""

from fastapi import FastAPI

from backend.api.security_api import router as security_router
from backend.api.audit_api import router as audit_router
app = FastAPI(
    title="SentriX AI",
    description="Semantic Runtime Security Firewall for AI Agents",
    version="1.0.0"
)

app.include_router(security_router)
app.include_router(audit_router)


@app.get("/")
def root():
    return {
        "system": "SentriX AI",
        "status": "RUNNING",
        "message": "Semantic security firewall is active."
    }