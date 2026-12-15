"use client";
import { useState, useSyncExternalStore } from "react";
import { initialPalette } from "@/lib/colors";
import {
  readSavedPalette,
  savePalette,
  subscribeToPalette,
} from "@/lib/saved-palette";

/** Shared color data only: every tool owns its layout and controls. */
export function useToolPalette() {
  const saved = useSyncExternalStore(
    subscribeToPalette,
    readSavedPalette,
    () => null,
  );
  const palette = saved ?? initialPalette;
  // A base picked by hand wins until the palette itself changes.
  const [picked, setPicked] = useState<{ base: string; from: string[] } | null>(
    null,
  );
  const base = picked && picked.from === palette ? picked.base : palette[0];
  function setBase(color: string) {
    setPicked({ base: color, from: palette });
  }
  function setPalette(colors: string[]) {
    setPicked(null);
    savePalette(colors);
  }
  return { palette, setPalette, base, setBase };
}
