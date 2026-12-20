import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, FileDown, FileText, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { navLinks, personalInfo } from "../data/portfolioData";
import useCvDownload from "../hooks/useCvDownload";

const EASE = [0.22, 1, 0.36, 1];

const socials = [
  { label: "GitHub", href: personalInfo.github, Icon: FaGithub },
  { label: "LinkedIn", href: personalInfo.linkedin, Icon: FaLinkedin },
  { label: "WhatsApp", href: personalInfo.whatsapp, Icon: FaWhatsapp },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [hovered, setHovered] = useState(null);
  const { hasFile, download } = useCvDownload();

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      setScrolled(window.scrollY > 40);
      const probe = window.scrollY + window.innerHeight * 0.35;
      let current = "home";
      document.querySelectorAll("main section[id]").forEach((s) => {
        if (probe >= s.offsetTop) current = s.id;
      });
      // Last section can be too short to reach the probe line.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = navLinks[navLinks.length - 1].href.slice(1);
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    if (!mobileOpen) return;
    const onKey = (e) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const close = () => setMobileOpen(false);
  const indicator = hovered ?? active;

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
        className="fixed inset-x-0 top-0 z-[100]"
      >
        <div
          className={`container transition-[padding] duration-500 ${scrolled ? "pt-3" : "pt-5 md:pt-6"}`}
        >
          <nav
            aria-label="Primary"
            className={`flex items-center justify-between gap-4 rounded-2xl border px-4 py-2.5 transition-all duration-500 md:px-5 ${
              scrolled
                ? "glass border-[var(--border)] shadow-[0_18px_50px_-20px_rgba(0,0,0,0.8)]"
                : "border-transparent bg-transparent"
            }`}
          >
            {/* Logo */}
            <a
              href="#home"
              onClick={close}
              className="group flex items-center gap-2.5 text-[var(--text)] no-underline"
              aria-label={`${personalInfo.name} — home`}
            >
              <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent2)] font-head text-sm font-extrabold text-[#04130e] transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105">
                {personalInfo.initials}
              </span>
              <span className="font-head text-xl font-extrabold tracking-tight">
                {personalInfo.logo}
                <span className="text-[var(--accent)]">.</span>
              </span>
            </a>

            {/* Desktop links */}
            <ul
              className="hidden items-center gap-1 rounded-full border border-[var(--border)] bg-white/[0.02] p-1 xl:flex"
              onMouseLeave={() => setHovered(null)}
            >
              {navLinks.map((l) => {
                const id = l.href.slice(1);
                const isActive = active === id;
                return (
                  <li key={l.href} className="relative">
                    <a
                      href={l.href}
                      onMouseEnter={() => setHovered(id)}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative z-10 block rounded-full px-4 py-2 text-[13px] font-medium no-underline transition-colors duration-300 ${
                        isActive || hovered === id
                          ? "text-[var(--text)]"
                          : "text-[var(--muted)]"
                      }`}
                    >
                      {indicator === id && (
                        <motion.span
                          layoutId="nav-pill"
                          className={`absolute inset-0 -z-10 rounded-full ${
                            isActive && !hovered
                              ? "bg-[rgba(0,217,163,0.14)] ring-1 ring-[rgba(0,217,163,0.35)]"
                              : "bg-white/[0.07]"
                          }`}
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      {l.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={download}
                className="hidden h-10 cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-strong)] px-4 font-mono text-[12px] tracking-[0.06em] text-[var(--text)] transition-all duration-300 hover:border-[rgba(0,217,163,0.5)] hover:text-[var(--accent)] sm:inline-flex"
              >
                {hasFile ? <FileDown size={14} /> : <FileText size={14} />}
                {hasFile ? "Resume" : "My CV"}
              </button>

              <a
                href="#contact"
                className="group hidden h-10 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[var(--accent)] px-4 font-mono text-[12px] font-medium tracking-[0.06em] text-[#04130e] no-underline transition-all duration-300 hover:shadow-[0_10px_28px_-6px_rgba(0,217,163,0.6)] md:inline-flex"
              >
                Let's talk
                <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              {/* Hamburger */}
              <button
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                className="flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-xl border border-[var(--border-strong)] bg-white/[0.03] xl:hidden"
              >
                <span className="block h-[2px] w-5 rounded bg-[var(--text)]" />
                <span className="block h-[2px] w-3 translate-x-1 rounded bg-[var(--accent)]" />
                <span className="block h-[2px] w-5 rounded bg-[var(--text)]" />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 44px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="fixed inset-0 z-[110] flex flex-col overflow-y-auto bg-[rgba(7,10,14,0.98)] backdrop-blur-xl"
          >
            <div className="aurora animate-aurora-a left-[-20%] top-[10%] h-72 w-72 bg-[var(--accent)] opacity-[0.12]" />
            <div className="aurora animate-aurora-b bottom-[5%] right-[-20%] h-72 w-72 bg-[var(--accent2)] opacity-[0.12]" />

            <div className="container flex items-center justify-between pt-6">
              <span className="font-head text-xl font-extrabold">
                {personalInfo.logo}
                <span className="text-[var(--accent)]">.</span>
              </span>
              <button
                onClick={close}
                aria-label="Close menu"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-strong)] text-[var(--text)]"
              >
                <X size={20} />
              </button>
            </div>

            <motion.ul
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.05, delayChildren: 0.18 } },
              }}
              className="container relative flex flex-1 list-none flex-col justify-center gap-1 py-10"
            >
              {navLinks.map((l, i) => {
                const isActive = active === l.href.slice(1);
                return (
                  <motion.li
                    key={l.href}
                    variants={{
                      hidden: { opacity: 0, x: -30 },
                      show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } },
                    }}
                  >
                    <a
                      href={l.href}
                      onClick={close}
                      className={`group flex items-baseline gap-4 border-b border-[var(--border)] py-3 no-underline transition-colors duration-300 ${
                        isActive ? "text-[var(--accent)]" : "text-[var(--text)] hover:text-[var(--accent)]"
                      }`}
                    >
                      <span className="font-mono text-xs text-[var(--muted)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-head text-[clamp(1.75rem,7vw,2.5rem)] font-bold leading-tight transition-transform duration-300 group-hover:translate-x-2">
                        {l.label}
                      </span>
                    </a>
                  </motion.li>
                );
              })}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5, ease: EASE }}
              className="container relative flex flex-wrap items-center justify-between gap-4 pb-8"
            >
              <button
                type="button"
                onClick={() => {
                  close();
                  download();
                }}
                className="btn-primary"
              >
                {hasFile ? <FileDown size={15} /> : <FileText size={15} />}
                {hasFile ? "Download CV" : "View CV"}
              </button>
              <div className="flex gap-2">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-strong)] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
