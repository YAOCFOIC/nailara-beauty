import { ArrowUp, ArrowUpRight, MapPin } from "lucide-react";
import { bookingMessage, site } from "../data/site";
import { whatsappUrl } from "../lib/whatsapp";
import { InstagramIcon as Instagram, WhatsAppIcon } from "./Icons";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer id="site-footer" className="relative overflow-hidden bg-chocolate text-ivory">
      <div
        className="pointer-events-none absolute -right-28 -top-32 h-[30rem] w-[30rem] rounded-full bg-rose-deep/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-editorial relative">
        <div className="grid gap-12 pb-14 pt-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:pb-16 lg:pt-20">
          <div className="sm:col-span-2 lg:col-span-5">
            <a href="#top" className="group inline-flex flex-col items-start">
              <span className="font-display text-[2.7rem] leading-none tracking-[0.01em] text-ivory transition-colors duration-500 group-hover:text-gold-light">
                Nailara
              </span>
              <span className="mt-1.5 pl-[3px] font-sans text-[8px] uppercase leading-none tracking-[0.5em] text-gold-light/80">
                Beauty
              </span>
              <span className="sr-only"> — back to top</span>
            </a>

            <p className="mt-7 max-w-[23rem] font-serif text-[1.55rem] italic leading-[1.22] text-ivory/75">
              Beauty, made personal — for every version of you.
            </p>
            <p className="mt-4 max-w-[24rem] font-sans text-[0.83rem] font-light leading-relaxed text-ivory/55">
              Hair + makeup artistry by Nataly Osorio. Based in Pembroke Pines and available on
              location across Miami for bridal, editorial, and special events.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nailara Beauty on Instagram"
                className="grid h-10 w-10 place-items-center rounded-full border border-ivory/20 text-ivory/80 transition-colors duration-500 hover:border-ivory hover:bg-ivory hover:text-chocolate"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.4} />
              </a>
              <a
                href={whatsappUrl(bookingMessage)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Book on WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-full border border-ivory/20 text-ivory/80 transition-colors duration-500 hover:border-ivory hover:bg-ivory hover:text-chocolate"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <span className="ml-2 font-sans text-[8px] uppercase tracking-[0.18em] text-ivory/60">
                Pembroke Pines · FL
              </span>
            </div>
          </div>

          <nav className="lg:col-span-2 lg:col-start-7" aria-label="Footer">
            <p className="font-sans text-[8px] uppercase tracking-[0.26em] text-ivory/60">Explore</p>
            <ul className="mt-5 space-y-2">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2 lg:col-start-9">
            <p className="font-sans text-[8px] uppercase tracking-[0.26em] text-ivory/60">Connect</p>
            <ul className="mt-5 space-y-2">
              <li>
                <a
                  href={whatsappUrl(bookingMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  {site.instagramHandle}
                </a>
              </li>
              <li>
                <a href="#booking" className="footer-link inline-flex items-center gap-1.5">
                  Book an appointment
                  <ArrowUpRight className="h-2.5 w-2.5" strokeWidth={1.4} />
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 lg:col-start-11">
            <p className="font-sans text-[8px] uppercase tracking-[0.26em] text-ivory/60">Studio</p>
            <ul className="mt-5 space-y-2">
              <li className="footer-link flex items-center gap-2">
                <MapPin className="h-3 w-3 shrink-0 text-gold-light/70" strokeWidth={1.4} />
                Pembroke Pines, Florida
              </li>
              <li className="footer-link">By appointment only</li>
              <li className="footer-link">On-location available</li>
              <li className="footer-link">English · Español</li>
            </ul>
          </div>
        </div>

        <div className="relative overflow-hidden" aria-hidden="true">
          <div className="footer-watermark" data-word="Nailara" />
        </div>

        <div className="relative flex flex-col gap-4 border-t border-ivory/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-[8px] uppercase tracking-[0.18em] text-ivory/60">
            © {year} Nailara Beauty. All rights reserved.
          </p>
          <p className="hidden font-serif text-[0.95rem] italic text-ivory/60 md:block">
            Hair + makeup · Pembroke Pines, Florida
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2.5 self-start font-sans text-[8px] uppercase tracking-[0.2em] text-ivory/65 transition-colors duration-500 hover:text-ivory sm:self-auto"
          >
            Back to top
            <span className="grid h-8 w-8 place-items-center rounded-full border border-ivory/20 transition-colors duration-500 group-hover:border-ivory/60">
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5"
                strokeWidth={1.4}
              />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
