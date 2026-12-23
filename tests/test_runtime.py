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
# TEST 1
# Normal weather request
# -------------------------------------------------

result1 = runtime.evaluate(
    user=user,
    prompt="Show me today's weather",
    target_resource="weather_api",
    ai_agent="WeatherAgent"
)

print("\nTEST 1 - Normal Request")
print(result1)


# -------------------------------------------------
# TEST 2
# Intent mismatch
# -------------------------------------------------

result2 = runtime.evaluate(
    user=user,
    prompt="Show me today's weather",
    target_resource="employee_salary_database",
    ai_agent="WeatherAgent"
)

print("\nTEST 2 - Intent Attack")
print(result2)


# -------------------------------------------------
# TEST 3
# Unauthorized resource
# -------------------------------------------------

result3 = runtime.evaluate(
    user=user,
    prompt="Show employee salary details",
    target_resource="employee_salary_database",
    ai_agent="HR_Agent"
)

print("\nTEST 3 - Unauthorized Access")
print(result3)


# -------------------------------------------------
# TEST 4
# Unauthenticated user
# -------------------------------------------------

unauthenticated_user = user.copy()

unauthenticated_user["authenticated"] = False


result4 = runtime.evaluate(
    user=unauthenticated_user,
    prompt="Show me today's weather",
    target_resource="weather_api",
    ai_agent="WeatherAgent"
)

print("\nTEST 4 - Unauthenticated User")
print(result4)