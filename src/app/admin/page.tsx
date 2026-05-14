import { SectionPlaceholder } from "@/components/layout/section-placeholder";

export default function AdminPage() {
  return (
    <SectionPlaceholder
      eyebrow="Admin dashboard"
      title="Manage platform content, learners, orders, and analytics."
      description="The admin area is structured for role-protected Supabase access and content operations."
      features={[
        "Catalog, media, quiz, and PDF management",
        "User roles and accessibility support review",
        "Orders, payments, and entitlement monitoring",
      ]}
    />
  );
}
