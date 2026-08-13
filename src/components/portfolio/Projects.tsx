import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";
import { PROJECTS, type Project, PROFILE } from "@/data/profile";
import { Reveal, SectionHeading } from "./SectionHeading";
import { CinematicSection } from "./motion-primitives";
import { LiquidCrystalCard } from "./LiquidCrystalCard";

export function Projects() {
  const [openProject, setOpenProject] = useState<Project | null>(null);

  return (
    <>
    <CinematicSection id="projects" className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
      <SectionHeading
        eyebrow="Work"
        title={
          <>
            Selected
            <br />
            <span style={{ color: "var(--hex-glow)" }}>Projects</span>
          </>
        }
      />

      <div className="mt-14 space-y-6">
        {PROJECTS.map((p, i) => (
          <Reveal variant="scale" key={p.index} delay={i * 0.06}>
            <LiquidCrystalCard
              as="article"
              data-cursor="view"
              onClick={() => setOpenProject(p)}
              className="group cursor-pointer rounded-3xl p-8 sm:p-12"
            >
              <span
                aria-hidden
                className="font-condensed pointer-events-none absolute -right-2 -top-10 select-none text-[10rem] font-bold leading-none opacity-[0.07] transition-all duration-700 group-hover:opacity-[0.14] sm:text-[16rem]"
              >
                {p.index}
              </span>
              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <p className="label-meta">Project {p.index}</p>
                  <h3 className="font-display mt-4 max-w-2xl text-2xl font-bold uppercase leading-tight tracking-tight sm:text-4xl">
                    {p.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <span
                      className="rounded-full px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.2em]"
                      style={{
                        border: "1px solid rgba(255,48,69,.35)",
                        color: "var(--hex-glow)",
                      }}
                    >
                      {p.category}
                    </span>
                    <button
                      className="underline-sweep text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenProject(p);
                      }}
                    >
                      View project
                    </button>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="underline-sweep flex items-center gap-1.5 text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground"
                    >
                      <Github size={13} /> GitHub
                    </a>
                  </div>
                </div>
                <span
                  className="grid h-14 w-14 place-items-center rounded-full border transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  style={{ borderColor: "rgba(255,48,69,.4)" }}
                >
                  <ArrowUpRight size={20} style={{ color: "var(--hex-glow)" }} />
                </span>
              </div>
            </LiquidCrystalCard>
          </Reveal>
        ))}
      </div>

    </CinematicSection>
      <AnimatePresence>
        {openProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={openProject.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto p-4 sm:p-10"
            style={{ background: "rgba(5,5,5,.82)", backdropFilter: "blur(18px) saturate(140%)" }}
            onClick={() => setOpenProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 30, filter: "blur(14px)", scale: 0.98 }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
              exit={{ opacity: 0, y: 20, filter: "blur(14px)", scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="liquid liquid-crystal-modal relative my-6 w-full max-w-3xl overflow-hidden rounded-3xl p-8 sm:p-12"
            >
              <button
                onClick={() => setOpenProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-white/[0.08] transition-colors hover:border-[rgba(255,48,69,.5)]"
              >
                <X size={16} />
              </button>
              <p className="label-meta">Project {openProject.index}</p>
              <h3 className="font-display mt-3 text-3xl font-bold uppercase leading-tight tracking-tight">
                {openProject.title}
              </h3>
              <div className="mt-8 space-y-7">
                {[
                  { k: "Overview", v: openProject.overview },
                  { k: "Problem", v: openProject.problem },
                  { k: "Solution", v: openProject.solution },
                ].map((row) => (
                  <div key={row.k}>
                    <p className="label-meta text-[0.55rem]">{row.k}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{row.v}</p>
                  </div>
                ))}
                <div>
                  <p className="label-meta text-[0.55rem]">Features</p>
                  <ul className="mt-3 space-y-2">
                    {openProject.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="h-1 w-1 rounded-full" style={{ background: "var(--hex-red)" }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="label-meta text-[0.55rem]">Technology</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {openProject.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/[0.08] px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.18em]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-[0.65rem] font-semibold uppercase tracking-[0.22em]"
                  style={{ background: "linear-gradient(140deg,#ff1e2d,#52080d)" }}
                >
                  <Github size={14} /> View on GitHub
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
