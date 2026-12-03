import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://richcorp.online";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/features",
    "/architecture",
    "/docs",
    "/contact",
    "/get-started",
    "/privacy-policy",
    "/terms-of-service",
    "/cookie-policy",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route || "/"}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
