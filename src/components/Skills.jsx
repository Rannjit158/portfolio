import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { skillCategories } from "../data/portfolioData";
import { Stagger, StaggerItem } from "./animations/Stagger";
import SectionHeading from "./ui/SectionHeading";
import AnimatedCard from "./ui/AnimatedCard";
import CountUp from "./ui/CountUp";

function SkillCard({ cat }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  // Intersection Observer triggers the skill bars.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const Icon = cat.icon;

  return (
    <StaggerItem className="h-full">
      <AnimatedCard tilt={5} className="h-full">
        <div
          ref={ref}
          className="surface surface-hover glow-border group h-full overflow-hidden p-6 sm:p-8"
        >
          {/* cursor spotlight */}
          <div className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100 cv-card-glow" aria-hidden="true" />

          {/* Icon */}
          <motion.div
            className="relative mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-[rgba(0,217,163,0.25)] bg-gradient-to-br from-[rgba(0,217,163,0.18)] to-[rgba(59,130,246,0.1)] text-xl text-[var(--accent)]"
            whileHover={{ scale: 1.08, rotate: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 16 }}
          >
            {Icon && <Icon size={22} />}
          </motion.div>

          <h3 className="relative mb-6 text-lg font-bold">{cat.title}</h3>

          {cat.type === "bars" ? (
            <div className="relative flex flex-col gap-5">
              {cat.items.map((item, i) => (
                <div key={item.name}>
                  <div className="mb-2 flex items-baseline justify-between gap-3">
                    <span className="text-sm font-medium">{item.name}</span>
                    <span className="font-mono text-xs text-[var(--accent)]">
                      <CountUp
                        to={item.pct}
                        suffix="%"
                        start={visible}
                        delay={i * 0.12}
                        duration={1.3}
                      />
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                    <motion.div
                      className="relative h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] shadow-[0_0_12px_rgba(0,217,163,0.5)]"
                      initial={{ width: 0 }}
                      animate={{ width: visible ? `${item.pct}%` : "0%" }}
                      transition={{ duration: 1.2, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <span className="block h-full w-full bg-white/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Stagger className="relative flex flex-wrap gap-2" staggerChildren={0.05} amount={0.1}>
              {cat.items.map((pill) => (
                <StaggerItem key={pill} variant="scale">
                  <span className="chip px-3.5 py-1.5 text-xs">
                    {pill}
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </div>
      </AnimatedCard>
    </StaggerItem>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="My Toolkit"
          title="Skills"
          accent="& Technologies"
          description="A curated set of tools and technologies I use to build world-class applications from concept to deployment."
        />

        <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6" staggerChildren={0.08}>
          {skillCategories.map((cat) => (
            <SkillCard key={cat.title} cat={cat} />
          ))}
        </Stagger>
      </div>
    </section>
  );
}