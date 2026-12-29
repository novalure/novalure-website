import "@/content/spanish-market-positioning";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { pages } from "@/content/pages";
import { getAlternates, getLocalizedParams, getPageKey, isLocale, type Locale } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site-url";
import { pageSchemas } from "@/lib/structured-data";
import DraftHome from "@/app/entwurf/novalure/DraftHome";
import DraftContact from "@/app/entwurf/novalure/DraftContact";
import { callbacksEnabled } from "@/lib/contact-callback-server";
import DraftPlaybooks from "@/app/entwurf/novalure/DraftPlaybooks";
import DraftLegal from "@/app/entwurf/novalure/DraftLegal";
import DraftEditorialPage from "@/app/entwurf/novalure/DraftEditorialPage";
import { draftLegalKeys, getDraftLegalContent, type DraftLegalKey } from "@/app/entwurf/novalure/LegalContent";

const siteUrl = getSiteUrl();

type RouteParams = {
  locale: string;
  slug?: string[];
};

export function generateStaticParams() {
  return getLocalizedParams();
}

export async function generateMetadata(props: { params: Promise<RouteParams> }): Promise<Metadata> {
  const params = await props.params;
  if (!isLocale(params.locale)) return {};
  const locale = params.locale as Locale;
  const key = getPageKey(locale, params.slug);
  if (!key) return {};
  const content = pages[locale][key];
  const description = content.metaDescription ?? content.description;

  return {
    title: content.seoTitle,
    description,
    alternates: getAlternates(locale, key),
    robots: ["imprint", "privacy", "cookies", "playbookThanks", "auditThanks"].includes(key)
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title: content.seoTitle,
      description,
      url: `${siteUrl}${getAlternates(locale, key).canonical}`,
      locale: locale === "de" ? "de_DE" : locale === "es" ? "es_ES" : "en_GB",
      alternateLocale: (["de_DE", "en_GB", "es_ES"] as const).filter((value) => value !== (locale === "de" ? "de_DE" : locale === "es" ? "es_ES" : "en_GB")),
      images: [{ url: "/og-default.svg", width: 1200, height: 630, alt: content.title }]
    },
    twitter: {
      card: "summary_large_image",
      title: content.seoTitle,
      description,
      images: ["/og-default.svg"]
    }
  };
}

export default async function LocalizedPage(props: { params: Promise<RouteParams> }) {
  const params = await props.params;
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale as Locale;
  const key = getPageKey(locale, params.slug);
  if (!key) notFound();
  if (key === "eula" && locale !== "en") permanentRedirect("/en/eula");
  if (key === "vercelIntegrationEula" && locale !== "en") permanentRedirect("/en/vercel-integration-eula");
  const content = pages[locale][key];
  const page = key === "home" ? <DraftHome locale={locale} preview={false} />
    : key === "contact" ? <DraftContact locale={locale} preview={false} aiCallbackEnabled={callbacksEnabled()} />
      : key === "playbooks" ? <DraftPlaybooks locale={locale} previewMode={false} />
        : draftLegalKeys.includes(key as DraftLegalKey) ? <DraftLegal content={getDraftLegalContent(locale, key as DraftLegalKey)} keyName={key as DraftLegalKey} preview={false} aiCallbackEnabled={callbacksEnabled()} />
          : <DraftEditorialPage content={content} preview={false} />;

  return (
    <>
      {page}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchemas(content)) }}
      />
    </>
  );
}
