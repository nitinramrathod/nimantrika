import type { Metadata } from "next";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { AllTemplateHeroesClient } from "@/components/templates/AllTemplateHeroesClient";

export const metadata: Metadata = {
  title: "All Invitation Templates",
  description:
    "Browse all animated Indian wedding, engagement, haldi, reception, housewarming, and celebration digital invitation templates on Nimantrika.",
  openGraph: {
    title: "All Invitation Templates | Nimantrika",
    description:
      "Browse all animated Indian digital invitation templates with live previews.",
    images: ["/images/template-heroes/wedify-editorial.png"],
  },
};

export default function AllTemplatesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AllTemplateHeroesClient />
      </main>
      <Footer />
    </div>
  );
}
