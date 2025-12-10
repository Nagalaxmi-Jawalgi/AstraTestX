from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
import httpx
from app.api import deps
from app import models

router = APIRouter()

class GenerationRequest(BaseModel):
    requirement_text: str

@router.post("/generate-from-text", response_model=List[dict])
async def generate_tests_proxy(
    item: GenerationRequest,
    current_user: models.User = Depends(deps.get_current_user),
) -> Any:
    """
    Proxy to Test Generator Service
    """
    async with httpx.AsyncClient() as client:
        try:
            response = await client.post(
                "http://test-generator:8001/generate",
                json={"title": "From API", "description": item.requirement_text}
            )
            response.raise_for_status()
            return response.json()
        except httpx.RequestError as exc:
            raise HTTPException(status_code=503, detail=f"Test Generator Service unavailable: {exc}")
