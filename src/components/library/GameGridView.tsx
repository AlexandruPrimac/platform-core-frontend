import {Star} from "lucide-react"
import type {Game} from "../../model/games/game.ts"

interface GamesGridViewProps {
    games: Game[]
    onGameClick: (game: Game) => void
}

export default function GamesGridView({games, onGameClick}: GamesGridViewProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {games.map((game) => (
                <div
                    key={game.gameId}
                    onClick={() => onGameClick(game)}
                    className="group relative cursor-pointer h-74 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105"
                >
                    {/* Background image with overlay */}
                    <div className="absolute inset-0">
                        <img
                            src={game.iconUrl || "/placeholder.svg"}
                            alt={game.name}
                            className="w-full h-full object-cover group-hover:brightness-75 transition-all duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"/>
                    </div>

                    {/* Glass effect overlay */}
                    <div
                        className="absolute inset-0 bg-white/5 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>

                    {/* Content */}
                    <div className="absolute inset-0 flex flex-col justify-between p-4">
                        {/* Game name */}
                        <div>
                            <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors duration-300">
                                {game.name}
                            </h3>
                        </div>

                        {/* Favorite star */}
                        {game.favourite && (
                            <div className="flex justify-end">
                                <div className="bg-black/60 backdrop-blur-sm rounded-full p-2 border border-white/20">
                                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400"/>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Glow effect on hover */}
                    <div
                        className="absolute inset-0 border-2 border-purple-500 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300"/>
                </div>
            ))}
        </div>
    )
}