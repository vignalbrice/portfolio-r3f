import type { MetadataRoute } from "next";
import { projects, site } from "@/content";
import { services } from "@/services";

// Dates à changer quand le contenu change vraiment : Google ignore les dates peu fiables.
const HOME_UPDATED = "2026-12-23";
const LEGAL_UPDATED = "2026-12-23";

export default function sitemap(): MetadataRoute.Sitemap {
  const images = (names?: string[]) =>
    projects.filter((p) => p.image && (!names || names.includes(p.name))).map((p) => site.url + p.image);
  return [
    { url: site.url, lastModified: HOME_UPDATED, images: images() },
    ...services.map((s) => ({ url: `${site.url}/${s.slug}`, lastModified: s.updated, images: images(s.projects) })),
    { url: `${site.url}/mentions-legales`, lastModified: LEGAL_UPDATED },
  ];
}
