import { Link } from "react-router-dom";
import { projects } from "../data/portfolio";
import ProjectCard from "../components/ProjectCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AllProjects() {
  const featured = projects.filter((p) => p.featured);
  const others   = projects.filter((p) => !p.featured);

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-20 min-h-svh">
        <div className="container">
          {/* Back link */}
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors duration-200 mb-10"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            Back
          </Link>

          {/* Header */}
          <div className="mb-14">
            <p className="section-label">What I've built</p>
            <h1 className="section-title">All Projects</h1>
          </div>

          {/* Featured */}
          {featured.length > 0 && (
            <div className="mb-12">
              <h2 className="text-sm font-semibold text-muted uppercase tracking-widest mb-5">Featured</h2>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
                {featured.map((p) => <ProjectCard key={p.title} project={p} />)}
              </div>
            </div>
          )}

          {/* Others */}
          {others.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold text-muted uppercase tracking-widest mb-5">Other projects</h2>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
                {others.map((p) => <ProjectCard key={p.title} project={p} />)}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
