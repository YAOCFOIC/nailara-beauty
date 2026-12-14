import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  portfolio,
  portfolioFilters,
  type PortfolioCategory,
  type PortfolioItem,
} from "../data/portfolio";
import { cn } from "../lib/utils";
import { ButtonLink } from "./Button";
import { Kicker } from "./Kicker";
import { Reveal } from "./Reveal";
import { SmartImage } from "./SmartImage";

type Filter = (typeof portfolioFilters)[number];

const aspectClasses: Record<PortfolioItem["layout"], string> = {
  portrait: "aspect-[4/5]",
  tall: "aspect-[3/4]",
  square: "aspect-square",
  compact: "aspect-[4/5]",
};

function matchesFilter(item: PortfolioItem, filter: Filter) {
  return filter === "All" || item.category === (filter as PortfolioCategory);
}

export function Portfolio() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const filtered = useMemo(
    () => portfolio.filter((item) => matchesFilter(item, filter)),
    [filter],
  );

  const isOpen = selectedIndex !== null;
  const activeItem = selectedIndex === null ? null : filtered[selectedIndex] ?? null;
  const activeNumber = selectedIndex === null ? 0 : selectedIndex + 1;

  const changeFilter = (next: Filter) => {
    setFilter(next);
    setSelectedIndex(null);
  };

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSelectedIndex(null);
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setSelectedIndex((current) =>
          current === null ? current : (current + 1) % filtered.length,
        );
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSelectedIndex((current) =>
          current === null ? current : (current - 1 + filtered.length) % filtered.length,
        );
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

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
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [isOpen, filtered.length]);

  const step = (direction: 1 | -1) => {
    setSelectedIndex((current) =>
      current === null ? current : (current + direction + filtered.length) % filtered.length,
    );
  };

  return (
    <section id="portfolio" className="section-pad relative overflow-hidden bg-ivory">
      <div className="container-editorial">
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <Kicker index="03">The Look Book</Kicker>
            <h2 className="display-section mt-6 max-w-[45rem] text-ink">
              Real faces.
              <br />
              <em className="text-rose-deep">Real moments.</em>
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.08}>
            <p className="body-copy max-w-[27rem]">
              A curated selection of real client work — soft glam, bridal-ready waves, and the
              quiet details that make a look feel personal.
            </p>
            <a
              href="https://www.instagram.com/nailara_beauty/"
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow mt-6 text-ink"
            >
              See more on Instagram
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.4} />
            </a>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-y border-line py-4 sm:flex-row sm:items-center sm:justify-between lg:mt-14">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter work by category">
            {portfolioFilters.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => changeFilter(option)}
                className={cn("filter-button", filter === option && "is-active")}
                aria-pressed={filter === option}
              >
                {option === "All" ? "All work" : option}
              </button>
            ))}
          </div>
          <p className="font-sans text-[8px] uppercase tracking-[0.22em] text-muted">
            Selected work · Nailara Beauty
          </p>
        </div>

        <div
          key={filter}
          className={cn(
            "mt-8 gap-x-5 sm:columns-2 lg:mt-12 lg:gap-x-8",
            filtered.length > 4 ? "lg:columns-3" : "lg:columns-2",
          )}
        >
          {filtered.map((item, index) => (
            <motion.figure
              key={item.id}
              className="mb-8 break-inside-avoid lg:mb-12"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.8,
                delay: index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="work-card group"
                aria-haspopup="dialog"
              >
                <span
                  className={cn(
                    "work-media block",
                    aspectClasses[item.layout],
                  )}
                >
                  <SmartImage
                    image={item.image}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                    className="h-full w-full object-cover"
                  />
                  <span className="work-overlay block" aria-hidden="true" />
                  <span className="work-view" aria-hidden="true">
                    <Expand className="h-4 w-4" strokeWidth={1.3} />
                  </span>
                </span>
                <span className="mt-4 flex items-start justify-between gap-4">
                  <span className="block min-w-0">
                    <span className="block font-sans text-[8px] uppercase tracking-[0.22em] text-muted">
                      {item.category}
                    </span>
                    <span className="mt-1.5 block font-serif text-[1.4rem] italic leading-none text-ink transition-colors duration-500 group-hover:text-rose-deep">
                      {item.title}
                    </span>
                  </span>
                  <span className="pt-0.5 font-sans text-[8px] tracking-[0.22em] text-gold-deep">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>
                <span className="sr-only">View full image</span>
              </button>
            </motion.figure>
          ))}
        </div>

        <Reveal>
          <div className="mt-2 flex flex-col items-start justify-between gap-5 border-t border-line pt-7 sm:flex-row sm:items-center">
            <p className="font-serif text-[1.45rem] italic leading-none text-ink">
              Your look could be next.
            </p>
            <ButtonLink href="#booking" variant="outline">
              Book your appointment
            </ButtonLink>
          </div>
        </Reveal>
      </div>

      {createPortal(
        <AnimatePresence>
          {isOpen && activeItem ? (
            <motion.div
              ref={dialogRef}
              className="lightbox-backdrop fixed inset-0 z-[100] text-ivory"
              role="dialog"
              aria-modal="true"
              aria-labelledby="lightbox-title"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex h-full flex-col">
                <div className="flex shrink-0 items-center justify-between gap-4 px-5 py-4 sm:px-8">
                  <p className="flex items-baseline gap-2 text-ivory">
                    <span className="font-display text-[1.45rem] leading-none">Nailara</span>
                    <span className="font-sans text-[6px] uppercase leading-none tracking-[0.42em] text-gold-light">
                      Beauty
                    </span>
                  </p>
                  <p
                    className="font-sans text-[8px] uppercase tracking-[0.24em] text-ivory/65"
                    aria-live="polite"
                  >
                    Look {String(activeNumber).padStart(2, "0")} /{" "}
                    {String(filtered.length).padStart(2, "0")}
                  </p>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    className="grid h-11 w-11 place-items-center rounded-full border border-ivory/20 text-ivory transition-colors duration-300 hover:border-ivory/60 hover:bg-ivory/10"
                    aria-label="Close look book"
                  >
                    <X className="h-5 w-5" strokeWidth={1.2} />
                  </button>
                </div>

                <div
                  className="relative flex min-h-0 flex-1 items-center justify-center px-14 py-2 sm:px-24"
                  onClick={(event) => {
                    if (event.target === event.currentTarget) setSelectedIndex(null);
                  }}
                >
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="absolute left-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-ivory/20 bg-ink/40 text-ivory backdrop-blur-sm transition-colors duration-300 hover:border-ivory/60 hover:bg-ivory/10 sm:left-6"
                    aria-label="Previous look"
                  >
                    <ArrowLeft className="h-5 w-5" strokeWidth={1.3} />
                  </button>

                  <motion.div
                    key={activeItem.id}
                    className="flex max-h-full items-center justify-center"
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <SmartImage
                      image={activeItem.image}
                      sizes="(min-width: 1024px) 80vw, 90vw"
                      priority
                      className="h-auto max-h-[calc(100svh-16rem)] w-auto max-w-full object-contain shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
                    />
                  </motion.div>

                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="absolute right-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-ivory/20 bg-ink/40 text-ivory backdrop-blur-sm transition-colors duration-300 hover:border-ivory/60 hover:bg-ivory/10 sm:right-6"
                    aria-label="Next look"
                  >
                    <ArrowRight className="h-5 w-5" strokeWidth={1.3} />
                  </button>
                </div>

                <div className="shrink-0 border-t border-ivory/10 px-5 py-5 sm:px-8">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-[42rem]">
                      <p className="font-sans text-[8px] uppercase tracking-[0.24em] text-gold-light">
                        {activeItem.category}
                      </p>
                      <h3
                        id="lightbox-title"
                        className="mt-1.5 font-serif text-[1.7rem] italic leading-none text-ivory"
                      >
                        {activeItem.title}
                      </h3>
                      <p className="mt-2 font-sans text-[0.82rem] font-light leading-relaxed text-ivory/70">
                        {activeItem.caption}
                      </p>
                    </div>
                    <a
                      href="#booking"
                      onClick={() => setSelectedIndex(null)}
                      className="btn btn-light shrink-0 self-start whitespace-nowrap sm:self-auto"
                    >
                      <span>Book a similar look</span>
                      <ArrowUpRight className="btn-icon h-3.5 w-3.5" strokeWidth={1.5} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  );
}
