import Metier from "@/components/metiers/Metier";
import { pageMetadata } from "@/i18n/metadata";

export const generateMetadata = () => pageMetadata("boutique");

export default function BoutiquePage() {
  return <Metier trade="boutique" />;
}
