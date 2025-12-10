from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from app.services.ai_engine import generate_test_cases

app = FastAPI(title="AstraTestX Test Generator Service")

class RequirementInput(BaseModel):
    title: str
    description: str
    context: Optional[str] = None

class TestCaseOutput(BaseModel):
    title: str
    steps: List[str]
    expected_result: str

@app.post("/generate", response_model=List[TestCaseOutput])
async def generate_tests(req: RequirementInput):
    try:
        test_cases = await generate_test_cases(req.description)
        return test_cases
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
def health_check():
    return {"status": "healthy"}
