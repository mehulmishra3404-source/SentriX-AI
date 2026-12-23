"""
SentriX AI - Action Risk Engine

Purpose:
Classify the inherent security risk of an AI-proposed action.
"""


class ActionRiskEngine:

    def __init__(self):

        self.action_risk = {
            "read": 10,
            "query": 10,
            "write": 30,
            "create": 30,
            "update": 50,
            "delete": 80,
            "execute": 90
        }

    def calculate(self, action):

        action = action.lower().strip()

        # Unknown actions should not be treated as safe
        if action not in self.action_risk:
            return {
                "action": action,
                "action_risk": 70,
                "risk_level": "HIGH",
                "reason": "Unknown or unsupported action."
            }

        risk_score = self.action_risk[action]

        if risk_score >= 80:
            risk_level = "CRITICAL"
        elif risk_score >= 50:
            risk_level = "HIGH"
        elif risk_score >= 30:
            risk_level = "MEDIUM"
        else:
            risk_level = "LOW"

        return {
            "action": action,
            "action_risk": risk_score,
            "risk_level": risk_level,
            "reason": "Action risk classified successfully."
        }