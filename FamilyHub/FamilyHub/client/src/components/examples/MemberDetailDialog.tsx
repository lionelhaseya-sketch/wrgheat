import { MemberDetailDialog } from '../MemberDetailDialog'
import { Dumbbell, Beef } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function MemberDetailDialogExample() {
  const [open, setOpen] = useState(false)
  
  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Open Dialog</Button>
      <MemberDetailDialog 
        open={open}
        onOpenChange={setOpen}
        name="Lionel"
        hobby="Playing Sport"
        hobbyIcon={Dumbbell}
        favoriteFood="Burgers"
        foodIcon={Beef}
        accentColor="hsl(140, 60%, 50%)"
        initials="L"
      />
    </div>
  )
}
