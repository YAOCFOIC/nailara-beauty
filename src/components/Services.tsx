import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { services } from "../data/services";
import { serviceMessage, whatsappUrl } from "../lib/whatsapp";
import { Kicker } from "./Kicker";
import { Reveal } from "./Reveal";
import { SmartImage } from "./SmartImage";
import { Sparkle } from "./Icons";

export function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = services[activeIndex];
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="services" className="section-pad border-y border-line bg-cream">
      <div className="container-editorial">
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <Kicker index="02">The Services</Kicker>
            <h2 className="display-section mt-6 max-w-[46rem] text-ink">
              Tailored to
              <br />
              <em className="text-rose-deep">your moment.</em>
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.08}>
            <p className="body-copy max-w-[28rem]">
              From soft, skin-first glam to a complete hair and makeup look — every service begins
              with a conversation and ends with a finish that feels like you.
            </p>
            <a href="#booking" className="link-arrow mt-6 text-ink">
              Find your service
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.4} />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-12 xl:gap-20">
          <div className="lg:col-span-7">
            <div className="border-b border-line/0">
              {services.map((service, index) => (
                <a
                  key={service.id}
                  href={whatsappUrl(serviceMessage(service.title))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`service-row group ${activeIndex === index ? "is-active" : ""}`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                >
                  <span className="pt-2 font-sans text-[9px] tracking-[0.24em] text-gold-deep">
                    {service.number}
                  </span>
                  <span className="min-w-0">
                    <span className="service-title block">{service.title}</span>
                    <span className="mt-2 block max-w-[31rem] font-sans text-[0.86rem] font-light leading-relaxed text-muted">
                      {service.description}
                    </span>
                    <span className="mt-3 inline-flex items-center gap-2 font-sans text-[8px] uppercase tracking-[0.2em] text-ink-soft/80">
                      <Sparkle className="h-2 w-2 text-gold" />
                      {service.note}
                    </span>
                  </span>
                  <span className="service-arrow mt-2">
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.4} />
                  </span>
                  <span className="sr-only">Inquire about this service on WhatsApp</span>
                </a>
              ))}
            </div>

            <Reveal delay={0.1}>
              <p className="mt-7 max-w-[34rem] font-sans text-[0.78rem] leading-relaxed text-muted">
                Every look is quoted individually based on the service, date, and location. Share
                your details and I&apos;ll send availability and a personal quote.
              </p>
            </Reveal>

            <div className="mt-8 grid grid-cols-3 gap-2 lg:hidden">
              {services.slice(0, 3).map((service) => (
                <div key={service.id} className="relative aspect-[3/4] overflow-hidden bg-sand">
                  <SmartImage
                    image={service.image}
                    sizes="30vw"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/55 to-transparent px-2 pb-2 pt-6 font-sans text-[7px] uppercase tracking-[0.14em] text-ivory">
                    {service.number} · {service.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    className="absolute inset-0"
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.025 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <SmartImage
                      image={active.image}
                      sizes="(min-width: 1024px) 34vw, 90vw"
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute left-5 top-5 font-serif text-[1.8rem] italic leading-none text-ivory/90">
                  {active.number}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                  <p className="font-sans text-[8px] uppercase tracking-[0.24em] text-ivory/65">
                    Nailara Beauty · Service
                  </p>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={active.id}
                      className="mt-2 font-serif text-[1.8rem] italic leading-none"
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {active.title}
                    </motion.p>
                  </AnimatePresence>
                  <p className="mt-2 font-sans text-[8px] uppercase tracking-[0.2em] text-ivory/65">
                    {active.note}
                  </p>
                </div>
              </div>
              <p className="mt-4 flex items-center gap-2 font-sans text-[8px] uppercase tracking-[0.18em] text-muted">
                <Sparkle className="h-2 w-2 text-gold" />
                Hover a service to preview
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
