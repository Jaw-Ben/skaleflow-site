import Landing from "@/components/Landing";
import { pageMetadata } from "@/i18n/metadata";

export const generateMetadata = () => pageMetadata("dev");

export default function DevPage() {
  return <Landing variant="dev" />;
}
