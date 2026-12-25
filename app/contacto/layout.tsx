import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/contacto",
  "Contacto y cotizaciones en Santo Domingo",
  "Solicita una cotización de fabricación, diseño o mecanizado CNC por WhatsApp al 809-995-6395. Consulta nuestros horarios y ubicación en Santo Domingo.",
);

export default function ContactoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
