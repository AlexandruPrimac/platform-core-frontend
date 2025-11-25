import {Trophy, Zap} from "lucide-react"
import {useScrollAnimation} from "../../hooks/useScrollAnimation.tsx";

interface GameSummaryHeaderProps {
    matchId: string
    winner: string
    playerName?: string
}

export function GameSummaryHeader({matchId, winner, playerName}: GameSummaryHeaderProps) {
    const {ref, isVisible} = useScrollAnimation()

    const isPlayerWinner = winner === playerName

    return (
        <div
            ref={ref}
            className={`text-center mb-12 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
            <div className="flex justify-center mb-6">
                {isPlayerWinner ? (
                    <Trophy className="w-16 h-16 text-primary glow-animation"/>
                ) : (
                    <Zap className="w-16 h-16 text-accent"/>
                )}
            </div>
            <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                {isPlayerWinner ? "Victory!" : "Defeat"}
            </h1>
            <p className="text-muted-foreground text-lg">
                Match ID: <span className="text-primary font-mono">{matchId}</span>
            </p>
        </div>
    )
}
