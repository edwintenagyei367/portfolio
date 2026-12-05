const ExternalIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const QuoteIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="opacity-20">
    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
  </svg>
);

export default function PublicationCard({ pub }) {
  return (
    <article className="card p-7 flex flex-col gap-4">
      <div className="flex justify-between items-start gap-4">
        <QuoteIcon />
        <span className="tag shrink-0">{pub.year}</span>
      </div>

      <h3 className="text-[1.05rem] font-semibold text-ink leading-snug">
        {pub.title}
      </h3>

      <div className="flex flex-col gap-1 text-sm">
        <p className="text-muted">{pub.authors}</p>
        <p className="text-accent font-medium italic">{pub.venue}</p>
      </div>

      <div className="flex justify-end pt-2 border-t border-border">
        {pub.doi && (
          <a
            href={pub.doi}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-accent transition-colors duration-200"
          >
            <ExternalIcon /> View paper
          </a>
        )}
      </div>
    </article>
  );
}
