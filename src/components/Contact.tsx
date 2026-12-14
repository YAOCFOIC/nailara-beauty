import { ArrowUpRight, CalendarDays, ChevronDown, MapPin, Sparkles } from "lucide-react";
import { useState, type ChangeEvent, type ComponentType, type FormEvent } from "react";
import { services } from "../data/services";
import { bookingMessage, site } from "../data/site";
import { whatsappUrl } from "../lib/whatsapp";
import { buttonClass } from "./Button";
import { Kicker } from "./Kicker";
import { Reveal } from "./Reveal";
import { InstagramIcon as Instagram, WhatsAppIcon } from "./Icons";

type BookingForm = {
  name: string;
  phone: string;
  service: string;
  date: string;
  location: string;
  notes: string;
};

type ContactCard = {
  label: string;
  value: string;
  hint: string;
  href?: string;
  external?: boolean;
  Icon: ComponentType<{ className?: string; strokeWidth?: number }>;
};

const initialForm: BookingForm = {
  name: "",
  phone: "",
  service: "",
  date: "",
  location: "",
  notes: "",
};

const details = ["Bridal & events", "Editorial", "On-location", "English · Español"];

const contacts: ContactCard[] = [
  {
    label: "WhatsApp",
    value: site.phoneDisplay,
    hint: "Bookings & availability",
    href: whatsappUrl(bookingMessage),
    external: true,
    Icon: WhatsAppIcon,
  },
  {
    label: "Instagram",
    value: site.instagramHandle,
    hint: "Recent work & direct messages",
    href: site.instagramUrl,
    external: true,
    Icon: Instagram,
  },
  {
    label: "Based in",
    value: site.locationLabel,
    hint: "Pembroke Pines studio · On-location across Miami & South Florida",
    Icon: MapPin,
  },
];

function formatPreferredDate(value: string) {
  if (!value) return "";
  const parsed = new Date(`${value}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function buildBookingMessage(form: BookingForm) {
  const lines = [
    "Hola Nataly! I'd love to book with Nailara Beauty.",
    "",
    `Name: ${form.name.trim()}`,
  ];

  if (form.phone.trim()) lines.push(`WhatsApp: ${form.phone.trim()}`);
  lines.push(`Service: ${form.service}`);

  const date = formatPreferredDate(form.date);
  if (date) lines.push(`Preferred date: ${date}`);
  if (form.location.trim()) lines.push(`Location: ${form.location.trim()}`);
  if (form.notes.trim()) lines.push(`Notes: ${form.notes.trim()}`);

  lines.push("", "Thank you!");
  return lines.join("\n");
}

export function Contact() {
  const [form, setForm] = useState<BookingForm>(initialForm);
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);

  const updateField =
    (field: keyof BookingForm) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm((current) => ({ ...current, [field]: event.target.value }));
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim() || !form.service) return;

    const url = whatsappUrl(buildBookingMessage(form));
    setFallbackUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="booking" className="section-pad relative overflow-hidden bg-blush">
      <div
        className="pointer-events-none absolute -bottom-24 -right-10 select-none font-display text-[30rem] leading-none text-ink/[0.028] lg:text-[38rem]"
        aria-hidden="true"
      >
        N
      </div>

      <div className="container-editorial relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <Kicker index="05">Booking &amp; Contact</Kicker>
              <h2 className="display-section mt-6 max-w-[32rem] text-ink">
                Your moment
                <br />
                starts <em className="text-rose-deep">here.</em>
              </h2>
              <p className="body-copy mt-7 max-w-[28rem]">
                Tell me a little about your day, and I&apos;ll reply with availability and a
                personal quote. Appointments are confirmed personally on WhatsApp — no forms, no
                spam, just a conversation.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <ul className="mt-7 flex flex-wrap gap-2" aria-label="Specialties and languages">
                {details.map((detail) => (
                  <li
                    key={detail}
                    className="border border-ink/15 px-3 py-1.5 font-sans text-[8px] uppercase tracking-[0.16em] text-ink-soft"
                  >
                    {detail}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10">
                <p className="font-sans text-[8px] uppercase tracking-[0.24em] text-muted">
                  Prefer to reach out directly?
                </p>

                <ul className="mt-4 border-t border-ink/10">
                  {contacts.map((contact) => {
                    const content = (
                      <>
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/15 bg-ivory/40 text-ink transition-colors duration-500 group-hover:border-ink/40">
                          <contact.Icon className="h-4 w-4" strokeWidth={1.4} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-sans text-[8px] uppercase tracking-[0.22em] text-muted">
                            {contact.label}
                          </span>
                          <span className="mt-1 block font-serif text-[1.35rem] italic leading-none text-ink transition-colors duration-500 group-hover:text-rose-deep">
                            {contact.value}
                          </span>
                          <span className="mt-1.5 block font-sans text-[9px] leading-relaxed tracking-[0.06em] text-muted">
                            {contact.hint}
                          </span>
                        </span>
                        {contact.href ? (
                          <ArrowUpRight
                            className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                            strokeWidth={1.3}
                          />
                        ) : null}
                      </>
                    );

                    return (
                      <li key={contact.label} className="border-b border-ink/10">
                        {contact.href ? (
                          <a
                            href={contact.href}
                            className="group flex items-start gap-4 py-4"
                            {...(contact.external
                              ? { target: "_blank", rel: "noopener noreferrer" }
                              : {})}
                          >
                            {content}
                          </a>
                        ) : (
                          <div className="group flex items-start gap-4 py-4">{content}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-8 flex items-center gap-3 font-sans text-[9px] uppercase tracking-[0.16em] text-ink-soft">
                <CalendarDays className="h-4 w-4 text-gold" strokeWidth={1.4} />
                By appointment only · Early inquiries recommended
              </div>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.08}>
            <div className="relative border border-ink/10 bg-ivory p-6 shadow-[0_24px_70px_rgba(59,43,32,0.1)] sm:p-9 lg:p-10">
              <span
                className="pointer-events-none absolute -left-px -top-px h-12 w-12 border-l border-t border-gold/60"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute -bottom-px -right-px h-12 w-12 border-b border-r border-gold/60"
                aria-hidden="true"
              />

              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow">Request an appointment</p>
                  <h3 className="mt-2 font-serif text-[clamp(1.8rem,3vw,2.35rem)] italic leading-none text-ink">
                    Tell me about your moment.
                  </h3>
                </div>
                <Sparkles className="mt-1 h-5 w-5 shrink-0 text-gold/70" strokeWidth={1.1} />
              </div>

              <p className="mt-3 font-sans text-[0.8rem] font-light leading-relaxed text-muted">
                Share a few details below. Your note opens in WhatsApp, ready to send — nothing is
                stored on this website.
              </p>

              <form className="mt-7 grid gap-x-6 gap-y-5 sm:grid-cols-2" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="booking-name" className="form-label">
                    Full name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="booking-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={updateField("name")}
                    className="form-input"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="booking-phone" className="form-label">
                    WhatsApp number
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    value={form.phone}
                    onChange={updateField("phone")}
                    className="form-input"
                    placeholder="+1 ___ ___ ____"
                  />
                </div>

                <div>
                  <label htmlFor="booking-service" className="form-label">
                    Service <span aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="booking-service"
                      name="service"
                      required
                      value={form.service}
                      onChange={updateField("service")}
                      className="form-input appearance-none pr-8"
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {services.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                      strokeWidth={1.3}
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="booking-date" className="form-label">
                    Event date <span className="normal-case tracking-normal">(optional)</span>
                  </label>
                  <input
                    id="booking-date"
                    name="date"
                    type="date"
                    value={form.date}
                    onChange={updateField("date")}
                    className="form-input"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="booking-location" className="form-label">
                    Location or venue <span className="normal-case tracking-normal">(optional)</span>
                  </label>
                  <input
                    id="booking-location"
                    name="location"
                    type="text"
                    value={form.location}
                    onChange={updateField("location")}
                    className="form-input"
                    placeholder="Pembroke Pines, FL or your venue"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="booking-notes" className="form-label">
                    Tell me about your look <span className="normal-case tracking-normal">(optional)</span>
                  </label>
                  <textarea
                    id="booking-notes"
                    name="notes"
                    value={form.notes}
                    onChange={updateField("notes")}
                    className="form-textarea w-full"
                    placeholder="Occasion, inspiration, number of people..."
                  />
                </div>

                <div className="sm:col-span-2">
                  <button type="submit" className={buttonClass("primary", "w-full sm:w-auto")}>
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Send via WhatsApp</span>
                    <ArrowUpRight className="btn-icon h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>

                  <p className="mt-4 font-sans text-[9px] leading-relaxed tracking-[0.04em] text-muted">
                    No data is stored or shared. Your details only compose your WhatsApp message.
                  </p>

                  {fallbackUrl ? (
                    <div
                      className="mt-5 border-l-2 border-gold bg-blush/60 px-4 py-3"
                      role="status"
                    >
                      <p className="font-sans text-[10px] leading-relaxed text-ink-soft">
                        If WhatsApp didn&apos;t open automatically, use the direct link below.
                      </p>
                      <a
                        href={fallbackUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-2 border-b border-ink/30 pb-1 font-sans text-[8px] uppercase tracking-[0.18em] text-ink transition-colors hover:border-rose-deep hover:text-rose-deep"
                      >
                        Open my request in WhatsApp
                        <ArrowUpRight className="h-3 w-3" strokeWidth={1.4} />
                      </a>
                    </div>
                  ) : null}
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
