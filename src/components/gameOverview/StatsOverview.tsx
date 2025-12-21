import {Star, Target, TrendingUp, Trophy} from "lucide-react"

interface Stats {
    total: number
    unlocked: number
    totalPoints: number
    maxPoints: number
    inProgress: number
}

interface StatsOverviewProps {
    stats: Stats
}

export default function StatsOverview({stats}: StatsOverviewProps) {
    const completionPercentage = stats.total > 0
        ? Math.round((stats.unlocked / stats.total) * 100)
        : 0

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="glass-effect rounded-xl p-4 border border-border hover:border-primary transition-colors">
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

            <div className="glass-effect rounded-xl p-4 border border-border hover:border-accent transition-colors">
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

            <div className="glass-effect rounded-xl p-4 border border-border hover:border-secondary transition-colors">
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

            <div className="glass-effect rounded-xl p-4 border border-border hover:border-primary transition-colors">
                <div className="flex items-center gap-3">
                    <div
                        className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                        <Target className="w-5 h-5 text-white"/>
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-foreground">
                            {completionPercentage}%
                        </p>
                        <p className="text-xs text-muted-foreground">Completion</p>
                    </div>
                </div>
            </div>
        </div>
    )
}