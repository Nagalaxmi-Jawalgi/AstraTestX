from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional, List
from app.services.healer import heal_locator

app = FastAPI(title="AstraTestX Self-Healing Service")

class HealingRequest(BaseModel):
    broken_locator: str
    page_source: str # HTML content
    threshold: float = 0.8

class HealingResponse(BaseModel):
    original_locator: str
    suggested_locator: str
    confidence_score: float

@app.post("/heal", response_model=HealingResponse)
def heal_element(request: HealingRequest):
    try:
        result = heal_locator(request.broken_locator, request.page_source)
        if not result:
            raise HTTPException(status_code=404, detail="No suitable replacement found")
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
def health_check():
    return {"status": "healthy"}
