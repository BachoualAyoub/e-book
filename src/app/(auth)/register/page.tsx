import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RegisterPage() {
  return (
    <AuthCard
      title="Create account"
      description="Start building a personal library and track learning progress."
      footer={
        <>
          Already registered?{" "}
          <Link className="font-medium text-brand" href="/login">
            Log in
          </Link>
        </>
      }
    >
      <form className="grid gap-4">
        <Input autoComplete="name" placeholder="Full name" />
        <Input autoComplete="email" placeholder="Email address" type="email" />
        <Input
          autoComplete="new-password"
          placeholder="Password"
          type="password"
        />
        <Button type="submit">Create account</Button>
      </form>
    </AuthCard>
  );
}
