import { ArrowUpRight } from "lucide-react";
import { site } from "../data/site";
import { Kicker } from "./Kicker";
import { Reveal } from "./Reveal";
import { SmartImage } from "./SmartImage";
import { InstagramIcon as Instagram, Sparkle } from "./Icons";

const aboutImage = {
  base: "about",
  widths: [640, 900, 1200],
  width: 1200,
  height: 1600,
  alt: "Polished hair and makeup look by Nailara Beauty, with long soft waves and luminous skin.",
};

const details = [
  "Skin-first artistry",
  "On-location across South Florida",
  "English · Español",
  "By appointment only",
];

export function About() {
  const avatarUrl = `${import.meta.env.BASE_URL}images/optimized/nataly-150.webp`;

  return (
    <section id="about" className="section-pad relative overflow-hidden bg-ivory">
      <div className="container-editorial">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-[30rem] lg:mx-0 lg:mt-10">
              <div
                className="absolute -left-5 top-10 hidden h-[78%] w-[92%] border border-gold/25 sm:block"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden image-arch-soft aspect-[3/4] bg-sand">
                <SmartImage
                  image={aboutImage}
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: "50% 22%" }}
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <p className="absolute bottom-5 left-5 font-sans text-[8px] uppercase tracking-[0.24em] text-ivory/85">
                  Hair + makeup · Nailara Beauty
                </p>
              </div>

              <div className="absolute -bottom-7 right-3 flex items-center gap-3 border border-ink/10 bg-ivory/95 p-3 pr-4 shadow-[0_16px_40px_rgba(30,26,23,0.1)] backdrop-blur-sm sm:-right-5">
                <img
                  src={avatarUrl}
                  alt="Nataly Osorio, founder of Nailara Beauty"
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-12 rounded-full object-cover"
                />
                <span className="block">
                  <span className="block font-serif text-[1.05rem] italic leading-none text-ink">
                    Nataly Osorio
                  </span>
                  <span className="mt-1.5 block font-sans text-[7px] uppercase tracking-[0.2em] text-muted">
                    Founder & lead artist
                  </span>
                </span>
              </div>

              <Sparkle
                className="absolute -left-7 top-8 hidden h-5 w-5 text-gold/70 sm:block"
                aria-hidden="true"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-3">
            <Reveal>
              <Kicker index="01">The Artist</Kicker>
              <h2 className="display-section mt-6 text-ink">
                A psychologist&apos;s eye.
                <br />
                <em className="text-rose-deep">An artist&apos;s hand.</em>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <blockquote className="mt-9 border-l border-gold/50 pl-5 sm:mt-11 sm:pl-7">
                <p className="display-quote text-ink">
                  “{site.quote}”
                </p>
                <footer className="mt-3 font-sans text-[8px] uppercase tracking-[0.24em] text-muted">
                  A psychologist at heart, a makeup artist by passion
                </footer>
              </blockquote>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-8 space-y-4 sm:mt-10">
                <p className="body-copy">
                  I&apos;m Nataly Osorio, the artist behind Nailara Beauty. My approach begins with
                  listening — to your story, your style, and the version of yourself you want to see
                  in the mirror. Then I create a look around you, never over you.
                </p>
                <p className="body-copy">
                  From skin prep to the final detail, every appointment is unhurried and personal.
                  The result is hair and makeup that photographs beautifully, wears comfortably, and
                  still feels unmistakably like you.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-3 border-y border-line py-5 xs:grid-cols-2 sm:mt-10">
                {details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-center gap-3 text-[10px] uppercase tracking-[0.14em] text-ink-soft"
                  >
                    <Sparkle className="h-2.5 w-2.5 shrink-0 text-gold" />
                    {detail}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap items-end justify-between gap-6 sm:mt-10">
                <div>
                  <p className="font-serif text-[2.15rem] italic leading-none text-ink">Nataly</p>
                  <p className="mt-2 font-sans text-[8px] uppercase tracking-[0.22em] text-muted">
                    Founder & lead artist
                  </p>
                </div>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-arrow text-ink"
                >
                  <Instagram className="h-3.5 w-3.5" strokeWidth={1.4} />
                  Follow my work
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.4} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
