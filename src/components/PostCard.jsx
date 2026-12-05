import { Link } from "react-router-dom";

const CalendarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8"  x2="8"  y1="2" y2="6" />
    <line x1="3"  x2="21" y1="10" y2="10" />
  </svg>
);

const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const ArrowIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

export default function PostCard({ post }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="card p-7 flex flex-col gap-4 group no-underline"
    >
      {post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {post.tags.map((t) => <span key={t} className="tag">{t}</span>)}
        </div>
      )}

      <h3 className="text-[1.1rem] font-semibold text-ink group-hover:text-accent transition-colors duration-200 leading-snug">
        {post.title}
      </h3>

      <p className="text-[0.9rem] text-muted leading-relaxed flex-1">
        {post.description}
      </p>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
        <div className="flex items-center gap-4 text-[0.8rem] text-faint">
          <span className="flex items-center gap-1.5"><CalendarIcon /> {post.formattedDate}</span>
          <span className="flex items-center gap-1.5"><ClockIcon /> {post.readingTime}</span>
        </div>
        <span className="flex items-center gap-1 text-[0.8rem] text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          Read <ArrowIcon />
        </span>
      </div>
    </Link>
  );
}
