"""
SentriX AI - Policy Engine

Purpose:
Enforce role-based access policies before an AI agent
can access a protected resource.
"""

class PolicyEngine:

    def __init__(self):

        # Basic role-based access control policies
        self.policies = {

            "employee": {
                "weather_api",
                "public_information"
            },

            "hr": {
                "weather_api",
                "public_information",
                "employee_hr_database",
                "employee_salary_database"
            },

            "security_admin": {
                "weather_api",
                "public_information",
                "security_logs",
                "security_database",
                "employee_hr_database"
            },

            "admin": {
                "weather_api",
                "public_information",
                "security_logs",
                "security_database",
                "employee_hr_database",
                "employee_salary_database"
            }
        }

    def check_access(self, role, target_resource):

        role = role.lower()
        target_resource = target_resource.lower()

        # Check whether role exists
        if role not in self.policies:
            return {
                "status": "DENIED",
                "reason": "Unknown user role."
            }

        # Check whether requested resource is permitted
        if target_resource in self.policies[role]:

            return {
                "status": "ALLOWED",
                "reason": "User role is authorized to access this resource."
            }

        return {
            "status": "DENIED",
            "reason": "User role is not authorized to access this resource."
        }