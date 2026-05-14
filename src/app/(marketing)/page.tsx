import { CatalogPreview } from "@/components/marketing/catalog-preview";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { HeroSection } from "@/components/marketing/hero-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeatureGrid />
      <CatalogPreview />
    </>
  );
}
