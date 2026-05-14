import { SectionPlaceholder } from "@/components/layout/section-placeholder";

export default function CheckoutPage() {
  return (
    <SectionPlaceholder
      eyebrow="Checkout"
      title="Secure checkout for e-books, bundles, and memberships."
      description="This route will connect cart state, payment sessions, order creation, and post-payment entitlements."
      features={[
        "Payment provider session creation",
        "Order records and webhook confirmation",
        "Purchased PDF and media access",
      ]}
    />
  );
}
