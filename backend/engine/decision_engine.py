"""
SentriX AI - Decision Engine

Purpose:
Convert security signals and risk assessment
into an enforcement decision.
"""


class DecisionEngine:

    def decide(
        self,
        identity_status,
        intent_status,
        policy_status,
        risk_level
    ):

        # =============================================
        # HARD SECURITY CONTROLS
        # =============================================

        if identity_status != "VERIFIED":

            return {
                "decision": "BLOCK",
                "reason": "User identity verification failed."
            }

        if policy_status != "ALLOWED":

            return {
                "decision": "BLOCK",
                "reason": "User is not authorized to access this resource."
            }

        if intent_status == "SUSPICIOUS":

            return {
                "decision": "BLOCK",
                "reason": "Suspicious intent detected."
            }

        # =============================================
        # RISK-BASED DECISION
        # =============================================

        if risk_level == "CRITICAL":

            return {
                "decision": "BLOCK",
                "reason": "Critical security risk detected."
            }

        if risk_level == "HIGH":

            return {
                "decision": "BLOCK",
                "reason": "High security risk detected."
            }

        if risk_level == "MEDIUM":

            return {
                "decision": "REVIEW",
                "reason": "Request requires additional security review."
            }

        # =============================================
        # LOW RISK
        # =============================================

        return {
            "decision": "ALLOW",
            "reason": "Security checks passed."
        }