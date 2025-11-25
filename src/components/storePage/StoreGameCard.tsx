import {ShoppingCart} from "lucide-react"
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
            className="group cursor-pointer relative h-64 rounded-xl overflow-hidden bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20"
        >
            {/* Game Image */}
            <img
                src={game.iconUrl || "/placeholder.svg?height=256&width=256&query=game"}
                alt={game.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />

            {/* Overlay */}
            <div
                className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2">{game.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">{game.description}</p>
            </div>

            {/* Game Title Badge */}
            <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-background/80 to-transparent p-3">
                <h3 className="text-sm font-bold text-foreground line-clamp-2">{game.name}</h3>
            </div>

            {/* Add to Cart Button */}
            <button
                onClick={(e) => {
                    e.stopPropagation()
                    onAddToCart?.(game)
                }}
                className="absolute bottom-3 right-3 bg-primary hover:bg-primary/90 text-primary-foreground p-2 rounded-lg transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300"
                title="Add to cart"
            >
                <ShoppingCart className="w-5 h-5"/>
            </button>
        </div>
    )
}
