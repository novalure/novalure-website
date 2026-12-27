"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getPath, type Locale } from "@/lib/i18n";
import { NovalureWordmark } from "@/components/NovalureWordmark";

export default function LocaleNotFound() {
  const pathname = usePathname();
  const locale: Locale = pathname.startsWith("/de") ? "de" : pathname.startsWith("/es") ? "es" : "en";
  const copy = locale === "de"
    ? {
        eyebrow: "404",
        title: "Diese Seite wurde nicht gefunden.",
        body: "Der Link ist veraltet oder die Seite existiert in dieser Sprache nicht.",
        cta: "Zur Startseite"
      }
    : locale === "es"
      ? {
          eyebrow: "404",
          title: "No hemos encontrado esta página.",
          body: "Es posible que el enlace esté desactualizado o que la página no exista en este idioma.",
          cta: "Volver al inicio"
        }
      : {
        eyebrow: "404",
        title: "This page was not found.",
        body: "The link may be outdated or the page does not exist in this language.",
        cta: "Back to home"
      };

  return (
    <main className="state-page v3-state-page">
      <section className="state-card v3-state-card">
        <Link className="v3-state-brand" href={getPath(locale, "home")}><NovalureWordmark /></Link>
        <p className="v3-kicker"><span aria-hidden="true" />{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p>{copy.body}</p>
        <div className="v3-state-actions">
          <Link className="v3-button v3-button-primary" href={getPath(locale, "home")}>{copy.cta}</Link>
        </div>
      </section>
    </main>
  );
}
