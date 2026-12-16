export const initialPalette = [
  "#d9f279",
  "#a9c4f5",
  "#b8a0db",
  "#f5a88f",
  "#f3d681",
];
export function rgb(hex: string): number[] {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}
export function hex(values: number[]) {
  return (
    "#" +
    values
      .map((v) =>
        Math.max(0, Math.min(255, Math.round(v)))
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}
export function normalize(value: string) {
  const v = value.trim();
  if (/^#?[0-9a-f]{6}$/i.test(v)) return "#" + v.replace("#", "").toLowerCase();
  if (/^#?[0-9a-f]{3}$/i.test(v))
    return (
      "#" +
      v
        .replace("#", "")
        .split("")
        .map((x) => x + x)
        .join("")
        .toLowerCase()
    );
  return null;
}
export function hsl(color: string): number[] {
  const [r, g, b] = rgb(color).map((v) => v / 255),
    max = Math.max(r, g, b),
    min = Math.min(r, g, b),
    d = max - min,
    l = (max + min) / 2;
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
  }
  return [
    (h * 60 + 360) % 360,
    d === 0 ? 0 : (d / (1 - Math.abs(2 * l - 1))) * 100,
    l * 100,
  ];
}
export function fromHsl(h: number, s: number, l: number) {
  s /= 100;
  l /= 100;
  const a = s * Math.min(l, 1 - l);
  return hex(
    [0, 8, 4].map((n) => {
      const k = (n + h / 30) % 12;
      return 255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)));
    }),
  );
}
export function luminance(color: string) {
  const v = rgb(color)
    .map((x) => x / 255)
    .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
}
export function contrast(a: string, b: string) {
  const x = luminance(a),
    y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
export function ink(c: string) {
  return contrast(c, "#ffffff") > contrast(c, "#000000")
    ? "#ffffff"
    : "#000000";
}
export function mix(a: string, b: string, t: number) {
  return hex(rgb(a).map((v, i) => v * (1 - t) + rgb(b)[i] * t));
}
export function accessible(fg: string, bg: string, target = 4.5) {
  if (contrast(fg, bg) >= target) return fg;
  const end = ink(bg);
  for (let i = 1; i <= 100; i++) {
    const c = mix(fg, end, i / 100);
    if (contrast(c, bg) >= target) return c;
  }
  return end;
}
export function harmony(c: string, mode: string) {
  const [h, s, l] = hsl(c);
  const offsets =
    mode === "Complementary"
      ? [0, 15, 180, 195, 210]
      : mode === "Triadic"
        ? [0, 120, 240, 135, 255]
        : [0, 25, 50, 335, 310];
  return offsets.map((o, i) =>
    fromHsl(
      (h + o) % 360,
      s,
      Math.max(20, Math.min(85, l + ((i % 3) - 1) * 12)),
    ),
  );
}
export function paletteCSS(p: string[]) {
  return (
    ":root {\n" +
    p.map((c, i) => `  --color-${i + 1}: ${c};`).join("\n") +
    "\n}"
  );
}

/* ---------- OKLCH (perceptual) color space ---------- */
const toLinear = (x: number) =>
  x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
const toGamma = (x: number) =>
  x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055;

/** HEX to OKLCH: lightness 0–1, chroma ~0–0.37, hue 0–360. */
export function oklch(color: string): [number, number, number] {
  const [r, g, b] = rgb(color).map((v) => toLinear(v / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const C = Math.hypot(A, B);
  const H = C < 1e-4 ? 0 : (Math.atan2(B, A) * 180) / Math.PI;
  return [L, C, (H + 360) % 360];
}

function oklchToLinear(L: number, C: number, H: number) {
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

/** OKLCH to HEX, lowering chroma (keeping lightness and hue) to fit sRGB. */
export function fromOklch(L: number, C: number, H: number) {
  const inGamut = (c: number) =>
    oklchToLinear(L, c, H).every((v) => v >= -1e-4 && v <= 1 + 1e-4);
  let chroma = C;
  if (!inGamut(chroma)) {
    let lo = 0;
    let hi = chroma;
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2;
      if (inGamut(mid)) lo = mid;
      else hi = mid;
    }
    chroma = lo;
  }
  return hex(
    oklchToLinear(L, chroma, H).map(
      (v) => toGamma(Math.max(0, Math.min(1, v))) * 255,
    ),
  );
}

export function oklchCSS(color: string) {
  const [L, C, H] = oklch(color);
  return `oklch(${(L * 100).toFixed(1)}% ${C.toFixed(3)} ${H.toFixed(1)})`;
}

/* ---------- Shade scales (50–950) ---------- */
export const SCALE_STEPS = [
  50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950,
] as const;
const SCALE_LIGHTNESS = [
  0.975, 0.94, 0.885, 0.81, 0.715, 0.635, 0.555, 0.48, 0.405, 0.345, 0.255,
];
const SCALE_CHROMA = [0.12, 0.26, 0.48, 0.74, 0.92, 1, 1, 0.92, 0.8, 0.66, 0.5];

export type Shade = { step: number; color: string; isBase: boolean };

/**
 * Builds an 11-step scale with even perceived lightness. The base color is
 * kept exactly at the step whose lightness is closest, and its neighbours
 * shift smoothly so the ramp stays even around it.
 */
export function shadeScale(base: string): Shade[] {
  const [L, C, H] = oklch(base);
  let anchor = 0;
  SCALE_LIGHTNESS.forEach((t, i) => {
    if (Math.abs(t - L) < Math.abs(SCALE_LIGHTNESS[anchor] - L)) anchor = i;
  });
  const offset = L - SCALE_LIGHTNESS[anchor];
  const peak = C / SCALE_CHROMA[anchor];
  return SCALE_STEPS.map((step, i) => {
    if (i === anchor) return { step, color: base, isBase: true };
    const weight = Math.max(0, 1 - Math.abs(i - anchor) / 4);
    const lightness = Math.min(
      0.99,
      Math.max(0.12, SCALE_LIGHTNESS[i] + offset * weight),
    );
    return {
      step,
      color: fromOklch(lightness, peak * SCALE_CHROMA[i], H),
      isBase: false,
    };
  });
}
