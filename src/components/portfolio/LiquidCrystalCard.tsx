import { useCallback, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type LiquidCrystalCardProps = {
  as?: "div" | "article" | "section" | "form" | "li";
  className?: string;
  children?: React.ReactNode;
  /** adds lift + red bloom on hover */
  hover?: boolean;
  /** slow moving specular streak */
  streak?: boolean;
  /** 0..1 strength of the cursor-driven reflection */
  intensity?: number;
} & React.HTMLAttributes<HTMLElement>;

/**
 * Liquid Crystal Morphism surface.
 * Cursor movement drives an internal specular reflection + refraction rim,
 * interpolated on rAF so the material eases back to neutral when the cursor leaves.
 */
export function LiquidCrystalCard({
  as: Tag = "div",
  className,
  children,
  hover = true,
  streak = true,
  intensity = 1,
  ...rest
}: LiquidCrystalCardProps) {
  const ref = useRef<HTMLElement | null>(null);
  const target = useRef({ x: 50, y: 0, p: 0, a: 120 });
  const current = useRef({ x: 50, y: 0, p: 0, a: 120 });
  const raf = useRef<number | null>(null);

  const tick = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const c = current.current;
    const t = target.current;
    const ease = 0.12;
    c.x += (t.x - c.x) * ease;
    c.y += (t.y - c.y) * ease;
    c.p += (t.p - c.p) * ease;
    c.a += (t.a - c.a) * ease;

    el.style.setProperty("--lx", `${c.x.toFixed(2)}%`);
    el.style.setProperty("--ly", `${c.y.toFixed(2)}%`);
    el.style.setProperty("--lp", (c.p * intensity).toFixed(3));
    el.style.setProperty("--lang", c.a.toFixed(1));

    const settled =
      Math.abs(t.x - c.x) < 0.05 &&
      Math.abs(t.y - c.y) < 0.05 &&
      Math.abs(t.p - c.p) < 0.002 &&
      Math.abs(t.a - c.a) < 0.1;

    if (settled) {
      raf.current = null;
      return;
    }
    raf.current = requestAnimationFrame(tick);
  }, [intensity]);

  const kick = useCallback(() => {
    if (raf.current === null) raf.current = requestAnimationFrame(tick);
  }, [tick]);

  useEffect(
    () => () => {
      if (raf.current !== null) cancelAnimationFrame(raf.current);
    },
    [],
  );

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    target.current = {
      x,
      y,
      p: 1,
      a: 90 + (x - 50) * 1.2 + (y - 50) * 0.6,
    };
    kick();
  };

  const onPointerLeave = () => {
    target.current = { x: 50, y: 0, p: 0, a: 120 };
    kick();
  };

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={cn(
        "liquid relative isolate overflow-hidden",
        hover && "liquid-hover",
        className,
      )}
      {...rest}
    >
      <span aria-hidden className="liquid-ambient" />
      <span aria-hidden className="liquid-specular" />
      {streak ? <span aria-hidden className="liquid-streak" /> : null}
      <span aria-hidden className="liquid-rim" />
      <span className="relative z-[3] block h-full">{children}</span>
    </Tag>
  );
}

export default LiquidCrystalCard;
