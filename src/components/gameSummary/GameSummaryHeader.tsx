import {Skull, Trophy} from "lucide-react"
import {useScrollAnimation} from "../../hooks/animation/useScrollAnimation.ts";

interface GameSummaryHeaderProps {
    matchId: string
    winnerId: string
    winnerName: string
    currentPlayerId: string
}

export function GameSummaryHeader({matchId, winnerId, winnerName, currentPlayerId}: GameSummaryHeaderProps) {
    const {ref, isVisible} = useScrollAnimation()

    const isPlayerWinner = winnerId === currentPlayerId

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
                    <Skull className="w-16 h-16 text-destructive"/>
                )}
            </div>
            <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                {isPlayerWinner ? "Victory!" : "Defeat"}
            </h1>
            <p className="text-muted-foreground text-lg mb-2">
                Winner: <span className="text-primary font-semibold">{winnerName}</span>
            </p>
            <p className="text-muted-foreground text-sm">
                Match ID: <span className="text-primary font-mono">{matchId}</span>
            </p>
        </div>
    )
}
