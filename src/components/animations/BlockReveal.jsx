import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { EASE } from "./constants";

// Clip-path block reveal for images / panels. The masked surface slides
// open from a chosen edge while content inside gently scales into place.
export default function BlockReveal({
  children,
  className = "",
  direction = "left",
  duration = 0.95,
  amount = 0.25,
}) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount });
  if (reduced) return <div className={className}>{children}</div>;

  const closedByDirection = {
    left: "inset(0 100% 0 0)",
    right: "inset(0 0 0 100%)",
    top: "inset(0 0 100% 0)",
  };
  const closed = closedByDirection[direction] || closedByDirection.left;

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ clipPath: closed }}
        animate={{ clipPath: inView ? "inset(0 0% 0 0)" : closed }}
        transition={{ duration, ease: EASE }}
      >
        <motion.div
          className="h-full"
          initial={{ scale: 1.08 }}
          animate={{ scale: inView ? 1 : 1.08 }}
          transition={{ duration: duration * 0.9, ease: EASE }}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}