import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useIsDesktop, useIsMobile, useReducedMotion } from "@/hooks/use-environment";

export function BackgroundEffects() {
  const desktop = useIsDesktop();
  const mobile = useIsMobile();
  const reduced = useReducedMotion();
  const spot = useRef<HTMLDivElement>(null);

  /* scroll-linked ambient light drift (desktop only — mobile keeps it static) */
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 60, damping: 26, mass: 0.5 });
  const glowAY = useTransform(p, [0, 1], ["-10%", "20%"]);
  const glowBY = useTransform(p, [0, 1], ["14%", "-18%"]);
  const gridY = useTransform(p, [0, 1], ["0%", "-6%"]);

  /* Cursor light: translate a pre-painted radial layer instead of repainting a
     full-viewport gradient on every mousemove, and coalesce moves onto rAF. */
  useEffect(() => {
    if (!desktop || reduced) return;
    let x = 0;
    let y = 0;
    let queued = false;
    const paint = () => {
      queued = false;
      if (spot.current) spot.current.style.transform = `translate3d(${x - 400}px, ${y - 400}px, 0)`;
    };
    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!queued) {
        queued = true;
        requestAnimationFrame(paint);
      }
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [desktop, reduced]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "var(--hex-bg)" }} />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(90% 60% at 72% 0%, #2a0407 0%, transparent 62%), radial-gradient(70% 50% at 8% 32%, #150203 0%, transparent 62%), radial-gradient(100% 60% at 50% 112%, #52080d1a 0%, transparent 60%)",
        }}
      />
      <motion.div
        style={mobile ? { opacity: 0.18 } : { y: gridY, opacity: 0.3 }}
        className="tech-grid absolute inset-0 [mask-image:radial-gradient(65%_55%_at_50%_32%,#000,transparent)]"
      />

      {/* light streaks: a single quiet filament on mobile, two on desktop */}
      {(mobile
        ? [{ l: "24%", d: "0s", h: "40%" }]
        : [
            { l: "17%", d: "0s", h: "42%" },
            { l: "74%", d: "6s", h: "54%" },
          ]
      ).map((s) => (
        <span
          key={s.l}
          className="absolute top-0 w-px"
          style={{
            left: s.l,
            height: s.h,
            background: "linear-gradient(to bottom, transparent, rgba(255,48,69,.4), transparent)",
            animation: `streak 16s ${s.d} linear infinite`,
          }}
        />
      ))}
      <motion.div
        style={{
          ...(mobile ? {} : { y: glowAY }),
          background: "radial-gradient(circle, #52080d 0%, transparent 70%)",
        }}
        className="absolute -left-40 top-1/3 h-[26rem] w-[26rem] rounded-full opacity-35 blur-[90px] sm:h-[38rem] sm:w-[38rem] sm:blur-[120px]"
      />
      <motion.div
        style={{
          ...(mobile ? {} : { y: glowBY }),
          background: "radial-gradient(circle, #ff1e2d2b 0%, transparent 70%)",
        }}
        className="absolute -right-32 top-2/3 h-[22rem] w-[22rem] rounded-full opacity-25 blur-[90px] sm:h-[30rem] sm:w-[30rem] sm:blur-[120px]"
      />
      <div
        ref={spot}
        className="absolute left-0 top-0 hidden h-[800px] w-[800px] rounded-full lg:block"
        style={{
          background: "radial-gradient(circle, rgba(255,30,45,0.06), transparent 62%)",
          willChange: "transform",
        }}
      />
      <div className="grain-layer absolute inset-0 opacity-[0.07] mix-blend-overlay sm:opacity-[0.11]" />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(120% 100% at 50% 50%, transparent 42%, rgba(0,0,0,.88) 100%)" }}
      />
    </div>
  );
}
