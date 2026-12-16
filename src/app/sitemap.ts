import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site-url";
import { toolsList } from "@/config/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, priority: 1 },
    { url: `${siteUrl}/tools`, priority: 0.9 },
    { url: `${siteUrl}/palettes`, priority: 0.9 },
    { url: `${siteUrl}/about`, priority: 0.5 },
    ...toolsList.map((t) => ({ url: `${siteUrl}/tools/${t.slug}`, priority: 0.8 })),
  ];
}
