import { routeMap, type Locale, type PageKey } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site-url";
import type { FaqItem, PageContent } from "@/content/pages";

const siteUrl = getSiteUrl();

export function organizationSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "NovaLure",
    url: `${siteUrl}${routeMap.home[locale]}`,
    description:
      locale === "en"
        ? "NovaLure markets new homes with architectural visualisations and ad campaigns. Buyer enquiries go straight to the developer’s sales team or appointed estate agent."
        : locale === "es"
          ? "Marketing de obra nueva y visualizaciones para promotores y agencias en Irlanda y España. Las consultas llegan al equipo comercial del promotor o al agente inmobiliario designado."
          : "Projektmarketing und Visualisierungen für Bauträger und Makler. Kaufanfragen gehen direkt an den internen Vertrieb oder den beauftragten Makler.",
    logo: `${siteUrl}/novalure-wordmark.png`,
    ...(locale === "es"
      ? {
          areaServed: ["ES", "IE", "AT", "DE", "CH", "LI", "GB", "EU"],
          knowsLanguage: ["es", "en", "de"],
          slogan: "Metodología internacional aplicada al mercado inmobiliario español"
        }
      : { areaServed: ["AT", "DE", "CH", "LI", "IE", "GB", "EU"] }),
    founder: {
      "@type": "Person",
      name: "Franz Romih",
      jobTitle: locale === "en" ? "Team Lead" : locale === "es" ? "Dirección de equipo" : "Teamleitung"
    }
  };
}

export function websiteSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "NovaLure",
    url: `${siteUrl}${routeMap.home[locale]}`,
    inLanguage: locale === "de" ? "de-DE" : locale === "es" ? "es-ES" : "en-GB"
  };
}

export function breadcrumbSchema(locale: Locale, key: PageKey, title: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: locale === "en" ? "Home" : locale === "es" ? "Inicio" : "Start",
        item: `${siteUrl}${routeMap.home[locale]}`
      },
      {
        "@type": "ListItem",
        position: 2,
        name: title,
        item: `${siteUrl}${routeMap[key][locale]}`
      }
    ]
  };
}

export function faqSchema(items: FaqItem[] = []) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}

export function pageSchemas(content: PageContent) {
  const schemas: unknown[] = [
    organizationSchema(content.locale),
    websiteSchema(content.locale)
  ];

  if (content.key !== "home") {
    schemas.push(breadcrumbSchema(content.locale, content.key, content.title));
  }

  if (content.faq?.length) {
    schemas.push(faqSchema(content.faq));
  }

  return schemas;
}
