import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { personal } from "../data/portfolio";

const NAV_LINKS = [
  { label: "About",      href: "#about" },
  { label: "Skills",     href: "#skills" },
  { label: "Projects",   href: "#projects" },
  { label: "Experience",   href: "#experience" },
  { label: "Publications", href: "#publications" },
  { label: "Blog",         href: "#blog" },
  { label: "Contact",    href: "#contact" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const sectionHref = (href) => pathname === "/" ? href : `/${href}`;
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]     = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const observers = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 768) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[rgba(10,10,15,0.85)] backdrop-blur-xl shadow-[0_1px_0_var(--color-border)] py-3.5"
          : "py-5"
      }`}
    >
      <nav className="container flex items-center gap-8">
        {/* Logo */}
        <a href={sectionHref("#hero")} className="text-xl font-bold tracking-tight text-ink mr-auto">
          {personal.name.split(" ")[0]}
          <span className="text-accent">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-1">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={sectionHref(href)}
                className={`px-3 py-1.5 text-sm rounded-lg transition-colors duration-200 ${
                  active === href.slice(1)
                    ? "text-accent bg-white/5"
                    : "text-muted hover:text-ink hover:bg-white/5"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Resume CTA */}
        <a
          href={personal.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline hidden md:inline-flex py-2 px-4.5 text-sm"
        >
          Resume
        </a>

        {/* Hamburger */}
        <button
          aria-label="Toggle menu"
          className="md:hidden flex flex-col gap-[5px] p-1"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className={`block w-[22px] h-[2px] bg-ink rounded transition-all duration-200 ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`block w-[22px] h-[2px] bg-ink rounded transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-[22px] h-[2px] bg-ink rounded transition-all duration-200 ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-2 px-6 pt-4 pb-6 bg-[rgba(10,10,15,0.97)] backdrop-blur-xl border-t border-border">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={sectionHref(href)}
              className="py-3 px-2 text-base text-muted border-b border-border hover:text-accent transition-colors duration-200"
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary mt-2 justify-center"
            onClick={() => setMenuOpen(false)}
          >
            Resume
          </a>
        </div>
      )}
    </header>
  );
}
