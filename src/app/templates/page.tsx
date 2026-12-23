import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { AllTemplateHeroesClient } from "@/components/templates/AllTemplateHeroesClient";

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
