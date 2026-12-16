import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header, Footer } from "@/components/ui";
import { siteUrl } from "@/config/site-url";
import "./globals.css";
const inter = localFont({
  src: [
    { path: "./fonts/Inter-Regular.ttf", weight: "400" },
    { path: "./fonts/Inter-Medium.ttf", weight: "500" },
    { path: "./fonts/Inter-SemiBold.ttf", weight: "600" },
    { path: "./fonts/Inter-Bold.ttf", weight: "700" },
  ],
  variable: "--font-inter",
  display: "swap",
});
const description =
  "Your everyday color toolkit. Create palettes, extract colors from photos, build light and dark themes, check contrast, and play with color. Free, private, and made for everyone.";
// Runs before first paint so dark-mode visitors never see a flash of the light theme.
const themeScript = `try{var t=localStorage.getItem("kolivra-theme");document.documentElement.dataset.theme=t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light"}catch(e){}`;
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfbf8" },
    { media: "(prefers-color-scheme: dark)", color: "#191a1c" },
  ],
};
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "myColors",
  title: {
    default: "myColors — Life’s too short for boring colors.",
    template: "%s · myColors",
  },
  description,
  openGraph: {
    type: "website",
    siteName: "myColors",
    title: "myColors — Life’s too short for boring colors.",
    description,
  },
  twitter: {
    card: "summary",
    title: "myColors — Life’s too short for boring colors.",
    description,
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} scrollbar-none [&::-webkit-scrollbar]:hidden`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="fixed -top-20 left-4 z-50 rounded-lg bg-ink p-4 text-page focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
