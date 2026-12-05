import { skills } from "../data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="py-28">
      <div className="container">
        <div className="mb-14">
          <p className="section-label">What I work with</p>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">
            A curated set of tools and technologies I use to bring ideas to life.
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
          {skills.map(({ category, items }) => (
            <div key={category} className="card p-8 group">
              <h3 className="text-[0.8rem] font-bold tracking-[0.1em] uppercase text-accent pb-4 mb-6 border-b border-border">
                {category}
              </h3>
              <ul className="flex flex-col gap-3">
                {items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[0.95rem] text-muted group-hover:text-ink transition-colors duration-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent opacity-60 group-hover:opacity-100 shrink-0 transition-opacity duration-200" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
