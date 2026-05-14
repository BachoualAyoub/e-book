import { SectionPlaceholder } from "@/components/layout/section-placeholder";

export default function AccessibilityPage() {
  return (
    <SectionPlaceholder
      eyebrow="Accessibility"
      title="Inclusive learning tools designed into the platform from the start."
      description="The project is prepared for keyboard navigation, readable layouts, captions, transcripts, reduced motion, and assistive-technology-friendly markup."
      features={[
        "Readable contrast and focus states",
        "Reduced-motion support",
        "Content structure for captions, transcripts, and audio alternatives",
      ]}
    />
  );
}
