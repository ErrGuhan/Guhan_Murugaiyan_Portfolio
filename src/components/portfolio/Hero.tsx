import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { Mail, Linkedin, Github } from "lucide-react";
import portraitAsset from "@/assets/guhan-portrait.png.asset.json";
import { HERO_STATS, PROFILE } from "@/data/profile";
import { useIsDesktop, useReducedMotion } from "@/hooks/use-environment";

const SOCIALS = [
  { icon: Mail, label: "Email", href: `mailto:${PROFILE.email}` },
  { icon: Linkedin, label: "LinkedIn", href: PROFILE.linkedin },
  { icon: Github, label: "GitHub", href: PROFILE.github },
];

function SocialDock({ full = false }: { full?: boolean }) {
  return (
    <div
      className={`liquid flex items-center gap-2 rounded-full p-2 ${full ? "w-full justify-around" : "w-fit"}`}
    >
      {SOCIALS.map(({ icon: Icon, label, href }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("mailto") ? undefined : "_blank"}
          rel="noreferrer"
          aria-label={label}
          data-cursor="button"
          className="group relative grid h-11 w-11 place-items-center rounded-full transition-colors duration-300 hover:bg-white/[0.07]"
          style={{ background: "rgba(255,255,255,0.04)" }}
        >
          <Icon size={16} className="transition-colors group-hover:text-[color:var(--hex-glow)]" />
          <span
            className="pointer-events-none absolute -top-9 hidden whitespace-nowrap rounded-md px-2 py-1 text-[0.6rem] uppercase tracking-[0.2em] opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:block"
            style={{ background: "rgba(11,8,9,.9)" }}
          >
            {label}
          </span>
        </a>
      ))}
    </div>
  );
}

/** small technical readouts placed around the portrait (desktop only) */
function Meta({
  className,
  label,
  value,
}: {
  className: string;
  label: string;
  value: string;
}) {
  return (
    <div className={`pointer-events-none absolute hidden lg:block ${className}`}>
      <p className="label-meta text-[0.5rem] opacity-60">{label}</p>
      <p
        className="font-display text-[0.62rem] font-bold uppercase tracking-[0.22em]"
        style={{ color: "var(--hex-glow)" }}
      >
        {value}
      </p>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const desktop = useIsDesktop();
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 45, damping: 22 });
  const sy = useSpring(my, { stiffness: 45, damping: 22 });
  const portraitX = useTransform(sx, [-1, 1], [8, -8]);
  const portraitY = useTransform(sy, [-1, 1], [6, -6]);
  const cardX = useTransform(sx, [-1, 1], [-14, 14]);
  const cardY = useTransform(sy, [-1, 1], [-8, 8]);
  const ghostX = useTransform(sx, [-1, 1], [14, -14]);

  /* scroll-linked cinematic parallax */
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const portraitScrollY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const copyScrollY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const ghostScrollY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const portraitYTotal = useTransform(
    [portraitY, portraitScrollY],
    ([a, b]: number[]) => (a ?? 0) + (b ?? 0),
  );

  const parallax = mounted && desktop && !reduced;

  const onMove = (e: React.MouseEvent) => {
    if (!desktop || reduced) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={onMove}
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-24 sm:px-8 sm:pb-20 lg:pt-28"
    >
      {/* cinematic black -> deep crimson environment */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 80% at 62% 48%, #6d0d15 0%, #45070d 26%, #220306 52%, #0b0809 76%, #050405 100%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 55% at 62% 46%, rgba(255,48,69,.28) 0%, transparent 70%)",
          mixBlendMode: "screen",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(5,4,5,.85) 0%, transparent 26%, transparent 62%, rgba(5,4,5,.95) 100%)",
        }}
      />

      {/* ghost typography behind the portrait — desktop only */}
      <motion.div
        {...(parallax ? { style: { x: ghostX, y: ghostScrollY } } : {})}
        aria-hidden
        className="font-condensed pointer-events-none absolute inset-0 hidden select-none flex-col justify-center pl-[38vw] text-left text-[26vw] font-bold uppercase leading-[0.78] tracking-tighter opacity-[0.035] lg:flex"
      >
        <span>AI</span>
        <span>Java</span>
        <span>Agents</span>
      </motion.div>

      {/* ================= MOBILE / TABLET COMPOSITION ================= */}
      <div className="relative z-10 mx-auto w-full max-w-xl lg:hidden">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-serif text-base italic"
          style={{ color: "var(--hex-glow)" }}
        >
          Hello, I'm
        </motion.p>

        <h1 className="font-display mt-1 text-[15vw] font-bold uppercase leading-[0.86] tracking-[-0.04em] sm:text-[10vw]">
          {["Guhan", "Murugaiyan"].map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="block"
              style={{ textShadow: "0 14px 44px rgba(0,0,0,.7)" }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="label-meta mt-4 text-[0.6rem] leading-relaxed"
        >
          {PROFILE.roles.join(" · ")}
        </motion.p>

        {/* PORTRAIT */}
        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-6"
        >
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[70px]"
            style={{
              background:
                "radial-gradient(circle, rgba(255,30,45,.3) 0%, rgba(109,13,21,.3) 45%, transparent 70%)",
            }}
          />
          <img
            src={portraitAsset.url}
            alt="Cinematic portrait of Guhan Murugaiyan"
            className="relative mx-auto max-h-[38vh] w-auto object-contain [mask-image:linear-gradient(to_bottom,#000_78%,transparent_99%)]"
            style={{ filter: "contrast(1.08) saturate(1.05)" }}
          />
        </motion.div>

        {/* CTA */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a
            href="#contact"
            className="rounded-xl px-5 py-4 text-center text-[0.7rem] font-semibold uppercase tracking-[0.2em]"
            style={{
              background: "linear-gradient(140deg, #ff1e2d, #52080d)",
              boxShadow: "0 14px 32px -18px rgba(255,30,45,.8)",
            }}
          >
            Get in touch
          </a>
          <a
            href="#projects"
            className="liquid rounded-xl px-5 py-4 text-center text-[0.7rem] font-semibold uppercase tracking-[0.2em]"
          >
            View projects
          </a>
          <a
            href={`mailto:${PROFILE.email}?subject=CV%20Request`}
            className="liquid rounded-xl px-5 py-4 text-center text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:col-span-2"
          >
            Download CV
          </a>
        </div>

        {/* STATS — compact liquid crystal cards */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          {HERO_STATS.map((s) => (
            <div key={s.top} className="liquid rounded-2xl px-4 py-3">
              <p className="font-display text-[0.68rem] font-bold uppercase tracking-[0.16em]">
                {s.top}
              </p>
              <p
                className="font-display text-[0.68rem] font-bold uppercase tracking-[0.16em]"
                style={{ color: "var(--hex-glow)" }}
              >
                {s.mid}
              </p>
              <p className="label-meta mt-1 text-[0.48rem]">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* SOCIALS */}
        <div className="mt-6">
          <SocialDock full />
        </div>
      </div>

      {/* ===================== DESKTOP COMPOSITION ===================== */}
      <div className="relative z-10 mx-auto hidden w-full max-w-7xl items-center gap-8 lg:grid lg:grid-cols-[0.92fr_1.08fr]">
        {/* LEFT — editorial type */}
        <motion.div
          className="order-2 lg:order-1"
          {...(parallax ? { style: { y: copyScrollY, opacity: copyOpacity } } : {})}
        >
          <motion.p
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-2 font-serif text-lg italic"
            style={{ color: "var(--hex-glow)" }}
          >
            Hello, I'm
          </motion.p>

          <h1 className="font-display text-[7.6rem] font-bold uppercase leading-[0.8] tracking-[-0.045em] xl:text-[8.6rem]">
            {["Guhan", "Murugaiyan"].map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="block"
                style={{ textShadow: "0 18px 60px rgba(0,0,0,.65)" }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            {PROFILE.roles.map((r) => (
              <li key={r} className="label-meta flex items-center gap-2 text-[0.6rem]">
                <span className="h-1 w-1 rounded-full" style={{ background: "var(--hex-red)" }} />
                {r}
              </li>
            ))}
          </motion.ul>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground"
          >
            {PROFILE.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#contact"
              data-cursor="button"
              data-magnetic
              className="group relative overflow-hidden rounded-xl px-6 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] transition-transform duration-300 hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(140deg, #ff1e2d, #52080d)",
                boxShadow: "0 18px 40px -18px rgba(255,30,45,.8)",
              }}
            >
              Get in touch
            </a>
            <a
              href="#projects"
              data-cursor="button"
              data-magnetic
              className="liquid liquid-hover rounded-xl px-6 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em]"
            >
              View projects
            </a>
            <a
              href={`mailto:${PROFILE.email}?subject=CV%20Request`}
              data-cursor="button"
              data-magnetic
              className="liquid liquid-hover rounded-xl px-6 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground"
            >
              Download CV
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-10"
          >
            <SocialDock />
          </motion.div>
        </motion.div>

        {/* RIGHT — portrait as primary anchor */}
        <div className="relative order-1 lg:order-2">
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
            style={{
              background:
                "radial-gradient(circle, rgba(255,30,45,.35) 0%, rgba(109,13,21,.35) 40%, transparent 70%)",
            }}
          />

          <motion.div
            {...(parallax
              ? { style: { x: portraitX, y: portraitYTotal } }
              : {})}
            className="relative"
            data-cursor="explore"
          >
            {/* red rim glow behind subject */}
            <motion.img
              src={portraitAsset.url}
              alt=""
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              transition={{ duration: 1.4 }}
              className="pointer-events-none absolute inset-0 mx-auto max-h-[78vh] w-auto scale-[1.03] object-contain blur-[18px]"
              style={{ filter: "blur(18px) saturate(220%) brightness(1.4) hue-rotate(-6deg)" }}
            />
            <motion.img
              src={portraitAsset.url}
              alt="Cinematic portrait of Guhan Murugaiyan"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-h-[78vh] w-auto object-contain [mask-image:linear-gradient(to_bottom,#000_78%,transparent_99%)]"
              style={{ filter: "contrast(1.08) saturate(1.05)" }}
            />
          </motion.div>

          {/* technical metadata around the portrait */}
          <Meta className="left-0 top-[18%]" label="Subject" value="GM–01" />
          <Meta className="left-2 top-[46%]" label="Focus" value="Agentic AI" />
          <Meta className="right-2 bottom-[30%] text-right" label="Stack" value="Java / LLM" />
          <Meta className="left-1/2 bottom-2 -translate-x-1/2 text-center" label="Location" value={PROFILE.location} />

          {/* glass identity card, right side */}
          <motion.div
            {...(parallax ? { style: { x: cardX, y: cardY } } : {})}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.7 }}
            className="liquid absolute right-0 top-[14%] w-44 rounded-2xl p-3"
          >
            <div className="overflow-hidden rounded-xl">
              <img
                src={portraitAsset.url}
                alt=""
                aria-hidden
                className="h-24 w-full scale-125 object-cover object-top"
              />
            </div>
            <p className="font-display mt-3 text-[0.7rem] font-bold uppercase tracking-[0.18em]">
              {PROFILE.name}
            </p>
            <p className="label-meta mt-1 text-[0.5rem]">{PROFILE.role}</p>
            <div className="my-2.5 h-px w-full bg-border" />
            <div className="flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: "var(--hex-red)", animation: "pulse-dot 2s infinite" }}
              />
              <span className="label-meta text-[0.5rem]">Available for internships</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* stats rail — desktop only */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden justify-end px-8 pb-6 xl:flex">
        <div className="flex gap-8">
          {HERO_STATS.map((s, i) => (
            <motion.div
              key={s.top}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.08, duration: 0.5 }}
              className="border-l pl-4"
              style={{ borderColor: "rgba(255,48,69,.28)" }}
            >
              <p className="font-display text-sm font-bold uppercase tracking-widest">{s.top}</p>
              <p
                className="font-display text-sm font-bold uppercase tracking-widest"
                style={{ color: "var(--hex-glow)" }}
              >
                {s.mid}
              </p>
              <p className="label-meta mt-1 text-[0.5rem]">{s.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-7 left-8 hidden items-center gap-3 lg:flex">
        <span className="label-meta text-[0.5rem]">Scroll</span>
        <span className="relative block h-px w-16 overflow-hidden bg-white/12" aria-hidden>
          <span
            className="absolute inset-y-0 left-0 w-6"
            style={{
              background: "linear-gradient(to right, transparent, var(--hex-glow), transparent)",
              animation: "scroll-hint 2.6s cubic-bezier(0.4,0,0.2,1) infinite",
            }}
          />
        </span>
      </div>
    </section>
  );
}
