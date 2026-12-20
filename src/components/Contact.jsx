import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "../data/portfolioData";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaWhatsapp,
  FaPaperPlane,
  FaSpinner,
  FaFileDownload,
} from "react-icons/fa";
import { CV_OPEN_EVENT } from "../hooks/useCvDownload";
import Reveal from "./animations/Reveal";
import { Stagger, StaggerItem } from "./animations/Stagger";
import SectionHeading from "./ui/SectionHeading";
import { ArrowUpRight } from "lucide-react";
import AnimatedButton from "./ui/AnimatedButton";

const channels = [
  {
    href: `mailto:${personalInfo.email}`,
    icon: FaEnvelope,
    label: "Email",
    val: personalInfo.email,
  },
  {
    icon: FaFileDownload,
    label: "Curriculum Vitae",
    val: "View or download my CV",
    onClick: () => window.dispatchEvent(new CustomEvent(CV_OPEN_EVENT)),
  },
  {
    href: personalInfo.linkedin,
    icon: FaLinkedin,
    label: "LinkedIn",
    val: personalInfo.linkedinHandle,
    target: "_blank",
  },
  {
    href: personalInfo.github,
    icon: FaGithub,
    label: "GitHub",
    val: personalInfo.githubHandle,
    target: "_blank",
  },
  {
    href: personalInfo.whatsapp,
    icon: FaWhatsapp,
    label: "WhatsApp",
    val: personalInfo.whatsappHandle,
    target: "_blank",
  },
];

const STATUS_MSG = {
  success: (
    <div className="rounded-lg border border-[rgba(0,217,163,0.3)] bg-[rgba(0,217,163,0.1)] px-4 py-3 font-mono text-sm text-[var(--accent)]">
      ✓ Message sent! I'll get back to you within 24 hours.
    </div>
  ),
  error: (
    <div className="rounded-lg border border-[rgba(255,80,80,0.3)] bg-[rgba(255,80,80,0.1)] px-4 py-3 font-mono text-sm text-red-400">
      ✗ Failed to send. Please email me directly.
    </div>
  ),
  limit: (
    <div className="rounded-lg border border-[rgba(255,80,80,0.3)] bg-[rgba(255,80,80,0.1)] px-4 py-3 font-mono text-sm text-red-400">
      🚫 Limit reached: You can only send 3 messages per day. Try again
      tomorrow.
    </div>
  ),
};

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const getTodayKey = (email) => {
    const today = new Date().toISOString().split("T")[0];
    return `contact_limit_${email}_${today}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailKey = form.email.trim().toLowerCase();
    const storageKey = getTodayKey(emailKey);

    let count = Number(localStorage.getItem(storageKey) || 0);

    if (count >= 3) {
      setStatus("limit");
      return;
    }

    setStatus("sending");

    try {
      await emailjs.send(
        personalInfo.emailjsServiceId,
        personalInfo.emailjsTemplateId,
        {
          from_name: form.name,
          from_email: form.email,
          reply_to: form.email,
          subject: form.subject,
          message: form.message,
          to_name: personalInfo.name,
        },
        personalInfo.emailjsPublicKey,
      );

      localStorage.setItem(storageKey, count + 1);

      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });

      setTimeout(() => setStatus(null), 6000);
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's build something"
          accent="great together"
          description="Have a project in mind? I'd love to hear about it. Send me a message and I'll get back to you within 24 hours."
        />

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          {/* LEFT — channels */}
          <Reveal variant="slideLeft" className="h-full">
            <div className="surface relative flex h-full flex-col overflow-hidden p-6 sm:p-8">
              <div className="aurora -left-16 -top-16 h-52 w-52 bg-[var(--accent)] opacity-[0.1]" aria-hidden="true" />

              <div className="relative mb-6 flex items-center gap-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-[var(--accent)]" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                  {personalInfo.status}
                </span>
              </div>
              <h3 className="relative mb-2 text-2xl font-bold">Reach me directly</h3>
              <p className="relative mb-7 text-sm leading-relaxed text-[var(--muted)]">
                Prefer a quick chat? Pick whichever channel suits you best.
              </p>

              <Stagger className="relative flex flex-col gap-3" staggerChildren={0.07}>
                {channels.map((ch) => {
                  const Icon = ch.icon;
                  const row = (
                    <span className="group flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-white/[0.02] p-3.5 transition-all duration-300 hover:translate-x-1 hover:border-[rgba(0,217,163,0.3)] hover:bg-[rgba(0,217,163,0.05)]">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[rgba(0,217,163,0.22)] bg-[rgba(0,217,163,0.08)] text-[var(--accent)] transition-transform duration-300 group-hover:scale-110">
                        <Icon size={18} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--muted)]">
                          {ch.label}
                        </span>
                        <span className="block truncate text-sm font-medium text-[var(--text)]">
                          {ch.val}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="shrink-0 text-[var(--muted)] opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)] group-hover:opacity-100"
                      />
                    </span>
                  );

                  return (
                    <StaggerItem key={ch.label}>
                      {ch.onClick ? (
                        <button type="button" onClick={ch.onClick} className="block w-full cursor-pointer text-left">
                          {row}
                        </button>
                      ) : (
                        <a href={ch.href} target={ch.target} rel="noreferrer" className="block no-underline">
                          {row}
                        </a>
                      )}
                    </StaggerItem>
                  );
                })}
              </Stagger>
            </div>
          </Reveal>

          {/* RIGHT — form */}
          <Reveal delay={0.1} variant="slideRight" className="h-full">
            <form onSubmit={handleSubmit} className="surface flex h-full flex-col gap-5 p-6 sm:p-8">
              <div>
                <h3 className="mb-1 text-2xl font-bold">Send a message</h3>
                <p className="text-sm text-[var(--muted)]">All fields are required.</p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <InputField
                  label="Your Name"
                  name="name"
                  type="text"
                  placeholder="Ram Prasad"
                  value={form.name}
                  onChange={handleChange}
                />
                <InputField
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="ram@example.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <InputField
                label="Subject"
                name="subject"
                type="text"
                placeholder="Project enquiry"
                value={form.subject}
                onChange={handleChange}
              />

              <TextArea
                label="Message"
                name="message"
                placeholder="Tell me about your project..."
                value={form.message}
                onChange={handleChange}
              />

              <AnimatePresence mode="wait">
                {status && status !== "sending" && (
                  <motion.div
                    key={status}
                    role="status"
                    initial={{ opacity: 0, y: 8, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -8, height: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {STATUS_MSG[status]}
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatedButton
                type="submit"
                magnetic={false}
                disabled={status === "sending"}
                wrapperClassName="w-full mt-auto"
                className="w-full justify-center"
              >
                {status === "sending" ? (
                  <>
                    <FaSpinner className="animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane /> Send Message
                  </>
                )}
              </AnimatedButton>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* INPUT FIELD */
function InputField({ label, name, type, placeholder, value, onChange }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="group flex flex-col gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)] transition-colors duration-300 group-focus-within:text-[var(--accent)]">
          {label}
        </span>
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required
          className="w-full rounded-xl border border-[var(--border-strong)] bg-black/20 px-4 py-3.5 placeholder:text-[var(--muted)]/50 hover:border-white/20 text-sm text-[var(--text)] outline-none transition-all duration-300 focus:border-[var(--accent)] focus:ring-2 focus:ring-[rgba(0,217,163,0.15)]"
        />
      </label>
    </div>
  );
}

/* TEXTAREA */
function TextArea({ label, name, placeholder, value, onChange }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="group flex flex-col gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)] transition-colors duration-300 group-focus-within:text-[var(--accent)]">
          {label}
        </span>
        <textarea
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required
          className="min-h-[150px] w-full resize-y rounded-xl border border-[var(--border-strong)] bg-black/20 px-4 py-3.5 placeholder:text-[var(--muted)]/50 hover:border-white/20 text-sm text-[var(--text)] outline-none transition-all duration-300 focus:border-[var(--accent)] focus:ring-2 focus:ring-[rgba(0,217,163,0.15)]"
        />
      </label>
    </div>
  );
}
