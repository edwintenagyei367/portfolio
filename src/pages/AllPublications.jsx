import { useState } from "react";
import { Link } from "react-router-dom";
import { publications } from "../data/portfolio";
import PublicationCard from "../components/PublicationCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AllPublications() {
  const [filter, setFilter] = useState("all");
  const filteredPublications = publications.filter(
    (pub) => filter === "all" || pub.type === filter,
  );

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-20 min-h-svh">
        <div className="container">
          {/* Back link */}
          <Link
            to="/#publications"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors duration-200 mb-10"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            Back
          </Link>

          {/* Header */}
          <div className="mb-14">
            <p className="section-label">Research</p>
            <h1 className="section-title">All Publications</h1>
          </div>

          <div className="mb-8 flex flex-wrap items-center gap-3">
            <span className="text-sm text-muted">Filter by:</span>
            {[
              { value: "all", label: "All" },
              { value: "conference", label: "Conferences" },
              { value: "journal", label: "Journals" },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={filter === option.value}
                onClick={() => setFilter(option.value)}
                className={`btn py-2 px-4 text-sm ${
                  filter === option.value ? "btn-primary" : "btn-outline"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-5">
            {filteredPublications.map((pub, i) => (
              <PublicationCard key={i} pub={pub} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
