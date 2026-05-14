import { SectionPlaceholder } from "@/components/layout/section-placeholder";

export default function DashboardPage() {
  return (
    <SectionPlaceholder
      eyebrow="Learner dashboard"
      title="Personal learning progress, saved books, and active quizzes."
      description="This dashboard route is ready for protected Supabase sessions, progress summaries, recommendations, and recently opened content."
      features={[
        "Continue reading and listening",
        "Quiz attempts and certificates",
        "Accessible account preferences",
      ]}
    />
  );
}
