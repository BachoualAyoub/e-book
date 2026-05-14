import { SectionPlaceholder } from "@/components/layout/section-placeholder";

export default function QuizzesPage() {
  return (
    <SectionPlaceholder
      eyebrow="Interactive quizzes"
      title="Practice and assessment flows for each learning resource."
      description="Quiz routes are structured for question banks, attempts, scoring, feedback, and admin-created assessments."
      features={[
        "Multiple-choice and short-answer question structure",
        "Attempt history and scoring tables",
        "Feedback patterns suitable for younger learners",
      ]}
    />
  );
}
