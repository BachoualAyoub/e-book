import { SectionPlaceholder } from "@/components/layout/section-placeholder";

export default function PricingPage() {
  return (
    <SectionPlaceholder
      eyebrow="Pricing"
      title="Sell individual e-books, bundles, and learning memberships."
      description="The commerce structure is ready for checkout, payment providers, invoices, orders, and downloadable entitlements."
      features={[
        "Single e-book purchase flow",
        "Bundle and membership-ready structure",
        "Payment webhook and order table preparation",
      ]}
    />
  );
}
