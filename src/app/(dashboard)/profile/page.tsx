import { SectionPlaceholder } from "@/components/layout/section-placeholder";

export default function ProfilePage() {
  return (
    <SectionPlaceholder
      eyebrow="Profile"
      title="Learner details, accessibility settings, and account security."
      description="Profile structure is ready for Supabase auth metadata, user preferences, and notification settings."
      features={[
        "Name, avatar, and role metadata",
        "Font size, reduced motion, and reading preference settings",
        "Password and session management",
      ]}
    />
  );
}
