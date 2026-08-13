import { useEffect, useRef, useState } from "react";
import { useIsDesktop, useReducedMotion } from "@/hooks/use-environment";

type Mode = "default" | "hover" | "button" | "label";

/** Resolve what the cursor should become for a given hovered element. */
function resolve(target: EventTarget | null): { mode: Mode; label: string } {
  const el = (target as HTMLElement | null)?.closest?.(
    "[data-cursor], a[href], button, [role='button']",
  ) as HTMLElement | null;
  if (!el) return { mode: "default", label: "" };

  const v = el.dataset["cursor"];
  if (v) {
    if (v === "button") return { mode: "button", label: "" };
    if (v === "hover") return { mode: "hover", label: "" };
    return { mode: "label", label: v.toUpperCase() };
  }
  if (el.tagName === "A" && el.getAttribute("href")) return { mode: "label", label: "OPEN" };
  return { mode: "button", label: "" };
}

export function CustomCursor() {
  const desktop = useIsDesktop();
  const reduced = useReducedMotion();
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [mode, setMode] = useState<Mode>("default");

  useEffect(() => {
    if (!desktop || reduced) return;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let raf = 0;
    let last: HTMLElement | null = null;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const el = (e.target as HTMLElement | null)?.closest?.(
        "[data-cursor], a[href], button, [role='button']",
      ) as HTMLElement | null;
      if (el === last) return; // only re-render when the hovered target changes
      last = el;
      const next = resolve(e.target);
      setMode(next.mode);
      setLabel(next.label);
    };

    const loop = () => {
      rx += (x - rx) * 0.15;
      ry += (y - ry) * 0.15;
      if (dot.current)
        dot.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%,-50%)`;
      if (ring.current)
        ring.current.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, [desktop, reduced]);

  if (!desktop || reduced) return null;

  const size = mode === "label" ? 84 : mode === "default" ? 32 : 58;
  const hot = mode === "button" || mode === "label";

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      {/* glowing core dot */}
      <div
        ref={dot}
        className="fixed left-0 top-0 rounded-full"
        style={{
          width: mode === "default" ? 6 : 5,
          height: mode === "default" ? 6 : 5,
          background: hot ? "var(--hex-red)" : "#F7F2F2",
          boxShadow: hot
            ? "0 0 10px 2px rgba(255,48,69,.9), 0 0 26px 8px rgba(255,30,45,.35)"
            : "0 0 8px 2px rgba(255,255,255,.5), 0 0 20px 6px rgba(255,48,69,.18)",
          transition:
            "width .3s cubic-bezier(.22,1,.36,1), height .3s cubic-bezier(.22,1,.36,1), background .3s ease, box-shadow .35s ease",
        }}
      />

      {/* translucent liquid-glass ring */}
      <div
        ref={ring}
        className="liquid fixed left-0 top-0 flex items-center justify-center rounded-full"
        style={{
          width: size,
          height: size,
          transition:
            "width .42s cubic-bezier(.22,1,.36,1), height .42s cubic-bezier(.22,1,.36,1), border-color .35s ease, box-shadow .45s ease, background .35s ease",
          borderColor: hot ? "rgba(255,48,69,.55)" : "var(--glass-border)",
          background: hot ? "rgba(70,6,11,0.22)" : "rgba(255,255,255,0.03)",
          boxShadow: hot
            ? "0 0 34px -4px rgba(255,30,45,.55), inset 0 0 26px rgba(255,48,69,.22)"
            : "0 10px 30px -14px rgba(0,0,0,.7), inset 0 0 18px rgba(255,255,255,.05)",
        }}
      >
        <span
          className="font-display text-[9px] font-bold uppercase tracking-[0.3em]"
          style={{
            opacity: label ? 1 : 0,
            transform: label ? "scale(1)" : "scale(.8)",
            color: "var(--hex-glow)",
            transition: "opacity .3s ease, transform .4s cubic-bezier(.22,1,.36,1)",
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
