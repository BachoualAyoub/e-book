import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  return (
    <AuthCard
      title="Log in"
      description="Access your library, downloads, quizzes, and learning progress."
      footer={
        <>
          New here?{" "}
          <Link className="font-medium text-brand" href="/register">
            Create an account
          </Link>
        </>
      }
    >
      <form className="grid gap-4">
        <Input autoComplete="email" placeholder="Email address" type="email" />
        <Input
          autoComplete="current-password"
          placeholder="Password"
          type="password"
        />
        <Button type="submit">Log in</Button>
        <Link
          className="text-center text-sm font-medium text-brand"
          href="/forgot-password"
        >
          Forgot password?
        </Link>
      </form>
    </AuthCard>
  );
}
