import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { site } from "../data/site";
import { ButtonLink } from "./Button";
import { InstagramIcon as Instagram, Sparkle } from "./Icons";
import { RotatingBadge } from "./RotatingBadge";
import { SmartImage } from "./SmartImage";

const heroImage = {
  base: "hero",
  widths: [720, 1080, 1440],
  width: 1440,
  height: 1800,
  alt: "Editorial beauty portrait with luminous skin, soft rose tones, and defined eyes by Nailara Beauty.",
};

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay: number) => ({
    initial: shouldReduceMotion ? false : { y: 24 },
    animate: { y: 0 },
    transition: { duration: 0.95, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="top" className="relative overflow-hidden pt-[92px] lg:pt-[104px]">
      <div
        className="hero-watermark pointer-events-none absolute -bottom-[16%] -left-[7%] z-0 hidden select-none lg:block"
        aria-hidden="true"
      >
        N
      </div>

      <div className="container-editorial relative z-10 grid items-center gap-12 pb-14 pt-8 sm:gap-14 lg:min-h-[calc(100svh-104px)] lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:pb-16 lg:pt-10 xl:gap-20">
        <div className="relative max-w-[40rem] lg:pb-6">
          <motion.div className="flex flex-wrap items-center gap-x-4 gap-y-2" {...fadeUp(0.05)}>
            <p className="eyebrow flex items-center gap-2">
              <span className="inline-block h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
              Pembroke Pines · Hair + Makeup Artist
            </p>
            <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
            <p className="eyebrow hidden text-gold-deep sm:block">Nailara Beauty</p>
          </motion.div>

          <motion.h1 className="hero-title display-hero mt-6 text-ink" {...fadeUp(0.12)}>
            <span className="block">Beauty,</span>
            <span className="block pl-[0.04em]">made</span>
            <span className="relative inline-block">
              <em>personal.</em>
              <Sparkle
                className="absolute -right-[0.52em] top-[0.06em] h-[0.13em] w-[0.13em] text-gold"
                aria-hidden="true"
              />
            </span>
          </motion.h1>

          <motion.div
            className="mt-7 flex items-center gap-4 sm:mt-9"
            {...fadeUp(0.22)}
          >
            <span className="h-px w-10 bg-gold/70" aria-hidden="true" />
            <p className="font-sans text-[10px] uppercase tracking-[0.32em] text-ink-soft">
              Hair + Makeup
            </p>
          </motion.div>

          <motion.p
            className="body-copy mt-5 max-w-[31rem] text-pretty sm:mt-6 sm:text-[1.08rem]"
            {...fadeUp(0.28)}
          >
            Elevated hair and makeup artistry designed around your features, your moment, and the
            way you want to feel. Based in Pembroke Pines and serving Miami and surrounding
            areas, by appointment.
          </motion.p>

          <motion.div className="mt-8 flex flex-col gap-3 xs:flex-row xs:items-center sm:mt-10" {...fadeUp(0.34)}>
            <ButtonLink href="#booking" variant="primary" className="w-full xs:w-auto">
              Book your appointment
            </ButtonLink>
            <ButtonLink href="#portfolio" variant="outline" className="w-full xs:w-auto">
              Explore my work
            </ButtonLink>
          </motion.div>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[9px] uppercase tracking-[0.17em] text-muted sm:mt-10"
            {...fadeUp(0.42)}
          >
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-gold" strokeWidth={1.4} />
              Pembroke Pines, FL
            </span>
            <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
            <span>On-location & studio appointments</span>
            <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
            <span>English · Español</span>
          </motion.div>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-[30rem] lg:ml-auto lg:mr-0 lg:max-w-[33rem] xl:max-w-[36rem]"
          initial={shouldReduceMotion ? false : { y: 24 }}
          animate={{ y: 0 }}
          transition={{ duration: 1.1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative">
            <div className="outline-frame image-arch" aria-hidden="true" />
            <motion.div
              className="hero-image-frame image-arch aspect-[4/5]"
              initial={shouldReduceMotion ? false : { scale: 1.035 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <SmartImage
                image={heroImage}
                sizes="(min-width: 1024px) 46vw, 100vw"
                priority
              />
            </motion.div>

            <RotatingBadge className="-bottom-7 -left-3 sm:-bottom-9 sm:-left-6" />

            <div className="absolute -bottom-5 right-3 max-w-[11.5rem] border border-ink/10 bg-ivory/95 px-4 py-3 shadow-[0_16px_45px_rgba(30,26,23,0.1)] backdrop-blur-sm sm:-right-5 sm:bottom-6">
              <p className="font-sans text-[8px] uppercase tracking-[0.24em] text-gold-deep">Signature look</p>
              <p className="mt-1.5 font-serif text-[1.15rem] italic leading-none text-ink">
                Soft glow, defined eyes
              </p>
            </div>
          </div>

          <div className="vertical-label absolute -right-8 top-1/2 hidden -translate-y-1/2 xl:block">
            Hair + Makeup — Pembroke Pines, FL
          </div>
        </motion.div>
      </div>

      <div className="container-editorial">
        <div className="flex flex-col gap-5 border-t border-line py-5 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="#about"
            className="group inline-flex items-center gap-3 text-[9px] uppercase tracking-[0.22em] text-muted transition-colors hover:text-ink"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full border border-ink/15 transition-colors group-hover:border-ink/40">
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-y-0.5" strokeWidth={1.4} />
            </span>
            Scroll to discover
          </a>

          <p className="hidden font-serif text-[1rem] italic text-muted sm:block">
            {site.quote}
          </p>

          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 self-start text-[9px] uppercase tracking-[0.2em] text-ink-soft transition-colors hover:text-rose-deep sm:self-auto"
          >
            <Instagram className="h-3.5 w-3.5" strokeWidth={1.4} />
            {site.instagramHandle}
            <ArrowUpRight className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.4} />
          </a>
        </div>
      </div>
    </section>
  );
}
