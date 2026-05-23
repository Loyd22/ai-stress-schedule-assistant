// This describes one class schedule row.
export type ScheduleItem = {
  day: string | null;
  start_time: string | null;
  end_time: string | null;
  subject: string | null;
  room: string | null;
};

// This describes the stress analysis result.
export type StressResult = {
  stress_level: "Low" | "Moderate" | "High";
  issues: string[];
  suggestions: string[];
};

// This describes the full response from the backend.
export type ScheduleAnalysisResponse = {
  raw_text: string;
  schedule: ScheduleItem[];
  stress_result: StressResult;
  ai_explanation: string;
};