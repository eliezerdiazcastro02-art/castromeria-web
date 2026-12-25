import type { Metadata } from "next";

export const businessName = "Castromeria SRL";

// Set SITE_URL to the public domain when the company connects it to Vercel.
export const siteUrl = new URL(process.env.SITE_URL || "https://castromeria-web-five.vercel.app/");
export const absoluteUrl = (path: string) => new URL(path, siteUrl).href;

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image = "/laser_cutter.jpg",
): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = `${title} | ${businessName}`;
  const images = [{ url: absoluteUrl(image), alt: title }];
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: businessName,
      locale: "es_DO",
      url,
      title: fullTitle,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
