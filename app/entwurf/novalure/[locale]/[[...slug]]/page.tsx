import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPath, isLocale, locales, type Locale } from "@/lib/i18n";
import DraftLegal from "../../DraftLegal";
import DraftContact from "../../DraftContact";
import DraftPlaybooks from "../../DraftPlaybooks";
import DraftEditorialPage from "../../DraftEditorialPage";
import DraftHome from "../../DraftHome";
import { pages, type PageContent } from "@/content/pages";
import { draftLegalKeys, getDraftLegalContent, type DraftLegalKey } from "../../LegalContent";

const editorialKeys = ["developers", "agents", "handover", "auditThanks", "playbookThanks"] as const;

type Params = { locale: string; slug?: string[] };

function findLegalKey(locale: Locale, slug?: string[]): DraftLegalKey | null {
  const path = `/${locale}/${(slug ?? []).join("/")}`;
  return draftLegalKeys.find((key) => getPath(locale, key) === path) ?? null;
}

export function generateStaticParams() {
  return locales.flatMap((locale) => [...draftLegalKeys, "home" as const, "contact" as const, "playbooks" as const, ...editorialKeys].map((key) => ({
    locale,
    slug: getPath(locale, key).slice(locale.length + 2).split("/")
  })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale: candidate, slug } = await params;
  if (!isLocale(candidate)) return {};
  if (!slug?.length) {
    return { title: `${pages[candidate].home.seoTitle} | NovaLure Entwurf`, description: pages[candidate].home.description, robots: { index: false, follow: false } };
  }
  const pageKey = (["contact", "playbooks", ...editorialKeys] as const)
    .find((key) => `/${candidate}/${slug.join("/")}` === getPath(candidate, key));
  if (pageKey) {
    const content = pages[candidate][pageKey] as PageContent;
    return {
      title: `${content.seoTitle} | NovaLure Entwurf`,
      description: content.metaDescription ?? content.description,
      robots: { index: false, follow: false }
    };
  }
  const key = findLegalKey(candidate, slug);
  if (!key) return {};
  const content = getDraftLegalContent(candidate, key);
  return {
    title: `${content.title} | NovaLure Entwurf`,
    description: content.description,
    robots: { index: false, follow: false }
  };
}

export default async function DraftLegalRoute({ params }: { params: Promise<Params> }) {
  const { locale: candidate, slug } = await params;
  if (!isLocale(candidate)) notFound();
  if (!slug?.length) return <DraftHome locale={candidate} />;
  if (`/${candidate}/${(slug ?? []).join("/")}` === getPath(candidate, "contact")) {
    return <DraftContact locale={candidate} />;
  }
  if (`/${candidate}/${(slug ?? []).join("/")}` === getPath(candidate, "playbooks")) {
    return <DraftPlaybooks locale={candidate} />;
  }
  const editorialKey = (editorialKeys).find((key) => `/${candidate}/${(slug ?? []).join("/")}` === getPath(candidate, key));
  if (editorialKey) return <DraftEditorialPage content={pages[candidate][editorialKey] as PageContent} />;
  const key = findLegalKey(candidate, slug);
  if (!key) notFound();
  const content = getDraftLegalContent(candidate, key);
  return <DraftLegal content={content} keyName={key} />;
}
