import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import Boutique from "@/components/demos/Boutique";
import Garage from "@/components/demos/Garage";
import Restaurant from "@/components/demos/Restaurant";
import Salon from "@/components/demos/Salon";
import { DemoBar } from "@/components/demos/shared";
import { isProject, type ProjectSlug } from "@/components/portfolio/projects";

type Props = { params: Promise<{ slug: string }> };

const DEMOS: Record<ProjectSlug, React.ComponentType> = {
  restaurant: Restaurant,
  salon: Salon,
  boutique: Boutique,
  garage: Garage,
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isProject(slug)) return {};
  const t = await getTranslations("portfolio");

  return {
    title: `${t(`projects.${slug}.name`)} (${t("demoLabel")}) | SkaleFlow`,
    description: t(`projects.${slug}.description`),
    // Marques fictives : on ne veut pas les voir dans les résultats de recherche.
    robots: { index: false },
  };
}

export default async function DemoPage({ params }: Props) {
  const { slug } = await params;
  if (!isProject(slug)) notFound();
  const Demo = DEMOS[slug];

  return (
    <>
      <DemoBar />
      <Demo />
    </>
  );
}
