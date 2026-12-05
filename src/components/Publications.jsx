import { Link } from "react-router-dom";
import { publications } from "../data/portfolio";
import PublicationCard from "./PublicationCard";

const PREVIEW = 3;

export default function Publications() {
  if (publications.length === 0) return null;

  const preview = publications.slice(0, PREVIEW);
  const remaining = publications.length - PREVIEW;

  return (
    <section id="publications" className="py-28 bg-bg-alt">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-14">
          <div>
            <p className="section-label">Research</p>
            <h2 className="section-title">Publications</h2>
            <p className="section-subtitle">
              Peer-reviewed papers and research contributions.
            </p>
          </div>
          {publications.length > PREVIEW && (
            <Link to="/publications" className="btn btn-outline shrink-0">
              View all publications
            </Link>
          )}
        </div>

        <div className="flex flex-col gap-5">
          {preview.map((pub, i) => (
            <PublicationCard key={i} pub={pub} />
          ))}
        </div>

        {/* {remaining > 0 && (
          <p className="text-center text-sm text-faint mt-8">
            +{remaining} more publication{remaining !== 1 ? "s" : ""} on the{" "}
            <Link to="/publications" className="text-accent hover:underline underline-offset-4">
              full list
            </Link>
          </p>
        )} */}
      </div>
    </section>
  );
}
