import { normalize } from "@/lib/colors";

/** The palette every tool shares, kept in localStorage. */
export const PALETTE_KEY = "kolivra-palette";
export const PALETTE_EVENT = "kolivra:palette-updated";

let memory: string[] | null = null;
let cachedRaw: string | null | undefined;
let cachedValue: string[] | null = null;

function parse(raw: string | null): string[] | null {
  try {
    const value: unknown = JSON.parse(raw ?? "null");
    if (
      Array.isArray(value) &&
      value.length === 5 &&
      value.every((c) => typeof c === "string" && normalize(c))
    )
      return value as string[];
  } catch {
    /* Ignore malformed data. */
  }
  return null;
}

/** Returns a stable reference until the stored value changes. */
export function readSavedPalette(): string[] | null {
  let raw: string | null;
  try {
    raw = localStorage.getItem(PALETTE_KEY);
  } catch {
    return memory;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedValue = parse(raw);
  }
  return cachedValue ?? memory;
}

/** Saves the palette and tells the header and other tools on this page. */
export function savePalette(colors: string[]) {
  memory = colors;
  try {
    localStorage.setItem(PALETTE_KEY, JSON.stringify(colors));
  } catch {
    /* Keep working without storage. */
  }
  window.dispatchEvent(new Event(PALETTE_EVENT));
}

export function subscribeToPalette(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === PALETTE_KEY || event.key === null) onChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(PALETTE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(PALETTE_EVENT, onChange);
  };
}
