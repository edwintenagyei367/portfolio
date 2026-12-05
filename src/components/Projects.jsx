import { Link } from "react-router-dom";
import { projects } from "../data/portfolio";
import ProjectCard from "./ProjectCard";

const PREVIEW = 3;

export default function Projects() {
  const preview   = projects.slice(0, PREVIEW);
  const remaining = projects.length - PREVIEW;

  return (
    <section id="projects" className="py-28 bg-bg-alt">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-14">
          <div>
            <p className="section-label">What I've built</p>
            <h2 className="section-title">Projects</h2>
            <p className="section-subtitle">
              A selection of things I've worked on — from side projects to production apps.
            </p>
          </div>
          {projects.length > PREVIEW && (
            <Link to="/projects" className="btn btn-outline shrink-0">
              View all projects
            </Link>
          )}
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
          {preview.map((p) => <ProjectCard key={p.title} project={p} />)}
        </div>

        {/* {remaining > 0 && (
          <p className="text-center text-sm text-faint mt-8">
            +{remaining} more project{remaining !== 1 ? "s" : ""} on the{" "}
            <Link to="/projects" className="text-accent hover:underline underline-offset-4">
              full list
            </Link>
          </p>
        )} */}
      </div>
    </section>
  );
}
