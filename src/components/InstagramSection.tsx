import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { feedPosts, instagramProfile } from "../data/instagram";
import { site } from "../data/site";
import { InstagramIcon as Instagram } from "./Icons";
import { Kicker } from "./Kicker";
import { Reveal } from "./Reveal";
import { SmartImage } from "./SmartImage";

export function InstagramSection() {
  const shouldReduceMotion = useReducedMotion();
  const avatarUrl = `${import.meta.env.BASE_URL}images/optimized/nataly-150.webp`;

  return (
    <section
      id="instagram"
      className="relative overflow-hidden bg-chocolate text-ivory"
      aria-labelledby="instagram-heading"
    >
      <div
        className="pointer-events-none absolute -right-16 -top-24 select-none font-display text-[26rem] leading-none text-ivory/[0.025] sm:-right-8 lg:text-[34rem]"
        aria-hidden="true"
      >
        @
      </div>

      <div className="container-editorial section-pad relative">
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <Kicker index="04" light>
              The Instagram
            </Kicker>
            <h2 id="instagram-heading" className="display-section mt-6 text-ivory">
              Real looks,
              <br />
              <em className="text-gold-light">freshly posted.</em>
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.08}>
            <p className="max-w-[27rem] font-sans text-[0.95rem] font-light leading-relaxed text-ivory/55">
              The newest work lives here first — real clients, real skin, and the small details
              that don&apos;t always make the final edit. A few recent favorites from the feed.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <div className="mt-10 flex flex-col gap-5 border-y border-ivory/10 py-5 sm:flex-row sm:items-center sm:justify-between lg:mt-14">
            <div className="flex items-center gap-4">
              <img
                src={avatarUrl}
                alt="Nataly Osorio, the artist behind Nailara Beauty"
                width={56}
                height={56}
                loading="lazy"
                decoding="async"
                className="h-14 w-14 rounded-full border border-gold/40 object-cover p-[2px]"
              />
              <div>
                <p className="flex items-center gap-1.5 font-serif text-[1.2rem] italic leading-none text-ivory">
                  {instagramProfile.displayName}
                  <BadgeCheck
                    role="img"
                    aria-label="Verified Instagram account"
                    className="h-3.5 w-3.5 shrink-0 text-gold-light"
                    strokeWidth={1.5}
                  />
                </p>
                <p className="mt-2 font-sans text-[8px] uppercase tracking-[0.19em] text-ivory/60">
                  {instagramProfile.handle}
                  <span className="mx-2 text-gold/60">·</span>
                  {instagramProfile.followers}
                  <span className="mx-2 text-gold/60">·</span>
                  {instagramProfile.location}
                </p>
              </div>
            </div>

            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 self-start border-b border-ivory/25 pb-1.5 font-sans text-[9px] uppercase tracking-[0.21em] text-ivory transition-colors duration-500 hover:border-gold-light hover:text-gold-light sm:self-auto"
            >
              <Instagram className="h-3.5 w-3.5" strokeWidth={1.4} />
              Follow along
              <ArrowUpRight
                className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.4}
              />
            </a>
          </div>
        </Reveal>

        <div className="mt-7 grid gap-5 sm:grid-cols-3 lg:gap-6">
          {feedPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.85,
                delay: index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="feed-card group h-full"
              >
                <span className="feed-image relative block aspect-[4/5] overflow-hidden bg-[#3a2e26]">
                  <SmartImage
                    image={post.image}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 31vw, 92vw"
                    className="h-full w-full object-cover"
                  />
                  <span
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-ivory/25 bg-ink/30 text-ivory opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Instagram className="h-4 w-4" strokeWidth={1.3} />
                  </span>
                </span>

                <span className="flex items-center justify-between gap-4 border-t border-ivory/10 px-4 py-4">
                  <span className="block min-w-0">
                    <span className="block font-sans text-[7px] uppercase tracking-[0.2em] text-ivory/55">
                      From the feed
                    </span>
                    <span className="mt-1.5 block truncate font-serif text-[1.1rem] italic leading-none text-ivory/90">
                      {post.label}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-ivory/50 transition-colors duration-500 group-hover:text-gold-light"
                    strokeWidth={1.4}
                  />
                </span>
                <span className="sr-only">View this post on Instagram</span>
              </a>
            </motion.div>
          ))}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-serif text-[1.25rem] italic leading-none text-ivory/60">
              Hair + makeup, straight from the feed.
            </p>
            <p className="font-sans text-[8px] uppercase tracking-[0.22em] text-ivory/55">
              New looks · New moments · {site.instagramHandle}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
