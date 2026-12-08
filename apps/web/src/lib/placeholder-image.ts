// Editorial "no photo yet" placeholders for products without a real
// uploaded image — deterministic per product slug so the same item always
// gets the same look, self-contained (no network request). A soft monochrome
// studio-backdrop vignette behind a single refined garment mark, so an
// unphotographed item reads as a deliberate lookbook placeholder rather than
// a broken image or a garish AI-gradient swatch.

const TONES: { bg: string; bgDeep: string; mark: string }[] = [
  { bg: "#f1ece3", bgDeep: "#e4dbcb", mark: "#8a7a62" }, // sand
  { bg: "#eceae5", bgDeep: "#dcd8cf", mark: "#726f66" }, // stone
  { bg: "#f0e4db", bgDeep: "#e2cfbf", mark: "#8c6b54" }, // clay
  { bg: "#e7ebe3", bgDeep: "#d3dbcb", mark: "#5f6f58" }, // sage
  { bg: "#efe3e6", bgDeep: "#e0c9ce", mark: "#8a5f68" }, // dusty rose
];

function hashString(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function placeholderImage(seed: string, variant = 0) {
  const key = `${seed}-${variant}`;
  const { bg, bgDeep, mark } = TONES[hashString(key) % TONES.length];
  const gradId = `g${hashString(key)}`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="600" viewBox="0 0 480 600">
    <defs>
      <radialGradient id="${gradId}" cx="50%" cy="38%" r="75%">
        <stop offset="0%" stop-color="${bg}"/>
        <stop offset="100%" stop-color="${bgDeep}"/>
      </radialGradient>
    </defs>
    <rect width="480" height="600" fill="url(#${gradId})"/>
    <g fill="none" stroke="${mark}" stroke-width="2.25" stroke-linejoin="round" stroke-linecap="round" opacity="0.6">
      <path d="M240 232 q0 -13 13 -13" />
      <path d="M204 262 L240 228 L276 262" />
      <line x1="194" y1="262" x2="286" y2="262" />
      <path d="M240 262
        C 225 262 206 268 200 282
        C 196 296 210 320 214 340
        C 206 370 190 396 176 420
        Q 240 436 304 420
        C 290 396 274 370 266 340
        C 270 320 284 296 280 282
        C 274 268 255 262 240 262 Z" />
    </g>
  </svg>`;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function placeholderImages(seed: string, count = 3) {
  return Array.from({ length: count }, (_, i) => placeholderImage(seed, i));
}

/** Real uploaded images if present, otherwise deterministic dummy photos. */
export function getDisplayImages(
  product: { slug: string; images: string[] },
  count = 3
) {
  return product.images.length > 0
    ? product.images
    : placeholderImages(product.slug, count);
}
