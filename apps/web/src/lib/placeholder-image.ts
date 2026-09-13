// Colorful gradient placeholder "photos" for products without a real
// uploaded image yet — deterministic per product slug so the same item
// always gets the same look, self-contained (no network request).

const PALETTES: [string, string][] = [
  ["#fb7185", "#a855f7"], // coral -> violet
  ["#fbbf24", "#fb7185"], // gold -> coral
  ["#a855f7", "#fb7185"], // violet -> coral
  ["#6366f1", "#a855f7"], // indigo -> violet
  ["#fb7185", "#fbbf24"], // coral -> gold
];

function hashString(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function placeholderImage(seed: string, variant = 0) {
  const key = `${seed}-${variant}`;
  const [c1, c2] = PALETTES[hashString(key) % PALETTES.length];
  const angle = 100 + (hashString(key) % 6) * 15;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="600" viewBox="0 0 480 600">
    <defs>
      <linearGradient id="g" gradientTransform="rotate(${angle})">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="480" height="600" fill="url(#g)"/>
    <circle cx="340" cy="150" r="160" fill="#ffffff" fill-opacity="0.10"/>
    <circle cx="120" cy="480" r="200" fill="#ffffff" fill-opacity="0.08"/>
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
