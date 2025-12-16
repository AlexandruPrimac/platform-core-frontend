import {Star} from "lucide-react"

interface Game {
    name: string
    description: string
    iconUrl?: string
    favourite: boolean
    purchasedAt: string
}

interface GameInfoCardProps {
    game: Game
}

export default function GameInfoCard({game}: GameInfoCardProps) {
    return (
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
    )
}