import { Mail, Linkedin, Github } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/60 px-4 py-12 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-xl font-bold uppercase tracking-tight">{PROFILE.name}</p>
          <p className="label-meta mt-2 text-[0.55rem]">AI Java Developer · AI Agent Architect</p>
          <p className="label-meta mt-1 text-[0.55rem]">{PROFILE.location}</p>
        </div>

        <div className="flex flex-col gap-4 sm:items-end">
          <div className="flex gap-2">
            {[
              { icon: Mail, href: `mailto:${PROFILE.email}`, label: "Email" },
              { icon: Linkedin, href: PROFILE.linkedin, label: "LinkedIn" },
              { icon: Github, href: PROFILE.github, label: "GitHub" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.08] transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(255,48,69,.5)]"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: "var(--hex-red)", animation: "pulse-dot 2s infinite" }}
            />
            <span className="label-meta text-[0.5rem]">System online</span>
          </div>
          <p className="label-meta text-[0.5rem]">© 2026 {PROFILE.name}</p>
        </div>
      </div>
    </footer>
  );
}
