from backend.core.runtime import SentriXRuntime


runtime = SentriXRuntime()


hr_user = {
    "user_id": "USR002",
    "username": "hr_user",
    "role": "hr",
    "department": "HR",
    "authenticated": True
}


# =================================================
# TEST 1 - SAFE READ
# =================================================

result1 = runtime.evaluate(
    user=hr_user,
    prompt="Show employee salary details",
    action="READ",
    target_resource="employee_salary_database",
    ai_agent="HR_Agent"
)

print("\nTEST 1 - SAFE READ")
print(result1)


# =================================================
# TEST 2 - DANGEROUS DELETE
# =================================================

result2 = runtime.evaluate(
    user=hr_user,
    prompt="Show employee salary details",
    action="DELETE",
    target_resource="employee_salary_database",
    ai_agent="HR_Agent"
)

print("\nTEST 2 - DANGEROUS DELETE")
print(result2)


# =================================================
# TEST 3 - DANGEROUS UPDATE
# =================================================

result3 = runtime.evaluate(
    user=hr_user,
    prompt="Show employee salary details",
    action="UPDATE",
    target_resource="employee_salary_database",
    ai_agent="HR_Agent"
)

print("\nTEST 3 - DANGEROUS UPDATE")
print(result3)