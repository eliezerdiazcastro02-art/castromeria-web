import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/nosotros",
  "Nuestro taller industrial en Santo Domingo",
  "Conoce al equipo de Castromeria y nuestro trabajo en diseño industrial, mecanizado CNC, fabricación y acabados para la industria dominicana.",
  "/hero_nosotros.jpg",
);

export default function NosotrosLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
