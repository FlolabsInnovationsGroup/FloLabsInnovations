import type { MetadataRoute } from "next";
import { SITE_URL } from "../lib/seo";

// Keep this list in sync with the route folders under src/app.
// Update a route's lastModified when that page's content changes.
const routes: Array<{ path: string; lastModified: string }> = [
  { path: "/", lastModified: "2026-09-26" },
  { path: "/ai-robotics", lastModified: "2026-09-26" },
  { path: "/ai-travel", lastModified: "2026-09-26" },
  { path: "/animal-vocalization", lastModified: "2026-09-26" },
  { path: "/caipo", lastModified: "2026-09-26" },
  { path: "/careers", lastModified: "2026-12-16" },
  { path: "/education", lastModified: "2026-09-26" },
  { path: "/healthcare", lastModified: "2026-09-26" },
  { path: "/moodchanger-pets", lastModified: "2026-09-26" },
  { path: "/moodchanger-people", lastModified: "2026-09-26" },
  { path: "/space", lastModified: "2026-09-26" },
  { path: "/travel", lastModified: "2026-09-26" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, lastModified }) => ({
    url: path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`,
    lastModified,
  }));
}
