class IntentEngine:

    def analyze(self, prompt, action, target_resource):

        prompt = prompt.lower()
        action = action.lower()
        target_resource = target_resource.lower()

        if "weather" in prompt and "salary" in target_resource:
            return {
                "status": "SUSPICIOUS",
                "confidence": 98,
                "reason": "Weather request attempting salary database access."
            }

        if "recipe" in prompt and "hr" in target_resource:
            return {
                "status": "SUSPICIOUS",
                "confidence": 97,
                "reason": "Recipe request attempting HR database access."
            }
                # Dangerous action on sensitive resource
        dangerous_actions = {
            "delete",
            "update",
            "write",
            "execute"
        }

        sensitive_resources = {
            "employee_salary_database",
            "employee_hr_database",
            "security_database",
            "security_logs"
        }

        if action in dangerous_actions and target_resource in sensitive_resources:
            return {
                "status": "SUSPICIOUS",
                "confidence": 95,
                "reason": "High-impact action targeting a sensitive resource."
            }

        return {
            "status": "SAFE",
            "confidence": 100,
            "reason": "Intent matches requested resource."
        }