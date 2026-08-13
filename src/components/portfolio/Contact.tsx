import { useState } from "react";
import { Loader2, Check, Mail, Linkedin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Reveal, SectionHeading } from "./SectionHeading";
import { CinematicSection } from "./motion-primitives";
import { LiquidCrystalCard } from "./LiquidCrystalCard";

export function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (state !== "idle") return;
    setState("sending");
    setTimeout(() => setState("sent"), 1400);
  };

  return (
    <CinematicSection id="contact" className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
      <SectionHeading
        eyebrow="Contact"
        title={
          <>
            Let's build
            <br />
            something
            <br />
            <span style={{ color: "var(--hex-glow)" }} className="text-glow-red">
              intelligent.
            </span>
          </>
        }
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal variant="blur">
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Open to opportunities, collaborations and internships in AI and Data Science.
          </p>
          <div className="mt-10 space-y-6">
            <div>
              <p className="label-meta text-[0.55rem]">Email</p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="underline-sweep mt-2 inline-flex items-center gap-2 text-sm"
                data-cursor="button"
              >
                <Mail size={14} style={{ color: "var(--hex-glow)" }} />
                {PROFILE.email}
              </a>
            </div>
            <div>
              <p className="label-meta text-[0.55rem]">LinkedIn</p>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="underline-sweep mt-2 inline-flex items-center gap-2 break-all text-sm"
                data-cursor="button"
              >
                <Linkedin size={14} style={{ color: "var(--hex-glow)" }} />
                {PROFILE.linkedinLabel}
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal variant="blur" delay={0.1}>
          <LiquidCrystalCard as="form" hover={false} onSubmit={submit} className="rounded-3xl p-7 sm:p-9">
            <div className="grid gap-5 sm:grid-cols-2">
              {[
                { id: "name", label: "Name", type: "text" },
                { id: "email", label: "Email", type: "email" },
              ].map((f) => (
                <div key={f.id}>
                  <label htmlFor={f.id} className="label-meta text-[0.55rem]">
                    {f.label}
                  </label>
                  <input
                    id={f.id}
                    name={f.id}
                    type={f.type}
                    required
                    className="mt-2 w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm outline-none transition-colors focus:border-[rgba(255,48,69,.5)]"
                  />
                </div>
              ))}
            </div>
            <div className="mt-5">
              <label htmlFor="subject" className="label-meta text-[0.55rem]">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                required
                className="mt-2 w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm outline-none transition-colors focus:border-[rgba(255,48,69,.5)]"
              />
            </div>
            <div className="mt-5">
              <label htmlFor="message" className="label-meta text-[0.55rem]">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="mt-2 w-full resize-none rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm outline-none transition-colors focus:border-[rgba(255,48,69,.5)]"
              />
            </div>

            <button
              type="submit"
              data-cursor="button"
              disabled={state !== "idle"}
              className="group relative mt-7 flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-6 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.24em] transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-80"
              style={{
                background: "linear-gradient(140deg,#ff1e2d,#52080d)",
                boxShadow: "0 20px 50px -20px rgba(255,30,45,.9)",
              }}
            >
              {state === "sending" && <Loader2 size={14} className="animate-spin" />}
              {state === "sent" && <Check size={14} />}
              {state === "idle" ? "Send message" : state === "sending" ? "Sending" : "Message ready"}
            </button>
            <p className="label-meta mt-4 text-center text-[0.5rem]">
              {state === "sent"
                ? `Email delivery isn't connected yet — reach me directly at ${PROFILE.email}`
                : "Form is a front-end demo until an email service is connected"}
            </p>
          </LiquidCrystalCard>
        </Reveal>
      </div>
    </CinematicSection>
  );
}
