import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/tienda",
  "Alquiler de grúas y plataformas en República Dominicana",
  "Conoce el servicio de alquiler de equipos de elevación de Castromeria y Elevora para obras y montajes industriales en República Dominicana.",
  "/grua_spider_1.png",
);

export default function TiendaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
