import {Clock, Gamepad2, Zap} from "lucide-react"
import {useScrollAnimation} from "../../hooks/useScrollAnimation.tsx";

interface GameSummaryStatsProps {
    moves: number
    durationSeconds: number
    randomValue: number
}

export function GameSummaryStats({moves, durationSeconds, randomValue}: GameSummaryStatsProps) {
    const {ref, isVisible} = useScrollAnimation()

    const formatDuration = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins}m ${secs}s`
    }

    const stats = [
        {
            icon: Gamepad2,
            label: "Moves",
            value: moves,
            color: "text-primary",
        },
        {
            icon: Clock,
            label: "Duration",
            value: formatDuration(durationSeconds),
            color: "text-accent",
        },
        {
            icon: Zap,
            label: "Efficiency",
            value: `${(randomValue * 100).toFixed(1)}%`,
            color: "text-secondary",
        },
    ]

    return (
        <div
            ref={ref}
            className={`transition-all duration-700 delay-100 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {stats.map((stat, index) => {
                    const Icon = stat.icon
                    return (
                        <div
                            key={index}
                            className="glass-effect p-6 rounded-lg border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:scale-105"
                            style={{animationDelay: `${index * 100}ms`}}
                        >
                            <div className="flex items-center justify-between mb-4">
                                <Icon className={`w-8 h-8 ${stat.color}`}/>
                                <span
                                    className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</span>
                            </div>
                            <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
