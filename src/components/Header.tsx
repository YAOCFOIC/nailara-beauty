import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MapPin, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site } from "../data/site";
import { cn } from "../lib/utils";
import { InstagramIcon as Instagram, WhatsAppIcon } from "./Icons";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => closeButtonRef.current?.focus(), 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    window.setTimeout(() => menuButtonRef.current?.focus(), 40);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled
            ? "border-b border-line bg-ivory/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-editorial flex h-[72px] items-center justify-between lg:h-[88px]">
          <a href="#top" className="group flex flex-col items-start">
            <span className="font-display text-[1.65rem] leading-none tracking-[0.015em] text-ink transition-colors duration-500 group-hover:text-rose-deep lg:text-[1.85rem]">
              Nailara
            </span>
            <span className="mt-1 pl-[2px] font-sans text-[7px] uppercase leading-none tracking-[0.48em] text-gold-deep">
              Beauty
            </span>
            <span className="sr-only"> — home</span>
          </a>

          <nav className="hidden items-center gap-7 xl:gap-9 lg:flex" aria-label="Primary">
            {site.nav.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#booking"
              className="group hidden items-center gap-2 border border-ink/25 px-4 py-2.5 text-[9px] uppercase tracking-[0.2em] text-ink transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-ivory sm:inline-flex"
            >
              Book now
              <ArrowUpRight
                className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              className="grid h-11 w-11 place-items-center border border-ink/15 text-ink transition-colors duration-300 hover:border-ink/50 lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" strokeWidth={1.2} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            ref={panelRef}
            id="mobile-menu"
            className="fixed inset-0 z-[80] flex flex-col bg-ivory lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Nailara Beauty menu"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container-editorial flex h-[72px] items-center justify-between border-b border-line">
              <span className="flex flex-col items-start">
                <span className="font-display text-[1.65rem] leading-none text-ink">Nailara</span>
                <span className="mt-1 pl-[2px] font-sans text-[7px] uppercase leading-none tracking-[0.48em] text-gold-deep">
                  Beauty
                </span>
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeMenu}
                className="grid h-11 w-11 place-items-center border border-ink/15 text-ink"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" strokeWidth={1.2} />
              </button>
            </div>

            <div className="container-editorial flex flex-1 flex-col justify-between overflow-y-auto py-8">
              <nav className="flex flex-col" aria-label="Mobile">
                {site.nav.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    className="group flex items-center justify-between border-b border-line py-4"
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.06 * index, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-sans text-[9px] tracking-[0.25em] text-gold-deep">
                        0{index + 1}
                      </span>
                      <span className="font-display text-[2.3rem] leading-none text-ink transition-colors duration-300 group-hover:text-rose-deep">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-muted transition-colors group-hover:text-ink" strokeWidth={1.2} />
                  </motion.a>
                ))}
              </nav>

              <div className="mt-10 space-y-5">
                <a
                  href="#booking"
                  onClick={closeMenu}
                  className="btn btn-primary w-full"
                >
                  <span>Book your appointment</span>
                  <ArrowUpRight className="btn-icon h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[10px] uppercase tracking-[0.18em] text-muted">
                  <a
                    href={`https://wa.me/${site.phoneRaw}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-ink"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    WhatsApp
                  </a>
                  <a
                    href={site.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-ink"
                  >
                    <Instagram className="h-4 w-4" strokeWidth={1.5} />
                    {site.instagramHandle}
                  </a>
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4" strokeWidth={1.4} />
                    {site.locationLabel}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
