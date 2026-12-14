import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const source = path.join(root, "media-source");
const out = path.join(root, "public", "images", "optimized");
fs.mkdirSync(out, { recursive: true });

const quality = 84;

async function render({ input, name, width, height, widths, position = "centre", quality: q = quality }) {
  const inputPath = path.join(source, input);
  if (!fs.existsSync(inputPath)) {
    console.warn(`Missing source: ${input}`);
    return;
  }

  for (const w of widths) {
    const h = Math.round((w * height) / width);
    const file = path.join(out, `${name}-${w}.webp`);
    await sharp(inputPath)
      .rotate()
      .resize(w, h, { fit: "cover", position })
      .webp({ quality: q, effort: 5 })
      .toFile(file);
    const stats = fs.statSync(file);
    console.log(`${path.basename(file)} — ${w}x${h} — ${(stats.size / 1024).toFixed(0)} KB`);
  }
}

const images = [
  {
    input: "instagram/editorial-liner-hi.jpg",
    name: "hero",
    width: 4,
    height: 5,
    widths: [720, 1080, 1440],
    position: "centre",
    quality: 86,
  },
  {
    input: "instagram/waves-glam-hi.jpg",
    name: "about",
    width: 3,
    height: 4,
    widths: [640, 900, 1200],
    position: "top",
    quality: 86,
  },
  {
    input: "instagram/latin-beauty-carousel-2.jpg",
    name: "work-auburn",
    width: 4,
    height: 5,
    widths: [640, 1000],
  },
  {
    input: "instagram/bronzed-glow-carousel-2.jpg",
    name: "work-sculpted",
    width: 3,
    height: 4,
    widths: [640, 1000],
  },
  {
    input: "instagram/waves-glam-hi.jpg",
    name: "work-waves",
    width: 3,
    height: 4,
    widths: [640, 900],
    position: "top",
  },
  {
    input: "instagram/editorial-liner-hi.jpg",
    name: "work-editorial",
    width: 1,
    height: 1,
    widths: [640, 1000],
    position: "centre",
  },
  {
    input: "instagram/04-studio-glam.jpg",
    name: "feed-studio",
    width: 4,
    height: 5,
    widths: [400, 640],
  },
  {
    input: "instagram/06-miami-glow.jpg",
    name: "feed-miami",
    width: 4,
    height: 5,
    widths: [400, 640],
  },
  {
    input: "instagram/05-soft-glam.jpg",
    name: "feed-products",
    width: 4,
    height: 5,
    widths: [400, 640],
  },
];

for (const image of images) {
  await render(image);
}

// Profile portrait — source is only 150px, so keep it native.
await sharp(path.join(source, "profile/nataly.jpg"))
  .resize(150, 150, { fit: "cover" })
  .webp({ quality: 88 })
  .toFile(path.join(out, "nataly-150.webp"));
console.log("nataly-150.webp — 150x150");

// Social sharing card.
const ogPhoto = await sharp(path.join(source, "instagram/editorial-liner-hi.jpg"))
  .resize(620, 630, { fit: "cover", position: "centre" })
  .modulate({ saturation: 0.9, brightness: 1.01 })
  .toBuffer();

const ogSvg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#F9F5EE"/>
  <rect x="0" y="0" width="14" height="630" fill="#B08A5B"/>
  <g font-family="Georgia, 'Times New Roman', serif" fill="#1E1A17">
    <text x="72" y="104" font-size="18" letter-spacing="8" font-family="Arial, Helvetica, sans-serif" fill="#7C6E61">NAILARA BEAUTY</text>
    <text x="72" y="250" font-size="78" letter-spacing="-2">Beauty,</text>
    <text x="72" y="332" font-size="78" letter-spacing="-2">made</text>
    <text x="72" y="414" font-size="78" letter-spacing="-2" font-style="italic" fill="#B67C6E">personal.</text>
  </g>
  <line x1="72" y1="464" x2="120" y2="464" stroke="#B08A5B" stroke-width="1"/>
  <g font-family="Arial, Helvetica, sans-serif" fill="#3B332C">
    <text x="72" y="506" font-size="17" letter-spacing="5">HAIR + MAKEUP</text>
    <text x="72" y="540" font-size="15" letter-spacing="3" fill="#7C6E61">PEMBROKE PINES, FLORIDA</text>
    <text x="72" y="588" font-size="12" letter-spacing="1.6" fill="#7C6E61">YAOCFOIC.GITHUB.IO/NAILARA-BEAUTY</text>
  </g>
</svg>`;

await sharp({
  create: { width: 1200, height: 630, channels: 3, background: "#F9F5EE" },
})
  .composite([
    { input: ogPhoto, left: 580, top: 0 },
    { input: Buffer.from(ogSvg), left: 0, top: 0 },
  ])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(path.join(root, "public", "og-image.jpg"));
console.log("og-image.jpg — 1200x630");

// App icons from the brand SVG.
const iconSvg = `
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" rx="112" fill="#241C17"/>
  <path d="M166 352V160L346 352V160" fill="none" stroke="#F3E7D4" stroke-width="14" stroke-linecap="square" stroke-linejoin="miter"/>
  <circle cx="374" cy="142" r="14" fill="#B08A5B"/>
</svg>`;

await sharp(Buffer.from(iconSvg))
  .resize(512, 512)
  .png()
  .toFile(path.join(root, "public", "icon-512.png"));
await sharp(Buffer.from(iconSvg))
  .resize(192, 192)
  .png()
  .toFile(path.join(root, "public", "icon-192.png"));
await sharp(Buffer.from(iconSvg))
  .resize(180, 180)
  .png()
  .toFile(path.join(root, "public", "apple-touch-icon.png"));
fs.writeFileSync(path.join(root, "public", "favicon.svg"), iconSvg.trim());

console.log("Icons and favicon generated.");
