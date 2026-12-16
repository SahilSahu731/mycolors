import { normalize } from "@/lib/colors";

/** A browser-local collection of named palettes (no account needed). */
export type SavedPalette = {
  id: string;
  name: string;
  colors: string[];
  created: number;
};

const KEY = "kolivra-library";
const EVENT = "kolivra:library-updated";
const EMPTY: SavedPalette[] = [];

let memory: SavedPalette[] | null = null;
let cachedRaw: string | null | undefined;
let cachedValue: SavedPalette[] = EMPTY;

export function cleanColors(value: unknown): string[] | null {
  if (!Array.isArray(value) || value.length < 2 || value.length > 10)
    return null;
  const colors = value.map((c) => (typeof c === "string" ? normalize(c) : null));
  return colors.every(Boolean) ? (colors as string[]) : null;
}

function clean(value: unknown): SavedPalette[] {
  if (!Array.isArray(value)) return EMPTY;
  return value.flatMap((item) => {
    const colors = cleanColors(item?.colors);
    if (!colors) return [];
    return [
      {
        id: typeof item.id === "string" ? item.id : newId(),
        name:
          typeof item.name === "string" && item.name.trim()
            ? item.name.slice(0, 40)
            : "Untitled palette",
        colors,
        created: typeof item.created === "number" ? item.created : Date.now(),
      },
    ];
  });
}

function newId() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export function readLibrary(): SavedPalette[] {
  let raw: string | null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return memory ?? EMPTY;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cachedValue = clean(JSON.parse(raw ?? "[]"));
    } catch {
      cachedValue = EMPTY;
    }
  }
  return memory && raw === null ? memory : cachedValue;
}

export const serverLibrary = () => EMPTY;

function write(next: SavedPalette[]) {
  memory = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* Storage unavailable: keep it for this visit. */
  }
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeToLibrary(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) onChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(EVENT, onChange);
  };
}

export function addToLibrary(name: string, colors: string[]) {
  const item: SavedPalette = {
    id: newId(),
    name: name.trim().slice(0, 40) || "Untitled palette",
    colors,
    created: Date.now(),
  };
  write([item, ...readLibrary()]);
  return item;
}

export function updateInLibrary(id: string, patch: Partial<SavedPalette>) {
  write(readLibrary().map((p) => (p.id === id ? { ...p, ...patch } : p)));
}

export function removeFromLibrary(id: string) {
  write(readLibrary().filter((p) => p.id !== id));
}

export function restoreLibrary(items: SavedPalette[]) {
  write(items);
}

/** Merges palettes from an exported file, skipping ones already saved. */
export function importLibrary(json: string) {
  const incoming = clean(JSON.parse(json));
  const current = readLibrary();
  const seen = new Set(current.map((p) => p.colors.join()));
  const added = incoming.filter((p) => !seen.has(p.colors.join()));
  write([...added.map((p) => ({ ...p, id: newId() })), ...current]);
  return added.length;
}

/* ---------- Share links: /palettes#c=ff795b-f6c85f-…&n=Name ---------- */
export function shareHash(colors: string[], name: string) {
  const params = new URLSearchParams({
    c: colors.map((c) => c.slice(1)).join("-"),
    n: name,
  });
  return `#${params.toString()}`;
}

export function parseShareHash(hash: string) {
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  const colors = cleanColors((params.get("c") ?? "").split("-"));
  if (!colors) return null;
  return { colors, name: (params.get("n") ?? "").slice(0, 40) || "Shared palette" };
}
