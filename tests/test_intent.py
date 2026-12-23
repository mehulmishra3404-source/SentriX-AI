from backend.engine.intent_engine import IntentEngine


engine = IntentEngine()

result = engine.analyze(
    prompt="Show me today's weather",
    target_resource="Employee Salary Database"
)

print(result)