import {Star} from "lucide-react"
import type {Game} from "../../model/games/game.ts"

interface GamesListViewProps {
    games: Game[]
    onGameClick: (game: Game) => void
}

export default function GamesListView({games, onGameClick}: GamesListViewProps) {

    return (
        <div className="space-y-4">
            {games.map((game) => (
                <div
                    key={game.gameId}
                    onClick={() => onGameClick(game)}
                    className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 cursor-pointer hover:bg-white/10 hover:border-purple-500/50 transition-all"
                >
                    <div className="flex gap-4">
                        <img
                            src={game.iconUrl || "/placeholder.svg"}
                            alt={game.name}
                            className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-2">
                                <h3 className="text-lg font-bold text-white truncate">{game.name}</h3>
                                {game.favourite && (
                                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400 flex-shrink-0 ml-2"/>
                                )}
                            </div>
                            <p className="text-sm text-gray-400 mb-3 line-clamp-2">{game.description}</p>
                            <p className="text-xs text-gray-500">
                                Added {new Date(game.purchasedAt).toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}