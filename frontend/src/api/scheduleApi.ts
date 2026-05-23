import axios from "axios";
import type { ScheduleAnalysisResponse } from "../types/schedule";


// This gets the backend URL from the frontend .env file.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;


// This function sends the uploaded image to the FastAPI backend.
export async function analyzeScheduleImage(
  file: File
): Promise<ScheduleAnalysisResponse> {
  // FormData is used because we are uploading a file.
  const formData = new FormData();

  // The key must be "file" because the FastAPI endpoint expects "file".
  formData.append("file", file);

  const response = await axios.post<ScheduleAnalysisResponse>(
    `${API_BASE_URL}/api/schedule/analyze`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
}