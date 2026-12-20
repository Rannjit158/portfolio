import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, GraduationCap } from "lucide-react";
import { projects } from "../data/portfolioData";
import Reveal from "./animations/Reveal";
import SectionHeading from "./ui/SectionHeading";
import AnimatedCard from "./ui/AnimatedCard";
import { EASE } from "./animations/constants";

const isUrl = (v) => typeof v === "string" && /^https?:\/\//.test(v);

function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

// Image block shared by both card sizes: zoom + overlay CTA on hover.
function Thumb({ project, className = "" }) {
  const [imgOk, setImgOk] = useState(true);
  const live = isUrl(project.liveUrl);
  const Wrapper = live ? "a" : "div";
  const linkProps = live
    ? { href: project.liveUrl, target: "_blank", rel: "noreferrer", "aria-label": `Open ${project.title}` }
    : {};

  return (
    <Wrapper
      {...linkProps}
      className={`relative block overflow-hidden bg-[var(--bg3)] ${className}`}
      style={{ background: project.thumbBg }}
    >
      {imgOk && project.image ? (
        <img
          src={project.image}
          alt={`${project.title} — screenshot`}
          loading="lazy"
          onError={() => setImgOk(false)}
          className="h-full w-full object-cover object-top transition-transform duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
      ) : (
        // Missing screenshot → branded placeholder instead of a broken image.
        <div className="hero-grid flex h-full min-h-[180px] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0d1a22] to-[#0a1020] p-6 text-center">
          <span className="text-gradient font-head text-5xl font-extrabold leading-none">
            {project.title
              .split(/\s+/)
              .slice(0, 2)
              .map((w) => w[0])
              .join("")
              .toUpperCase()}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
            Screenshot coming soon
          </span>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#070a0e] via-[#070a0e]/10 to-transparent opacity-80" />
      <div
        className="absolute inset-x-0 top-0 h-[3px] origin-left transition-transform duration-700 group-hover:scale-x-100 md:scale-x-0"
        style={{ background: project.accentBar }}
      />
      {live && (
        <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/50 text-[var(--text)] backdrop-blur-md transition-all duration-500 ease-out group-hover:rotate-45 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[#04130e]">
          <ArrowUpRight size={18} />
        </span>
      )}
    </Wrapper>
  );
}

function Links({ project }) {
  const live = isUrl(project.liveUrl);
  const hasRepo = isUrl(project.githubUrl);

  return (
    <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
      {live ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="group/link inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text)] transition-colors hover:text-[var(--accent)]"
        >
          {hostOf(project.liveUrl)}
          <ArrowUpRight size={14} className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
        </a>
      ) : (
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)]">
          <GraduationCap size={14} className="text-[var(--accent)]" />
          {project.liveUrl && project.liveUrl !== "#" ? project.liveUrl : "Private project"}
        </span>
      )}
      {hasRepo && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="group/link inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
        >
          <Github size={14} />
          Source
        </a>
      )}
    </div>
  );
}

function Tags({ tags }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <span key={t} className="chip chip-accent px-2.5 py-1 text-[10.5px]">
          {t}
        </span>
      ))}
    </div>
  );
}

function FeaturedCard({ project, index }) {
  return (
    <Reveal variant="up">
      <AnimatedCard tilt={2} lift={-6}>
        <article className="surface surface-hover glow-border group grid grid-cols-1 overflow-hidden lg:grid-cols-[1.25fr_1fr]">
          <Thumb project={project} className="aspect-[16/10] lg:aspect-auto lg:min-h-[380px]" />
          <div className="relative flex flex-col p-6 sm:p-8 lg:p-10">
            <div className="mb-5 flex items-center gap-3">
              <span className="font-mono text-xs text-[var(--accent)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="h-px w-8 bg-[var(--border-strong)]" />
              <span className="chip chip-accent px-2.5 py-1 text-[10px] uppercase tracking-[0.14em]">
                ★ Featured
              </span>
            </div>
            <h3 className="mb-4 text-[clamp(1.5rem,3vw,2.1rem)] font-bold leading-tight">
              {project.title}
            </h3>
            <p className="mb-6 text-[15px] leading-relaxed text-[var(--muted)]">
              {project.desc}
            </p>
            <Tags tags={project.tags} />
            <Links project={project} />
          </div>
        </article>
      </AnimatedCard>
    </Reveal>
  );
}

function ProjectCard({ project, index, wide = false }) {
  // `wide`: odd card out on the 2-column tablet grid spans both columns
  // and lays out horizontally, so the grid never leaves a hole.
  return (
    <motion.div
      className={`h-full ${wide ? "sm:col-span-2 lg:col-span-1" : ""}`}
      variants={{
        hidden: { opacity: 0, y: 40 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
      }}
    >
      <AnimatedCard tilt={5} className="h-full">
        <article
          className={`surface surface-hover glow-border group flex h-full min-w-0 flex-col overflow-hidden ${
            wide ? "sm:grid sm:grid-cols-2 lg:flex" : ""
          }`}
        >
          <Thumb project={project} className={`aspect-[16/10] ${wide ? "sm:aspect-auto sm:h-full lg:aspect-[16/10] lg:h-auto" : ""}`} />
          <div className="flex flex-1 flex-col p-6">
            <span className="mb-3 font-mono text-xs text-[var(--accent)]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mb-3 line-clamp-2 text-xl font-bold leading-snug">
              {project.title}
            </h3>
            <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">
              {project.desc}
            </p>
            <Tags tags={project.tags} />
            <Links project={project} />
          </div>
        </article>
      </AnimatedCard>
    </motion.div>
  );
}

// ── Slider ──────────────────────────────────────────────────────────────
// Cards visible at once: 1 on phones, 2 on tablets, 3 on desktop.
function useVisibleCount() {
  const get = () =>
    typeof window === "undefined" ? 3 : window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3;
  const [count, setCount] = useState(get);
  useEffect(() => {
    const onResize = () => setCount(get());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return count;
}

// "left":  cards travel right → left (new card enters from the right).
// "right": cards travel left → right (new card enters from the left).
const AUTO_DIRECTION = "left";
const AUTO_DELAY = 3500;

/**
 * Infinite auto-playing carousel. Items are rendered three times; the track
 * always shows the middle copy and silently jumps back by one copy whenever
 * it drifts into an outer copy, so the loop never visibly rewinds.
 * Pauses on hover/focus, while the tab is hidden, and under reduced motion.
 * Supports swipe/drag, arrow buttons and dot navigation.
 */
function ProjectSlider({ items }) {
  const n = items.length;
  const visible = useVisibleCount();
  const reduced = useReducedMotion();
  const controls = useAnimationControls();
  const [idx, setIdx] = useState(n);
  const idxRef = useRef(n);
  const [paused, setPaused] = useState(false);
  const loop = [...items, ...items, ...items];
  const pct = useCallback((i) => `${-(i / (3 * n)) * 100}%`, [n]);

  // Animate to slide i, then — if it landed in an outer copy — jump
  // instantly to the identical slide in the middle copy.
  const moveTo = useCallback(
    async (target) => {
      let i = target;
      // Too far out for the buffer copies: re-base first (invisible jump).
      if (i < 0 || i > 2 * n) {
        const base = idxRef.current + (i < 0 ? n : -n);
        controls.set({ x: pct(base) });
        i = base + (target - idxRef.current);
      }
      idxRef.current = i;
      setIdx(i);
      await controls.start({ x: pct(i) }, { duration: 0.75, ease: EASE });
      if (idxRef.current !== i) return; // a newer move took over
      if (i < n || i >= 2 * n) {
        const j = (((i % n) + n) % n) + n;
        controls.set({ x: pct(j) });
        idxRef.current = j;
        setIdx(j);
      }
    },
    [controls, n, pct],
  );

  const go = useCallback((step) => moveTo(idxRef.current + step), [moveTo]);

  // Keep position correct when the item count changes.
  useEffect(() => {
    idxRef.current = n;
    setIdx(n);
    controls.set({ x: pct(n) });
  }, [n, controls, pct]);

  // Autoplay.
  useEffect(() => {
    if (reduced || paused) return;
    const t = setInterval(() => {
      if (document.visibilityState === "visible") go(AUTO_DIRECTION === "right" ? -1 : 1);
    }, AUTO_DELAY);
    return () => clearInterval(t);
  }, [reduced, paused, go]);

  const active = ((idx % n) + n) % n;

  // Mouse drag / touch swipe. A real drag suppresses the click that
  // would otherwise fire on a card link when the pointer is released.
  const dragged = useRef(false);
  const onDragEnd = (event, info) => {
    const swipe = info.offset.x + info.velocity.x * 0.2;
    if (swipe < -60) go(1);
    else if (swipe > 60) go(-1);
    else go(0);
    dragged.current = Math.abs(info.offset.x) > 6;
    // Mouse: stay paused until the cursor leaves. Touch has no "leave".
    if (event.pointerType !== "mouse") setPaused(false);
  };

  return (
    <div
      className="mt-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      // Pause for keyboard focus only — a mouse click on an arrow/dot leaves
      // focus on the button, which must not stop autoplay once you move away.
      onFocusCapture={(e) => {
        if (e.target.matches?.(":focus-visible")) setPaused(true);
      }}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="More projects"
    >
      <div className="-mx-3 overflow-hidden py-3">
        <motion.div
          className="flex cursor-grab touch-pan-y active:cursor-grabbing"
          initial={{ x: pct(n) }}
          animate={controls}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragStart={() => setPaused(true)}
          onClickCapture={(e) => {
            if (dragged.current) {
              e.preventDefault();
              e.stopPropagation();
              dragged.current = false;
            }
          }}
          onDragEnd={onDragEnd}
          style={{ width: `${(loop.length / visible) * 100}%` }}
        >
          {loop.map((p, i) => {
            const inView = i >= idx && i < idx + visible;
            return (
              <div
                key={`${p.id}-${i}`}
                className="shrink-0 px-3"
                style={{ width: `${100 / loop.length}%` }}
                aria-hidden={inView ? undefined : "true"}
                inert={inView ? undefined : true}
              >
                <ProjectCard project={p} index={(i % n) + 1} />
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Choose project">
          {items.map((p, i) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show ${p.title}`}
              onClick={() => moveTo(n + i)}
              className={`h-2 cursor-pointer rounded-full transition-all duration-500 ${
                i === active ? "w-8 bg-[var(--accent)]" : "w-2 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          {[
            { label: "Previous project", step: -1, Icon: ChevronLeft },
            { label: "Next project", step: 1, Icon: ChevronRight },
          ].map(({ label, step, Icon }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={() => go(step)}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-white/[0.03] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:bg-[rgba(0,217,163,0.1)] hover:text-[var(--accent)]"
            >
              <Icon size={18} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const featured = projects.find((p) => p.featured) ?? projects[0];
  const rest = projects.filter((p) => p !== featured);

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="My Work"
          title="Featured"
          accent="Projects"
          description="A selection of real-world applications built with modern stacks, focusing on performance, scalability, and great UX."
        />

        {featured && <FeaturedCard project={featured} index={0} />}

        {/* More than 3 → auto-playing slider; otherwise a static grid. */}
        {rest.length > 3 && (
          <Reveal>
            <ProjectSlider items={rest} />
          </Reveal>
        )}

        {rest.length > 0 && rest.length <= 3 && (
          <motion.div
            className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          >
            {rest.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                index={i + 1}
                wide={rest.length % 2 === 1 && i === rest.length - 1}
              />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
