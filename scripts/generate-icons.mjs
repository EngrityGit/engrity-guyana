// Generates all brand assets (logos, favicons, app icons, OG image) from the supplied Engrity SVG + PNG.
// Run: npm run generate:icons
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const svg = fs.readFileSync(path.join(root, "scripts/engrity-original.svg"), "utf8");
const elements = svg.match(/<(path|circle)[\s\S]*?\/>/g);
const mark = elements.slice(0, 3).join("\n");
const word = elements.slice(3).join("\n");

const out = (p) => path.join(root, p);
fs.mkdirSync(out("public/brand"), { recursive: true });

// 1. Full stacked logo (cropped to artwork)
const stacked = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="95 40 830 945" role="img" aria-label="Engrity">${mark}${word}</svg>`;
fs.writeFileSync(out("public/brand/engrity-logo.svg"), stacked);

// 2. Mark only (the "G" arrow + wings)
const markSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="190 8 680 680" role="img" aria-label="Engrity mark">${mark}</svg>`;
fs.writeFileSync(out("public/brand/engrity-mark.svg"), markSvg);

// 3. Horizontal lockup built from the original artwork paths
const s = 0.55;
const markW = 642 * s;
const markH = 590 * s;
const wordTop = (markH - 251) / 2;
const lockupInner = `<g transform="translate(${-209 * s} ${-53 * s}) scale(${s})">${mark}</g><g transform="translate(${markW + 56 - 109} ${wordTop - 723})">${word}</g>`;
const lockup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.round(markW + 56 + 804)} ${Math.round(markH)}" role="img" aria-label="Engrity">
<g transform="translate(${-209 * s} ${-53 * s}) scale(${s})">${mark}</g>
<g transform="translate(${markW + 56 - 109} ${wordTop - 723})">${word}</g></svg>`;
fs.writeFileSync(out("public/brand/engrity-logo-horizontal.svg"), lockup);

// 4. Optimised PNG of the supplied raster logo
await sharp(out("scripts/engrity-original.png")).resize(800, 800, { fit: "inside" }).png({ compressionLevel: 9, palette: true }).toFile(out("public/brand/engrity-logo.png"));

// 5. Favicons / app icons from the mark
const markBuf = Buffer.from(markSvg);
async function squareIcon(size, { bg = { r: 255, g: 255, b: 255, alpha: 1 }, pad = 0.1 } = {}) {
  const inner = Math.round(size * (1 - pad * 2));
  const m = await sharp(markBuf, { density: 384 }).resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: m, gravity: "center" }]).png({ compressionLevel: 9 }).toBuffer();
}
const transparent = { r: 0, g: 0, b: 0, alpha: 0 };
fs.writeFileSync(out("src/app/icon.png"), await squareIcon(512, { bg: transparent, pad: 0.04 }));
fs.writeFileSync(out("src/app/apple-icon.png"), await squareIcon(180, { pad: 0.14 }));
fs.writeFileSync(out("public/icon-192.png"), await squareIcon(192, { pad: 0.1 }));
fs.writeFileSync(out("public/icon-512.png"), await squareIcon(512, { pad: 0.1 }));
fs.writeFileSync(out("public/icon-maskable-512.png"), await squareIcon(512, { pad: 0.22 }));

// favicon.ico (16, 32, 48) — PNG-embedded ICO
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((n) => squareIcon(n, { bg: transparent, pad: 0.03 })));
const header = Buffer.alloc(6); header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = pngs.map((buf, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(sizes[i], 0); e.writeUInt8(sizes[i], 1); e.writeUInt8(0, 2); e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
  offset += buf.length; return e;
});
fs.writeFileSync(out("src/app/favicon.ico"), Buffer.concat([header, ...entries, ...pngs]));

// 6. Open Graph / Twitter image (1200x630)
const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#ffffff"/>
<rect x="0" y="0" width="1200" height="630" fill="#ecf0f8" opacity=".55"/>
<circle cx="1010" cy="120" r="260" fill="#cee7ff" opacity=".7"/>
<g transform="translate(70 70) scale(.36)">${lockupInner}</g>
<text x="70" y="360" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="64" fill="#0071fe">Inspection, Compliance,</text>
<text x="70" y="435" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="64" fill="#0071fe">Training &amp; Staffing</text>
<text x="70" y="510" font-family="DejaVu Sans, Arial, sans-serif" font-size="30" fill="#1b1b1b">Engrity Guyana — International standards. Local expertise.</text>
</svg>`;
fs.writeFileSync(out("src/app/opengraph-image.png"), await sharp(Buffer.from(ogSvg), { density: 144 }).resize(1200, 630).png({ compressionLevel: 9 }).toBuffer());
fs.copyFileSync(out("src/app/opengraph-image.png"), out("src/app/twitter-image.png"));
console.log("Brand assets generated ✔");
