import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform, type Variants } from "framer-motion";
import { useIsMobile } from "@/hooks/use-environment";

/** Shared cinematic easing + timing language. */
export const EASE = [0.22, 1, 0.36, 1] as const;
export const EASE_SOFT = [0.16, 0.84, 0.44, 1] as const;
export const VIEWPORT = { once: true, margin: "-64px 0px -48px 0px", amount: 0.15 } as const;

export type RevealVariant = "rise" | "left" | "right" | "blur" | "scale" | "mask";

/**
 * Compositor-only variants: opacity + transform.
 * `filter: blur()` on scrolling content forces a full raster on every frame —
 * it is the single most expensive thing you can animate over a page that also
 * uses backdrop-filter. The cinematic feel comes from travel and easing instead.
 */
const VARIANTS: Record<RevealVariant, Variants> = {
  rise: {
    hidden: { opacity: 0, y: 32 },
    show: { opacity: 1, y: 0 },
  },
  left: {
    hidden: { opacity: 0, x: -40 },
    show: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 40 },
    show: { opacity: 1, x: 0 },
  },
  blur: {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.965, y: 22 },
    show: { opacity: 1, scale: 1, y: 0 },
  },
  mask: {
    hidden: { opacity: 0, y: "110%" },
    show: { opacity: 1, y: "0%" },
  },
};

/** Cheap mobile equivalent: shorter travel, same curve. */
const MOBILE_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

/** Single element reveal with a chosen cinematic variant. */
export function ScrollReveal({
  children,
  variant = "rise",
  delay = 0,
  duration = 0.7,
  className = "",
}: {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const mobile = useIsMobile();
  return (
    <motion.div
      variants={mobile ? MOBILE_VARIANTS : VARIANTS[variant]}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      transition={{
        duration: mobile ? 0.45 : duration,
        delay: mobile ? delay * 0.5 : delay,
        ease: EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Parent that staggers its ScrollStaggerItem children in sequence. */
export function ScrollStagger({
  children,
  stagger = 0.08,
  delay = 0.04,
  className = "",
}: {
  children: ReactNode;
  stagger?: number;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollStaggerItem({
  children,
  variant = "rise",
  duration = 0.6,
  className = "",
}: {
  children: ReactNode;
  variant?: RevealVariant;
  duration?: number;
  className?: string;
}) {
  const mobile = useIsMobile();
  return (
    <motion.div
      variants={mobile ? MOBILE_VARIANTS : VARIANTS[variant]}
      transition={{ duration: mobile ? 0.45 : duration, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Text mask reveal — each line slides up from behind its own clipping mask.
 */
export function MaskedText({
  children,
  delay = 0,
  duration = 0.75,
  className = "",
  as: Tag = "span",
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  as?: "span" | "div";
}) {
  /* The mask wrapper owns the viewport trigger: the inner line starts fully
     clipped, so observing it directly would never report an intersection. */
  const Wrapper = Tag === "div" ? motion.div : motion.span;
  return (
    <Wrapper
      className={`block overflow-hidden ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
    >
      <motion.span
        className="block"
        variants={{
          hidden: { y: "115%", opacity: 0 },
          show: { y: "0%", opacity: 1 },
        }}
        transition={{ duration, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </Wrapper>
  );
}

/** Scroll-linked vertical parallax for images and decorative layers. */
export function Parallax({
  children,
  distance = 60,
  className = "",
}: {
  children: ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mobile = useIsMobile();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const raw = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  const y = useSpring(raw, { stiffness: 90, damping: 26, mass: 0.4 });
  if (mobile) {
    return <div className={className}>{children}</div>;
  }
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/**
 * Section shell. Purely structural now — the previous scroll-linked
 * scale/opacity/blur re-rasterised every glass surface on the page on every
 * scroll frame. Entrance choreography lives in the reveal primitives.
 */
export function CinematicSection({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={className}>
      {children}
    </section>
  );
}
