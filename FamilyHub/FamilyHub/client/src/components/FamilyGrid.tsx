import { useState } from "react";
import { MemberCard } from "./MemberCard";
import { MemberDetailDialog } from "./MemberDetailDialog";
import { Dumbbell, Blocks, Tv, Beef, Cookie, Soup, Sandwich } from "lucide-react";

const familyMembers = [
  {
    name: "Lionel",
    hobby: "Playing Sport",
    hobbyIcon: Dumbbell,
    favoriteFood: "Burgers",
    foodIcon: Beef,
    accentColor: "hsl(140, 60%, 50%)",
    initials: "L",
  },
  {
    name: "Petra",
    hobby: "Playing with Toys",
    hobbyIcon: Blocks,
    favoriteFood: "Chips",
    foodIcon: Cookie,
    accentColor: "hsl(330, 70%, 65%)",
    initials: "P",
  },
  {
    name: "Mom",
    hobby: "Watching Netflix",
    hobbyIcon: Tv,
    favoriteFood: "Spaghetti",
    foodIcon: Soup,
    accentColor: "hsl(25, 85%, 60%)",
    initials: "M",
  },
  {
    name: "Dad",
    hobby: "Watching Netflix",
    hobbyIcon: Tv,
    favoriteFood: "Sandwiches",
    foodIcon: Sandwich,
    accentColor: "hsl(200, 70%, 50%)",
    initials: "D",
  },
];

export function FamilyGrid() {
  const [selectedMember, setSelectedMember] = useState<typeof familyMembers[0] | null>(null);

  return (
    <section className="py-16 md:py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold font-heading mb-4" data-testid="text-members-heading">
            Our Family Members
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="text-members-description">
            Click on a family member to learn more about them
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {familyMembers.map((member) => (
            <MemberCard 
              key={member.name} 
              {...member} 
              onClick={() => setSelectedMember(member)}
            />
          ))}
        </div>
      </div>

      {selectedMember && (
        <MemberDetailDialog
          open={!!selectedMember}
          onOpenChange={(open) => !open && setSelectedMember(null)}
          {...selectedMember}
        />
      )}
    </section>
  );
}
