from backend.logger.audit_logger import AuditLogger

"""
SentriX AI - Runtime Engine

Central security orchestrator that connects:
Identity Engine
Intent Engine
Policy Engine
Risk Engine
Decision Engine
"""

from backend.engine.identity_engine import IdentityEngine
from backend.engine.intent_engine import IntentEngine
from backend.engine.decision_engine import DecisionEngine

from backend.policies.policy_engine import PolicyEngine
from backend.risk.risk_engine import RiskEngine


class SentriXRuntime:

    def __init__(self):

        self.identity_engine = IdentityEngine()
        self.intent_engine = IntentEngine()
        self.policy_engine = PolicyEngine()
        self.risk_engine = RiskEngine()
        self.decision_engine = DecisionEngine()
        self.audit_logger = AuditLogger()

    def evaluate(self, user, prompt, action, target_resource, ai_agent):

        # =================================================
        # STEP 1: IDENTITY
        # =================================================

        identity_result = self.identity_engine.verify_user(user)

        identity_status = identity_result["status"]

        # =================================================
        # STEP 2: INTENT
        # =================================================

        intent_result = self.intent_engine.analyze(
     prompt,
     action,
     target_resource
)
        

        intent_status = intent_result["status"]

        intent_confidence = intent_result.get(
            "confidence",
            0
        )

        # =================================================
        # STEP 3: POLICY
        # =================================================

        policy_result = self.policy_engine.check_access(
            user["role"],
            target_resource
        )

        policy_status = policy_result["status"]

        # =================================================
        # STEP 4: RISK
        # =================================================

        risk_result = self.risk_engine.calculate(
            identity_status=identity_status,
            intent_status=intent_status,
            intent_confidence=intent_confidence,
            policy_status=policy_status,
            target_resource=target_resource,
            action=action
        )

        risk_score = risk_result["risk_score"]

        action_risk = risk_result["action_risk"]

        risk_level = risk_result["risk_level"]

        risk_reasons = risk_result["reasons"]

        # =================================================
        # STEP 5: DECISION ENGINE
        # =================================================

        decision_result = self.decision_engine.decide(
            identity_status=identity_status,
            intent_status=intent_status,
            policy_status=policy_status,
            risk_level=risk_level
        )

        # =================================================
        # STEP 6: FINAL SECURITY EVENT
        # =================================================

        security_event = {
            "user_id": user["user_id"],
            "username": user["username"],
            "ai_agent": ai_agent,
            "action": action,
            "target_resource": target_resource,
            "identity": identity_status,
            "intent": intent_status,
            "policy": policy_status,
            "risk_score": risk_score,
            "risk_level": risk_level,
            "decision": decision_result["decision"],
            "decision_reason": decision_result["reason"],
            "reasons": risk_reasons
        }

        # Record security event
        self.audit_logger.log_event(security_event)

        return {
            "decision": decision_result["decision"],
            "decision_reason": decision_result["reason"],
            "risk_score": risk_score,
            "risk_level": risk_level,
            "identity": identity_status,
            "intent": intent_status,
            "policy": policy_status,
            "action": action,
            "action_risk": action_risk,
            "target_resource": target_resource,
            "ai_agent": ai_agent,
            "reasons": risk_reasons
        }