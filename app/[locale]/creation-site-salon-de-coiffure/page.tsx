import Metier from "@/components/metiers/Metier";
import { pageMetadata } from "@/i18n/metadata";

export const generateMetadata = () => pageMetadata("salon");

export default function SalonPage() {
  return <Metier trade="salon" />;
}
