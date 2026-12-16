import type { Metadata } from "next";
import PaletteLibrary from "@/components/palettes/palette-library";
export const metadata: Metadata = {
  title: "Palettes",
  description:
    "Save, name and share color palettes, and browse hand-picked palettes by mood. No account needed.",
};
export default function Page() {
  return <PaletteLibrary />;
}
