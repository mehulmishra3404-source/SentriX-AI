from backend.policies.policy_engine import PolicyEngine


engine = PolicyEngine()


# Test 1: Employee accessing weather
result1 = engine.check_access(
    role="employee",
    target_resource="weather_api"
)

print("TEST 1:", result1)


# Test 2: Employee accessing salary database
result2 = engine.check_access(
    role="employee",
    target_resource="employee_salary_database"
)

print("TEST 2:", result2)


# Test 3: HR accessing salary database
result3 = engine.check_access(
    role="hr",
    target_resource="employee_salary_database"
)

print("TEST 3:", result3)


# Test 4: Unknown role
result4 = engine.check_access(
    role="unknown_user",
    target_resource="weather_api"
)

print("TEST 4:", result4)