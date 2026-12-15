import type { Metadata } from "next";
import Link from "next/link";
import { toolsList } from "@/config/tools";

export const metadata: Metadata = { title: "Page not found" };

const COLORS = ["#FF795B", "#F6C85F", "#D7E7A9", "#9AAAF0", "#7963CF"];
const SUGGESTED = ["palette-studio", "image-to-colors", "contrast-checker", "daily-color"];

export default function NotFound() {
  const tools = toolsList.filter((t) => SUGGESTED.includes(t.slug));
  return (
    <main
      id="main"
      className="mx-auto flex min-h-[70vh] w-[calc(100%-24px)] max-w-3xl flex-col items-center justify-center py-20 text-center sm:w-[calc(100%-48px)]"
    >
      <div aria-hidden="true" className="mb-8 flex items-end gap-1.5">
        {COLORS.map((color, i) => (
          <span
            key={color}
            className="w-5 rounded-md"
            style={{
              backgroundColor: color,
              height: `${40 - Math.abs(i - 2) * 6}px`,
              transform: `rotate(${(i - 2) * 9}deg)`,
              opacity: i === 2 ? 0.35 : 1,
            }}
          />
        ))}
      </div>
      <p className="text-xs font-semibold tracking-[0.2em] text-muted">404</p>
      <h1 className="mt-3 text-5xl font-semibold leading-[1.02] tracking-[-0.065em] text-ink">
        This shade is{" "}
        <span className="bg-linear-to-r from-[#FF795B] via-[#9AAAF0] to-[#7963CF] bg-clip-text text-transparent">
          missing.
        </span>
      </h1>
      <p className="mt-5 max-w-md text-sm leading-[1.8] text-muted sm:text-base">
        The page you’re looking for doesn’t exist or has moved. Try one of
        these instead.
      </p>
      <ul className="mt-9 grid w-full gap-2 sm:grid-cols-2">
        {tools.map((tool) => (
          <li key={tool.slug}>
            <Link
              href={`/tools/${tool.slug}`}
              className="flex h-full flex-col rounded-2xl border border-line bg-surface p-4 text-left transition hover:-translate-y-0.5 hover:border-ink/30 motion-reduce:transform-none"
            >
              <span className="font-semibold text-ink">{tool.name}</span>
              <span className="mt-1 text-xs text-muted">{tool.description}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-ink px-6 py-3.5 font-medium text-page transition hover:-translate-y-0.5 motion-reduce:transform-none"
      >
        Back to home
      </Link>
    </main>
  );
}
