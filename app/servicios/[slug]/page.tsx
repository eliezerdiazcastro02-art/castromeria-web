import { notFound } from "next/navigation";
import { ServiceSchema } from "@/components/StructuredData";
import { servicesData } from "@/data/services";
import { pageMetadata } from "@/lib/seo";
import ServiceDetail from "./ServiceDetail";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(servicesData).map(slug => ({ slug }));
}

function getItem(slug: string) {
  if (!Object.hasOwn(servicesData, slug)) notFound();
  return servicesData[slug as keyof typeof servicesData];
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = getItem(slug);
  return pageMetadata("/servicios/" + slug, item.seoTitle, item.description, item.img);
}

export default async function DetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getItem(slug);
  return (
    <>
      <ServiceSchema name={item.title} description={item.description} image={item.img}
        path={"/servicios/" + slug} section="Servicios" />
      <ServiceDetail service={item} />
    </>
  );
}
