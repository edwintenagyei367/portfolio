import { useRef, useState, useEffect } from "react";
import { personal } from "../data/portfolio";
import profileImg from "../assets/Edwin.JPG";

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

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

function RoleCycler({ roles }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % roles.length);
        setVisible(true);
      }, 400);
    }, 2500);
    return () => clearInterval(id);
  }, [roles.length]);

  return (
    <span
      className="gradient-text"
      style={{
        display: "inline-block",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(8px)",
        transition: "opacity 0.4s ease, transform 0.4s ease",
      }}
    >
      {roles[index]}
    </span>
  );
}

function ProfileImage() {
  const containerRef = useRef(null);
  const [tilt, setTilt]       = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const onMouseMove = (e) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    setTilt({ x, y });
    setHovered(true);
  };

  const onMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  };

  const tiltTransform = `perspective(900px) rotateX(${-tilt.y * 12}deg) rotateY(${tilt.x * 12}deg) scale(${hovered ? 1.03 : 1})`;
  const borderTransform = `perspective(900px) rotateX(${-tilt.y * 8}deg) rotateY(${tilt.x * 8}deg) translate(14px, 14px)`;
  const easing = hovered ? "transform 0.12s ease-out" : "transform 0.6s ease";

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[340px] mx-auto lg:mx-0 lg:ml-auto select-none"
      style={{ transformStyle: "preserve-3d" }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {/* Offset border — moves counter to tilt for depth illusion */}
      <div
        className="absolute inset-0 rounded-2xl border border-accent/40 -z-10"
        style={{ transform: borderTransform, transition: easing }}
      />

      {/* Tilt wrapper */}
      <div style={{ transform: tiltTransform, transition: easing }}>
        {/* Glitch + image container */}
        <div className="relative rounded-2xl overflow-hidden ring-1 ring-border animate-glitch-img">

          {/* Base image */}
          <img
            src={profileImg}
            alt={personal.name}
            className="w-full object-cover aspect-[4/5] block"
            draggable={false}
          />

          {/* Red channel ghost — shifts right */}
          <div
            className="absolute inset-0 animate-glitch-r pointer-events-none"
            style={{ mixBlendMode: "screen" }}
          >
            <img
              src={profileImg}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover block"
              style={{ filter: "saturate(8) sepia(1) hue-rotate(-50deg)" }}
              draggable={false}
            />
          </div>

          {/* Blue channel ghost — shifts left */}
          <div
            className="absolute inset-0 animate-glitch-b pointer-events-none"
            style={{ mixBlendMode: "screen" }}
          >
            <img
              src={profileImg}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover block"
              style={{ filter: "saturate(8) sepia(1) hue-rotate(150deg)" }}
              draggable={false}
            />
          </div>

          {/* Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-bg/30 via-transparent to-transparent pointer-events-none" />

          {/* Cursor shine */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              background: `radial-gradient(circle at ${(tilt.x + 0.5) * 100}% ${(tilt.y + 0.5) * 100}%, rgba(255,255,255,0.08) 0%, transparent 60%)`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-svh flex items-center overflow-hidden pt-24">
      {/* Background blobs */}
      <div aria-hidden="true" className="absolute rounded-full blur-[120px] pointer-events-none w-[600px] h-[600px] -top-[150px] -left-[200px] bg-[radial-gradient(circle,rgba(168,85,247,0.18)_0%,transparent_70%)]" />
      <div aria-hidden="true" className="absolute rounded-full blur-[120px] pointer-events-none w-[500px] h-[500px] -bottom-[100px] -right-[150px] bg-[radial-gradient(circle,rgba(236,72,153,0.12)_0%,transparent_70%)]" />

      <div className="container relative z-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ── Text column ── */}
          <div>
            <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold tracking-[-0.03em] leading-[1.1] text-ink mb-6">
              Hi, I'm{" "}
              <span className="gradient-text">{personal.name.split(" ")[0]}</span>
              <br />
              <RoleCycler roles={personal.roles} />
            </h1>

            <p className="text-[clamp(1rem,2vw,1.15rem)] text-muted max-w-[480px] leading-relaxed mb-10">
              {personal.tagline}
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <a href="#projects" className="btn btn-primary">
                View my work <ArrowIcon />
              </a>
              <a href="#contact" className="btn btn-outline">
                Get in touch
              </a>
            </div>

            <div className="flex items-center gap-3">
              <a href={personal.github}   target="_blank" rel="noreferrer" className="icon-link" aria-label="GitHub"><GithubIcon /></a>
              <a href={personal.linkedin} target="_blank" rel="noreferrer" className="icon-link" aria-label="LinkedIn"><LinkedinIcon /></a>
              <a href={personal.scholar}  target="_blank" rel="noreferrer" className="icon-link" aria-label="Google Scholar"><ScholarIcon /></a>
              <span className="w-px h-5 bg-border-hover" />
              <a href={`mailto:${personal.email}`} className="text-sm text-muted hover:text-accent transition-colors duration-200">
                {personal.email}
              </a>
            </div>
          </div>

          {/* ── Image column ── */}
          <ProfileImage />
        </div>
      </div>

      {/* Scroll indicator */}
      <div aria-hidden="true" className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center">
        <div className="w-px h-[60px] animate-scroll-line" style={{ background: "linear-gradient(to bottom, var(--color-accent), transparent)" }} />
      </div>
    </section>
  );
}
