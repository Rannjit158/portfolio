import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { workHistory, education } from "../data/portfolioData";
import Reveal from "./animations/Reveal";
import { Stagger, StaggerItem } from "./animations/Stagger";
import SectionHeading from "./ui/SectionHeading";
import CvButton from "./ui/CvButton";
import AnimatedCard from "./ui/AnimatedCard";

function TimelineItem({ item, current }) {
  return (
    <StaggerItem className="relative pb-8 last:pb-0">
      {/* DOT — centred on the rail (rail sits at left:0 of the padded list) */}
      <span className="absolute -left-8 top-7 flex h-4 w-4 -translate-x-1/2 items-center justify-center" aria-hidden="true">
        {current && (
          <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-60" />
        )}
        <span className="relative h-3 w-3 rounded-full border-2 border-[var(--bg2)] bg-[var(--accent)] shadow-[0_0_14px_rgba(0,217,163,0.7)]" />
      </span>

      <AnimatedCard tilt={3} lift={-4}>
        <div className="surface surface-hover p-6">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="chip chip-accent px-2.5 py-0.5 text-[10.5px] uppercase tracking-[0.1em]">
              {item.date}
            </span>
            {current && (
              <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--muted)]">
                · Current
              </span>
            )}
          </div>

          <h4 className="mb-1 text-lg font-bold leading-snug sm:text-xl">{item.title}</h4>
          <div className="mb-4 text-sm text-[var(--accent2)]">{item.company}</div>

          <p className="text-sm leading-relaxed text-[var(--muted)]">{item.desc}</p>

          {item.techs && item.techs.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {item.techs.map((t) => (
                <span key={t} className="chip px-2.5 py-0.5 text-[10.5px]">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </AnimatedCard>
    </StaggerItem>
  );
}

function Timeline({ items }) {
  return (
    <div className="relative pl-8">
      {/* rail */}
      <span className="absolute bottom-0 left-0 top-0 w-px bg-[var(--border)]" aria-hidden="true" />
      <motion.span
        aria-hidden="true"
        className="absolute bottom-0 left-0 top-0 w-px origin-top bg-gradient-to-b from-[var(--accent)] via-[var(--accent2)] to-transparent"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />
      <Stagger className="flex flex-col" staggerChildren={0.12} amount={0.01}>
        {items.map((item) => (
          <TimelineItem
            key={item.title}
            item={item}
            current={/present/i.test(item.date)}
          />
        ))}
      </Stagger>
    </div>
  );
}

function ColumnTitle({ icon: Icon, children }) {
  return (
    <Reveal>
      <h3 className="mb-8 flex items-center gap-3 text-xl font-bold">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(0,217,163,0.25)] bg-[rgba(0,217,163,0.08)] text-[var(--accent)]">
          <Icon size={18} />
        </span>
        {children}
      </h3>
    </Reveal>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="Career"
          title="Work"
          accent="Experience"
          description="Where I have shipped code, and what I keep learning along the way."
        />

        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <ColumnTitle icon={Briefcase}>Work History</ColumnTitle>
            <Timeline items={workHistory} />
          </div>

          <div>
            <ColumnTitle icon={GraduationCap}>Education</ColumnTitle>
            <Timeline items={education} />
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="surface relative mt-12 flex flex-col items-center justify-between gap-6 overflow-hidden px-6 py-8 text-center sm:px-10 md:flex-row md:text-left">
            <div className="aurora right-[-10%] top-[-50%] h-56 w-56 bg-[var(--accent)] opacity-[0.12]" aria-hidden="true" />
            <div className="relative">
              <h3 className="mb-2 text-xl font-bold sm:text-2xl">Want the full picture?</h3>
              <p className="max-w-md text-sm text-[var(--muted)] sm:text-base">
                Timeline, projects and skills in one document — and it prints
                straight to PDF.
              </p>
            </div>
            <CvButton variant="primary" mode="preview" label="Open My CV" wrapperClassName="relative inline-block shrink-0" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
