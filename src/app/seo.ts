import type { Metadata } from "next";

export const siteUrl = process.env.SITE_URL?.trim().replace(/\/+$/, "");

export function createPageMetadata(path: string, title: string, description: string): Metadata {
  const canonicalUrl = siteUrl ? new URL(path, `${siteUrl}/`).toString() : undefined;
  const logoUrl = siteUrl ? new URL("/careermeet-symbol.png", `${siteUrl}/`).toString() : undefined;

  return {
    title,
    description,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    openGraph: {
      title,
      description,
      siteName: "CareerMeet",
      locale: "en_IN",
      type: "website",
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      ...(logoUrl ? { images: [{ url: logoUrl, alt: "CareerMeet logo" }] } : {}),
    },
    twitter: {
      card: "summary",
      title,
      description,
      ...(logoUrl ? { images: [logoUrl] } : {}),
    },
  };
}
