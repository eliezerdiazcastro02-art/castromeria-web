import { absoluteUrl, businessName } from "@/lib/seo";

const organizationId = absoluteUrl("/#empresa");
const websiteId = absoluteUrl("/#sitio");

function JsonLd({ graph }: { graph: object[] }) {
  const data = { "@context": "https://schema.org", "@graph": graph };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function BusinessSchema() {
  return (
    <JsonLd graph={[
      {
        "@type": "LocalBusiness",
        "@id": organizationId,
        name: businessName,
        url: absoluteUrl("/"),
        logo: absoluteUrl("/castromeria_logo.png"),
        image: absoluteUrl("/hero_nosotros.jpg"),
        telephone: "+18099956395",
        email: "Castromeria@outlook.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Santo Domingo",
          addressCountry: "DO",
        },
        areaServed: "República Dominicana",
        openingHours: ["Mo-Fr 09:00-18:00", "Sa 09:00-12:00"],
        sameAs: [
          "https://www.instagram.com/castromeria_srl/",
          "https://www.tiktok.com/@castromeriasrl",
          "https://www.linkedin.com/company/taller-industrial-castromeria-srl/",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: businessName,
        url: absoluteUrl("/"),
        inLanguage: "es-DO",
        publisher: { "@id": organizationId },
      },
    ]} />
  );
}

type ServiceProps = {
  name: string;
  description: string;
  path: string;
  image: string;
  section: "Servicios" | "Alquileres";
};

export function ServiceSchema({ name, description, path, image, section }: ServiceProps) {
  const url = absoluteUrl(path);
  return (
    <JsonLd graph={[
      {
        "@type": "Service",
        name,
        description,
        url,
        image: absoluteUrl(image),
        provider: { "@type": "LocalBusiness", "@id": organizationId, name: businessName, url: absoluteUrl("/") },
        areaServed: "República Dominicana",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: section, item: absoluteUrl(section === "Servicios" ? "/servicios" : "/tienda") },
          { "@type": "ListItem", position: 3, name, item: url },
        ],
      },
    ]} />
  );
}
