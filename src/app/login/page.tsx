import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/auth";
import { Navbar } from "@/components/shared/Navbar";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your Nimantrika Studio account to create and manage your digital invitations.",
};

async function LoginGate({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const sp = await searchParams;
  const callbackUrl = sp.callbackUrl?.startsWith("/")
    ? sp.callbackUrl
    : "/dashboard";
  const session = await getAuthSession();
  if (session?.user?.id) {
    redirect(callbackUrl);
  }
  return <AuthForm mode="login" callbackUrl={callbackUrl} />;
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Suspense fallback={<div className="p-12 text-center text-sm">Loading...</div>}>
        <LoginGate searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
