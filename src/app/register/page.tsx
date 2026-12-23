import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/auth";
import { Navbar } from "@/components/shared/Navbar";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create a free Nimantrika account to design animated Indian digital wedding invitations and QR codes.",
};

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
