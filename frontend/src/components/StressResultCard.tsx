import type { StressResult } from "../types/schedule";


type StressResultCardProps = {
  stressResult: StressResult;
};


function StressResultCard({ stressResult }: StressResultCardProps) {
  const stressColor =
    stressResult.stress_level === "Low"
      ? "border-green-400/30 bg-green-400/10 text-green-300"
      : stressResult.stress_level === "Moderate"
      ? "border-yellow-400/30 bg-yellow-400/10 text-yellow-300"
      : "border-red-400/30 bg-red-400/10 text-red-300";

  return (
    <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-[0_0_80px_rgba(45,212,191,0.08)] backdrop-blur-xl sm:rounded-3xl sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
            Workload Signal
          </p>
          <h2 className="mt-2 text-lg font-bold text-white sm:text-xl">
            Stress Analysis
          </h2>
        </div>

        <div className={`inline-flex w-fit rounded-full border px-4 py-2 text-xs font-bold sm:text-sm ${stressColor}`}>
          {stressResult.stress_level} Stress
        </div>
      </div>

      <div className="mt-6 grid min-w-0 gap-5 md:grid-cols-2">
        <div className="min-w-0 rounded-2xl border border-white/10 bg-slate-950/60 p-4 sm:p-5">
          <h3 className="mb-3 font-semibold text-white">Detected Issues</h3>

          {stressResult.issues.length > 0 ? (
            <ul className="space-y-2 text-sm text-slate-300">
              {stressResult.issues.map((issue, index) => (
                <li key={index} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-300" />
                  <span className="min-w-0 break-words">{issue}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-400">
              No major stress issues detected.
            </p>
          )}
        </div>

        <div className="min-w-0 rounded-2xl border border-white/10 bg-slate-950/60 p-4 sm:p-5">
          <h3 className="mb-3 font-semibold text-white">Suggestions</h3>

          {stressResult.suggestions.length > 0 ? (
            <ul className="space-y-2 text-sm text-slate-300">
              {stressResult.suggestions.map((suggestion, index) => (
                <li key={index} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                  <span className="min-w-0 break-words">{suggestion}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-400">
              Your schedule looks manageable.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default StressResultCard;
