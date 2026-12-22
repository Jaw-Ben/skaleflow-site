import Portfolio from "@/components/portfolio/Portfolio";
import { pageMetadata } from "@/i18n/metadata";

export const generateMetadata = () => pageMetadata("portfolio");

export default function PortfolioPage() {
  return <Portfolio />;
}
