import { useLocation } from "react-router-dom";
import { personal } from "../data/portfolio";

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const ScholarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.749-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z" />
  </svg>
);

const NAV_LINKS = [
  { label: "About",        href: "#about" },
  { label: "Skills",       href: "#skills" },
  { label: "Projects",     href: "#projects" },
  { label: "Experience",   href: "#experience" },
  { label: "Publications", href: "#publications" },
  { label: "Blog",         href: "#blog" },
  { label: "Contact",      href: "#contact" },
];

export default function Footer() {
  const { pathname } = useLocation();
  const sectionHref = (href) => pathname === "/" ? href : `/${href}`;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-bg-alt border-t border-border pt-16 pb-8">
      <div className="container flex flex-col gap-10">
        {/* Top row */}
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-10 items-start">
          {/* Brand */}
          <div>
            <a href={sectionHref("#hero")} className="block text-xl font-bold tracking-tight text-ink mb-2">
              {personal.name.split(" ")[0]}<span className="text-accent">.</span>
            </a>
            <p className="text-sm text-muted max-w-[280px] leading-relaxed hidden sm:block">
              {personal.tagline}
            </p>
          </div>

          {/* Nav */}
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map(({ label, href }) => (
              <a key={href} href={sectionHref(href)} className="text-sm text-muted hover:text-accent transition-colors duration-200 py-0.5">
                {label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex sm:flex-col flex-row gap-2">
            <a href={personal.github}   target="_blank" rel="noreferrer" className="icon-link" aria-label="GitHub"><GithubIcon /></a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="icon-link" aria-label="LinkedIn"><LinkedinIcon /></a>
            <a href={personal.scholar}  target="_blank" rel="noreferrer" className="icon-link" aria-label="Google Scholar"><ScholarIcon /></a>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex justify-between items-center pt-8 border-t border-border flex-wrap gap-4">
          <p className="text-xs text-faint">
            &copy; {year} {personal.name}
          </p>
          <a href={sectionHref("#hero")} className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-accent transition-colors duration-200">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="18 15 12 9 6 15" />
            </svg>
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
