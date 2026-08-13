import type { ReactNode } from "react";
import { MaskedText, ScrollReveal, type RevealVariant } from "./motion-primitives";

export function SectionHeading({
  eyebrow,
  title,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <MaskedText as="div" duration={0.5}>
        <span className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: "var(--hex-red)", animation: "pulse-dot 2.4s infinite" }}
          />
          <span className="label-meta">{eyebrow}</span>
        </span>
      </MaskedText>

      <MaskedText
        as="div"
        delay={0.08}
        duration={0.8}
        className="font-display mt-4 text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
      >
        {title}
      </MaskedText>
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = "",
  variant = "rise",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  variant?: RevealVariant;
}) {
  return (
    <ScrollReveal variant={variant} delay={delay} className={className}>
      {children}
    </ScrollReveal>
  );
}
