export type ImageAsset = {
  base: string;
  widths: number[];
  width: number;
  height: number;
  alt: string;
};

export type Service = {
  id: string;
  number: string;
  title: string;
  description: string;
  note: string;
  image: ImageAsset;
};

export const services: Service[] = [
  {
    id: "makeup",
    number: "01",
    title: "Professional Makeup",
    description:
      "Skin-first makeup with a luminous, photo-ready finish — from clean, quiet glam to a full editorial look.",
    note: "Skin prep included",
    image: {
      base: "work-editorial",
      widths: [640, 1000],
      width: 1000,
      height: 1000,
      alt: "Close-up of a luminous soft glam makeup look by Nailara Beauty.",
    },
  },
  {
    id: "hair",
    number: "02",
    title: "Hair Styling",
    description:
      "Soft waves, sleek finishes, and special-occasion hair designed to hold from the first photograph to the last dance.",
    note: "Styled to last",
    image: {
      base: "work-waves",
      widths: [640, 900],
      width: 900,
      height: 1200,
      alt: "Long, polished waves styled by Nailara Beauty.",
    },
  },
  {
    id: "bridal",
    number: "03",
    title: "Bridal Makeup",
    description:
      "A calm, personal beauty experience for the bride — and, if you wish, her mother, sister, or closest friends.",
    note: "By appointment",
    image: {
      base: "work-sculpted",
      widths: [640, 1000],
      width: 1000,
      height: 1333,
      alt: "Softly sculpted makeup and long curls by Nailara Beauty.",
    },
  },
  {
    id: "events",
    number: "04",
    title: "Special Events",
    description:
      "Birthdays, galas, photoshoots, and milestone moments. A look tailored to the occasion, your outfit, and your energy.",
    note: "On-location available",
    image: {
      base: "work-auburn",
      widths: [640, 1000],
      width: 1000,
      height: 1250,
      alt: "Event-ready hair and makeup with warm auburn waves.",
    },
  },
  {
    id: "packages",
    number: "05",
    title: "Hair + Makeup Packages",
    description:
      "The complete Nailara experience: hair and makeup designed together for a cohesive, camera-ready finish.",
    note: "The full look",
    image: {
      base: "about",
      widths: [640, 900, 1200],
      width: 1200,
      height: 1600,
      alt: "A complete hair and makeup look by Nailara Beauty.",
    },
  },
];
