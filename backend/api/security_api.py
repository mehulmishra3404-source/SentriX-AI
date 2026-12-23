"""
SentriX AI - Security API

Provides the runtime security evaluation endpoint.
"""

from fastapi import APIRouter
from backend.core.runtime import SentriXRuntime
from backend.schemas.ai_request import AIRequest


router = APIRouter()

runtime = SentriXRuntime()


@router.post("/evaluate")
def evaluate_request(request: AIRequest):

    user = {
        "user_id": request.user_id,
        "username": request.username,
        "role": request.role,
        "department": request.department,
        "authenticated": request.authenticated
    }

    result = runtime.evaluate(
        user=user,
        prompt=request.prompt,
        action=request.action,
        target_resource=request.target_resource,
        ai_agent=request.ai_agent
    )

    return result