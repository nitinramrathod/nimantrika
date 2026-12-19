import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/auth";
import { Navbar } from "@/components/shared/Navbar";
import { AuthForm } from "@/components/auth/AuthForm";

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
