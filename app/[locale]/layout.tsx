import "@/content/spanish-market-positioning";
import { notFound } from "next/navigation";
import { EvelynChat } from "@/components/EvelynChat";
import { evelynSiteKeys } from "@/config/evelyn";
import { CookieConsent } from "@/components/CookieConsent";
import { TrackingPlaceholders } from "@/components/TrackingPlaceholders";
import { isLocale, locales, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: requestedLocale } = await params;
  if (!isLocale(requestedLocale)) notFound();
  const locale = requestedLocale as Locale;

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang=${JSON.stringify(locale === "es" ? "es-ES" : locale === "de" ? "de-DE" : "en-GB")};`
        }}
      />
      {children}
      <CookieConsent locale={locale} />
      {process.env.VERCEL_ENV !== "preview" && <EvelynChat locale={locale} siteKey={evelynSiteKeys[locale]} />}
      <TrackingPlaceholders />
    </>
  );
}
