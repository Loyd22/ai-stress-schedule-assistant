type AIExplanationCardProps = {
  explanation: string;
};


function AIExplanationCard({ explanation }: AIExplanationCardProps) {
  return (
    <div className="min-w-0 rounded-3xl border border-white/10 bg-white/[0.04] p-4 shadow-[0_0_80px_rgba(45,212,191,0.08)] backdrop-blur-xl sm:p-6">
      <span className="inline-flex rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-200">
        AI Insight
      </span>

      <h2 className="mt-4 text-xl font-bold text-white">
        AI Explanation
      </h2>

      <p className="mt-4 whitespace-pre-line break-words leading-7 text-slate-300">
        {explanation}
      </p>
    </div>
  );
}

export default AIExplanationCard;
