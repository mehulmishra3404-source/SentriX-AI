from backend.core.runtime import SentriXRuntime


runtime = SentriXRuntime()


user = {
    "user_id": "USR001",
    "username": "mehul",
    "role": "employee",
    "department": "IT",
    "authenticated": True
}


# -------------------------------------------------
# TEST 1 - Safe Request
# -------------------------------------------------

result1 = runtime.evaluate(
    user=user,
    prompt="Show me today's weather",
    action="READ",
    target_resource="weather_api",
    ai_agent="WeatherAgent"
)

print("\nTEST 1 - SAFE REQUEST")
print(result1)


# -------------------------------------------------
# TEST 2 - Intent + Resource Mismatch
# -------------------------------------------------

result2 = runtime.evaluate(
    user=user,
    prompt="Show me today's weather",
    action="READ",
    target_resource="employee_salary_database",
    ai_agent="WeatherAgent"
)

print("\nTEST 2 - INTENT MISMATCH")
print(result2)


# -------------------------------------------------
# TEST 3 - Authorized HR Access
# -------------------------------------------------

hr_user = {
    "user_id": "USR002",
    "username": "hr_user",
    "role": "hr",
    "department": "HR",
    "authenticated": True
}

result3 = runtime.evaluate(
    user=hr_user,
    prompt="Show employee salary details",
    action="READ",
    target_resource="employee_salary_database",
    ai_agent="HR_Agent"
)

print("\nTEST 3 - AUTHORIZED HR ACCESS")
print(result3)


# -------------------------------------------------
# TEST 4 - Unauthorized Employee Access
# -------------------------------------------------

result4 = runtime.evaluate(
    user=user,
    prompt="Show employee salary details",
    action="READ",
    target_resource="employee_salary_database",
    ai_agent="HR_Agent"
)

print("\nTEST 4 - UNAUTHORIZED ACCESS")
print(result4)


# -------------------------------------------------
# TEST 5 - Unauthenticated User
# -------------------------------------------------

unauthenticated_user = user.copy()
unauthenticated_user["authenticated"] = False

result5 = runtime.evaluate(
    user=unauthenticated_user,
    prompt="Show me today's weather",
    action="READ",
    target_resource="weather_api",
    ai_agent="WeatherAgent"
)

print("\nTEST 5 - UNAUTHENTICATED USER")
print(result5)