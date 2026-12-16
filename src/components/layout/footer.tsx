import Link from "next/link";
import { BrandMark } from "@/components/shared/brand-mark";
import { toolsList } from "@/config/tools";

const COLUMNS = ["Create", "Discover", "Improve", "Play"];

export function Footer() {
  return (
    <footer className="border-t border-line px-5 pb-8 pt-12 text-xs text-muted md:px-8 lg:px-[max(48px,calc((100vw-1200px)/2))]">
      <div className="grid gap-10 md:grid-cols-[1.3fr_repeat(5,1fr)]">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[23px] font-normal tracking-[-1px] text-ink [&>svg]:size-8"
          >
            <BrandMark size={29} />
            <span>
              my<span className="font-semibold">Colors</span>
            </span>
          </Link>
          <p className="mt-3 max-w-56 leading-relaxed">
            A little color goes a long way. Free tools, no account, nothing leaves your browser.
          </p>
        </div>
        {COLUMNS.map((category) => (
          <nav key={category} aria-label={`${category} tools`}>
            <h2 className="mb-3 text-[11px] font-semibold tracking-wider text-ink">
              {category.toUpperCase()}
            </h2>
            <ul className="space-y-2">
              {toolsList
                .filter((t) => t.category === category)
                .map((t) => (
                  <li key={t.slug}>
                    <Link href={`/tools/${t.slug}`} className="transition-colors hover:text-ink">
                      {t.name}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        ))}
        <nav aria-label="Site">
          <h2 className="mb-3 text-[11px] font-semibold tracking-wider text-ink">MYCOLORS</h2>
          <ul className="space-y-2 [&_a]:transition-colors [&_a:hover]:text-ink">
            <li><Link href="/tools">All tools</Link></li>
            <li><Link href="/palettes">Palettes</Link></li>
            <li><Link href="/about">About &amp; FAQ</Link></li>
            <li><Link href="/about#privacy">Privacy</Link></li>
          </ul>
        </nav>
      </div>
      <p className="mt-12 border-t border-line pt-6 text-[11px]">
        Made for your creative side. © 2026 myColors
      </p>
    </footer>
  );
}
