import { EDUCATION } from "@/data/profile";
import { Reveal, SectionHeading } from "./SectionHeading";
import { CinematicSection } from "./motion-primitives";
import { LiquidCrystalCard } from "./LiquidCrystalCard";

export function Education() {
  return (
    <CinematicSection id="education" className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
      <SectionHeading eyebrow="Academics" title="Education" />

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {EDUCATION.map((e, i) => (
          <Reveal variant="right" key={e.index} delay={i * 0.07}>
            <LiquidCrystalCard className="h-full rounded-3xl p-8">
              <span
                aria-hidden
                className="font-condensed pointer-events-none absolute -right-1 -top-8 select-none text-[7rem] font-bold leading-none opacity-[0.07]"
              >
                {e.index}
              </span>
              <p className="label-meta relative">{e.period}</p>
              <h3 className="font-display relative mt-4 text-lg font-bold uppercase leading-snug tracking-tight">
                {e.school}
              </h3>
              <div className="relative mt-4 h-px w-16" style={{ background: "var(--hex-red)" }} />
              <p className="relative mt-4 text-sm text-muted-foreground">{e.degree}</p>
              {e.field && (
                <p className="relative text-sm" style={{ color: "var(--hex-glow)" }}>
                  {e.field}
                </p>
              )}
            </LiquidCrystalCard>
          </Reveal>
        ))}
      </div>
    </CinematicSection>
  );
}
