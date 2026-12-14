import type { ImageAsset } from "./services";

export type FeedPost = {
  id: string;
  label: string;
  image: ImageAsset;
  url: string;
};

export const instagramProfile = {
  displayName: "Nataly Osorio",
  handle: "@nailara_beauty",
  followers: "920 followers",
  location: "Pembroke Pines, FL",
  verified: true,
} as const;

export const feedPosts: FeedPost[] = [
  {
    id: "soft-glam",
    label: "Soft glam, always",
    image: {
      base: "feed-studio",
      widths: [400, 640],
      width: 640,
      height: 800,
      alt: "Soft glam client look shared on Nailara Beauty's Instagram.",
    },
    url: "https://www.instagram.com/nailara_beauty/",
  },
  {
    id: "miami-glow",
    label: "Golden hour glow",
    image: {
      base: "feed-miami",
      widths: [400, 640],
      width: 640,
      height: 800,
      alt: "Glowing makeup look with a yellow dress on Nailara Beauty's Instagram.",
    },
    url: "https://www.instagram.com/nailara_beauty/",
  },
  {
    id: "finishing-touches",
    label: "The finishing touches",
    image: {
      base: "feed-products",
      widths: [400, 640],
      width: 640,
      height: 800,
      alt: "Luxury makeup products used by Nailara Beauty.",
    },
    url: "https://www.instagram.com/nailara_beauty/",
  },
];
