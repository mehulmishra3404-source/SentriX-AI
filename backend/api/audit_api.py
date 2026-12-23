"""
SentriX AI - Audit API

Provides access to recorded security events
for monitoring and dashboard visualization.
"""

import json
from pathlib import Path

from fastapi import APIRouter


router = APIRouter()


# Locate the project's audit log
PROJECT_ROOT = Path(__file__).resolve().parents[2]
LOG_FILE = PROJECT_ROOT / "logs" / "audit.log"


@router.get("/audit-logs")
def get_audit_logs():

    events = []

    if not LOG_FILE.exists():
        return {
            "status": "SUCCESS",
            "total_events": 0,
            "events": []
        }

    with open(LOG_FILE, "r", encoding="utf-8") as file:

        for line in file:

            line = line.strip()

            if not line:
                continue

            try:
                events.append(json.loads(line))

            except json.JSONDecodeError:
                continue

    # Show newest events first
    events.reverse()

    return {
        "status": "SUCCESS",
        "total_events": len(events),
        "events": events
    }