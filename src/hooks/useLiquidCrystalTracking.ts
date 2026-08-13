import { useEffect } from "react";

/**
 * Delegated cursor tracking for every `.liquid` crystal surface that isn't a
 * LiquidCrystalCard (nav capsule, hero chips, panels). One passive listener,
 * CSS-transition driven return-to-neutral — no per-element rAF loops.
 */
export function useLiquidCrystalTracking() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let active: HTMLElement | null = null;

    const reset = (el: HTMLElement) => {
      el.style.removeProperty("--lx");
      el.style.removeProperty("--ly");
      el.style.setProperty("--lp", "0");
    };

    const onMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest?.(".liquid") as HTMLElement | null;
      if (target !== active && active) reset(active);
      active = target;
      if (!target) return;
      const r = target.getBoundingClientRect();
      target.style.setProperty("--lx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(2)}%`);
      target.style.setProperty("--ly", `${(((e.clientY - r.top) / r.height) * 100).toFixed(2)}%`);
      target.style.setProperty("--lp", "1");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (active) reset(active);
    };
  }, []);
}
