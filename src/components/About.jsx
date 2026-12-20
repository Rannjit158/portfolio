import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { LuMail } from "react-icons/lu";
import { personalInfo } from "../data/portfolioData";
import Reveal from "./animations/Reveal";
import BlockReveal from "./animations/BlockReveal";
import { Stagger, StaggerItem } from "./animations/Stagger";
import AnimatedCard from "./ui/AnimatedCard";
import CvButton from "./ui/CvButton";
import SectionHeading from "./ui/SectionHeading";
import { FaFileDownload } from "react-icons/fa";

export default function About() {
  const imgRef = useRef(null);
  // Try modern format first (png), fall back to webp copy, then initials.
  const imgCandidates = [
    personalInfo.heroImage,
    personalInfo.heroImageFallback,
  ].filter(Boolean);
  const [imgIdx, setImgIdx] = useState(0);
  const imgFailed = imgIdx >= imgCandidates.length;

  // If everything is already cached/broken, React's onError may never fire —
  // check on mount so the initials fallback shows instead of a broken icon.
  useEffect(() => {
    if (!imgRef.current) return;
    if (imgRef.current.complete && imgRef.current.naturalWidth === 0) {
      setImgIdx(imgCandidates.length);
    }
  }, [imgCandidates.length]);

  const facts = [
    { label: "Name", val: personalInfo.name },
    { label: "Location", val: personalInfo.location },
    { label: "Degree", val: personalInfo.degree },
    { label: "Status", val: personalInfo.status, highlight: true },
  ];

  const socials = [
    { label: "GitHub", href: personalInfo.github, Icon: FaGithub },
    { label: "LinkedIn", href: personalInfo.linkedin, Icon: FaLinkedin },
    { label: "WhatsApp", href: personalInfo.whatsapp, Icon: FaWhatsapp },
    { label: "Email", href: `mailto:${personalInfo.email}`, Icon: LuMail },
  ];

  return (
    <section id="about" className="section">
      <div className="aurora left-[-10%] top-1/3 h-72 w-72 bg-[var(--accent)] opacity-[0.06]" aria-hidden="true" />

      <div className="container">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* PROFILE VIEW */}
          <div className="relative mx-auto w-full max-w-[400px] lg:max-w-none">
            {/* offset frame accent */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 -right-4 hidden h-full w-full rounded-[28px] border border-[rgba(0,217,163,0.25)] sm:block"
              animate={{ x: [0, 6, 0], y: [0, 6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <BlockReveal direction="left">
              <div className="rounded-[28px] bg-gradient-to-br from-[var(--accent)] via-[var(--accent2)] to-[var(--accent3)] p-[1.5px] shadow-[0_30px_80px_-30px_rgba(0,217,163,0.4)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[27px] bg-[#0b1116]">
                  {/* placeholder underneath the photo (visible only while it loads) */}
                  <div className="absolute inset-0 z-0 flex items-center justify-center" aria-hidden="true">
                    <div className="shimmer absolute inset-0" />
                    <span className="text-gradient text-[72px] font-extrabold leading-none">
                      {personalInfo.initials || "RR"}
                    </span>
                  </div>

                  {imgFailed ? (
                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0D1117] to-[#111820]">
                      <span className="text-gradient text-[92px] font-extrabold leading-none">
                        {personalInfo.initials || "RR"}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
                        {personalInfo.role}
                      </span>
                    </div>
                  ) : (
                    <img
                      ref={imgRef}
                      key={imgCandidates[imgIdx]}
                      src={imgCandidates[imgIdx]}
                      alt={`${personalInfo.name} — profile photo`}
                      decoding="async"
                      onError={() => setImgIdx((i) => i + 1)}
                      className="absolute inset-0 z-10 h-full w-full object-cover transition-transform duration-[1.2s] ease-out hover:scale-105"
                    />
                  )}

                  {/* bottom info strip */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-5 pt-20">
                    <div className="font-head text-lg font-bold">{personalInfo.name}</div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                      {personalInfo.role}
                    </div>
                    <div className="pointer-events-auto mt-3 flex gap-2">
                      {socials.map(({ label, href, Icon }) => (
                        <a
                          key={label}
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel={href.startsWith("http") ? "noreferrer" : undefined}
                          aria-label={label}
                          title={label}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[var(--text)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(0,217,163,0.6)] hover:bg-[rgba(0,217,163,0.12)] hover:text-[var(--accent)]"
                        >
                          <Icon className="text-sm" />
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* status chip */}
                  <div className="absolute right-4 top-4 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3 py-1.5 backdrop-blur-md">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-[var(--accent)]" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
                    </span>
                    <span className="font-mono text-[10px] text-[var(--text)]">
                      {personalInfo.status}
                    </span>
                  </div>
                </div>
              </div>
            </BlockReveal>
          </div>

          {/* TEXT */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="About Me"
              title="Turning ideas into"
              accent="digital reality"
              className="!mb-8"
            />

            <Reveal delay={0.1}>
              <p className="mb-4 text-base leading-relaxed text-[var(--muted)] md:text-[17px]">
                {personalInfo.aboutDesc1}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="mb-10 text-base leading-relaxed text-[var(--muted)] md:text-[17px]">
                {personalInfo.aboutDesc2}
              </p>
            </Reveal>

            {/* FACTS */}
            <Stagger className="mb-10 grid grid-cols-2 gap-3 sm:gap-4" staggerChildren={0.08}>
              {facts.map((f) => (
                <StaggerItem key={f.label} className="h-full">
                  <AnimatedCard tilt={4} lift={-4} className="h-full">
                    <div className="surface surface-hover h-full !rounded-2xl p-4 sm:p-5">
                      <div className="mb-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--muted)]">
                        {f.label}
                      </div>
                      <div
                        className={`text-sm font-semibold sm:text-[15px] ${
                          f.highlight ? "text-[var(--accent)]" : "text-[var(--text)]"
                        }`}
                      >
                        {f.val}
                      </div>
                    </div>
                  </AnimatedCard>
                </StaggerItem>
              ))}
            </Stagger>

            {/* CV CTA */}
            <Reveal delay={0.1}>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <CvButton
                  variant="primary"
                  icon={<FaFileDownload size={15} />}
                  label="Download CV"
                />
                <span className="font-mono text-[11px] leading-relaxed text-[var(--muted)]">
                  PDF · open to work · replies within 24h
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
