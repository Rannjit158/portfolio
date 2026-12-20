import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "../data/portfolioData";
import { Stagger, StaggerItem } from "./animations/Stagger";
import SectionHeading from "./ui/SectionHeading";
import AnimatedCard from "./ui/AnimatedCard";

function ServiceCard({ svc, index }) {
  const Icon = svc.icon;

  return (
    <StaggerItem className="h-full">
      <AnimatedCard tilt={6} className="h-full">
        <a
          href="#contact"
          className="surface surface-hover glow-border group flex h-full flex-col overflow-hidden p-7 no-underline"
        >
          {/* halo behind the icon */}
          <div
            className="pointer-events-none absolute -left-10 -top-10 h-44 w-44 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: svc.iconBg }}
            aria-hidden="true"
          />

          <div className="relative mb-8 flex items-start justify-between">
            <motion.div
              className="flex h-14 w-14 items-center justify-center rounded-2xl"
              style={{
                background: svc.iconBg,
                border: `1px solid ${svc.iconBorder}`,
                color: svc.iconColor,
              }}
              whileHover={{ scale: 1.1, rotate: -6 }}
              transition={{ type: "spring", stiffness: 260, damping: 14 }}
            >
              {Icon && <Icon size={24} />}
            </motion.div>
            <span className="font-head text-4xl font-extrabold leading-none text-white/[0.06] transition-colors duration-500 group-hover:text-white/[0.12]">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="relative mb-3 text-lg font-bold text-[var(--text)]">{svc.title}</h3>
          <p className="relative mb-6 text-sm leading-relaxed text-[var(--muted)]">
            {svc.desc}
          </p>

          <span className="relative mt-auto inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)] transition-colors duration-300 group-hover:text-[var(--accent)]">
            Start a project
            <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </a>
      </AnimatedCard>
    </StaggerItem>
  );
}

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="What I Offer"
          title="Services I"
          accent="Provide"
          description="From backend development to UI design — I build complete digital solutions."
        />

        <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" staggerChildren={0.09}>
          {services.map((svc, i) => (
            <ServiceCard key={svc.title} svc={svc} index={i} />
          ))}
        </Stagger>
      </div>
    </section>
  );
}
