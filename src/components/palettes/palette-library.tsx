"use client";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import { Icon, download } from "@/components/ui";
import { ToolPage, ToolHeading } from "@/components/tools/shared/page-parts";
import { ink, initialPalette, paletteCSS } from "@/lib/colors";
import {
  readSavedPalette,
  savePalette,
  subscribeToPalette,
} from "@/lib/saved-palette";
import {
  addToLibrary,
  importLibrary,
  parseShareHash,
  readLibrary,
  removeFromLibrary,
  restoreLibrary,
  serverLibrary,
  shareHash,
  subscribeToLibrary,
  updateInLibrary,
  type SavedPalette,
} from "@/lib/palette-library";
import {
  curatedPalettes,
  paletteMoods,
  type PaletteMood,
} from "@/config/curated-palettes";

const subscribeHash = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};

const actionClass =
  "inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-[11px] font-semibold text-muted transition-colors hover:bg-soft hover:text-ink";

function Strip({
  colors,
  onCopy,
  tall = false,
}: {
  colors: string[];
  onCopy: (message: string) => void;
  tall?: boolean;
}) {
  return (
    <div className={`flex overflow-hidden rounded-xl ${tall ? "h-36" : "h-24"}`}>
      {colors.map((color, i) => (
        <button
          key={`${color}-${i}`}
          type="button"
          aria-label={`Copy ${color}`}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(color);
              onCopy(`${color.toUpperCase()} copied.`);
            } catch {
              onCopy("Clipboard access is unavailable.");
            }
          }}
          className="group flex flex-1 items-end justify-center pb-2 transition-[flex] duration-300 hover:flex-[1.6] motion-reduce:transition-none"
          style={{ backgroundColor: color, color: ink(color) }}
        >
          <span className="font-mono text-[10px] font-medium uppercase opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            {color.slice(1)}
          </span>
        </button>
      ))}
    </div>
  );
}

export default function PaletteLibrary() {
  const library = useSyncExternalStore(subscribeToLibrary, readLibrary, serverLibrary);
  const current =
    useSyncExternalStore(subscribeToPalette, readSavedPalette, () => null) ??
    initialPalette;
  const hash = useSyncExternalStore(subscribeHash, () => location.hash, () => "");
  const shared = parseShareHash(hash);

  const [newName, setNewName] = useState("");
  const [mood, setMood] = useState<PaletteMood | "All">("All");
  const [notice, setNotice] = useState("");
  const [undo, setUndo] = useState<SavedPalette[] | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function flash(message: string, undoState: SavedPalette[] | null = null) {
    if (timer.current) clearTimeout(timer.current);
    setNotice(message);
    setUndo(undoState);
    timer.current = setTimeout(() => {
      setNotice("");
      setUndo(null);
    }, undoState ? 6000 : 2400);
  }

  const isSaved = (colors: string[]) =>
    library.some((p) => p.colors.join() === colors.join());

  function save(name: string, colors: string[]) {
    if (isSaved(colors)) return flash("That palette is already in your library.");
    addToLibrary(name, colors);
    flash(`“${name || "Untitled palette"}” saved to your library.`);
  }

  function use(name: string, colors: string[]) {
    // Tools work with five colors: repeat or trim shared palettes to fit.
    savePalette(Array.from({ length: 5 }, (_, i) => colors[i % colors.length]));
    flash(`“${name}” is now your palette in every tool.`);
  }

  async function share(name: string, colors: string[]) {
    const url = `${location.origin}/palettes${shareHash(colors, name)}`;
    try {
      if (navigator.share && matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ title: `${name} · myColors`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      flash("Share link copied.");
    } catch {
      flash("Couldn’t share. Try copying the address bar instead.");
    }
  }

  async function copyCSS(colors: string[]) {
    try {
      await navigator.clipboard.writeText(paletteCSS(colors));
      flash("CSS variables copied.");
    } catch {
      flash("Clipboard access is unavailable.");
    }
  }

  function remove(item: SavedPalette) {
    const before = library;
    removeFromLibrary(item.id);
    flash(`“${item.name}” deleted.`, before);
  }

  async function onImport(file: File | undefined) {
    if (!file) return;
    try {
      const added = importLibrary(await file.text());
      flash(added ? `Imported ${added} palette${added === 1 ? "" : "s"}.` : "Nothing new to import.");
    } catch {
      flash("That file isn’t a myColors library export.");
    }
    if (fileRef.current) fileRef.current.value = "";
  }

  const shown = curatedPalettes.filter((p) => mood === "All" || p.mood === mood);

  return (
    <ToolPage>
      <ToolHeading
        title="Palettes"
        accent="worth keeping."
        description="Save the combinations you love, share them with a link, and pick up any of them in every tool. Everything stays in this browser."
      />

      {shared && (
        <section
          aria-labelledby="shared-title"
          className="mb-10 rounded-2xl border-2 border-dashed border-line bg-surface p-5"
        >
          <p className="text-[10px] font-semibold tracking-[0.2em] text-muted">
            SHARED WITH YOU
          </p>
          <h2 id="shared-title" className="mb-4 mt-1 text-2xl font-semibold tracking-[-0.04em]">
            {shared.name}
          </h2>
          <Strip colors={shared.colors} onCopy={flash} tall />
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => save(shared.name, shared.colors)}
              disabled={isSaved(shared.colors)}
              className="min-h-11 rounded-full bg-ink px-5 text-xs font-semibold text-page"
            >
              {isSaved(shared.colors) ? "In your library ✓" : "Save to my library"}
            </button>
            <button
              type="button"
              onClick={() => use(shared.name, shared.colors)}
              className="min-h-11 rounded-full bg-soft px-5 text-xs font-semibold text-ink"
            >
              Use in tools
            </button>
          </div>
        </section>
      )}

      <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
        <aside className="h-fit rounded-2xl border border-line bg-surface p-5 lg:sticky lg:top-24">
          <h2 className="text-lg font-semibold tracking-[-0.03em]">Your current palette</h2>
          <p className="mb-4 mt-1 text-xs leading-relaxed text-muted">
            The palette every tool is using right now.
          </p>
          <Strip colors={current} onCopy={flash} />
          <form
            className="mt-4 grid gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              save(newName, current);
              setNewName("");
            }}
          >
            <label htmlFor="palette-name" className="text-xs font-medium text-muted">
              Name it
            </label>
            <input
              id="palette-name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Spring launch"
              maxLength={40}
              className="min-h-11 rounded-lg border border-line bg-page px-3 text-sm"
            />
            <button
              type="submit"
              disabled={isSaved(current)}
              className="min-h-11 rounded-full bg-ink px-5 text-xs font-semibold text-page"
            >
              {isSaved(current) ? "Already in your library ✓" : "Save to library"}
            </button>
          </form>
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-4 text-xs font-medium [&_a]:underline [&_a]:underline-offset-4">
            <Link href="/tools/palette-studio">Edit in Palette Studio</Link>
            <Link href="/tools/image-to-colors">Pull from a photo</Link>
          </div>
        </aside>

        <section aria-labelledby="library-title" className="min-w-0">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="library-title" className="text-lg font-semibold tracking-[-0.03em]">
                Your library{" "}
                <span className="font-normal text-muted">({library.length})</span>
              </h2>
              <p className="mt-1 text-xs text-muted">
                Saved in this browser. Export a backup to move it to another device.
              </p>
            </div>
            <div className="flex gap-1">
              <button
                type="button"
                className={actionClass}
                onClick={() => fileRef.current?.click()}
              >
                Import
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={(e) => onImport(e.target.files?.[0])}
              />
              <button
                type="button"
                className={actionClass}
                disabled={!library.length}
                onClick={() =>
                  download(JSON.stringify(library, null, 2), "mycolors-library.json")
                }
              >
                Export backup ↓
              </button>
            </div>
          </div>

          {library.length === 0 ? (
            <div className="grid place-items-center rounded-2xl border border-dashed border-line px-6 py-14 text-center">
              <div aria-hidden="true" className="mb-4 flex gap-1">
                {initialPalette.map((c) => (
                  <span key={c} className="h-8 w-3 rounded-full opacity-60" style={{ backgroundColor: c }} />
                ))}
              </div>
              <p className="font-semibold">No saved palettes yet.</p>
              <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted">
                Save your current palette, or tap the heart on any palette below
                to start your collection.
              </p>
            </div>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              {library.map((item) => (
                <li key={item.id} className="rounded-2xl border border-line bg-surface p-3">
                  <Strip colors={item.colors} onCopy={flash} />
                  <div className="mt-3 flex items-center gap-2 px-1">
                    <input
                      aria-label="Palette name"
                      defaultValue={item.name}
                      maxLength={40}
                      onBlur={(e) => {
                        const name = e.target.value.trim();
                        if (name && name !== item.name) updateInLibrary(item.id, { name });
                        else e.target.value = item.name;
                      }}
                      onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
                      className="min-w-0 flex-1 rounded-md bg-transparent px-1 py-1 text-sm font-semibold hover:bg-soft focus:bg-soft"
                    />
                  </div>
                  <div className="mt-1 flex flex-wrap gap-0.5">
                    <button type="button" className={actionClass} onClick={() => use(item.name, item.colors)}>
                      Use
                    </button>
                    <button type="button" className={actionClass} onClick={() => share(item.name, item.colors)}>
                      <Icon name="share" size={13} /> Share
                    </button>
                    <button type="button" className={actionClass} onClick={() => copyCSS(item.colors)}>
                      <Icon name="copy" size={13} /> CSS
                    </button>
                    <button
                      type="button"
                      className={`${actionClass} ml-auto hover:text-red-600`}
                      aria-label={`Delete ${item.name}`}
                      onClick={() => remove(item)}
                    >
                      <Icon name="trash" size={14} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section aria-labelledby="discover-title" className="mt-16">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="discover-title" className="text-3xl font-semibold tracking-[-0.05em]">
              Need a starting point?
            </h2>
            <p className="mt-2 text-sm text-muted">
              {curatedPalettes.length} hand-picked palettes. Click a color to copy it.
            </p>
          </div>
          <div role="group" aria-label="Filter by mood" className="flex flex-wrap gap-1 rounded-full bg-soft p-1">
            {(["All", ...paletteMoods] as const).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mood === m}
                onClick={() => setMood(m)}
                className="min-h-9 rounded-full px-4 text-xs font-semibold text-muted transition-colors hover:text-ink aria-pressed:bg-ink aria-pressed:text-page"
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((p) => {
            const saved = isSaved(p.colors);
            return (
              <li key={p.name} className="rounded-2xl border border-line bg-surface p-3">
                <Strip colors={p.colors} onCopy={flash} />
                <div className="mt-3 flex items-center justify-between gap-2 px-1">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{p.name}</p>
                    <p className="text-[11px] text-muted">{p.mood}</p>
                  </div>
                  <div className="flex shrink-0">
                    <button type="button" className={actionClass} onClick={() => use(p.name, p.colors)}>
                      Use
                    </button>
                    <button
                      type="button"
                      className={actionClass}
                      aria-label={`Share ${p.name}`}
                      onClick={() => share(p.name, p.colors)}
                    >
                      <Icon name="share" size={14} />
                    </button>
                    <button
                      type="button"
                      className={`${actionClass} ${saved ? "text-[#ff795b]! hover:text-[#ff795b]!" : ""}`}
                      aria-label={saved ? `${p.name} is saved` : `Save ${p.name}`}
                      aria-pressed={saved}
                      onClick={() => save(p.name, p.colors)}
                    >
                      <span className={saved ? "[&_path]:fill-current" : ""}>
                        <Icon name="heart" size={15} />
                      </span>
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
      >
        {notice && (
          <span className="pointer-events-auto flex items-center gap-3 rounded-full bg-ink px-5 py-3 text-xs font-semibold text-page shadow-2xl">
            {notice}
            {undo && (
              <button
                type="button"
                onClick={() => {
                  restoreLibrary(undo);
                  flash("Restored.");
                }}
                className="underline underline-offset-4"
              >
                Undo
              </button>
            )}
          </span>
        )}
      </div>
    </ToolPage>
  );
}
