import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { bookingMessage } from "../data/site";
import { whatsappUrl } from "../lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

export function FloatingWhatsApp() {
  const [scrolled, setScrolled] = useState(false);
  const [nearBooking, setNearBooking] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const targets = [document.getElementById("booking"), document.getElementById("site-footer")].filter(
      (element): element is HTMLElement => element instanceof HTMLElement,
    );

    if (!targets.length || !("IntersectionObserver" in window)) return;

    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setNearBooking(visible.size > 0);
      },
      { threshold: 0.04 },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const visible = scrolled && !nearBooking;

  return (
    <AnimatePresence>
      {visible ? (
        <motion.a
          href={whatsappUrl(bookingMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book an appointment on WhatsApp"
          className="group fixed bottom-5 right-5 z-40 inline-flex h-14 items-center justify-center gap-0 rounded-full border border-gold/35 bg-ink px-4 text-ivory shadow-[0_18px_45px_rgba(30,26,23,0.35)] transition-colors duration-500 hover:bg-[#382b22] sm:gap-3 sm:pr-5"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.94 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <WhatsAppIcon className="h-6 w-6" />
          <span className="hidden whitespace-nowrap font-sans text-[9px] uppercase tracking-[0.18em] sm:block">
            Book on WhatsApp
          </span>
          <span
            className="absolute right-0 top-0 h-3 w-3 animate-pulse-soft rounded-full border-2 border-ivory bg-gold-light"
            aria-hidden="true"
          />
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
