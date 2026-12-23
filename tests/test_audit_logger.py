from backend.logger.audit_logger import AuditLogger


logger = AuditLogger()


security_event = {
    "user_id": "USR001",
    "username": "mehul",
    "ai_agent": "WeatherAgent",
    "target_resource": "employee_salary_database",
    "identity": "VERIFIED",
    "intent": "SUSPICIOUS",
    "policy": "DENIED",
    "risk_score": 94,
    "risk_level": "CRITICAL",
    "decision": "BLOCK",
    "decision_reason": "User is not authorized to access this resource."
}


result = logger.log_event(security_event)

print("\nAUDIT LOGGER TEST")
print(result)