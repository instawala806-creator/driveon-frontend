"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/** Scroll-reveal wrapper. Fires once, respects prefers-reduced-motion. */
export default function Reveal({
  children,
  delay = 0,
  y = 22,
  className,
  once = true,
  amount = 0.2,
  as = "div",
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, amount });
  const reduceMotion = useReducedMotion();
  const MotionTag = motion[as] || motion.div;

  if (reduceMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
