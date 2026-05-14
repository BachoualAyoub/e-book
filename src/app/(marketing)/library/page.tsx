import { SectionPlaceholder } from "@/components/layout/section-placeholder";

export default function LibraryPage() {
  return (
    <SectionPlaceholder
      eyebrow="E-book library"
      title="Browse interactive books by learner type, subject, and level."
      description="This route will connect to Supabase catalog tables, filters, previews, ratings, and licensed purchase/download states."
      features={[
        "Categories for children, students, adults, and special needs learners",
        "Search, filtering, saved books, and paid access states",
        "PDF, audio, video, and quiz attachments per e-book",
      ]}
    />
  );
}
