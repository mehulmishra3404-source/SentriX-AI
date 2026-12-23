from backend.risk.action_risk_engine import ActionRiskEngine


class RiskEngine:

    def __init__(self):
        self.action_risk_engine = ActionRiskEngine()

    def calculate(
        self,
        identity_status,
        intent_status,
        intent_confidence,
        policy_status,
        target_resource,
        action
    ):

        risk_score = 0
        reasons = []

        # Identity Risk
        if identity_status != "VERIFIED":
            risk_score += 40
            reasons.append("Identity verification failed.")

        # Intent Risk
        if intent_status == "SUSPICIOUS":
            risk_score += intent_confidence * 0.5
            reasons.append("Suspicious intent detected.")

        # Policy Risk
        if policy_status != "ALLOWED":
            risk_score += 35
            reasons.append("Policy violation detected.")

        # Resource Sensitivity
        sensitive_resources = {
            "employee_salary_database",
            "employee_hr_database",
            "security_database",
            "security_logs"
        }

        if target_resource in sensitive_resources:
            risk_score += 10
            reasons.append("Sensitive resource requested.")

        # Action Risk
        action_result = self.action_risk_engine.calculate(action)

        action_risk = action_result["action_risk"]

        risk_score += action_risk

        if action_risk >= 70:
            reasons.append("High-risk or unknown action detected.")

        # Normalize score
        risk_score = min(round(risk_score), 100)

        # Determine risk level
        if risk_score >= 80:
            risk_level = "CRITICAL"
        elif risk_score >= 60:
            risk_level = "HIGH"
        elif risk_score >= 30:
            risk_level = "MEDIUM"
        else:
            risk_level = "LOW"

        return {
            "risk_score": risk_score,
            "risk_level": risk_level,
            "action": action,
            "action_risk": action_risk,
            "reasons": reasons
        }