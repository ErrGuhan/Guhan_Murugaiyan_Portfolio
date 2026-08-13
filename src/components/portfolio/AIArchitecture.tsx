import { FOCUS } from "@/data/profile";
import { Reveal, SectionHeading } from "./SectionHeading";
import { CinematicSection } from "./motion-primitives";

type Node = { id: string; label: string; angle: number; radius: number };

/** Conceptual multi-agent topology — purely illustrative. */
const NODES: Node[] = [
  { id: "user", label: "User", angle: -90, radius: 38 },
  { id: "memory", label: "Memory", angle: -25, radius: 40 },
  { id: "tools", label: "Tools", angle: 25, radius: 40 },
  { id: "a1", label: "Agent 01", angle: 75, radius: 38 },
  { id: "a2", label: "Agent 02", angle: 125, radius: 34 },
  { id: "a3", label: "Agent 03", angle: 180, radius: 38 },
  { id: "data", label: "Data", angle: 220, radius: 40 },
];

const C = { x: 50, y: 50 };

function pos(n: Node) {
  const r = (n.angle * Math.PI) / 180;
  return {
    x: +(C.x + Math.cos(r) * n.radius).toFixed(2),
    y: +(C.y + Math.sin(r) * n.radius * 0.86).toFixed(2),
  };
}

export function AIArchitecture() {
  return (
    <CinematicSection className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
      <SectionHeading
        eyebrow="Conceptual AI system"
        title={
          <>
            Thinking in
            <br />
            <span style={{ color: "var(--hex-glow)" }} className="text-glow-red">
              Systems.
            </span>
          </>
        }
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_0.62fr]">
        <Reveal variant="blur">
          <div className="liquid relative overflow-hidden rounded-3xl p-5 sm:p-8">
            <div className="liquid-ambient" aria-hidden />
            <div className="relative z-10 flex items-center justify-between gap-4">
              <p className="label-meta">Conceptual AI system</p>
              <p className="label-meta">Illustrative — not a production system</p>
            </div>

            <div
              className="relative z-10 mt-6 hidden w-full lg:block"
              style={{ aspectRatio: "1 / 0.82" }}
              role="img"
              aria-label="Conceptual multi-agent AI architecture diagram with an AI Orchestrator connected to user, memory, tools, three agents and data nodes"
            >

              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden
              >
                <defs>
                  <radialGradient id="orbGlow">
                    <stop offset="0%" stopColor="rgba(255,48,69,.30)" />
                    <stop offset="100%" stopColor="rgba(255,48,69,0)" />
                  </radialGradient>
                </defs>

                <circle cx={C.x} cy={C.y} r="26" fill="url(#orbGlow)" />
                <ellipse
                  cx={C.x}
                  cy={C.y}
                  rx="39"
                  ry="34"
                  fill="none"
                  stroke="rgba(255,255,255,.06)"
                  strokeWidth="0.25"
                />

                {NODES.map((n, i) => {
                  const p = pos(n);
                  return (
                    <g key={n.id}>
                      <line
                        x1={C.x}
                        y1={C.y}
                        x2={p.x}
                        y2={p.y}
                        stroke="rgba(255,48,69,.30)"
                        strokeWidth="0.22"
                        strokeDasharray="1.6 1.6"
                        style={{ animation: `flow-dash ${9 + i}s linear infinite` }}
                      />
                      <line
                        x1={C.x}
                        y1={C.y}
                        x2={p.x}
                        y2={p.y}
                        stroke="rgba(255,255,255,.05)"
                        strokeWidth="0.6"
                      />
                      <circle r="0.75" fill="var(--hex-glow)" opacity="0.9">
                        <animate
                          attributeName="cx"
                          values={`${C.x};${p.x};${C.x}`}
                          dur={`${(5.5 + i * 0.7).toFixed(1)}s`}
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="cy"
                          values={`${C.y};${p.y};${C.y}`}
                          dur={`${(5.5 + i * 0.7).toFixed(1)}s`}
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          values="0;1;1;0"
                          dur={`${(5.5 + i * 0.7).toFixed(1)}s`}
                          repeatCount="indefinite"
                        />
                      </circle>
                    </g>
                  );
                })}
              </svg>

              {/* Central orchestrator */}
              <div
                className="liquid absolute -translate-x-1/2 -translate-y-1/2 rounded-2xl px-5 py-4 text-center sm:px-7 sm:py-5"
                style={{ left: `${C.x}%`, top: `${C.y}%` }}
              >
                <div className="liquid-ambient" aria-hidden />
                <div className="liquid-specular" aria-hidden />
                <span className="relative z-10 block text-[0.55rem] tracking-[0.3em] text-muted-foreground">
                  CORE
                </span>
                <span className="font-display relative z-10 mt-1 block text-[0.62rem] font-bold uppercase leading-tight tracking-[0.18em] sm:text-sm">
                  AI Orchestrator
                </span>
              </div>

              {/* Satellite nodes */}
              {NODES.map((n, i) => {
                const p = pos(n);
                return (
                  <div
                    key={n.id}
                    className="liquid absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-xl px-3 py-2 sm:px-4 sm:py-2.5"
                    style={{
                      left: `${p.x}%`,
                      top: `${p.y}%`,
                      animation: `float-slow ${(7 + i * 0.6).toFixed(1)}s ease-in-out ${(i * 0.3).toFixed(1)}s infinite`,
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{
                        background: "var(--hex-red)",
                        animation: `pulse-dot 2.4s ${i * 0.25}s infinite`,
                      }}
                    />
                    <span className="font-display whitespace-nowrap text-[0.55rem] font-bold uppercase tracking-[0.2em] sm:text-[0.68rem]">
                      {n.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Mobile: dedicated stacked topology — no overlap, no clipping */}
            <div className="relative z-10 mt-6 lg:hidden">
              <div className="liquid relative overflow-hidden rounded-2xl px-4 py-4 text-center">
                <div className="liquid-ambient" aria-hidden />
                <span className="relative z-10 block text-[0.5rem] tracking-[0.3em] text-muted-foreground">
                  CORE
                </span>
                <span className="font-display relative z-10 mt-1 block text-sm font-bold uppercase tracking-[0.18em]">
                  AI Orchestrator
                </span>
              </div>

              <div className="relative mx-auto my-3 h-8 w-px" aria-hidden>
                <span
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(255,48,69,.5), rgba(255,48,69,.05))",
                  }}
                />
                <span
                  className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full"
                  style={{
                    background: "var(--hex-glow)",
                    boxShadow: "0 0 8px rgba(255,48,69,.8)",
                    animation: "signal-drop 2.6s linear infinite",
                  }}
                />
              </div>

              <ul className="grid grid-cols-2 gap-2.5">
                {NODES.map((n, i) => (
                  <li
                    key={n.id}
                    className="liquid flex items-center gap-2 rounded-xl px-3 py-3"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{
                        background: "var(--hex-red)",
                        animation: `pulse-dot 2.4s ${i * 0.25}s infinite`,
                      }}
                    />
                    <span className="font-display truncate text-[0.6rem] font-bold uppercase tracking-[0.18em]">
                      {n.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </Reveal>

        <Reveal variant="blur" delay={0.1}>
          <div className="liquid h-full rounded-3xl p-8 sm:p-10">
            <div className="liquid-ambient" aria-hidden />
            <p className="label-meta relative z-10">Current focus</p>
            <ul className="relative z-10 mt-6 space-y-5">
              {FOCUS.map((f, i) => (
                <li key={f} className="flex items-baseline gap-4">
                  <span
                    className="font-condensed text-2xl font-bold leading-none"
                    style={{ color: "rgba(255,48,69,.55)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-sm font-bold uppercase tracking-wide">{f}</span>
                </li>
              ))}
            </ul>
            <p className="relative z-10 mt-8 text-sm leading-relaxed text-muted-foreground">
              The diagram is a conceptual sketch of how I think about multi-agent systems — an
              orchestrator routing work across specialised agents, shared memory, tools and data.
            </p>
          </div>
        </Reveal>
      </div>
    </CinematicSection>
  );
}
