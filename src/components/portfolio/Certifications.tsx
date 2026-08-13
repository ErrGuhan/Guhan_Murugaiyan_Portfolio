import { Award } from "lucide-react";
import { CERTIFICATIONS } from "@/data/profile";
import { Reveal, SectionHeading } from "./SectionHeading";
import { CinematicSection } from "./motion-primitives";
import { LiquidCrystalCard } from "./LiquidCrystalCard";

export function Certifications() {
  return (
    <CinematicSection id="certifications" className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
      <SectionHeading eyebrow="Credentials" title="Certifications" />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS.map((c, i) => (
          <Reveal variant="scale" key={c} delay={i * 0.05}>
            <LiquidCrystalCard
              data-cursor="hover"
              className="group h-full rounded-2xl p-6"
            >
              <div className="flex items-start gap-4">
              <span
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border"
                style={{ borderColor: "rgba(255,48,69,.32)" }}
              >
                <Award size={16} style={{ color: "var(--hex-glow)" }} />
              </span>
              <div>
                <p className="label-meta text-[0.5rem]">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="font-display mt-1.5 text-sm font-bold uppercase leading-snug tracking-wide">
                  {c}
                </p>
              </div>
              </div>
            </LiquidCrystalCard>
          </Reveal>
        ))}
      </div>
    </CinematicSection>
  );
}
