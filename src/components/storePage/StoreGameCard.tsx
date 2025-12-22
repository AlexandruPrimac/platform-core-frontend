import {ShoppingCart} from "lucide-react"
import type {StoreCatalogEntry} from "../../model/store/store.ts";

interface StoreGameCardProps {
    game: StoreCatalogEntry
    index: number
    isVisible: boolean
    isAddingToCart: boolean
    onCardClick: () => void
    onAddToCart: (e: React.MouseEvent) => void
}

export default function StoreGameCard({
                                          game,
                                          index,
                                          isVisible,
                                          isAddingToCart,
                                          onCardClick,
                                          onAddToCart
                                      }: StoreGameCardProps) {

    return (
        <div
            onClick={onCardClick}
            style={{
                transitionDelay: isVisible ? `${index * 30}ms` : "0ms",
            }}
            className={`group glass-effect border-2 border-border/50 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-500 cursor-pointer hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
        >
            <div className="relative h-75 overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
                <img
                    src={game.iconUrl || "/placeholder.svg?height=224&width=320&query=game"}
                    alt={game.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>

                {/* Price Badge */}
                <div className="absolute top-4 right-4">
                    <div
                        className="bg-background/90 backdrop-blur-sm border-2 border-primary/50 px-4 py-2 rounded-xl font-bold text-primary shadow-lg">
                        {game.price === 0 ? "Free" : `€${game.price.toFixed(2)}`}
                    </div>
                </div>
            </div>

            <div className="p-6">
                <div className="mb-3">
                    <span
                        className="inline-block text-xs font-semibold text-primary bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
                        {game.genre}
                    </span>
                </div>

                <h3 className="font-bold text-foreground text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-200 min-h-[3.5rem]">
                    {game.name}
                </h3>

                <p className="text-sm text-muted-foreground line-clamp-2 mb-4 min-h-[2.5rem]">
                    {game.description}
                </p>

                <button
                    onClick={onAddToCart}
                    disabled={isAddingToCart}
                    className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 disabled:from-primary/50 disabled:to-accent/50 text-primary-foreground px-4 py-3.5 rounded-xl font-semibold transition-all duration-300 text-sm flex items-center justify-center gap-2 group/btn hover:shadow-lg hover:shadow-primary/30 active:scale-95 border-2 border-transparent hover:border-white/10"
                >
                    <ShoppingCart className="w-4 h-4 group-hover/btn:scale-110 transition-transform"/>
                    {isAddingToCart ? "Adding..." : game.price === 0 ? "Get Free" : "Add to Cart"}
                </button>
            </div>
        </div>
    )
}