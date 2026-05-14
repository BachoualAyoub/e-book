import { SectionPlaceholder } from "@/components/layout/section-placeholder";

export default function AdminBooksPage() {
  return (
    <SectionPlaceholder
      eyebrow="Book management"
      title="Create and manage e-books, attachments, pricing, and status."
      description="This route will become the content management surface for educational products."
      features={[
        "Draft, published, and archived book states",
        "PDF, audio, video, and quiz associations",
        "Audience and accessibility metadata",
      ]}
    />
  );
}
