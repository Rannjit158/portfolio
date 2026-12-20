import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, FileDown, FileText } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { LuMail } from "react-icons/lu";
import Reveal from "./animations/Reveal";
import useCvDownload from "../hooks/useCvDownload";
import { navLinks, personalInfo } from "../data/portfolioData";

const socialLinks = [
  { Icon: FaGithub, href: personalInfo.github, label: "GitHub" },
  { Icon: FaLinkedin, href: personalInfo.linkedin, label: "LinkedIn" },
  { Icon: FaWhatsapp, href: personalInfo.whatsapp, label: "WhatsApp" },
  { Icon: LuMail, href: `mailto:${personalInfo.email}`, label: "Email" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { hasFile, download } = useCvDownload();

  return (
    <footer className="relative z-[1] overflow-hidden border-t border-[var(--border)] bg-[#05070a]">
      <div className="aurora left-1/2 top-[-160px] h-80 w-[60%] -translate-x-1/2 bg-[var(--accent)] opacity-[0.08]" aria-hidden="true" />

      <div className="container relative">
        {/* CTA band */}
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 border-b border-[var(--border)] py-16 md:flex-row md:items-end md:py-20">
            <div>
              <span className="eyebrow mb-4">Have a project in mind?</span>
              <h2 className="mt-3 text-[clamp(2.25rem,6vw,4.5rem)] font-extrabold leading-[1.02]">
                Let's work
                <br />
                <span className="text-gradient animate-gradient-pan">together.</span>
              </h2>
            </div>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="group relative flex h-32 w-32 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-center font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#04130e] no-underline shadow-[0_20px_60px_-15px_rgba(0,217,163,0.6)] sm:h-36 sm:w-36"
            >
              <span className="flex flex-col items-center gap-1">
                <ArrowUpRight size={22} className="transition-transform duration-500 group-hover:rotate-45" />
                Get in touch
              </span>
            </motion.a>
          </div>
        </Reveal>

        {/* Columns */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-5">
            <a href="#home" className="inline-flex items-center gap-2.5 no-underline">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent2)] font-head text-sm font-extrabold text-[#04130e]">
                {personalInfo.initials}
              </span>
              <span className="font-head text-xl font-extrabold text-[var(--text)]">
                {personalInfo.logo}
                <span className="text-[var(--accent)]">.</span>
              </span>
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--muted)]">
              Full-stack developer crafting fast, beautiful and user-centred web
              experiences with Laravel and React.
            </p>
            <div className="flex gap-2">
              {socialLinks.map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={label}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.94 }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:bg-[rgba(0,217,163,0.08)] hover:text-[var(--accent)]"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <h3 className="mb-5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--text)]">
              Navigate
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="group inline-flex items-center text-sm text-[var(--muted)] no-underline transition-colors hover:text-[var(--accent)]"
                  >
                    <span className="h-px w-0 bg-[var(--accent)] transition-all duration-300 group-hover:mr-2 group-hover:w-3" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--text)]">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-[var(--muted)]">
              <li>
                <a href={`mailto:${personalInfo.email}`} className="break-all no-underline transition-colors hover:text-[var(--accent)]">
                  {personalInfo.email}
                </a>
              </li>
              <li>{personalInfo.location}</li>
              <li>
                <button
                  type="button"
                  onClick={download}
                  className="inline-flex cursor-pointer items-center gap-2 text-[var(--accent)] transition-opacity hover:opacity-80"
                >
                  {hasFile ? <FileDown size={15} /> : <FileText size={15} />}
                  {hasFile ? "Download CV" : "View CV"}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] py-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[var(--muted)]">
            © {currentYear} {personalInfo.name}. Designed &amp; built with care.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex cursor-pointer items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            Back to top
            <ArrowUp size={14} className="transition-transform duration-300 group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  );
}
