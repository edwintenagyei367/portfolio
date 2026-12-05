import { personal, about } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-28 bg-bg-alt">
      <div className="container">
        <div className="mb-14">
          <p className="section-label">About me</p>
          <h2 className="section-title">
            Research. Data. Code.<br />
            <span className="gradient-text">All three, together.</span>
          </h2>
        </div>

        {about.bio.map((paragraph, i) => (
          <p key={i} className="text-muted text-[1.05rem] leading-[1.8] mb-5 max-w-[680px]">
            {paragraph}
          </p>
        ))}

        <div className="flex flex-wrap gap-4 mt-8 sm:flex-row flex-col">
          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary sm:w-auto w-full justify-center"
          >
            Download Resume
          </a>
          <a href={`mailto:${personal.email}`} className="btn btn-outline sm:w-auto w-full justify-center">
            Say Hello
          </a>
        </div>
      </div>
    </section>
  );
}
