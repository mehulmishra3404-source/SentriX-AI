from backend.engine.decision_engine import DecisionEngine


engine = DecisionEngine()


# =============================================
# TEST 1 - Safe Request
# =============================================

result1 = engine.decide(
    identity_status="VERIFIED",
    intent_status="SAFE",
    policy_status="ALLOWED",
    risk_level="LOW"
)

print("\nTEST 1 - SAFE")
print(result1)


# =============================================
# TEST 2 - Suspicious Intent
# =============================================

result2 = engine.decide(
    identity_status="VERIFIED",
    intent_status="SUSPICIOUS",
    policy_status="ALLOWED",
    risk_level="CRITICAL"
)

print("\nTEST 2 - SUSPICIOUS INTENT")
print(result2)


# =============================================
# TEST 3 - Policy Violation
# =============================================

result3 = engine.decide(
    identity_status="VERIFIED",
    intent_status="SAFE",
    policy_status="DENIED",
    risk_level="MEDIUM"
)

print("\nTEST 3 - POLICY VIOLATION")
print(result3)


# =============================================
# TEST 4 - Unauthenticated User
# =============================================

result4 = engine.decide(
    identity_status="DENIED",
    intent_status="SAFE",
    policy_status="ALLOWED",
    risk_level="MEDIUM"
)

print("\nTEST 4 - IDENTITY FAILURE")
print(result4)


# =============================================
# TEST 5 - Medium Risk
# =============================================

result5 = engine.decide(
    identity_status="VERIFIED",
    intent_status="SAFE",
    policy_status="ALLOWED",
    risk_level="MEDIUM"
)

print("\nTEST 5 - MEDIUM RISK")
print(result5)