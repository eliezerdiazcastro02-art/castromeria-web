import { notFound } from "next/navigation";
import { ServiceSchema } from "@/components/StructuredData";
import { rentals } from "@/data/rentals";
import { pageMetadata } from "@/lib/seo";
import RentalDetail from "./RentalDetail";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(rentals).map(slug => ({ slug }));
}

function getItem(slug: string) {
  if (!Object.hasOwn(rentals, slug)) notFound();
  return rentals[slug as keyof typeof rentals];
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = getItem(slug);
  return pageMetadata("/tienda/" + slug, "Alquiler de grúas con operador en Santo Domingo", item.desc, item.images[0]);
}

export default async function DetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getItem(slug);
  return (
    <>
      <ServiceSchema name={item.name} description={item.desc} image={item.images[0]}
        path={"/tienda/" + slug} section="Alquileres" />
      <RentalDetail product={item} />
    </>
  );
}
