import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/servicios",
  "Servicios de fabricación y diseño industrial",
  "Explora nuestros servicios de mecanizado CNC, diseño industrial, impresión 3D, anodizado, teflonado y asesoría técnica en República Dominicana.",
  "/real_welding.jpg",
);

export default function ServiciosLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
