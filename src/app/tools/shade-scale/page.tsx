import type { Metadata } from "next";
import ShadeScalePage from "@/components/tools/pages/shade-scale";
export const metadata: Metadata = {
  title: "Shade Scale Generator",
  description:
    "Generate a 50–950 color scale from one brand color, check contrast, and export Tailwind, CSS, SCSS or JSON.",
};
export default function Page() {
  return <ShadeScalePage />;
}
