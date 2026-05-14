import { SectionPlaceholder } from "@/components/layout/section-placeholder";

export default function VideosPage() {
  return (
    <SectionPlaceholder
      eyebrow="Educational videos"
      title="Short video lessons connected to e-books and quizzes."
      description="This page will host course videos, captions, playback state, and related learning recommendations."
      features={[
        "Video library and lesson playlists",
        "Caption-ready media metadata",
        "Related e-books and quiz links",
      ]}
    />
  );
}
