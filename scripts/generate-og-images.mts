/**
 * Generates link-preview (Open Graph) images and favicons.
 *
 *   npm run og:generate
 *
 * Output (commit these files):
 *   public/og/kulguru-logo.png         – square logo used when sharing site pages
 *   public/og/services/<slug>.jpg      – 1200×630 preview for every service page
 *   public/icons/icon-192.png, -512    – PWA / manifest icons
 *   src/app/icon.svg, apple-icon.png, favicon.ico
 *
 * WhatsApp ignores preview images larger than ~300 KB, so every service
 * image is checked against that limit.
 *
 * Re-run after adding a service or changing a service's name, price or photo.
 */
import { mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { SERVICES } from "../src/data/services.ts";
import { CATEGORIES } from "../src/data/categories.ts";

const require = createRequire(import.meta.url);
const sharp = require("sharp");

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = path.join(ROOT, "public");
const APP = path.join(ROOT, "src", "app");
const MAX_BYTES = 300 * 1024;

const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Segoe UI', Arial, sans-serif";
const DEVANAGARI = "'Nirmala UI', 'Noto Sans Devanagari', 'Mangal', sans-serif";

/* ------------------------------------------------------------------ */
/* Brand emblem (same artwork as KulguruEmblem in SacredMotifs.tsx)    */
/* ------------------------------------------------------------------ */

const EMBLEM_INNER = `
  <defs>
    <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#E9C27A"/><stop offset="0.5" stop-color="#B88A3B"/><stop offset="1" stop-color="#8A5A1E"/>
    </linearGradient>
    <linearGradient id="flame" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F6B24A"/><stop offset="1" stop-color="#C2621B"/>
    </linearGradient>
  </defs>
  <circle cx="32" cy="32" r="30.5" fill="#FFFDF8" stroke="url(#ring)" stroke-width="2.5"/>
  <circle cx="32" cy="32" r="25.5" stroke="#B88A3B" stroke-width="0.9" stroke-dasharray="1.6 2.2" fill="none"/>
  <path d="M32 11 C28.5 17 26.5 20.5 26.5 24.5 C26.5 28 29 30.5 32 30.5 C35 30.5 37.5 28 37.5 24.5 C37.5 20.5 35.5 17 32 11 Z" fill="url(#flame)"/>
  <path d="M32 18.5 C30.4 21.4 29.6 23 29.6 25 C29.6 26.6 30.7 27.8 32 27.8 C33.3 27.8 34.4 26.6 34.4 25 C34.4 23 33.6 21.4 32 18.5 Z" fill="#FBE39E"/>
  <path d="M32 50 C27 46 26 40 32 33 C38 40 37 46 32 50 Z" fill="#702D2D"/>
  <path d="M31 50 C24 49.5 19.5 45 18.5 38.5 C24.5 39.5 29 43.5 31 50 Z" fill="#8E3B2B"/>
  <path d="M33 50 C40 49.5 44.5 45 45.5 38.5 C39.5 39.5 35 43.5 33 50 Z" fill="#8E3B2B"/>
  <path d="M30 50.5 C23 51.5 16.5 49 13 44 C19.5 43 26 45.5 30 50.5 Z" fill="#C87926"/>
  <path d="M34 50.5 C41 51.5 47.5 49 51 44 C44.5 43 38 45.5 34 50.5 Z" fill="#C87926"/>
  <path d="M20 52.5 H44" stroke="#B88A3B" stroke-width="1.4" stroke-linecap="round"/>`;

const emblemSvg = (size: number) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64" fill="none">${EMBLEM_INNER}</svg>`;

/** Emblem placed inside a larger SVG at (x, y) with the given size. */
const emblemAt = (x: number, y: number, size: number) =>
  `<g transform="translate(${x} ${y}) scale(${size / 64})">${EMBLEM_INNER}</g>`;

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Greedy word wrap using an average glyph-width estimate. */
function wrap(text: string, fontSize: number, maxWidth: number): string[] {
  const maxChars = Math.floor(maxWidth / (fontSize * 0.56));
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

const formatPrice = (price: number | null) =>
  price ? `₹${price.toLocaleString("en-IN")}` : "Price on WhatsApp";

async function writePng(file: string, svg: string, size?: number) {
  await mkdir(path.dirname(file), { recursive: true });
  let img = sharp(Buffer.from(svg), { density: 300 });
  if (size) img = img.resize(size, size);
  await img.png({ compressionLevel: 9 }).toFile(file);
}

/** Minimal ICO writer: embeds PNG images (supported by all modern browsers). */
function buildIco(pngs: { size: number; data: Buffer }[]): Buffer {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  const entries: Buffer[] = [];
  let offset = 6 + 16 * pngs.length;
  for (const { size, data } of pngs) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.data)]);
}

/* ------------------------------------------------------------------ */
/* 1. Favicons & app icons                                             */
/* ------------------------------------------------------------------ */

async function generateIcons() {
  await writeFile(path.join(APP, "icon.svg"), emblemSvg(64) + "\n");

  // Apple touch icon: emblem on a cream tile (iOS adds its own rounding)
  const tile = (size: number) => `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
      <rect width="${size}" height="${size}" fill="#FBF6EC"/>
      ${emblemAt(size * 0.08, size * 0.08, size * 0.84)}
    </svg>`;
  await writePng(path.join(APP, "apple-icon.png"), tile(180), 180);
  await writePng(path.join(PUBLIC, "icons", "icon-192.png"), tile(192), 192);
  await writePng(path.join(PUBLIC, "icons", "icon-512.png"), tile(512), 512);

  const icoPngs = await Promise.all(
    [16, 32, 48].map(async (size) => ({
      size,
      data: await sharp(Buffer.from(emblemSvg(256)), { density: 300 })
        .resize(size, size)
        .png()
        .toBuffer(),
    }))
  );
  await writeFile(path.join(APP, "favicon.ico"), buildIco(icoPngs));
  console.log("✓ favicon.ico, icon.svg, apple-icon.png, icons/icon-192|512.png");
}

/* ------------------------------------------------------------------ */
/* 2. Square logo for sharing site pages                               */
/* ------------------------------------------------------------------ */

async function generateLogo() {
  const S = 600;
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}">
    <defs>
      <radialGradient id="bg" cx="0.5" cy="0.38" r="0.75">
        <stop offset="0" stop-color="#FFF8EA"/><stop offset="1" stop-color="#F3E2C2"/>
      </radialGradient>
    </defs>
    <rect width="${S}" height="${S}" fill="url(#bg)"/>
    <rect x="16" y="16" width="${S - 32}" height="${S - 32}" rx="28" fill="none" stroke="#B88A3B" stroke-width="2" stroke-opacity="0.7"/>
    ${emblemAt(170, 70, 260)}
    <text x="${S / 2}" y="432" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="76" letter-spacing="6" fill="#702D2D">KULGURU</text>
    <text x="${S / 2}" y="480" text-anchor="middle" font-family="${SERIF}" font-size="30" fill="#9A5414">Havan &amp; Puja Services</text>
    <text x="${S / 2}" y="530" text-anchor="middle" font-family="${DEVANAGARI}" font-weight="700" font-size="26" fill="#B88A3B">हवन एवं पूजा सेवाएँ</text>
  </svg>`;
  const file = path.join(PUBLIC, "og", "kulguru-logo.png");
  await writePng(file, svg, S);
  console.log(`✓ og/kulguru-logo.png (${Math.round((await stat(file)).size / 1024)} KB)`);
}

/* ------------------------------------------------------------------ */
/* 3. One 1200×630 preview per service                                 */
/* ------------------------------------------------------------------ */

const W = 1200;
const H = 630;

function serviceOverlay(service: (typeof SERVICES)[number]): string {
  const category = CATEGORIES.find((c) => c.id === service.category);
  let nameSize = 62;
  let lines = wrap(service.nameEn, nameSize, 660);
  if (lines.length > 2) {
    nameSize = 50;
    lines = wrap(service.nameEn, nameSize, 660);
  }
  const nameTop = 268;
  const nameLines = lines
    .slice(0, 3)
    .map(
      (l, i) =>
        `<text x="64" y="${nameTop + i * nameSize * 1.12}" font-family="${SERIF}" font-weight="700" font-size="${nameSize}" fill="#FFF6E2">${esc(l)}</text>`
    )
    .join("");
  const afterName = nameTop + (lines.length - 1) * nameSize * 1.12;
  const hindiY = afterName + 54;
  const priceY = hindiY + 42;
  const price = formatPrice(service.price);
  const priceIsText = service.price === null;
  const categoryLabel = category ? category.nameEn : "";
  const pillW = 64 + categoryLabel.length * 13.5;

  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs>
      <linearGradient id="shadeX" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#2A0E0A" stop-opacity="0.94"/>
        <stop offset="0.5" stop-color="#3E1710" stop-opacity="0.78"/>
        <stop offset="0.78" stop-color="#3E1710" stop-opacity="0.18"/>
        <stop offset="1" stop-color="#3E1710" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="shadeY" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0.6" stop-color="#2A0E0A" stop-opacity="0"/>
        <stop offset="1" stop-color="#2A0E0A" stop-opacity="0.55"/>
      </linearGradient>
      <linearGradient id="btn" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#E0953A"/><stop offset="1" stop-color="#A9601A"/>
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#shadeX)"/>
    <rect width="${W}" height="${H}" fill="url(#shadeY)"/>
    <rect x="18" y="18" width="${W - 36}" height="${H - 36}" rx="22" fill="none" stroke="#E9C27A" stroke-opacity="0.75" stroke-width="2.5"/>

    ${emblemAt(60, 52, 76)}
    <text x="150" y="92" font-family="${SERIF}" font-weight="700" font-size="38" letter-spacing="4" fill="#FFF6E2">KULGURU</text>
    <text x="151" y="122" font-family="${SERIF}" font-size="20" fill="#F2C97D">Havan &amp; Puja Services</text>

    <rect x="64" y="166" width="${pillW}" height="44" rx="22" fill="#2A0E0A" fill-opacity="0.55" stroke="#E9C27A" stroke-opacity="0.8" stroke-width="1.5"/>
    <text x="86" y="197" font-family="${DEVANAGARI}" font-weight="700" font-size="24" fill="#F2C46D">ॐ</text>
    <text x="118" y="196" font-family="${SANS}" font-weight="600" font-size="21" fill="#FFF3DC">${esc(categoryLabel)}</text>

    ${nameLines}
    <text x="66" y="${hindiY}" font-family="${DEVANAGARI}" font-weight="700" font-size="32" fill="#F2C97D">${esc(service.nameHi)}</text>

    <rect x="64" y="${priceY}" width="${priceIsText ? 330 : 250}" height="62" rx="31" fill="url(#btn)"/>
    <text x="${64 + (priceIsText ? 165 : 125)}" y="${priceY + 41}" text-anchor="middle" font-family="${SANS}" font-weight="700" font-size="${priceIsText ? 26 : 32}" fill="#FFFFFF">${esc(price)}</text>

    <text x="${W - 60}" y="${H - 52}" text-anchor="end" font-family="${SANS}" font-weight="600" font-size="22" fill="#FFF6E2" fill-opacity="0.9">www.kulguru.org</text>
  </svg>`;
}

async function generateServiceImages() {
  const outDir = path.join(PUBLIC, "og", "services");
  await mkdir(outDir, { recursive: true });
  let largest = 0;

  for (const service of SERVICES) {
    const photo = path.join(PUBLIC, service.image.replace(/^\//, ""));
    const file = path.join(outDir, `${service.slug}.jpg`);
    await sharp(photo)
      .resize(W, H, { fit: "cover", position: "centre" })
      .composite([{ input: Buffer.from(serviceOverlay(service)), top: 0, left: 0 }])
      .jpeg({ quality: 78, mozjpeg: true, chromaSubsampling: "4:2:0" })
      .toFile(file);

    const size = (await stat(file)).size;
    largest = Math.max(largest, size);
    if (size > MAX_BYTES) {
      throw new Error(`${service.slug}.jpg is ${Math.round(size / 1024)} KB – over WhatsApp's ~300 KB limit`);
    }
  }
  console.log(`✓ og/services/*.jpg × ${SERVICES.length} (largest ${Math.round(largest / 1024)} KB)`);
}

await generateIcons();
await generateLogo();
await generateServiceImages();
