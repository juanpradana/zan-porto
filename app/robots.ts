import type { MetadataRoute } from "next";
import { getSite } from "@/lib/data";

export default function robots(): MetadataRoute.Robots {
  const site = getSite();
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: [] }],
    sitemap: `https://${site.deploy_host}/sitemap.xml`,
    host: `https://${site.deploy_host}`,
  };
}
