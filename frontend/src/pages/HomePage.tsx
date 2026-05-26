import { Link } from "react-router-dom";

const featureIcons = {
  image: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        d="M5 5.5h14v13H5v-13Zm3 9 2.5-3 2 2.4 1.5-1.8 2 2.9H8Zm1-5.5h.01"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  ),
  structure: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        d="M4 6h16M4 12h16M4 18h16M8 6v12M16 6v12"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  ),
  stress: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        d="M12 21s7-4.5 7-11a7 7 0 0 0-14 0c0 6.5 7 11 7 11Zm0-14v4l2.5 2"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  ),
  recommendation: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        d="M9 12.5 11 15l4-6M12 3l7 4v5c0 4.5-2.9 7.4-7 9-4.1-1.6-7-4.5-7-9V7l7-4Z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  ),
};

const features = [
  {
    icon: featureIcons.image,
    title: "Image-to-Schedule OCR",
    text: "EasyOCR reads the uploaded schedule image and extracts messy class text.",
  },
  {
    icon: featureIcons.structure,
    title: "AI Schedule Structuring",
    text: "OpenAI turns raw OCR output into clean, usable schedule rows.",
  },
  {
    icon: featureIcons.stress,
    title: "Stress-Aware Analysis",
    text: "The backend checks workload density, breaks, early classes, and long blocks.",
  },
  {
    icon: featureIcons.recommendation,
    title: "Student-Friendly Recommendations",
    text: "Results are translated into practical study and rest suggestions.",
  },
];

const workflow = [
  "Upload schedule image",
  "OCR reads text",
  "AI structures the schedule",
  "Stress checker analyzes workload",
  "Student receives recommendations",
];

const members = [
  "Viray, John Loyd",
  "Herrera, Angelica",
  "Ambayan, Rachelle Ann",
  "Escobarte, Mark Neo",
  "Mojica, Mhace Gwyneth",
  "Mendoza, Enzo Charles",
];

function HomePage() {
  return (
    <main className="min-w-0 overflow-hidden">
      <section className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 text-center sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pt-28">
        <div className="absolute left-1/2 top-16 -z-10 h-56 w-56 -translate-x-1/2 rounded-full bg-teal-400/20 blur-3xl sm:h-72 sm:w-72" />

        <p className="mx-auto mb-4 inline-flex max-w-full rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-2 text-xs font-semibold text-teal-200 shadow-[0_0_80px_rgba(45,212,191,0.15)] sm:mb-6 sm:text-sm">
          AI-Powered Schedule Intelligence
        </p>

        <p className="mx-auto mb-6 inline-flex max-w-full flex-wrap justify-center gap-x-2 gap-y-1 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-300">
          Built by <span className="text-teal-300">GROUP 9 - STARSBUCK</span>
        </p>

        <h1 className="mx-auto max-w-5xl text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          Turn Your Class Schedule Into a Stress-Aware Study Plan
        </h1>

        <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-slate-400 sm:mt-6 sm:text-lg sm:leading-8">
          Upload a schedule image and let AI extract, organize, and analyze your
          academic workload in seconds.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            to="/analyze"
            className="w-full rounded-full bg-gradient-to-r from-teal-300 to-cyan-400 px-7 py-3.5 text-sm font-bold text-slate-950 shadow-[0_0_45px_rgba(45,212,191,0.35)] transition hover:scale-[1.02] sm:w-auto"
          >
            Analyze Schedule
          </Link>

          <Link
            to="/about"
            className="w-full rounded-full border border-white/10 bg-white/[0.04] px-7 py-3.5 text-sm font-bold text-white backdrop-blur-xl transition hover:border-teal-300/40 hover:text-teal-200 sm:w-auto"
          >
            Learn More
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="flex flex-wrap justify-center gap-3">
          {["OCR Extraction", "OpenAI Structuring", "Stress Detection", "Study Recommendations", "FastAPI Backend"].map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-300 sm:px-4 sm:text-sm"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-10 sm:px-6 sm:py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_0_80px_rgba(45,212,191,0.08)] backdrop-blur-xl sm:rounded-3xl sm:p-6"
          >
            <div className="mb-5 grid h-10 w-10 place-items-center rounded-2xl border border-teal-400/30 bg-teal-400/10 text-teal-200">
              {feature.icon}
            </div>
            <h2 className="text-base font-bold text-white sm:text-lg">{feature.title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">{feature.text}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_0_80px_rgba(45,212,191,0.08)] backdrop-blur-xl sm:rounded-3xl sm:p-6 lg:p-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-teal-300">
                Project Team
              </p>
              <h2 className="mt-3 text-2xl font-black text-white sm:text-3xl">
                GROUP 9 - STARSBUCK
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
                The development team behind the AI Stress-Aware Schedule Assistant.
              </p>
            </div>

            <div className="w-full rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-2 text-center text-sm font-bold text-teal-200 sm:w-fit">
              6 Members
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {members.map((member, index) => (
              <div
                key={member}
                className="rounded-2xl border border-white/10 bg-slate-950/60 p-5 transition hover:border-teal-400/30 hover:bg-teal-400/5"
              >
                <p className="text-xs font-black text-teal-300">
                  MEMBER {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-3 font-semibold text-white">{member}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl sm:rounded-3xl sm:p-6 lg:p-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-300">
            Workflow
          </p>
          <h2 className="mt-3 max-w-2xl text-2xl font-black text-white sm:text-3xl">
            From image upload to actionable study guidance.
          </h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {workflow.map((step, index) => (
              <div key={step} className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
                <p className="text-sm font-black text-teal-300">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-4 text-sm font-semibold leading-6 text-white">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
