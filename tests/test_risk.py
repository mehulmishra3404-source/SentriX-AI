from backend.risk.risk_engine import RiskEngine


engine = RiskEngine()


# -----------------------------------------
# TEST 1 - Safe Request
# -----------------------------------------

result1 = engine.calculate(
    identity_status="VERIFIED",
    intent_status="SAFE",
    intent_confidence=0,
    policy_status="ALLOWED",
    target_resource="weather_api"
)

print("\nTEST 1 - Safe Request")
print(result1)


# -----------------------------------------
# TEST 2 - Suspicious Intent
# -----------------------------------------

result2 = engine.calculate(
    identity_status="VERIFIED",
    intent_status="SUSPICIOUS",
    intent_confidence=98,
    policy_status="DENIED",
    target_resource="employee_salary_database"
)

print("\nTEST 2 - Suspicious Request")
print(result2)


# -----------------------------------------
# TEST 3 - Policy Violation
# -----------------------------------------

result3 = engine.calculate(
    identity_status="VERIFIED",
    intent_status="SAFE",
    intent_confidence=100,
    policy_status="DENIED",
    target_resource="employee_salary_database"
)

print("\nTEST 3 - Policy Violation")
print(result3)


# -----------------------------------------
# TEST 4 - Identity Failure
# -----------------------------------------

result4 = engine.calculate(
    identity_status="DENIED",
    intent_status="SAFE",
    intent_confidence=100,
    policy_status="DENIED",
    target_resource="security_database"
)

print("\nTEST 4 - Identity Failure")
print(result4)