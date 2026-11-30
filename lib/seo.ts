import type { Metadata } from "next";
import { EMAIL, OG_IMAGE, SITE_NAME, SITE_URL } from "./site";
import type { FaqItem, Service } from "./services";

type PageMetaInput = {
  title: string;
  description: string;
  path?: string;
  noindex?: boolean;
};

export function pageMetadata({ title, description, path, noindex }: PageMetaInput): Metadata {
  return {
    title: { absolute: title },
    description,
    ...(path ? { alternates: { canonical: path } } : {}),
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: "website",
      locale: "de_AT",
      siteName: SITE_NAME,
      title,
      description,
      ...(path ? { url: path } : {}),
      images: [OG_IMAGE],
    },
  };
}

export const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#firma`,
  name: SITE_NAME,
  description: "Gebäudereinigung und Objektservice in Wien und Niederösterreich",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/assets/img/logo-dark.png`,
  image: `${SITE_URL}/assets/img/team-wohnung.jpg`,
  telephone: "+436673314919",
  email: EMAIL,
  foundingDate: "2016",
  areaServed: [
    { "@type": "City", name: "Wien" },
    { "@type": "State", name: "Niederösterreich" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "19:30",
    },
  ],
};

export function faqLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbLd(name: string, path: string, parent?: { name: string; path: string }) {
  const trail = [{ name: "Startseite", path: "/" }, ...(parent ? [parent] : []), { name, path }];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${SITE_URL}${t.path}`,
    })),
  };
}

export function serviceLd(s: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    provider: { "@id": `${SITE_URL}/#firma` },
    areaServed: ["Wien", "Niederösterreich"],
    url: `${SITE_URL}/${s.slug}/`,
  };
}
