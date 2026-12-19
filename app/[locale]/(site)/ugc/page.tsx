import Landing from "@/components/Landing";
import { pageMetadata } from "@/i18n/metadata";

export const generateMetadata = () => pageMetadata("ugc");

export default function UgcPage() {
  return <Landing variant="ugc" />;
}
