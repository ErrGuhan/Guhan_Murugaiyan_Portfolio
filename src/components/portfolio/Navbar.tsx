import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV_ITEMS.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-6">
      <motion.nav
        aria-label="Primary"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="liquid flex w-full max-w-6xl items-center justify-between rounded-2xl"
        style={{
          padding: scrolled ? "0.5rem 0.75rem" : "0.75rem 1rem",
          transition: "padding .45s cubic-bezier(.22,1,.36,1)",
        }}
      >
        <button
          onClick={() => go("home")}
          data-cursor="button"
          className="group flex flex-col items-start pl-2 text-left"
          aria-label="Go to top"
        >
          <span className="font-display text-xs font-bold uppercase tracking-[0.22em] sm:text-sm">
            {PROFILE.name}
          </span>
          <span className="label-meta text-[0.55rem]">{PROFILE.role}</span>
        </button>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => go(item.id)}
                data-cursor="button"
                className="relative rounded-full px-3 py-2 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-capsule"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        "linear-gradient(140deg, rgba(255,30,45,.22), rgba(255,48,69,.08))",
                      border: "1px solid rgba(255,48,69,.35)",
                      boxShadow: "0 0 24px -6px rgba(255,48,69,.6), inset 0 1px 0 rgba(255,255,255,.16)",
                    }}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className={`relative ${active === item.id ? "text-foreground" : ""}`}>
                  {item.label}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <button
          className="liquid mr-1 rounded-xl p-2 lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(8px)" }}
            transition={{ duration: 0.35 }}
            className="liquid absolute left-4 right-4 top-24 rounded-2xl p-3 lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => go(item.id)}
                    className="w-full rounded-xl border border-white/[0.07] px-3 py-3 text-left text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
                    style={
                      active === item.id
                        ? { borderColor: "rgba(255,48,69,.4)", color: "#F5F5F5" }
                        : undefined
                    }
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
