import { Navbar } from "@/components/shared/Navbar";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { LandingContent } from "@/components/landing/LandingContent";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SmoothScroll />
      <Navbar />
      <main className="flex-1">
        <LandingContent />
      </main>
    </div>
  );
}
