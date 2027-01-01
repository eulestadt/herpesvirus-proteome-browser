import type { MetadataRoute } from "next";
import { absoluteUrl, catalogGenePath, loadCatalog, requestOrigin } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = await requestOrigin();
  const catalog = loadCatalog();
  return [
    {
      url: absoluteUrl(origin, "/"),
    },
    ...catalog.genes.map((gene) => ({
      url: absoluteUrl(origin, catalogGenePath(gene)),
    })),
  ];
}
