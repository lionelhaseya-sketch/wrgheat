import { FamilyHeader } from "@/components/FamilyHeader";
import { FamilyHero } from "@/components/FamilyHero";
import { FamilyGrid } from "@/components/FamilyGrid";
import { FamilyFooter } from "@/components/FamilyFooter";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <FamilyHeader />
      <main className="flex-1">
        <FamilyHero />
        <FamilyGrid />
      </main>
      <FamilyFooter />
    </div>
  );
}
