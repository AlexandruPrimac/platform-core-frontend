import {Award, TrendingUp} from "lucide-react"
import {useScrollAnimation} from "../../hooks/animation/useScrollAnimation.ts";
import type {Achievement} from "../../model/games/gameSessionStats.ts";

interface GameAchievementsProps {
    achievements: Achievement[]
    currentPlayerId: string
}

export function GameAchievements({achievements, currentPlayerId}: GameAchievementsProps) {
    const {ref, isVisible} = useScrollAnimation()

    const playerAchievements = achievements.filter(a => a.playerId === currentPlayerId)
    const completedAchievements = playerAchievements.filter(a => a.metadata.completed)
    const inProgressAchievements = playerAchievements.filter(
        a => !a.metadata.completed && a.metadata.achievement_type === "cumulative"
    )

    if (completedAchievements.length === 0 && inProgressAchievements.length === 0) {
        return null
    }

    return (
        <div
            ref={ref}
            className={`transition-all duration-700 delay-200 mb-12 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
            {completedAchievements.length > 0 && (
                <div className="mb-8">
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-primary">
                        <Award className="w-6 h-6"/>
                        Achievements Earned
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {completedAchievements.map((achievement, index) => (
                            <AchievementCard key={achievement.achievementId} achievement={achievement} index={index}/>
                        ))}
                    </div>
                </div>
            )}

            {inProgressAchievements.length > 0 && (
                <div>
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-muted-foreground">
                        <TrendingUp className="w-5 h-5"/>
                        In Progress
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {inProgressAchievements.map((achievement, index) => (
                            <AchievementCard
                                key={achievement.achievementId}
                                achievement={achievement}
                                index={index}
                                inProgress
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

function AchievementCard({achievement, index, inProgress = false}: {
    achievement: Achievement
    index: number
    inProgress?: boolean
}) {
    const isCumulative = achievement.metadata.achievement_type === "cumulative"
    const progress = achievement.metadata.progress ?? 0
    const target = achievement.metadata.target ?? 100
    const percentage = achievement.metadata.percentage ?? 0

    return (
        <div
            className={`glass-effect p-4 rounded-lg border transition-all duration-300 ${
                inProgress
                    ? "border-border hover:border-primary/30 opacity-70"
                    : "border-primary/30 hover:border-primary/50"
            }`}
            style={{animationDelay: `${index * 50}ms`}}
        >
            <div className="flex items-start gap-3">
                {achievement.metadata.icon_url ? (
                    <img
                        src={achievement.metadata.icon_url}
                        alt={achievement.achievementName}
                        className="w-10 h-10"
                    />
                ) : (
                    <div className={`p-2 rounded-lg ${inProgress ? "bg-muted/20" : "bg-primary/20"}`}>
                        {inProgress ? (
                            <TrendingUp className="w-6 h-6 text-muted-foreground"/>
                        ) : (
                            <Award className="w-6 h-6 text-primary"/>
                        )}
                    </div>
                )}
                <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{achievement.achievementName}</h3>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-muted-foreground capitalize">
                            {achievement.metadata.category}
                        </span>
                        <span
                            className={`text-xs font-semibold ${inProgress ? "text-muted-foreground" : "text-primary"}`}>
                            +{achievement.metadata.points} pts
                        </span>
                    </div>
                    {isCumulative && (
                        <div className="mt-2">
                            <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-muted-foreground">
                                    {progress} / {target}
                                </span>
                                <span className="text-xs font-semibold text-primary">
                                    {percentage}%
                                </span>
                            </div>
                            <div className="w-full bg-muted/30 rounded-full h-2">
                                <div
                                    className="bg-primary h-2 rounded-full transition-all duration-500"
                                    style={{width: `${percentage}%`}}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
