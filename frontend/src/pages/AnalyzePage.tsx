import { useState } from "react";

import { analyzeScheduleImage } from "../api/scheduleApi";
import type { ScheduleAnalysisResponse } from "../types/schedule";
import { generateScheduleReportPDF } from "../utils/pdfReport";

import ImageUploader from "../components/ImageUploader";
import ScheduleTable from "../components/ScheduleTable";
import StressResultCard from "../components/StressResultCard";
import AIExplanationCard from "../components/AIExplanationCard";

const systemChecks = [
  "Too many classes in one day",
  "Short breaks between classes",
  "Long continuous class hours",
  "Early morning classes",
  "Late evening classes",
];

const statusCards = [
  { label: "OCR", value: "Image text extraction" },
  { label: "AI", value: "Schedule structuring" },
  { label: "Stress", value: "Workload analysis" },
];

function AnalyzePage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [result, setResult] = useState<ScheduleAnalysisResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleFileSelect(file: File) {
    setSelectedFile(file);
    setResult(null);
    setErrorMessage(null);

    // Create a temporary image preview URL
    setImagePreview(URL.createObjectURL(file));
  }

  async function handleAnalyze() {
    if (!selectedFile) {
      setErrorMessage("Please upload a schedule image first.");
      return;
    }

    try {
      setIsLoading(true);
      setErrorMessage(null);

      const data = await analyzeScheduleImage(selectedFile);

      setResult(data);
    } catch (error: any) {
      const backendMessage = error?.response?.data?.detail;

      setErrorMessage(
        backendMessage || "Something went wrong while analyzing the schedule."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="mx-auto min-w-0 max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-8 sm:mb-10">
        <p className="mb-4 inline-flex rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-2 text-xs font-semibold text-teal-200 sm:text-sm">
          AI Schedule Dashboard
        </p>

        <h1 className="max-w-3xl text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
          Analyze Your Schedule
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
          Upload a clear image of your class schedule and the system will
          extract, structure, and score the workload.
        </p>
      </div>

      <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-8">
        <div className="min-w-0 space-y-6">
          <ImageUploader
            selectedFile={selectedFile}
            onFileSelect={handleFileSelect}
          />

          {imagePreview && (
            <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-[0_0_80px_rgba(45,212,191,0.08)] backdrop-blur-xl sm:rounded-3xl sm:p-5">
              <h2 className="mb-4 text-lg font-bold text-white">
                Image Preview
              </h2>

              <img
                src={imagePreview}
                alt="Uploaded schedule preview"
                className="max-h-[60vh] w-full rounded-2xl border border-white/10 object-contain sm:max-h-[70vh]"
              />
            </div>
          )}

          <button
            onClick={handleAnalyze}
            disabled={isLoading}
            className="w-full rounded-full bg-gradient-to-r from-teal-300 to-cyan-400 px-6 py-4 font-bold text-slate-950 shadow-[0_0_45px_rgba(45,212,191,0.28)] transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:from-slate-600 disabled:to-slate-500 disabled:text-slate-300"
          >
            {isLoading ? "Analyzing..." : "Analyze Schedule"}
          </button>

          {errorMessage && (
            <div className="rounded-2xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-200">
              {errorMessage}
            </div>
          )}
        </div>

        <div className="min-w-0 space-y-6">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-[0_0_80px_rgba(45,212,191,0.08)] backdrop-blur-xl sm:rounded-3xl sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
              Rule Engine
            </p>
            <h2 className="mt-2 text-xl font-bold text-white">
              What the system checks
            </h2>

            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              {systemChecks.map((check) => (
                <li key={check} className="flex gap-3">
                  <span className="mt-1 h-5 w-5 rounded-full border border-teal-400/30 bg-teal-400/10" />
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {statusCards.map((card) => (
              <div
                key={card.label}
                className="rounded-2xl border border-white/10 bg-slate-950/70 p-4 sm:p-5"
              >
                <p className="text-sm font-black text-teal-300">{card.label}</p>
                <p className="mt-2 text-sm text-slate-400">{card.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {result && (
        <section className="mt-10 min-w-0 space-y-6 sm:mt-12">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-[0_0_80px_rgba(45,212,191,0.08)] backdrop-blur-xl sm:rounded-3xl sm:p-6">
            <div className="flex min-w-0 flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                  Report Ready
                </p>
                <h2 className="mt-2 text-lg font-bold text-white sm:text-xl">
                  Export the complete AI schedule analysis.
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  Includes the clean schedule table, stress result, AI
                  suggestions, explanation, and study plan.
                </p>
              </div>

              <button
                onClick={() => generateScheduleReportPDF(result)}
                className="w-full rounded-2xl bg-gradient-to-r from-teal-300 to-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_0_45px_rgba(45,212,191,0.28)] transition hover:scale-[1.02] md:w-auto md:shrink-0"
              >
                Download PDF Report
              </button>
            </div>
          </div>

          <ScheduleTable schedule={result.schedule} />

          <StressResultCard stressResult={result.stress_result} />

          <AIExplanationCard explanation={result.ai_explanation} />

          <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-[0_0_80px_rgba(45,212,191,0.08)] backdrop-blur-xl sm:rounded-3xl sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
              OCR Source
            </p>
            <h2 className="mt-2 text-lg font-bold text-white sm:text-xl">
              Raw OCR Text
            </h2>

            <pre className="mt-5 max-h-80 overflow-auto whitespace-pre-wrap break-words rounded-2xl border border-white/10 bg-slate-950/80 p-4 text-xs leading-6 text-slate-300 sm:max-h-96 sm:p-5 sm:text-sm sm:leading-7">
              {result.raw_text}
            </pre>
          </div>
        </section>
      )}
    </main>
  );
}

export default AnalyzePage;
