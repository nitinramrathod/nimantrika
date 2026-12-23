import type { MetadataRoute } from "next";
import { getAppUrl } from "@/lib/utils";
import { TEMPLATE_REGISTRY } from "@/templates/registry";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getAppUrl();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/templates`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/privacy-policy`, changeFrequency: "monthly", priority: 0.4 },
  ];

  const templateRoutes: MetadataRoute.Sitemap = TEMPLATE_REGISTRY.map((t) => ({
    url: `${baseUrl}/templates/${t.id}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...templateRoutes];
}
