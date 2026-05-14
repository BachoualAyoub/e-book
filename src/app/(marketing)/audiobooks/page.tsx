import { SectionPlaceholder } from "@/components/layout/section-placeholder";

export default function AudioBooksPage() {
  return (
    <SectionPlaceholder
      eyebrow="Audio books"
      title="Narrated learning content for flexible reading support."
      description="The audio module is prepared for tracks, transcripts, playback progress, and accessible controls."
      features={[
        "Audio-player component area",
        "Transcript and caption support",
        "Progress tracking through Supabase",
      ]}
    />
  );
}
