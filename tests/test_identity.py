from engine.identity_engine import IdentityEngine

engine = IdentityEngine()

user = {
    "name": "Rahul",
    "role": "HR",
    "authenticated": True
}

result = engine.verify_user(user)

print(result)