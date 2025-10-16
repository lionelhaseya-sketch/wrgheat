import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";

interface MemberDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  name: string;
  hobby: string;
  hobbyIcon: LucideIcon;
  favoriteFood: string;
  foodIcon: LucideIcon;
  accentColor: string;
  initials: string;
}

export function MemberDetailDialog({
  open,
  onOpenChange,
  name,
  hobby,
  hobbyIcon: HobbyIcon,
  favoriteFood,
  foodIcon: FoodIcon,
  accentColor,
  initials,
}: MemberDetailDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" data-testid={`dialog-member-${name.toLowerCase()}`}>
        <DialogHeader>
          <DialogTitle className="text-center">
            <div className="flex flex-col items-center gap-4 mb-2">
              <Avatar className="h-24 w-24 border-4" style={{ borderColor: accentColor }}>
                <AvatarFallback className="text-2xl font-semibold" style={{ backgroundColor: accentColor, color: 'white' }}>
                  {initials}
                </AvatarFallback>
              </Avatar>
              <span className="text-2xl font-heading" data-testid={`text-dialog-name-${name.toLowerCase()}`}>{name}</span>
            </div>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/50">
              <div className="mt-1">
                <HobbyIcon className="h-6 w-6" style={{ color: accentColor }} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">Hobby</h3>
                <p className="text-lg" data-testid={`text-dialog-hobby-${name.toLowerCase()}`}>{hobby}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {name} loves spending time {hobby.toLowerCase()}
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/50">
              <div className="mt-1">
                <FoodIcon className="h-6 w-6" style={{ color: accentColor }} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">Favorite Food</h3>
                <p className="text-lg" data-testid={`text-dialog-food-${name.toLowerCase()}`}>{favoriteFood}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {name}'s absolute favorite!
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center">
            <Badge 
              style={{ backgroundColor: accentColor, color: 'white' }} 
              className="border-0 text-base px-4 py-1"
            >
              Family Member
            </Badge>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
