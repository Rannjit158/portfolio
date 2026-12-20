import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import {
  personalInfo,
  typedPhrases,
  heroCodeSnippets,
  heroStats,
} from "../data/portfolioData";
import useMouseParallax from "../hooks/useMouseParallax";
import useDeviceLevel from "../hooks/useDeviceLevel";
import AnimatedButton from "./ui/AnimatedButton";
import CvButton from "./ui/CvButton";
import CountUp from "./ui/CountUp";

const EASE = [0.22, 1, 0.36, 1];

// Visual layer wrapper that translates based on damped mouse movement.
function ParallaxLayer({ mouseRef, strength = 12, enabled = true, className, children, style }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !enabled) return;
    let raf;
    let cx = 0;
    let cy = 0;
    const lerp = (a, b, k) => a + (b - a) * k;
    const tick = () => {
      const tx = (mouseRef.current?.x ?? 0) * strength;
      const ty = (mouseRef.current?.y ?? 0) * strength;
      cx = lerp(cx, tx, 0.08);
      cy = lerp(cy, ty, 0.08);
      if (ref.current)
        ref.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mouseRef, strength, enabled, reduced]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

// Syntax highlighting tokens for the code editor card.
const TOKEN_STYLES = {
  c: "italic text-[var(--muted)]/60",
  kw: "text-[#c678dd]",
  fn: "text-[#61aeee]",
  s: "text-[#f5c842]",
  p: "text-[#e06c75]",
  b: "text-[var(--accent)]",
  t: "text-[var(--muted)]",
};

// Auto-cycling code editor card — cycles through different snippet types.
function CodeCard() {
  const [idx, setIdx] = useState(0);
  const reduced = useReducedMotion();
  const count = heroCodeSnippets.length;
  const snippet = heroCodeSnippets[idx % count];

  useEffect(() => {
    if (reduced || count <= 1) return;
    const timer = setInterval(() => {
      setIdx((i) => (i + 1) % count);
    }, 4200);
    return () => clearInterval(timer);
  }, [reduced, count]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#0a0f14]/95 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] backdrop-blur">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-70" aria-hidden="true" />
      {/* window header */}
      <div className="flex items-center gap-3 border-b border-[var(--border)] bg-[#111820] px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="ml-2 font-mono text-xs text-[var(--muted)]">
          {snippet.file}
        </span>
        {/* progress dots */}
        <div className="ml-auto flex items-center gap-1" aria-hidden="true">
          {heroCodeSnippets.map((_, i) => (
            <span
              key={i}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === idx % count ? "w-4 bg-[var(--accent)]" : "w-1 bg-[var(--muted)]/30"
              }`}
            />
          ))}
        </div>
      </div>

      {/* code body — fixed height, scrolls to the active snippet */}
      <div className="h-[248px] overflow-auto px-4 py-4 font-mono text-[11.5px] leading-6 sm:h-[264px] sm:px-5 sm:text-[12.5px] md:text-[13px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={snippet.file}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            {snippet.lines.map((tokens, li) => (
              <div key={li} className="flex">
                <span className="mr-4 inline-block w-4 shrink-0 select-none text-right text-[var(--muted)]/40">
                  {li + 1}
                </span>
                <span className="whitespace-pre">
                  {tokens.map((tk, ti) => (
                    <span key={ti} className={TOKEN_STYLES[tk.t] || TOKEN_STYLES.t}>
                      {tk.v}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* terminal footer */}
      <div className="flex items-center gap-3 border-t border-[var(--border)] bg-[#111820] px-5 py-3">
        <span className="text-[var(--accent)]">$</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={snippet.cmd}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="font-mono text-xs text-[var(--text)]"
          >
            {snippet.cmd}
          </motion.span>
        </AnimatePresence>
        <span className="animate-pulse inline-block h-3.5 w-2 bg-[var(--accent)]" aria-hidden="true" />
      </div>
    </div>
  );
}

// Small glass badge that floats around the code card.
function FloatBadge({ className = "", delay = 0, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, type: "spring", stiffness: 220, damping: 16 }}
      className={`absolute z-20 ${className}`}
    >
      <div className="animate-float-slow glass flex items-center gap-2 rounded-xl border border-[var(--border-strong)] px-3 py-2 font-mono text-[11px] text-[var(--text)] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.8)]" style={{ animationDelay: `${delay}s` }}>
        {children}
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const typedRef = useRef(null);
  const sectionRef = useRef(null);
  const mouseRef = useMouseParallax();
  const { isTouch } = useDeviceLevel();
  const reduced = useReducedMotion();
  const interactive = !isTouch && !reduced;

  // The hero drifts away as you scroll — cheap depth without a scroll listener.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  // Typewriter effect.
  useEffect(() => {
    if (reduced) {
      if (typedRef.current) typedRef.current.textContent = typedPhrases[0];
      return;
    }
    const phrases = typedPhrases;
    let pi = 0,
      ci = 0,
      deleting = false;
    let timer;

    function type() {
      const phrase = phrases[pi];
      if (!deleting) {
        if (typedRef.current)
          typedRef.current.textContent = phrase.slice(0, ++ci);
        if (ci === phrase.length) {
          deleting = true;
          timer = setTimeout(type, 1800);
          return;
        }
      } else {
        if (typedRef.current)
          typedRef.current.textContent = phrase.slice(0, --ci);
        if (ci === 0) {
          deleting = false;
          pi = (pi + 1) % phrases.length;
        }
      }
      timer = setTimeout(type, deleting ? 45 : 85);
    }

    timer = setTimeout(type, 1500);
    return () => clearTimeout(timer);
  }, [reduced]);

  const item = {
    hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: EASE } },
  };
  const line = {
    hidden: { y: "110%" },
    show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
  };

  const [firstName, ...rest] = personalInfo.name.split(" ");
  const lastName = rest.join(" ");

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32 md:pt-36"
    >
      {/* LAYER 1: aurora + grid */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="aurora animate-aurora-a left-[-10%] top-[-10%] h-[520px] w-[520px] bg-[var(--accent)] opacity-[0.13]" />
        <div className="aurora animate-aurora-b right-[-12%] top-[20%] h-[480px] w-[480px] bg-[var(--accent2)] opacity-[0.12]" />
        <div className="aurora animate-aurora-a bottom-[-20%] left-[30%] h-[420px] w-[420px] bg-[var(--accent3)] opacity-[0.08]" style={{ animationDelay: "-6s" }} />
      </div>
      <ParallaxLayer
        mouseRef={mouseRef}
        strength={10}
        enabled={interactive}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.45 }}
          transition={{ duration: 1.4, ease: EASE }}
          className="hero-grid mask-radial absolute inset-0"
        />
      </ParallaxLayer>

      {/* LAYER 2: content */}
      <motion.div
        className="container relative z-10"
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity, scale: contentScale }}
      >
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 xl:gap-16">
          {/* LEFT */}
          <motion.div
            className="min-w-0"
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.25 } } }}
          >
            {/* availability */}
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(0,217,163,0.3)] bg-[rgba(0,217,163,0.08)] py-1.5 pl-2.5 pr-4 font-mono text-xs text-[var(--accent)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-[var(--accent)]" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
                </span>
                {personalInfo.tagline} · {personalInfo.location}
              </span>
            </motion.div>

            {/* Title */}
            <h1 className="mt-7 font-extrabold leading-[1.02] tracking-[-0.035em]">
              <motion.span variants={item} className="mb-3 block font-mono text-sm font-normal tracking-normal text-[var(--muted)] md:text-base">
                <span className="text-[var(--accent)]">{"//"}</span> Hello, I'm
              </motion.span>
              <span className="block overflow-hidden pb-[0.08em] text-[clamp(2.5rem,11vw,4.75rem)] lg:text-[clamp(3rem,5.6vw,4.75rem)]">
                <motion.span variants={line} className="block">
                  {firstName}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.1em] text-[clamp(2.5rem,11vw,4.75rem)] lg:text-[clamp(3rem,5.6vw,4.75rem)]">
                <motion.span variants={line} className="text-gradient animate-gradient-pan block">
                  {lastName}
                </motion.span>
              </span>
            </h1>

            {/* Typed role */}
            <motion.p
              variants={item}
              className="mt-5 flex min-h-[2.2em] flex-wrap items-center gap-x-3 font-head text-[clamp(1.25rem,2.6vw,1.75rem)] font-semibold text-[var(--text)]"
            >
              <span className="text-[var(--muted)]">I'm a</span>
              <span className="inline-flex items-center">
                <span ref={typedRef} className="text-[var(--accent)]">
                  {typedPhrases[0]}
                </span>
                <span className="animate-caret ml-1 inline-block h-[1.05em] w-[3px] rounded-sm bg-[var(--accent)]" aria-hidden="true" />
              </span>
            </motion.p>

            {/* Description */}
            <motion.p
              variants={item}
              className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] md:text-lg"
            >
              {personalInfo.description}
            </motion.p>

            {/* Buttons */}
            <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
              <AnimatedButton href="#projects" variant="primary" icon={<ArrowUpRight size={16} />}>
                View My Work
              </AnimatedButton>
              <CvButton variant="secondary" />
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-2 py-3 font-mono text-[13px] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
              >
                Get in touch
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </motion.div>

            {/* Stats */}
            <motion.dl
              variants={item}
              className="mt-12 grid max-w-lg grid-cols-3 divide-x divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-white/[0.02] py-4"
            >
              {heroStats.map((s) => (
                <div key={s.label} className="flex flex-col items-center px-2 text-center">
                  <dt className="order-2 mt-1 text-[11px] leading-tight text-[var(--muted)] sm:text-xs">
                    {s.label}
                  </dt>
                  <dd className="order-1 font-head text-2xl font-extrabold text-[var(--text)] sm:text-3xl">
                    <CountUp to={s.value} suffix={s.suffix} delay={1.1} duration={1.6} />
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          {/* RIGHT: code editor card */}
          <ParallaxLayer
            mouseRef={mouseRef}
            strength={16}
            enabled={interactive}
            className="relative mx-auto w-full max-w-[520px] px-2 sm:px-6 lg:px-0"
          >
            <motion.div
              initial={{ opacity: 0, y: 40, rotateX: 12 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 0.6, duration: 1, ease: EASE }}
              className="relative"
              style={{ transformPerspective: 1200 }}
            >
              {/* rotating dashed ring + glow */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[125%] w-[125%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
                <div className="animate-spin-slow h-full w-full rounded-full border border-dashed border-[rgba(0,217,163,0.18)]" style={{ animationDuration: "40s" }} />
              </div>
              <div className="absolute -inset-6 -z-10 rounded-[32px] bg-gradient-to-br from-[var(--accent)] to-[var(--accent2)] opacity-[0.14] blur-[60px]" aria-hidden="true" />

              <CodeCard />

              <FloatBadge className="-top-6 right-6 sm:right-12" delay={1.2}>
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#ff2d20]/15 text-[10px] font-bold text-[#ff6b5e]">L</span>
                Laravel
              </FloatBadge>
              <FloatBadge className="-right-2 top-[38%] sm:-right-8" delay={1.4}>
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#61dafb]/15 text-[11px] text-[#61dafb]">⚛</span>
                React
              </FloatBadge>
              <FloatBadge className="-bottom-5 left-6 sm:left-10" delay={1.6}>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[rgba(0,217,163,0.18)] text-[10px] text-[var(--accent)]">✓</span>
                Deployed to production
              </FloatBadge>
            </motion.div>
          </ParallaxLayer>
        </div>

      </motion.div>

      {/* SCROLL CUE */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        style={reduced ? undefined : { opacity: contentOpacity }}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--muted)]">
          Scroll
        </span>
        <span className="flex h-9 w-[22px] items-start justify-center rounded-full border border-[var(--border-strong)] p-1.5">
          <motion.span
            animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
          />
        </span>
      </motion.a>
    </section>
  );
}
