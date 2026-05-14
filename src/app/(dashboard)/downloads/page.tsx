import { SectionPlaceholder } from "@/components/layout/section-placeholder";

export default function DownloadsPage() {
  return (
    <SectionPlaceholder
      eyebrow="Downloads"
      title="Purchased PDFs and offline learning files."
      description="This protected route will list user entitlements and secure Supabase Storage download links."
      features={[
        "PDF downloads by order entitlement",
        "License status and download history",
        "Offline-friendly learning assets",
      ]}
    />
  );
}
