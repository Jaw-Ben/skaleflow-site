import { useTranslations } from "next-intl";
import { pageMetadata } from "@/i18n/metadata";

export const generateMetadata = () => pageMetadata("legal");

type Section = { heading: string; body: string };

export default function LegalPage() {
  const t = useTranslations("legal");
  const sections = t.raw("sections") as Section[];

  return (
    <main className="max-w-3xl mx-auto px-6 py-32">
      <h1 className="text-4xl md:text-5xl font-bold leading-[1.12] mb-10">{t("title")}</h1>

      <div className="space-y-10">
        {sections.map((section) => (
          <div key={section.heading}>
            <h2 className="text-xl font-bold mb-3">{section.heading}</h2>
            <p className="text-text-muted leading-relaxed">{section.body}</p>
          </div>
        ))}
      </div>
    </main>
  );
}