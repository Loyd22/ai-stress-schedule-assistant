function AboutPage() {
  const techStack = ["React", "TypeScript", "Vite", "Tailwind CSS", "FastAPI", "EasyOCR", "OpenAI API", "Python"];
  const members = [
    "Viray, John Loyd",
    "Herrera, Angelica",
    "Ambayan, Rachelle Ann",
    "Escobarte, Mark Neo",
    "Mojica, Mhace Gwyneth",
    "Mendoza, Enzo Charles",
  ];
  const skills = [
    "Full-stack API integration",
    "OCR processing workflow",
    "AI prompt and response handling",
    "Responsive SaaS interface design",
    "Rule-based stress analysis",
    "Environment-based configuration",
  ];

  return (
    <main className="mx-auto min-w-0 max-w-7xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8">
      <section className="mb-10 max-w-4xl sm:mb-12">
        <p className="mb-4 inline-flex rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-2 text-xs font-semibold text-teal-200 sm:text-sm">
          Portfolio Case Study
        </p>
        <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-6xl">
          A full-stack AI assistant for smarter academic planning.
        </h1>
        <p className="mt-5 text-sm leading-7 text-slate-400 sm:text-lg sm:leading-8">
          AI Stress-Aware Schedule Assistant combines OCR, AI structuring, and
          rule-based workload checks to help students understand their schedules
          before they become overwhelming.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_0_80px_rgba(45,212,191,0.08)] backdrop-blur-xl sm:rounded-3xl sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
            What this project does
          </p>
          <h2 className="mt-3 text-xl font-bold text-white sm:text-2xl">
            Turns schedule images into structured insight.
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
            Students upload an image of a class schedule. The backend extracts
            text, asks AI to organize it, then checks for workload risks like
            overloaded days, short breaks, early classes, and long blocks.
          </p>
        </article>

        <article className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_0_80px_rgba(45,212,191,0.08)] backdrop-blur-xl sm:rounded-3xl sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
            AI workflow
          </p>
          <h2 className="mt-3 text-xl font-bold text-white sm:text-2xl">
            OCR, structuring, scoring, and explanation.
          </h2>
          <div className="mt-5 space-y-3">
            {["EasyOCR reads schedule text", "OpenAI formats clean schedule rows", "FastAPI runs stress checks", "AI explains results in student-friendly language"].map((item) => (
              <p key={item} className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-300">
                {item}
              </p>
            ))}
          </div>
        </article>
      </section>

      <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl sm:rounded-3xl sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
          Tech stack
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {techStack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-2 text-xs font-semibold text-slate-300 sm:px-4 sm:text-sm"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_0_80px_rgba(45,212,191,0.08)] backdrop-blur-xl sm:rounded-3xl sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
              Development Team
            </p>
            <h2 className="mt-3 text-2xl font-black text-white sm:text-3xl">
              GROUP 9 - STARSBUCK
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
              A collaborative student team presenting a full-stack AI portfolio project.
            </p>
          </div>

          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-3xl border border-teal-400/30 bg-teal-400/10 text-lg font-black text-teal-200 shadow-[0_0_45px_rgba(45,212,191,0.18)] sm:h-16 sm:w-16 sm:text-xl">
            G9
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member, index) => (
            <article
              key={member}
              className="min-w-0 rounded-2xl border border-white/10 bg-slate-950/60 p-4 sm:p-5"
            >
              <div className="mb-4 inline-flex rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-1 text-xs font-bold text-teal-200">
                Team Member {String(index + 1).padStart(2, "0")}
              </div>
              <p className="break-words font-semibold text-white">{member}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl sm:rounded-3xl sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
          Skills demonstrated
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <div key={skill} className="min-w-0 rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-sm font-semibold text-white sm:p-5">
              {skill}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default AboutPage;
