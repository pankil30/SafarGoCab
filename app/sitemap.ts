import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { routes } from "@/data/routes";
import { cities } from "@/data/cities";
import { policies, services } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/most-popular-routes", "/corporate-cab-rental", "/agent", "/enquiry-form", "/offers",
    "/about-us", "/contact-us", "/rider-app", "/driver-app", "/vendor-app",
    ...routes.map((r) => `/${r.slug}`),
    ...cities.map((c) => `/cab-service-in-${c.slug}`),
    ...services.map((s) => `/${s.slug}`),
    ...Object.keys(policies).map((p) => `/${p}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "weekly", priority: p === "" ? 1 : 0.7 }));
}
