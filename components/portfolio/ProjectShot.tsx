import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { PROJECTS, type ProjectSlug } from "./projects";

type Props = { slug: ProjectSlug; tint: string; sizes: string; className?: string };

/** Captures ordinateur et mobile d'une démo, dans leurs cadres. */
export default function ProjectShot({ slug, tint, sizes, className = "" }: Props) {
  const t = useTranslations("portfolio");
  const locale = useLocale();
  const shots = PROJECTS.find((project) => project.slug === slug)?.shots;
  const name = t(`projects.${slug}.name`);

  return (
    <div
      className={`relative overflow-hidden rounded-3xl px-[6%] pt-[7%] pb-[9%] ${className}`}
      style={{ background: tint }}
    >
      <div className="w-[90%] overflow-hidden rounded-xl bg-white shadow-[0_24px_50px_-20px_rgb(12_19_48/0.5)]">
        <div className="flex gap-1.5 px-3 py-2.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
        </div>
        <Image
          src={`/portfolio/${shots}-${locale}-desktop.jpg`}
          alt={t("desktopAlt", { name })}
          width={1280}
          height={800}
          sizes={sizes}
          className="w-full h-auto"
        />
      </div>
      <div className="absolute bottom-[6%] right-[5%] w-[21%] overflow-hidden rounded-[1.1rem] border-4 border-ink bg-ink shadow-[0_24px_50px_-16px_rgb(12_19_48/0.6)]">
        <Image
          src={`/portfolio/${shots}-${locale}-mobile.jpg`}
          alt={t("mobileAlt", { name })}
          width={780}
          height={1560}
          sizes="200px"
          className="w-full h-auto rounded-xl"
        />
      </div>
    </div>
  );
}
