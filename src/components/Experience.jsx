import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="py-28">
      <div className="container">
        <div className="mb-14">
          <p className="section-label">Career</p>
          <h2 className="section-title">Experience</h2>
          <p className="section-subtitle">
            Places I've worked and things I've built professionally.
          </p>
        </div>

        <div className="flex flex-col">
          {experience.map((job, i) => (
            <div key={i} className="grid grid-cols-[2.5rem_1fr] gap-6 items-start">
              {/* Timeline connector */}
              <div className="flex flex-col items-center pt-7" aria-hidden="true">
                <div className="w-3 h-3 rounded-full bg-accent border-2 border-bg shrink-0 z-10" style={{ boxShadow: "0 0 0 2px var(--color-accent)" }} />
                {i < experience.length - 1 && (
                  <div
                    className="w-px flex-1 min-h-8 mt-2"
                    style={{ background: "linear-gradient(to bottom, var(--color-accent), var(--color-border))" }}
                  />
                )}
              </div>

              {/* Content */}
              <div className="card p-7 mb-5">
                <div className="flex justify-between items-start gap-4 mb-5 flex-wrap">
                  <div>
                    <h3 className="text-[1.05rem] font-semibold text-ink mb-1">{job.role}</h3>
                    <div className="flex items-center gap-1.5 text-[0.9rem] text-accent">
                      {job.company}
                      <span className="text-faint">·</span>
                      <span className="text-muted">{job.location}</span>
                    </div>
                  </div>
                  <span className="tag whitespace-nowrap self-start">{job.period}</span>
                </div>

                <ul className="flex flex-col gap-2.5">
                  {job.description.map((point, j) => (
                    <li key={j} className="flex gap-3 text-[0.9rem] text-muted leading-relaxed">
                      <span className="text-accent shrink-0 text-xs mt-0.5">▹</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
