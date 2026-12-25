import type { MetadataRoute } from "next";
import { servicesData } from "@/data/services";
import { rentals } from "@/data/rentals";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/nosotros", "/servicios", "/galeria", "/contacto", "/tienda",
    ...Object.keys(servicesData).map(slug => "/servicios/" + slug),
    ...Object.keys(rentals).map(slug => "/tienda/" + slug),
    "/legal", "/privacidad", "/terminos",
  ];
  return paths.map(path => ({ url: absoluteUrl(path) }));
}
