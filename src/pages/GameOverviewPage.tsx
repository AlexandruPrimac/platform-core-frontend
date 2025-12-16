import {useContext, useState} from "react"
import {useNavigate, useParams} from "react-router-dom"
import {ArrowLeft, Award, Lock, Star, Target, TrendingUp, Trophy, Zap} from "lucide-react"
import type {PlayerAchievement} from "../model/achievement"
import {usePlayerAchievements} from "../hooks/useAchievements.ts";
import Navbar from "../components/common/Navbar.tsx";
import SecurityContext from "../context/SecurityContext.ts";
import {usePlayerGame} from "../hooks/usePlayerGame.ts";

type FilterType = "all" | "unlocked" | "locked" | "in-progress"

export default function GameOverviewPage() {
    const {gameId} = useParams<{ gameId: string }>()
    const navigate = useNavigate()

    const {playerId} = useContext(SecurityContext);

    const {data: achievements = [], isLoading, error} = usePlayerAchievements(playerId, gameId)
    const [filter, setFilter] = useState<FilterType>("all")

    const {data: game} = usePlayerGame(gameId)

    // Calculate statistics
    const stats = {
        total: achievements.length,
        unlocked: achievements.filter((a) => a.unlocked).length,
        totalPoints: achievements.reduce((sum, a) => sum + (a.unlocked ? a.points : 0), 0),
        maxPoints: achievements.reduce((sum, a) => sum + a.points, 0),
        inProgress: achievements.filter((a) => !a.unlocked && a.currentProgress && a.targetValue).length,
    }

    // Filter achievements
    const filteredAchievements = achievements.filter((achievement) => {
        if (filter === "all") return true
        if (filter === "unlocked") return achievement.unlocked
        if (filter === "locked") return !achievement.unlocked
        if (filter === "in-progress") return !achievement.unlocked && achievement.currentProgress && achievement.targetValue
        return true
    })

    return (
        <div className="min-h-screen bg-background">
            <Navbar/>

            <main className="max-w-screen-2xl mx-auto px-6 pt-24 pb-12">

                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 group"
                >
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform"/>
                    <span className="font-medium">Back</span>
                </button>
                {/* Header with back button and title */}
                <div>
                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-center">
                            <span
                                className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                                Game Overview
                            </span>
                    </h1>
                    <p className="text-muted-foreground text-center pb-15 ">
                        Track your progress and earn rewards
                    </p>
                </div>
                {/* Game info */}
                {game && (
                    <div className="glass-effect rounded-xl p-6 border border-border mb-10 flex items-center gap-6">
                        {/* Game icon */}
                        <div className="w-20 h-20 rounded-xl overflow-hidden border border-border flex-shrink-0">
                            <img
                                src={game.iconUrl || "/placeholder.svg"}
                                alt={game.name}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Game details */}
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-1">
                                <h2 className="text-2xl font-bold text-foreground">
                                    {game.name}
                                </h2>

                                {game.favourite && (
                                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400"/>
                                )}
                            </div>

                            <p className="text-muted-foreground line-clamp-2">
                                {game.description}
                            </p>

                            <p className="text-xs text-muted-foreground mt-2">
                                Purchased on{" "}
                                {new Date(game.purchasedAt).toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                )}

                <div>
                    {/* Stats overview */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        <div
                            className="glass-effect rounded-xl p-4 border border-border hover:border-primary transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                                    <Trophy className="w-5 h-5 text-primary"/>
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-foreground">
                                        {stats.unlocked}/{stats.total}
                                    </p>
                                    <p className="text-xs text-muted-foreground">Unlocked</p>
                                </div>
                            </div>
                        </div>

                        <div
                            className="glass-effect rounded-xl p-4 border border-border hover:border-accent transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                                    <Star className="w-5 h-5 text-accent"/>
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-foreground">
                                        {stats.totalPoints}/{stats.maxPoints}
                                    </p>
                                    <p className="text-xs text-muted-foreground">Points</p>
                                </div>
                            </div>
                        </div>

                        <div
                            className="glass-effect rounded-xl p-4 border border-border hover:border-secondary transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                                    <TrendingUp className="w-5 h-5 text-secondary"/>
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-foreground">{stats.inProgress}</p>
                                    <p className="text-xs text-muted-foreground">In Progress</p>
                                </div>
                            </div>
                        </div>

                        <div
                            className="glass-effect rounded-xl p-4 border border-border hover:border-primary transition-colors">
                            <div className="flex items-center gap-3">
                                <div
                                    className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                                    <Target className="w-5 h-5 text-white"/>
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-foreground">
                                        {stats.total > 0 ? Math.round((stats.unlocked / stats.total) * 100) : 0}%
                                    </p>
                                    <p className="text-xs text-muted-foreground">Completion</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="flex flex-wrap gap-3 mb-8">
                        {(["all", "unlocked", "locked", "in-progress"] as FilterType[]).map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-4 py-2 rounded-lg font-medium transition-all capitalize ${
                                    filter === f
                                        ? "bg-primary text-primary-foreground"
                                        : "glass-effect border border-border text-foreground hover:border-primary"
                                }`}
                            >
                                {f === "in-progress" ? "In Progress" : f}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Achievements list */}
                {isLoading ? (
                    <div className="flex items-center justify-center py-24">
                        <div className="animate-spin">
                            <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full"/>
                        </div>
                    </div>
                ) : error ? (
                    <div className="glass-effect border border-destructive/30 rounded-xl p-8 text-center">
                        <Award className="w-16 h-16 text-destructive/50 mx-auto mb-4"/>
                        <p className="text-destructive font-medium text-lg">Failed to load achievements</p>
                        <p className="text-muted-foreground text-sm mt-2">Please try again later</p>
                    </div>
                ) : filteredAchievements.length === 0 ? (
                    <div className="text-center py-24">
                        <Trophy className="w-16 h-16 text-muted-foreground/40 mx-auto mb-4"/>
                        <p className="text-xl text-muted-foreground">No achievements found</p>
                        <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredAchievements.map((achievement) => (
                            <AchievementCard key={achievement.achievementKey} achievement={achievement}/>
                        ))}
                    </div>
                )}
            </main>
        </div>
    )
}

// Achievement card component
function AchievementCard({achievement}: { achievement: PlayerAchievement }) {
    const rarity = getRarity(achievement.points)

    const progressPercent =
        achievement.currentProgress && achievement.targetValue
            ? Math.min(
                (achievement.currentProgress / achievement.targetValue) * 100,
                100
            )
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
                                    className={`px-3 py-1 rounded-lg text-xs font-medium ${rarity.bg} ${rarity.color}`}
                                >
                                    {rarity.name}
                                </span>
                                <div className="flex items-center gap-1 text-accent">
                                    <Star className="w-4 h-4 fill-accent"/>
                                    <span className="font-bold">
                                        {achievement.points}
                                    </span>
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
                                    {achievement.currentProgress} /{" "}
                                    {achievement.targetValue}
                                </span>
                            </div>
                            <div className="w-full h-2 bg-muted/20 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500 shimmer-effect"
                                    style={{width: `${progressPercent}%`}}
                                />
                            </div>
                        </div>
                    )}

                {achievement.unlocked && achievement.completedAt && (
                    <p className="text-xs text-muted-foreground mt-4">
                        Unlocked on{" "}
                        {new Date(
                            achievement.completedAt
                        ).toLocaleDateString()}
                    </p>
                )}
            </div>
        </div>
    )
}


// Helper function to get rarity
function getRarity(points: number) {
    if (points >= 100) return {name: "Legendary", color: "text-yellow-400", bg: "bg-yellow-400/10"}
    if (points >= 50) return {name: "Epic", color: "text-purple-400", bg: "bg-purple-400/10"}
    if (points >= 25) return {name: "Rare", color: "text-blue-400", bg: "bg-blue-400/10"}
    return {name: "Common", color: "text-gray-400", bg: "bg-gray-400/10"}
}
