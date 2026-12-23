from backend.risk.action_risk_engine import ActionRiskEngine


engine = ActionRiskEngine()


actions = [
    "READ",
    "WRITE",
    "UPDATE",
    "DELETE",
    "EXECUTE",
    "UNKNOWN"
]


for action in actions:

    result = engine.calculate(action)

    print(f"\nACTION: {action}")
    print(result)