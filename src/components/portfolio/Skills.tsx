import { Cpu, Boxes, Bot, Braces, Network, Brain, Database, Code2 } from "lucide-react";
import { EXPLORING, SKILLS } from "@/data/profile";
import { Reveal, SectionHeading } from "./SectionHeading";
import { CinematicSection } from "./motion-primitives";
import { LiquidCrystalCard } from "./LiquidCrystalCard";

const ICONS = [Braces, Cpu, Bot, Brain, Network, Boxes, Database, Code2];

export function Skills() {
  return (
    <CinematicSection id="skills" className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
      <SectionHeading
        eyebrow="Capabilities"
        title={
          <>
            Skills <span style={{ color: "var(--hex-glow)" }}>&</span>
            <br />
            Tech Stack
          </>
        }
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SKILLS.map((s, i) => {
          const Icon = ICONS[i % ICONS.length]!;
          return (
            <Reveal variant="scale" key={s.name} delay={i * 0.05}>
              <LiquidCrystalCard
                data-cursor="hover"
                className="group h-full rounded-2xl p-6"
              >
                <Icon
                  size={22}
                  className="transition-transform duration-500 group-hover:-translate-y-0.5"
                  style={{ color: "var(--hex-glow)" }}
                />
                <p className="font-display mt-6 text-sm font-bold uppercase leading-tight tracking-wide">
                  {s.name}
                </p>
                <p className="label-meta mt-2 text-[0.5rem]">{s.category}</p>
              </LiquidCrystalCard>
            </Reveal>
          );
        })}
      </div>

      <Reveal variant="scale" delay={0.1} className="mt-10">
        <LiquidCrystalCard hover={false} className="rounded-2xl p-6">
          <p className="label-meta">Currently exploring</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {EXPLORING.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/[0.08] px-4 py-2 text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        </LiquidCrystalCard>
      </Reveal>
    </CinematicSection>
  );
}
