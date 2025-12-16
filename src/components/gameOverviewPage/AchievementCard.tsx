import {Lock, Star, Trophy, Zap} from "lucide-react"
import {getRarity, type PlayerAchievement} from "../../model/achievement"


interface AchievementCardProps {
    achievement: PlayerAchievement
}

export default function AchievementCard({achievement}: AchievementCardProps) {
    const rarity = getRarity(achievement.points)

    const progressPercent =
        achievement.currentProgress && achievement.targetValue
            ? Math.min((achievement.currentProgress / achievement.targetValue) * 100, 100)
            : 0

    return (
        <div className="h-full">
            <div
                className={`glass-effect rounded-xl p-6 border transition-all hover:scale-[1.02] h-full flex flex-col ${
                    achievement.unlocked
                        ? "border-primary hover:border-primary hover:shadow-[0_0_20px_rgba(167,139,250,0.3)]"
                        : "border-border hover:border-border/60"
                } ${achievement.unlocked ? "" : "opacity-70"}`}
            >
                {/* Top content */}
                <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div
                        className={`relative w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                            achievement.unlocked
                                ? "bg-gradient-to-br from-primary to-accent glow-animation"
                                : "bg-muted/20 border border-border"
                        }`}
                    >
                        {achievement.unlocked ? (
                            achievement.iconUrl ? (
                                <img
                                    src={achievement.iconUrl || "/placeholder.svg"}
                                    alt={achievement.name}
                                    className="w-10 h-10 object-contain"
                                />
                            ) : (
                                <Trophy className="w-8 h-8 text-white"/>
                            )
                        ) : (
                            <Lock className="w-8 h-8 text-muted-foreground"/>
                        )}
                        {achievement.unlocked && (
                            <div
                                className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                                <Zap className="w-3 h-3 text-white"/>
                            </div>
                        )}
                    </div>

                    {/* Title + description */}
                    <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-2">
                            <div className="flex-1 min-w-0">
                                <h3 className="text-lg font-bold text-foreground mb-1 line-clamp-1">
                                    {achievement.name}
                                </h3>
                                <p className="text-sm text-muted-foreground line-clamp-2">
                                    {achievement.description}
                                </p>
                            </div>

                            <div className="flex items-center gap-3 flex-shrink-0">
                                <span
                                    className={`px-3 py-1 rounded-lg text-xs font-medium ${rarity.bg} ${rarity.color}`}>
                                    {rarity.name}
                                </span>
                                <div className="flex items-center gap-1 text-accent">
                                    <Star className="w-4 h-4 fill-accent"/>
                                    <span className="font-bold">{achievement.points}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Spacer pushes bottom content down */}
                <div className="flex-1"/>

                {/* Bottom content */}
                {!achievement.unlocked &&
                    achievement.currentProgress !== null &&
                    achievement.targetValue && (
                        <div className="mt-4">
                            <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                                <span>Progress</span>
                                <span>
                                    {achievement.currentProgress} / {achievement.targetValue}
                                </span>
                            </div>
                            <div className="w-full h-2 bg-muted/20 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-[2000ms] ease-out shimmer-effect"
                                    style={{width: `${progressPercent}%`}}
                                />
                            </div>
                        </div>
                    )}

                {achievement.unlocked && achievement.completedAt && (
                    <p className="text-xs text-muted-foreground mt-4">
                        Unlocked on {new Date(achievement.completedAt).toLocaleDateString()}
                    </p>
                )}
            </div>
        </div>
    )
}