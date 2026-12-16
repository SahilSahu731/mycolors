"use client";
import ShadeScale from "../shade-scale";
import { ToolPage, ToolHeading, BaseControl, Note } from "../shared/page-parts";
import { useToolPalette } from "@/hooks/use-tool-palette";

export default function ShadeScalePage() {
  const { palette, base, setBase, setPalette } = useToolPalette();
  return (
    <ToolPage>
      <ToolHeading
        title="One color."
        accent="Eleven shades."
        description="Turn a brand color into a complete 50–950 scale with even steps, contrast scores and code you can paste into Tailwind or CSS."
      />
      <div className="grid items-start gap-5 lg:grid-cols-[300px_1fr]">
        <aside className="grid gap-6 lg:sticky lg:top-24">
          <BaseControl base={base} onChange={setBase} label="Your brand color" />
          <div>
            <p className="mb-2 text-[10px] text-muted">From your palette</p>
            <div className="flex gap-2">
              {palette.map((color, i) => (
                <button
                  key={`${color}-${i}`}
                  type="button"
                  onClick={() => setBase(color)}
                  aria-label={`Use ${color}`}
                  aria-pressed={color === base}
                  className="size-9 rounded-full ring-offset-2 ring-offset-page transition-transform hover:-translate-y-0.5 aria-pressed:ring-2 aria-pressed:ring-ink"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
          <Note number="HOW IT WORKS" title="Even steps, by eye.">
            <p>
              Shades are spaced in OKLCH, a color space built around how people
              see lightness, so 400 → 500 feels like the same jump as 700 →
              800. Your exact color stays in the scale at the closest step.
            </p>
          </Note>
        </aside>
        <ShadeScale base={base} onUseAsPalette={setPalette} />
      </div>
    </ToolPage>
  );
}
