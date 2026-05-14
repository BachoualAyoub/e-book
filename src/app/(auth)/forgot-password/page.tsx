import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      title="Reset password"
      description="Enter your email and we will prepare the Supabase reset flow."
      footer={
        <Link className="font-medium text-brand" href="/login">
          Back to login
        </Link>
      }
    >
      <form className="grid gap-4">
        <Input autoComplete="email" placeholder="Email address" type="email" />
        <Button type="submit">Send reset link</Button>
      </form>
    </AuthCard>
  );
}
