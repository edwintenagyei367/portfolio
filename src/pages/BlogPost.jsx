import { useParams, Link, Navigate } from "react-router-dom";
import { getPostBySlug, getAllPosts } from "../lib/posts";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const CalendarIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8"  x2="8"  y1="2" y2="6" />
    <line x1="3"  x2="21" y1="10" y2="10" />
  </svg>
);

const ClockIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

export default function BlogPost() {
  const { slug }  = useParams();
  const post      = getPostBySlug(slug);
  const allPosts  = getAllPosts();

  if (!post) return <Navigate to="/" replace />;

  const currentIndex = allPosts.findIndex((p) => p.slug === slug);
  const prev = allPosts[currentIndex + 1] ?? null;
  const next = allPosts[currentIndex - 1] ?? null;

  const Content = post.component;

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-20 min-h-svh">
        <div className="container">
          {/* Back link */}
          <Link
            to="/#blog"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors duration-200 mb-10"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            All posts
          </Link>

          {/* Header */}
          <header className="mb-12 max-w-[72ch]">
            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
            )}
            <h1 className="text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold tracking-tight leading-[1.2] text-ink mb-4">
              {post.title}
            </h1>
            <p className="text-[1.05rem] text-muted leading-relaxed mb-6">
              {post.description}
            </p>
            <div className="flex items-center gap-5 text-sm text-faint">
              <span className="flex items-center gap-1.5">
                <CalendarIcon /> {post.formattedDate}
              </span>
              <span className="flex items-center gap-1.5">
                <ClockIcon /> {post.readingTime}
              </span>
            </div>
            <div className="mt-8 h-px bg-border" />
          </header>

          {/* MDX content */}
          <article className="prose">
            <Content />
          </article>

          {/* Prev / Next navigation */}
          {(prev || next) && (
            <nav className="mt-16 pt-8 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prev ? (
                <Link to={`/blog/${prev.slug}`} className="card p-5 group flex flex-col gap-1">
                  <span className="text-xs text-faint uppercase tracking-widest mb-1">← Previous</span>
                  <span className="text-sm font-medium text-ink group-hover:text-accent transition-colors duration-200">
                    {prev.title}
                  </span>
                </Link>
              ) : <div />}
              {next && (
                <Link to={`/blog/${next.slug}`} className="card p-5 group flex flex-col gap-1 text-right sm:ml-auto w-full">
                  <span className="text-xs text-faint uppercase tracking-widest mb-1">Next →</span>
                  <span className="text-sm font-medium text-ink group-hover:text-accent transition-colors duration-200">
                    {next.title}
                  </span>
                </Link>
              )}
            </nav>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
