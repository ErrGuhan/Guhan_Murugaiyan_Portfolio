import { useEffect } from "react";

/**
 * Delegated magnetic attraction for `[data-magnetic]` elements (major CTAs).
 * One passive pointermove listener + a single rAF; CSS transition handles the
 * smooth release when the pointer leaves.
 */
export function useMagnetic() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const RADIUS = 90;
    const STRENGTH = 0.28;

    let active: HTMLElement | null = null;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;

    const release = (el: HTMLElement) => {
      el.style.transition = "transform .5s cubic-bezier(.22,1,.36,1)";
      el.style.transform = "";
    };

    const loop = () => {
      raf = 0;
      if (!active) return;
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      active.style.transition = "transform .12s linear";
      active.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
      if (Math.abs(tx - cx) > 0.2 || Math.abs(ty - cy) > 0.2) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const nodes = document.querySelectorAll<HTMLElement>("[data-magnetic]");
      let found: HTMLElement | null = null;
      let fx = 0;
      let fy = 0;

      for (const el of nodes) {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        if (
          Math.abs(dx) < r.width / 2 + RADIUS &&
          Math.abs(dy) < r.height / 2 + RADIUS
        ) {
          found = el;
          fx = dx * STRENGTH;
          fy = dy * STRENGTH;
          break;
        }
      }

      if (found !== active) {
        if (active) release(active);
        active = found;
        cx = 0;
        cy = 0;
      }
      if (!active) return;
      tx = fx;
      ty = fy;
      if (!raf) raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
      if (active) release(active);
    };
  }, []);
}
