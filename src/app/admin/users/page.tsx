import { SectionPlaceholder } from "@/components/layout/section-placeholder";

export default function AdminUsersPage() {
  return (
    <SectionPlaceholder
      eyebrow="User management"
      title="Review learner profiles, roles, and account support needs."
      description="Prepared for Supabase auth profile data, roles, and admin-only account workflows."
      features={[
        "Learner, parent, educator, and admin roles",
        "Accessibility preference visibility",
        "Account status and support workflows",
      ]}
    />
  );
}
