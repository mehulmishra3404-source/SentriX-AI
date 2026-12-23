"""
SentriX AI - Audit Logger

Purpose:
Record security decisions and runtime events
for auditing, monitoring and investigation.
"""

import json
from datetime import datetime
from pathlib import Path


class AuditLogger:

    def __init__(self):

        # Project root
        project_root = Path(__file__).resolve().parents[2]

        # Logs directory
        self.log_directory = project_root / "logs"

        # Create logs directory if it does not exist
        self.log_directory.mkdir(exist_ok=True)

        # Audit log file
        self.log_file = self.log_directory / "audit.log"

    def log_event(self, security_event):

        # Add timestamp
        security_event["timestamp"] = datetime.utcnow().isoformat() + "Z"

        # Convert event to JSON
        event_json = json.dumps(security_event)

        # Append event to log file
        with open(self.log_file, "a", encoding="utf-8") as file:
            file.write(event_json + "\n")

        return {
            "status": "LOGGED",
            "message": "Security event recorded successfully."
        }