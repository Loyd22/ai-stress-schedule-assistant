from fastapi import APIRouter, UploadFile, File, HTTPException

from app.utils.image_utils import read_upload_image
from app.services.ocr_service import extract_text_from_image
from app.services.ai_service import structure_schedule_with_ai, explain_stress_with_ai
from app.services.stress_checker import check_schedule_stress


# Create a router for schedule-related API endpoints
router = APIRouter()


@router.post("/analyze")
async def analyze_schedule(file: UploadFile = File(...)):
    """
    This API endpoint receives a schedule image,
    extracts text, structures the schedule,
    checks stress level, and returns the full result.
    """

    try:
        # Convert uploaded file into image
        image = await read_upload_image(file)

        # Extract raw text using OCR
        raw_text = extract_text_from_image(image)

        if not raw_text.strip():
            raise HTTPException(
                status_code=400,
                detail="No text was detected. Please upload a clearer schedule image."
            )

        # Use OpenAI to clean the OCR text into structured schedule data
        schedule_data = structure_schedule_with_ai(raw_text)

        if not schedule_data:
            raise HTTPException(
                status_code=400,
                detail="The schedule could not be structured. Please upload a clearer image."
            )

        # Check schedule stress
        stress_result = check_schedule_stress(schedule_data)

        # Use OpenAI to explain the result
        ai_explanation = explain_stress_with_ai(stress_result)

        return {
            "raw_text": raw_text,
            "schedule": schedule_data,
            "stress_result": stress_result,
            "ai_explanation": ai_explanation
        }

    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )