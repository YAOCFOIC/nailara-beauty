export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const baseUrl = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export function srcSet(base: string, widths: number[]) {
  return widths
    .map((width) => `${baseUrl}images/optimized/${base}-${width}.webp ${width}w`)
    .join(", ");
}

export function imageSrc(base: string, widths: number[]) {
  const width = widths[widths.length - 1] ?? widths[0];
  return `${baseUrl}images/optimized/${base}-${width}.webp`;
}
