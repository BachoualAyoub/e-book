import { SectionPlaceholder } from "@/components/layout/section-placeholder";

export default function AdminOrdersPage() {
  return (
    <SectionPlaceholder
      eyebrow="Orders"
      title="Track payments, purchases, refunds, and download entitlements."
      description="The orders area is ready for payment provider webhooks and Supabase-backed purchase records."
      features={[
        "Paid, pending, failed, and refunded states",
        "E-book entitlement assignment",
        "Invoice and payment reference metadata",
      ]}
    />
  );
}
