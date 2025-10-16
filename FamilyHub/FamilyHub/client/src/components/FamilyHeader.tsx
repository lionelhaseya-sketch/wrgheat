import { ThemeToggle } from "./ThemeToggle";
import { Heart } from "lucide-react";

export function FamilyHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2" data-testid="header-logo">
          <Heart className="h-6 w-6 text-primary fill-primary" />
          <span className="font-heading font-semibold text-lg">Our Family</span>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
