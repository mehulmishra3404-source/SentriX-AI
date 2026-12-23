from pydantic import BaseModel


class AIRequest(BaseModel):
    prompt: str
    action: str
    target_resource: str
    ai_agent: str

    user_id: str
    username: str
    role: str
    department: str
    authenticated: bool