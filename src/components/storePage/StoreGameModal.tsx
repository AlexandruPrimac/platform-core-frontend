import {Info, ShoppingCart, X} from "lucide-react"
import type {StoreGame} from "../../services/storeService.ts";


interface StoreGameModalProps {
    game: StoreGame
    onClose: () => void
    onAddToCart: (game: StoreGame) => void
}

export default function StoreGameModal({game, onClose, onAddToCart}: StoreGameModalProps) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Blur Background */}
            <div className="absolute inset-0 bg-background/40 backdrop-blur-md" onClick={onClose} aria-hidden="true"/>

            {/* Modal Content */}
            <div
                className="relative z-10 bg-background border border-purple-500/30 rounded-2xl overflow-hidden shadow-2xl max-w-2xl w-full animate-in fade-in zoom-in-95 duration-300">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-20 p-2 bg-background/80 hover:bg-background border border-border rounded-lg transition-all hover:border-primary"
                >
                    <X className="w-5 h-5 text-foreground"/>
                </button>

                <div className="flex flex-col md:flex-row gap-6 p-6">
                    {/* Game Image */}
                    <div className="flex-shrink-0 w-full md:w-48">
                        <img
                            src={game.iconUrl || "/placeholder.svg?height=256&width=256&query=game"}
                            alt={game.name}
                            className="w-full aspect-square object-cover rounded-xl border border-purple-500/20"
                        />
                    </div>

                    {/* Game Info */}
                    <div className="flex-1 flex flex-col">
                        <h2 className="text-3xl font-bold text-foreground mb-2">{game.name}</h2>

                        <div className="flex items-center gap-2 mb-4">
                            <div className="px-3 py-1 bg-purple-500/20 border border-purple-500/40 rounded-full">
                                <span className="text-sm font-semibold text-purple-300">Available</span>
                            </div>
                        </div>

                        <p className="text-muted-foreground mb-6 leading-relaxed">{game.description}</p>

                        {/* Game Details */}
                        <div className="space-y-3 mb-6 pb-6 border-b border-border">
                            <div className="flex items-start gap-3">
                                <Info className="w-5 h-5 text-primary mt-0.5 flex-shrink-0"/>
                                <div>
                                    <p className="text-sm font-semibold text-foreground">Game Details</p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Classic board game experience with modern features and AI opponents
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 mt-auto">
                            <button
                                onClick={() => {
                                    onAddToCart(game)
                                    onClose()
                                }}
                                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 group"
                            >
                                <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform"/>
                                Add to Cart
                            </button>
                            <button
                                onClick={onClose}
                                className="px-6 py-3 bg-input border border-border hover:border-primary rounded-lg font-semibold text-foreground transition-all"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
