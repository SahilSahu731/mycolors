"use client";
import { useState } from "react";
import Export from "./shared/export-panel";
import { contrast, oklchCSS, shadeScale, type Shade } from "@/lib/colors";

const FORMATS = [
  "Tailwind v4",
  "Tailwind v3",
  "CSS variables",
  "SCSS",
  "JSON",
] as const;
type Format = (typeof FORMATS)[number];

function slugify(value: string) {
  return (
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "brand"
  );
}

export function scaleCode(
  scale: Shade[],
  name: string,
  format: Format,
  space: "hex" | "oklch",
) {
  const value = (c: string) => (space === "oklch" ? oklchCSS(c) : c);
  const rows = (fn: (s: Shade) => string) => scale.map(fn).join("\n");
  switch (format) {
    case "Tailwind v4":
      return `@theme {\n${rows((s) => `  --color-${name}-${s.step}: ${value(s.color)};`)}\n}`;
    case "Tailwind v3":
      return `// tailwind.config.js → theme.extend.colors\n${name.includes("-") ? `"${name}"` : name}: {\n${rows((s) => `  ${s.step}: "${value(s.color)}",`)}\n},`;
    case "CSS variables":
      return `:root {\n${rows((s) => `  --${name}-${s.step}: ${value(s.color)};`)}\n}`;
    case "SCSS":
      return rows((s) => `$${name}-${s.step}: ${value(s.color)};`);
    case "JSON":
      return JSON.stringify(
        { [name]: Object.fromEntries(scale.map((s) => [s.step, value(s.color)])) },
        null,
        2,
      );
  }
}

function Badge({ ratio, on }: { ratio: number; on: "white" | "black" }) {
  const level = ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : ratio >= 3 ? "Large" : "";
  return (
    <span
      className={`flex items-center gap-1.5 text-[10px] font-semibold ${level ? "" : "opacity-45"}`}
    >
      <span
        aria-hidden="true"
        className={`size-2.5 rounded-full ring-1 ring-black/15 ${on === "white" ? "bg-white" : "bg-black"}`}
      />
      <span className="sr-only">{on} text:</span>
      {ratio.toFixed(1)}
      {level && <span className="opacity-70">{level}</span>}
    </span>
  );
}

function Swatch({ shade }: { shade: Shade }) {
  const [copied, setCopied] = useState(false);
  const onWhite = contrast(shade.color, "#ffffff");
  const onBlack = contrast(shade.color, "#000000");
  const text = onWhite >= onBlack ? "#ffffff" : "#000000";
  return (
    <li className="min-w-0">
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(shade.color);
            setCopied(true);
            setTimeout(() => setCopied(false), 1400);
          } catch {
            /* Clipboard blocked: the HEX is still visible. */
          }
        }}
        className="group flex w-full flex-row items-center justify-between gap-3 rounded-xl p-3 text-left transition-transform hover:-translate-y-0.5 motion-reduce:transform-none sm:h-44 sm:flex-col sm:items-start sm:justify-between sm:p-2.5 xl:p-3"
        style={{ backgroundColor: shade.color, color: text }}
        aria-label={`Copy ${shade.step}: ${shade.color}`}
      >
        <span className="flex items-center gap-2 text-xs font-semibold">
          {shade.step}
          {shade.isBase && (
            <span className="rounded-full border border-current px-1.5 py-px text-[9px] tracking-wider">
              BASE
            </span>
          )}
        </span>
        <span className="flex flex-col items-end gap-1 sm:items-start">
          <span className="font-mono text-[11px] font-medium uppercase sm:text-[10px] xl:text-[11px]">
            {copied ? "Copied!" : shade.color}
          </span>
          <span className="flex gap-2.5 sm:flex-col sm:gap-0.5" style={{ color: text }}>
            <Badge ratio={onWhite} on="white" />
            <Badge ratio={onBlack} on="black" />
          </span>
        </span>
      </button>
    </li>
  );
}

export default function ShadeScale({
  base,
  onUseAsPalette,
}: {
  base: string;
  onUseAsPalette: (colors: string[]) => void;
}) {
  const [name, setName] = useState("brand");
  const [format, setFormat] = useState<Format>("Tailwind v4");
  const [space, setSpace] = useState<"hex" | "oklch">("hex");
  const [used, setUsed] = useState(false);
  const scale = shadeScale(base);
  const slug = slugify(name);
  const code = scaleCode(scale, slug, format, space);
  const ext = format === "JSON" ? "json" : format === "SCSS" ? "scss" : format === "Tailwind v3" ? "js" : "css";

  const pill =
    "min-h-9 rounded-full px-4 text-xs font-semibold transition-colors aria-pressed:bg-ink aria-pressed:text-page hover:text-ink text-muted";

  return (
    <div className="flex min-w-0 flex-col gap-5">
      <section
        aria-label="Shade scale"
        className="rounded-2xl border border-line bg-surface p-3 sm:p-4"
      >
        <ol className="grid gap-1.5 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-11">
          {scale.map((shade) => (
            <Swatch key={shade.step} shade={shade} />
          ))}
        </ol>
        <p className="mt-3 px-1 text-[11px] text-muted">
          Click a shade to copy it. Numbers show text contrast on white and black
          (AA needs 4.5 for body text, 3 for large text).
        </p>
      </section>

      <section className="grid gap-4 rounded-2xl border border-line bg-surface p-5 md:grid-cols-[1fr_auto] md:items-end">
        <label className="grid gap-2 text-xs font-medium text-muted">
          Scale name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={24}
            className="min-h-11 max-w-xs rounded-lg border border-line bg-page px-3 text-sm text-ink"
          />
          <span className="text-[11px] font-normal">
            Used as <code className="font-mono text-ink">{slug}-500</code>
          </span>
        </label>
        <button
          type="button"
          onClick={() => {
            onUseAsPalette([100, 300, 500, 700, 900].map(
              (step) => scale.find((s) => s.step === step)!.color,
            ));
            setUsed(true);
            setTimeout(() => setUsed(false), 1800);
          }}
          className="min-h-11 rounded-full bg-soft px-5 text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-page"
        >
          {used ? "Saved as your palette ✓" : "Use 100–900 as my palette"}
        </button>
      </section>

      <section className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Export format"
            className="flex flex-wrap gap-1 rounded-full bg-soft p-1"
          >
            {FORMATS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={format === f}
                onClick={() => setFormat(f)}
                className={pill}
              >
                {f}
              </button>
            ))}
          </div>
          <div
            role="group"
            aria-label="Color format"
            className="flex gap-1 rounded-full bg-soft p-1"
          >
            {(["hex", "oklch"] as const).map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={space === s}
                onClick={() => setSpace(s)}
                className={`${pill} uppercase`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <Export text={code} name={`${slug}-scale.${ext}`} />
      </section>
    </div>
  );
}
