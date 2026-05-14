import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[linear-gradient(180deg,#fbfaf7_0%,#eef7f5_100%)] px-4 py-12">
      {children}
    </main>
  );
}
