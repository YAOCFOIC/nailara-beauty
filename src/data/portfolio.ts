import type { ImageAsset } from "./services";

export type PortfolioCategory = "Makeup" | "Hair + Makeup";

export type PortfolioItem = {
  id: string;
  title: string;
  category: PortfolioCategory;
  caption: string;
  image: ImageAsset;
  layout: "portrait" | "tall" | "square" | "compact";
};

export const portfolio: PortfolioItem[] = [
  {
    id: "auburn-waves",
    title: "Auburn waves",
    category: "Hair + Makeup",
    caption: "Warm dimension, soft structure, and a glow that photographs beautifully.",
    layout: "portrait",
    image: {
      base: "work-auburn",
      widths: [640, 1000],
      width: 1000,
      height: 1250,
      alt: "Client with long auburn waves and a warm, glowing makeup look.",
    },
  },
  {
    id: "sculpted-ivory",
    title: "Sculpted in ivory",
    category: "Makeup",
    caption: "A lifted, luminous complexion with a softly defined eye.",
    layout: "tall",
    image: {
      base: "work-sculpted",
      widths: [640, 1000],
      width: 1000,
      height: 1333,
      alt: "Client in an ivory vest wearing sculpted makeup and voluminous curls.",
    },
  },
  {
    id: "golden-hour",
    title: "Golden hour",
    category: "Makeup",
    caption: "Sun-warmed tones, a golden dress, and skin that still looks like skin.",
    layout: "portrait",
    image: {
      base: "feed-miami",
      widths: [400, 640],
      width: 640,
      height: 800,
      alt: "Client in a yellow dress wearing glowing, sun-warmed makeup at golden hour.",
    },
  },
  {
    id: "soft-waves",
    title: "Soft waves",
    category: "Hair + Makeup",
    caption: "Movement, shine, and a finish made for candlelight.",
    layout: "tall",
    image: {
      base: "work-waves",
      widths: [640, 900],
      width: 900,
      height: 1200,
      alt: "Client with glossy, soft waves and a polished event makeup look.",
    },
  },
  {
    id: "editorial-muse",
    title: "Editorial muse",
    category: "Makeup",
    caption: "A close-up study in sheen, softness, and restraint.",
    layout: "square",
    image: {
      base: "work-editorial",
      widths: [640, 1000],
      width: 1000,
      height: 1000,
      alt: "Editorial beauty portrait with luminous skin and softly defined eyes.",
    },
  },
  {
    id: "everyday-glow",
    title: "Everyday glow",
    category: "Makeup",
    caption: "The kind of glam that feels like the best version of you.",
    layout: "compact",
    image: {
      base: "feed-studio",
      widths: [400, 640],
      width: 640,
      height: 800,
      alt: "Client wearing a soft everyday makeup look by Nailara Beauty.",
    },
  },
];

export const portfolioFilters = ["All", "Makeup", "Hair + Makeup"] as const;
