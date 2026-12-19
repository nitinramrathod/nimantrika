import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/auth";
import { Navbar } from "@/components/shared/Navbar";
import { AuthForm } from "@/components/auth/AuthForm";

async function RegisterGate() {
  const session = await getAuthSession();
  if (session?.user?.id) {
    redirect("/dashboard");
  }
  return <AuthForm mode="register" />;
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Suspense fallback={<div className="p-12 text-center text-sm">Loading...</div>}>
        <RegisterGate />
      </Suspense>
    </div>
  );
}
