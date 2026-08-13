import { ABOUT_PARAGRAPHS, PROFILE } from "@/data/profile";
import { Reveal, SectionHeading } from "./SectionHeading";
import { CinematicSection } from "./motion-primitives";
import { LiquidCrystalCard } from "./LiquidCrystalCard";

export function About() {
  return (
    <CinematicSection id="about" className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
      <SectionHeading
        eyebrow="About me"
        title={
          <>
            Building
            <br />
            <span style={{ color: "var(--hex-glow)" }} className="text-glow-red">
              Intelligent
            </span>
            <br />
            Software.
          </>
        }
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal variant="left" className="space-y-5">
          {ABOUT_PARAGRAPHS.map((p) => (
            <p key={p.slice(0, 24)} className="max-w-2xl text-sm leading-7 text-muted-foreground">
              {p}
            </p>
          ))}
        </Reveal>

        <Reveal variant="right" delay={0.1}>
          <LiquidCrystalCard className="rounded-3xl p-8">
            <div
              aria-hidden
              className="font-condensed pointer-events-none absolute inset-0 flex flex-col justify-center text-[5rem] font-bold uppercase leading-[0.85] tracking-tight opacity-[0.05]"
            >
              <span>AI</span>
              <span>Java</span>
              <span>Data</span>
              <span>Agents</span>
            </div>
            <div className="relative space-y-6">
              {[
                { k: "Based in", v: PROFILE.location },
                { k: "Focus", v: "AI + Java + Data" },
                { k: "Currently", v: "B.Tech CSE" },
              ].map((row) => (
                <div key={row.k}>
                  <p className="label-meta text-[0.55rem]">{row.k}</p>
                  <p className="font-display mt-1 text-lg font-bold uppercase tracking-wide">{row.v}</p>
                  <div
                    className="mt-3 h-px w-full origin-left"
                    style={{
                      background: "linear-gradient(to right, rgba(255,48,69,.6), transparent)",
                    }}
                  />
                </div>
              ))}
            </div>
          </LiquidCrystalCard>
        </Reveal>
      </div>
    </CinematicSection>
  );
}
