import type { Metadata } from "next";
import Link from "next/link";
import { ToolHeading } from "@/components/tools/shared/page-parts";
import { toolsList } from "@/config/tools";

export const metadata: Metadata = {
  title: "About & FAQ",
  description:
    "What myColors is, how your data is handled (it never leaves your browser), and answers to common questions.",
};

const FAQ = [
  {
    q: "Is myColors free?",
    a: "Yes. Every tool is free, with no account, no trial and no watermark on exports.",
  },
  {
    q: "Do you upload my images or palettes?",
    a: "No. Images you open in Image to Colors are read in your browser’s memory and never sent anywhere. Palettes, your library, theme choice and game scores are kept in your browser’s local storage.",
  },
  {
    q: "How do I move my saved palettes to another device?",
    a: "Open Palettes, choose “Export backup” to download a small JSON file, then use “Import” on the other device. You can also send any single palette with its share link.",
  },
  {
    q: "Can I use the colors and code commercially?",
    a: "Yes. Colors can’t be owned, and the CSS, Tailwind and JSON you export is yours to use anywhere.",
  },
  {
    q: "How do the Tailwind exports work?",
    a: "Shade Scale exports a Tailwind v4 @theme block (paste it into your main CSS file) or a Tailwind v3 object for theme.extend.colors. Either way you get classes like bg-brand-500.",
  },
  {
    q: "What does AA / AAA mean?",
    a: "They’re WCAG accessibility levels for text contrast. AA needs a ratio of at least 4.5:1 for body text (3:1 for large text); AAA needs 7:1. Contrast Checker and Shade Scale show these for you.",
  },
  {
    q: "Why are my saved palettes gone?",
    a: "Local storage is cleared if you clear site data, use a private window, or switch browsers. Export a backup from Palettes to keep a copy.",
  },
];

export default function About() {
  return (
    <main
      id="main"
      className="mx-auto w-[calc(100%-24px)] max-w-4xl pb-20 pt-10 sm:w-[calc(100%-48px)]"
    >
      <ToolHeading
        title="Color tools that"
        accent="respect you."
        description="myColors is a small, fast toolkit for anyone who works with color: designers, developers, students, makers and the simply curious."
      />

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          ["Private by design", "No accounts, no tracking of your work, and nothing you make leaves your device."],
          ["Built for real work", "Export to CSS, Tailwind, SCSS and JSON, with accessibility checks built in."],
          [`${toolsList.length} tools, free`, "From palettes and shade scales to vision simulation and daily color games."],
        ].map(([title, body]) => (
          <div key={title} className="rounded-2xl border border-line bg-surface p-5">
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-2 text-xs leading-relaxed text-muted">{body}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="faq" className="mt-14">
        <h2 id="faq" className="mb-5 text-3xl font-semibold tracking-[-0.05em]">
          Questions
        </h2>
        <div className="divide-y divide-line rounded-2xl border border-line bg-surface">
          {FAQ.map(({ q, a }) => (
            <details key={q} className="group px-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 font-medium">
                {q}
                <span aria-hidden="true" className="text-lg text-muted transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-5 text-sm leading-[1.8] text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="privacy" aria-labelledby="privacy-title" className="mt-14 scroll-mt-24">
        <h2 id="privacy-title" className="mb-3 text-3xl font-semibold tracking-[-0.05em]">
          Privacy
        </h2>
        <div className="space-y-3 text-sm leading-[1.8] text-muted">
          <p>
            myColors has no accounts and no server-side storage of anything you
            create. The site stores these items in your browser’s local
            storage, and only so the tools remember them between visits:
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>your current palette and saved palette library</li>
            <li>your light or dark theme choice</li>
            <li>game results, such as your ColorSense best and Daily Color score</li>
          </ul>
          <p>
            Clearing your browser’s site data removes all of it. Share links
            contain only the colors and name in the link itself.
          </p>
        </div>
      </section>

      <p className="mt-14 text-sm">
        Ready to play? <Link href="/tools" className="font-semibold underline underline-offset-4">Browse all tools →</Link>
      </p>
    </main>
  );
}
