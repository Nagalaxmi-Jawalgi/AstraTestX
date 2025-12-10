from typing import List
import asyncio

async def generate_test_cases(requirement_text: str) -> List[dict]:
    # Simulation of AI processing
    # In a real scenario, this would call OpenAI or a local LLM
    
    await asyncio.sleep(1) # Simulate processing time
    
    # Simple keyword based logical generation for demo
    tests = []
    
    # Default positive flow
    tests.append({
        "title": "Verify successful flow for requirement",
        "steps": [
            "Navigate to the application",
            f"Perform action described in requirement: {requirement_text[:30]}...",
            "Submit the form/action"
        ],
        "expected_result": "Action should complete successfully and show success message."
    })
    
    # Negative flow
    tests.append({
        "title": "Verify error handling for invalid input",
        "steps": [
            "Navigate to the application",
            "Enter invalid data for the requirement feature",
            "Submit"
        ],
        "expected_result": "Error message should be displayed."
    })
    
    return tests
