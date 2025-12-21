import {Box} from "lucide-react"
import type {Game} from "../../model/games/gameRegistry"

interface RegisteredGameCardProps {
    game: Game
}

export default function RegisteredGameCard({
                                               game,
                                           }: RegisteredGameCardProps) {
    return (
        <div className="glass-effect p-6 rounded-xl border border-white/5 flex justify-between items-center">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                    <Box size={24}/>
                </div>

                <div>
                    <h3 className="font-bold text-lg">{game.name}</h3>

                    <div className="flex gap-2 text-xs mt-1">
                        <StatusBadge status={game.status}/>
                        <MetaBadge>{game.genre}</MetaBadge>
                        <MetaBadge>€{game.price}</MetaBadge>
                    </div>
                </div>
            </div>

            <div className="text-right text-xs font-mono text-muted-foreground">
                <p>In: {game.inboundChannel}</p>
                <p>Out: {game.outboundChannel}</p>
            </div>
        </div>
    )
}

function StatusBadge({status}: { status: string }) {
    const styles =
        status === "ACTIVE"
            ? "border-green-500/50 text-green-400 bg-green-500/10"
            : status === "DISABLED"
                ? "border-red-500/50 text-red-400 bg-red-500/10"
                : "border-yellow-500/50 text-yellow-400 bg-yellow-500/10"

    return (
        <span className={`px-2 py-0.5 rounded-full border ${styles}`}>
            {status}
        </span>
    )
}

function MetaBadge({children}: { children: React.ReactNode }) {
    return (
        <span className="bg-white/5 px-2 py-0.5 rounded text-muted-foreground">
            {children}
        </span>
    )
}
