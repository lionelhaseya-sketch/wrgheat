import { MemberCard } from '../MemberCard'
import { Volleyball, Beef } from 'lucide-react'

export default function MemberCardExample() {
  return (
    <div className="p-8">
      <MemberCard 
        name="Lionel"
        hobby="Playing Volleyball"
        hobbyIcon={Volleyball}
        favoriteFood="Burgers"
        foodIcon={Beef}
        accentColor="hsl(140, 60%, 50%)"
        initials="L"
      />
    </div>
  )
}
