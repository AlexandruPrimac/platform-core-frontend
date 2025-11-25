import {ShoppingCart, Tag} from "lucide-react"
import type {StoreGame} from "../../services/storeService.ts";

interface StoreGameCardProps {
    game: StoreGame
    onClick: (game: StoreGame) => void
    onAddToCart?: (game: StoreGame) => void
}

export default function StoreGameCard({game, onClick, onAddToCart}: StoreGameCardProps) {
    return (
        <div
            onClick={() => onClick(game)}
            className="group relative cursor-pointer h-80 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105"
        >
            {/* Background image with overlay */}
            <div className="absolute inset-0">
                <img
                    src={game.iconUrl || "/placeholder.svg?height=400&width=400&query=game"}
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
                {/* Top section - Genre badge */}
                <div className="flex justify-between items-start">
                    {game.genre && (
                        <div
                            className="bg-purple-500/90 backdrop-blur-sm border border-purple-400/30 rounded-full px-3 py-1">
                            <span className="text-xs font-bold text-white uppercase tracking-wide">
                                {game.genre}
                            </span>
                        </div>
                    )}
                </div>

                {/* Bottom section */}
                <div className="space-y-3">
                    {/* Game name and price */}
                    <div className="space-y-2">
                        <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors duration-300 line-clamp-2">
                            {game.name}
                        </h3>

                        {/* Description - shown on hover */}
                        <p className="text-sm text-white/80 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            {game.description}
                        </p>

                        {game.price && (
                            <div className="flex items-center gap-2">
                                <Tag className="w-4 h-4 text-green-400"/>
                                <span className="text-lg font-bold text-green-400">
                                    ${game.price}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Action button - shown on hover */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation()
                            onAddToCart?.(game)
                        }}
                        className="w-full bg-purple-500 hover:bg-purple-600 text-white px-4 py-2.5 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300 shadow-lg"
                    >
                        <ShoppingCart className="w-4 h-4"/>
                        <span className="text-sm">Add to Cart</span>
                    </button>
                </div>
            </div>

            {/* Glow effect on hover */}
            <div
                className="absolute inset-0 border-2 border-purple-500 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300"/>
        </div>
    )
}