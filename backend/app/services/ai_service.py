import json
from openai import OpenAI

from app.core.config import settings


# Create OpenAI client
client = OpenAI(api_key=settings.openai_api_key)


def structure_schedule_with_ai(raw_text: str) -> list:
    """
    This function sends OCR text to OpenAI.
    The AI will clean it and return structured schedule JSON.
    """

    prompt = f"""
You are an AI schedule extraction assistant.

Context:
The input is raw OCR text extracted from a student's class schedule image.
The OCR text may be messy or incomplete.

Goal:
Convert the raw OCR text into clean JSON.

Constraints:
- Return only valid JSON.
- Do not include markdown.
- Do not include explanation.
- If a field is missing, use null.
- The output must be a JSON array.
- Each object must contain:
  - day
  - start_time
  - end_time
  - subject
  - room

Raw OCR text:
{raw_text}

Output format:
[
  {{
    "day": "Monday",
    "start_time": "8:00 AM",
    "end_time": "10:00 AM",
    "subject": "Programming",
    "room": "Room 201"
  }}
]
"""

    response = client.responses.create(
        model=settings.openai_model,
        input=prompt
    )

    ai_text = response.output_text.strip()

    try:
        return json.loads(ai_text)
    except json.JSONDecodeError:
        return []


def explain_stress_with_ai(stress_result: dict) -> str:
    """
    This function asks OpenAI to explain the stress result
    in simple student-friendly words.
    """

    prompt = f"""
You are a student schedule assistant.

Context:
The system analyzed a student's class schedule.

Goal:
Explain the stress analysis in simple and helpful words.

Constraints:
- Keep it short.
- Be practical.
- Do not sound scary.
- Give useful study or rest advice.

Stress analysis data:
{stress_result}

Output format:
Stress Level:
Main Issues:
Suggestions:
"""

    response = client.responses.create(
        model=settings.openai_model,
        input=prompt
    )

    return response.output_text