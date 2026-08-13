import { Reveal, SectionHeading } from "./SectionHeading";
import { CinematicSection } from "./motion-primitives";
import { LiquidCrystalCard } from "./LiquidCrystalCard";

const ENTRIES = [
  {
    company: "Jana Fibre Glass",
    role: "Accountant",
    period: "May 2024 – Present",
  },
];

export function Experience() {
  return (
    <CinematicSection id="experience" className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
      <SectionHeading eyebrow="Track record" title="Experience" />

      <div className="relative mt-14 pl-8 sm:pl-12">
        <div
          aria-hidden
          className="absolute left-2 top-2 h-full w-px sm:left-4"
          style={{ background: "linear-gradient(to bottom, rgba(255,48,69,.7), transparent)" }}
        />
        {ENTRIES.map((e, i) => (
          <Reveal variant="left" key={e.company} delay={i * 0.08}>
            <div className="relative">
              <span
                aria-hidden
                className="absolute -left-[1.65rem] top-8 h-2.5 w-2.5 rounded-full sm:-left-[2.4rem]"
                style={{ background: "var(--hex-red)", animation: "pulse-dot 2.4s infinite" }}
              />
              <LiquidCrystalCard className="rounded-2xl p-7">
                <p className="label-meta">{e.period}</p>
                <h3 className="font-display mt-3 text-2xl font-bold uppercase tracking-tight">
                  {e.company}
                </h3>
                <p className="mt-1 text-sm uppercase tracking-[0.22em]" style={{ color: "var(--hex-glow)" }}>
                  {e.role}
                </p>
              </LiquidCrystalCard>
            </div>
          </Reveal>
        ))}
      </div>
    </CinematicSection>
  );
}
