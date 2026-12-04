import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASE_LIST, getCaseBySlug } from "@/app/data/cases";
import { CaseExperienceClient } from "@/app/components/CaseExperienceClient";

export function generateStaticParams() {
  return CASE_LIST.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(
  props: PageProps<"/cases/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const caseItem = getCaseBySlug(slug);
  if (!caseItem) {
    return { title: "Case Not Found | JurisVerse" };
  }
  return {
    title: `${caseItem.shortTitle} | JurisVerse`,
    description: `${caseItem.name} — ${caseItem.citation}. Interactive Supreme Court courtroom simulation.`,
  };
}

export default async function CasePage(props: PageProps<"/cases/[slug]">) {
  const { slug } = await props.params;
  const caseItem = getCaseBySlug(slug);
  if (!caseItem) {
    notFound();
  }
  return <CaseExperienceClient caseItem={caseItem} />;
}

