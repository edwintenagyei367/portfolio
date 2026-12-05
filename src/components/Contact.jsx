import { useState } from "react";
import { personal } from "../data/portfolio";

const MailIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const LocationIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent]   = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body    = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputClass =
    "w-full bg-bg border border-border rounded-lg px-4 py-2.5 text-sm text-ink placeholder-faint outline-none transition-all duration-200 focus:border-accent focus:shadow-[0_0_0_3px_var(--color-accent-dim)] font-sans";

  return (
    <section id="contact" className="py-28 bg-bg-alt">
      <div className="container">
        <div className="mb-14">
          <p className="section-label">Get in touch</p>
          <h2 className="section-title">Let's work together</h2>
          <p className="section-subtitle">
            Have a project in mind or just want to chat? My inbox is always open.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-12 items-start">
          {/* Info */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <span className="w-12 h-12 flex items-center justify-center bg-accent-dim text-accent rounded-lg shrink-0">
                <MailIcon />
              </span>
              <div>
                <p className="text-[0.78rem] uppercase tracking-[0.08em] text-faint font-semibold mb-1">Email</p>
                <a href={`mailto:${personal.email}`} className="text-[0.95rem] text-ink hover:text-accent transition-colors duration-200">
                  {personal.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="w-12 h-12 flex items-center justify-center bg-accent-dim text-accent rounded-lg shrink-0">
                <LocationIcon />
              </span>
              <div>
                <p className="text-[0.78rem] uppercase tracking-[0.08em] text-faint font-semibold mb-1">Location</p>
                <p className="text-[0.95rem] text-ink">{personal.location}</p>
              </div>
            </div>

          </div>

          {/* Form */}
          <form className="card p-8 flex flex-col gap-5" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-[0.8rem] font-semibold text-muted tracking-[0.04em]">Name</label>
                <input id="name" name="name" type="text" required placeholder="Your name" className={inputClass} value={form.name} onChange={handleChange} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-[0.8rem] font-semibold text-muted tracking-[0.04em]">Email</label>
                <input id="email" name="email" type="email" required placeholder="your@email.com" className={inputClass} value={form.email} onChange={handleChange} />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="text-[0.8rem] font-semibold text-muted tracking-[0.04em]">Message</label>
              <textarea id="message" name="message" required rows={5} placeholder="Tell me about your project..." className={`${inputClass} resize-y min-h-[130px]`} value={form.message} onChange={handleChange} />
            </div>

            <button type="submit" className="btn btn-primary self-start" disabled={sent}>
              {sent ? "Message sent ✓" : "Send message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
