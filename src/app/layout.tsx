import type { Metadata } from "next";
import { Sora, Source_Sans_3 } from "next/font/google";
import { createPageMetadata, siteUrl } from "./seo";
import "./globals.css";

const sora = Sora({
  variable: "--cm-font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const sourceSans3 = Source_Sans_3({
  variable: "--cm-font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const homeMetadata = createPageMetadata(
  "/",
  "Online & Offline Degree Admissions Guidance | CareerMeet",
  "Compare online and offline degree programs, explore universities, and get personalized admission guidance with CareerMeet.",
);

const organizationJsonLd = siteUrl
  ? JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "CareerMeet",
      url: siteUrl,
      logo: `${siteUrl}/careermeet-symbol.png`,
      description: homeMetadata.description,
    }).replace(/</g, "\\u003c")
  : undefined;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  ...homeMetadata,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${sourceSans3.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {organizationJsonLd ? (
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organizationJsonLd }} />
        ) : null}
        {children}
      </body>
    </html>
  );
}
