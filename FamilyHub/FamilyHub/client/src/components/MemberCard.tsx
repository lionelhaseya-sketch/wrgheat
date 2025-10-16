import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";

interface MemberCardProps {
  name: string;
  hobby: string;
  hobbyIcon: LucideIcon;
  favoriteFood: string;
  foodIcon: LucideIcon;
  accentColor: string;
  initials: string;
  onClick?: () => void;
}

export function MemberCard({
  name,
  hobby,
  hobbyIcon: HobbyIcon,
  favoriteFood,
  foodIcon: FoodIcon,
  accentColor,
  initials,
  onClick,
}: MemberCardProps) {
  return (
    <Card 
      className="hover-elevate active-elevate-2 transition-all duration-300 overflow-visible cursor-pointer" 
      data-testid={`card-member-${name.toLowerCase()}`}
      onClick={onClick}
    >
      <CardContent className="p-6 md:p-8 flex flex-col items-center text-center gap-6">
        <Avatar className={`h-32 w-32 border-4`} style={{ borderColor: accentColor }}>
          <AvatarFallback className="text-3xl font-semibold" style={{ backgroundColor: accentColor, color: 'white' }}>
            {initials}
          </AvatarFallback>
        </Avatar>
        
        <div className="space-y-4 w-full">
          <h3 className="text-2xl md:text-3xl font-semibold font-heading" data-testid={`text-name-${name.toLowerCase()}`}>
            {name}
          </h3>
          
          <div className="h-px bg-border" />
          
          <div className="space-y-3">
            <div className="flex items-center justify-center gap-3">
              <HobbyIcon className="h-5 w-5" style={{ color: accentColor }} />
              <div className="text-left flex-1">
                <p className="text-sm text-muted-foreground">Hobby</p>
                <p className="font-medium" data-testid={`text-hobby-${name.toLowerCase()}`}>{hobby}</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-3">
              <FoodIcon className="h-5 w-5" style={{ color: accentColor }} />
              <div className="text-left flex-1">
                <p className="text-sm text-muted-foreground">Favorite Food</p>
                <p className="font-medium" data-testid={`text-food-${name.toLowerCase()}`}>{favoriteFood}</p>
              </div>
            </div>
          </div>
          
          <Badge style={{ backgroundColor: accentColor, color: 'white' }} className="border-0" data-testid={`badge-member-${name.toLowerCase()}`}>
            Family Member
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
