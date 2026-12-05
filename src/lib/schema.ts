import { clinic, doctors, SITE_URL, type Doctor } from "../data/clinic";

export type JsonLdNode = Record<string, unknown>;

export const DENTIST_ID = `${SITE_URL}/#dentist`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

function doctorNode(doctor: Doctor): JsonLdNode {
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#${doctor.id}`,
    name: doctor.name,
    jobTitle: doctor.jobTitle,
    description: doctor.bio,
    image: `https://res.cloudinary.com/dvjb4do4c/image/upload/${doctor.image}`,
    knowsAbout: doctor.knowsAbout,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Universidad de Sevilla",
    },
    worksFor: { "@id": DENTIST_ID },
  };
}

export function organizationGraph(
  treatments: { id: string; name: string }[],
): JsonLdNode[] {
  const dentist: JsonLdNode = {
    "@type": "Dentist",
    "@id": DENTIST_ID,
    name: clinic.name,
    alternateName: "Casado Conde Clínica Dental",
    legalName: clinic.legalName,
    url: clinic.url,
    logo: clinic.logoUrl,
    image: {
      "@type": "ImageObject",
      url: clinic.ogImage.url,
      width: clinic.ogImage.width,
      height: clinic.ogImage.height,
    },
    telephone: clinic.phone.e164,
    email: clinic.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: clinic.address.street,
      addressLocality: clinic.address.locality,
      postalCode: clinic.address.postalCode,
      addressRegion: clinic.address.region,
      addressCountry: clinic.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: clinic.geo.latitude,
      longitude: clinic.geo.longitude,
    },
    hasMap: clinic.mapsUrl,
    openingHoursSpecification: clinic.hours.flatMap((block) =>
      block.ranges.map(([opens, closes]) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: block.days,
        opens,
        closes,
      })),
    ),
    sameAs: [clinic.instagramUrl],
    priceRange: "$$",
    paymentAccepted: "Efectivo, tarjeta, financiación",
    currenciesAccepted: "EUR",
    isAcceptingNewPatients: true,
    medicalSpecialty: "Dentistry",
    areaServed: {
      "@type": "City",
      name: "Huelva",
      sameAs: "https://es.wikipedia.org/wiki/Huelva",
    },
    identifier: {
      "@type": "PropertyValue",
      propertyID: "Registro de Centros Sanitarios de Andalucía",
      value: clinic.healthRegistry,
    },
    employee: Object.values(doctors).map((d) => ({
      "@id": `${SITE_URL}/#${d.id}`,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Tratamientos dentales en Huelva",
      url: absoluteUrl("/tratamientos/"),
      itemListElement: treatments.map((t) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "MedicalProcedure",
          "@id": `${absoluteUrl(`/${t.id}/`)}#procedure`,
          name: t.name,
          url: absoluteUrl(`/${t.id}/`),
        },
      })),
    },
  };

  const website: JsonLdNode = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: clinic.url,
    name: clinic.name,
    inLanguage: "es-ES",
    publisher: { "@id": DENTIST_ID },
  };

  return [dentist, website, ...Object.values(doctors).map(doctorNode)];
}

export function breadcrumbNode(
  path: string,
  items: { name: string; path: string }[],
): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(path)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqNode(
  path: string,
  faqs: { question: string; answer: string }[],
): JsonLdNode {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
