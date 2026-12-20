import { motion, useReducedMotion } from "framer-motion";
import Reveal from "../animations/Reveal";
import { EASE } from "../animations/constants";

// Word-by-word masked rise used by the section headings.
function AnimatedWords({ text, delay = 0, className = "" }) {
  const reduced = useReducedMotion();
  const words = String(text).trim().split(/\s+/);

  if (reduced) return <span className={className}>{text}</span>;

  return (
    <motion.span
      aria-hidden="true"
      className={`inline ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.05, delayChildren: delay } },
      }}
    >
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          className="inline-block overflow-hidden pb-[0.06em] align-top"
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "115%", opacity: 0 },
              show: { y: "0%", opacity: 1, transition: { duration: 0.7, ease: EASE } },
            }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/**
 * Shared section header: eyebrow, masked word-by-word title with a gradient
 * accent, a rule that draws itself in, and an optional description.
 */
export default function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "center",
  className = "",
}) {
  const centered = align === "center";

  return (
    <div
      className={`mb-10 flex flex-col md:mb-12 ${centered ? "items-center text-center" : "items-start text-left"} ${className}`}
    >
      {eyebrow && (
        <Reveal>
          <span className="eyebrow">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[var(--accent)]" aria-hidden="true" />
            {eyebrow}
            {centered && (
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-[var(--accent)]" aria-hidden="true" />
            )}
          </span>
        </Reveal>
      )}

      <h2 className="mt-4 max-w-4xl text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.08]">
        <span className="sr-only">{`${title}${accent ? ` ${accent}` : ""}`}</span>
        <AnimatedWords text={title} delay={0.05} />
        {accent && (
          <>
            {" "}
            <span className="text-gradient animate-gradient-pan">
              <AnimatedWords text={accent} delay={0.14} />
            </span>
          </>
        )}
      </h2>

      {description && (
        <Reveal delay={0.15}>
          <p
            className={`mt-5 text-base leading-relaxed text-[var(--muted)] md:text-lg ${
              centered ? "mx-auto max-w-2xl" : "max-w-2xl"
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
