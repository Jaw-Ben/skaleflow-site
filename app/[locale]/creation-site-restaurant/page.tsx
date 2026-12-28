import Metier from "@/components/metiers/Metier";
import { pageMetadata } from "@/i18n/metadata";

export const generateMetadata = () => pageMetadata("restaurant");

export default function RestaurantPage() {
  return <Metier trade="restaurant" />;
}
