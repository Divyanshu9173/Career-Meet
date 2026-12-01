import type { MetadataRoute } from "next";
import { siteUrl } from "./seo";

const publicRoutes = [
  "/",
  "/about",
  "/online-admissions",
  "/offline-admissions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  return publicRoutes.map((path) => ({
    url: new URL(path, `${siteUrl}/`).toString(),
  }));
}
