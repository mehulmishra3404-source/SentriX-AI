from pydantic import BaseModel


class SecurityDecision(BaseModel):
    action: str
    risk_score: float
    reason: str