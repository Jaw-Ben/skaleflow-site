import Metier from "@/components/metiers/Metier";
import { pageMetadata } from "@/i18n/metadata";

export const generateMetadata = () => pageMetadata("garage");

export default function GaragePage() {
  return <Metier trade="garage" />;
}
