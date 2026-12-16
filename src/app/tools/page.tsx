import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { ToolHeading } from "@/components/tools/shared/page-parts";
import { toolsList } from "@/config/tools";

export const metadata: Metadata = {
  title: "All tools",
  description:
    "Every myColors tool in one place: palettes, shade scales, themes, gradients, contrast checks, vision simulation and color games.",
};

const GROUPS = [
  { name: "Create", blurb: "Build palettes, scales, themes and gradients." },
  { name: "Discover", blurb: "Find colors and learn how they work together." },
  { name: "Improve", blurb: "Make sure your colors are readable for everyone." },
  { name: "Play", blurb: "Train your eye for color." },
];

export default function ToolsIndex() {
  return (
    <main
      id="main"
      className="mx-auto w-[calc(100%-24px)] max-w-[1600px] pb-16 pt-10 sm:w-[calc(100%-48px)] lg:w-[calc(100%-80px)]"
    >
      <ToolHeading
        title="Every tool,"
        accent="one place."
        description={`${toolsList.length} free tools that run entirely in your browser. No sign-up, no uploads.`}
      />
      <div className="grid gap-12">
        {GROUPS.map((group) => (
          <section key={group.name} aria-labelledby={`group-${group.name}`}>
            <h2 id={`group-${group.name}`} className="text-2xl font-semibold tracking-[-0.04em]">
              {group.name}
            </h2>
            <p className="mb-4 mt-1 text-sm text-muted">{group.blurb}</p>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {toolsList
                .filter((t) => t.category === group.name)
                .map((tool) => (
                  <li key={tool.slug}>
                    <Link
                      href={`/tools/${tool.slug}`}
                      className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:border-ink/30 motion-reduce:transform-none"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-soft text-ink transition-colors group-hover:bg-ink group-hover:text-page">
                        <Icon name={tool.icon} size={20} />
                      </span>
                      <span className="min-w-0">
                        <span className="flex items-center gap-2 font-semibold">
                          {tool.name}
                          {tool.tag && (
                            <span className="rounded-full bg-soft px-2 py-0.5 text-[10px] font-semibold text-muted">
                              {tool.tag}
                            </span>
                          )}
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-muted">
                          {tool.description}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
