import {Award, Trophy} from "lucide-react"
import type {PlayerAchievement} from "../../model/games/achievement.ts"
import AchievementCard from "./AchievementCard.tsx"
import LoadingState from "../common/LoadingState.tsx";


interface AchievementsListProps {
    achievements: PlayerAchievement[]
    isLoading: boolean
    error: Error | null
}

export default function AchievementsList({achievements, isLoading, error}: AchievementsListProps) {
    if (isLoading) {
        return <LoadingState/>
    }

    if (error) {
        return (
            <div className="glass-effect border border-destructive/30 rounded-xl p-8 text-center">
                <Award className="w-16 h-16 text-destructive/50 mx-auto mb-4"/>
                <p className="text-destructive font-medium text-lg">Failed to load achievements</p>
                <p className="text-muted-foreground text-sm mt-2">Please try again later</p>
            </div>
        )
    }

    if (achievements.length === 0) {
        return (
            <div className="text-center py-24">
                <Trophy className="w-16 h-16 text-muted-foreground/40 mx-auto mb-4"/>
                <p className="text-xl text-muted-foreground">No achievements found</p>
                <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters</p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement) => (
                <AchievementCard key={achievement.achievementKey} achievement={achievement}/>
            ))}
        </div>
    )
}