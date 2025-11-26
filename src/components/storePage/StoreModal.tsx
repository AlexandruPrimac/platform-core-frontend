import {Gamepad2, Info, ShoppingCart, Tag, X} from "lucide-react"
import type {StoreCatalogEntry} from "../../model/store.ts";


interface StoreGameModalProps {
    game: StoreCatalogEntry
    isAddingToCart: boolean
    onClose: () => void
    onAddToCart: () => void
}

export default function StoreGameModal({game, isAddingToCart, onClose, onAddToCart}: StoreGameModalProps) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-background/80 backdrop-blur-md animate-in fade-in duration-300"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div
                className="relative z-10 bg-background border-2 border-primary/30 rounded-2xl overflow-hidden shadow-2xl max-w-4xl w-full animate-in zoom-in-95 slide-in-from-bottom-8 duration-500"
                style={{
                    animation: 'modalSlideIn 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-20 p-2.5 bg-background/90 hover:bg-background border-2 border-border hover:border-primary rounded-xl transition-all shadow-lg"
                >
                    <X className="w-5 h-5 text-foreground"/>
                </button>

                <div className="flex flex-col md:flex-row">
                    {/* Game Image */}
                    <div className="md:w-2/5 relative overflow-hidden">
                        <div
                            className="aspect-[3/4] md:aspect-auto md:h-full relative bg-gradient-to-br from-primary/10 to-accent/10"
                            style={{
                                animation: 'imageSlideIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both'
                            }}
                        >
                            <img
                                src={game.imageUrl || "/placeholder.svg?height=600&width=400&query=game"}
                                alt={game.name}
                                className="w-full h-full object-cover"
                                style={{
                                    animation: 'imageZoom 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both'
                                }}
                            />
                            <div
                                className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"/>
                        </div>
                    </div>

                    {/* Game Info */}
                    <div className="flex-1 p-8 flex flex-col"
                         style={{
                             animation: 'contentSlideIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both'
                         }}
                    >
                        <div className="mb-4"
                             style={{
                                 animation: 'fadeSlideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both'
                             }}
                        >
                            <span
                                className="inline-block text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
                                {game.genre}
                            </span>
                        </div>

                        <h2 className="text-4xl font-bold text-foreground mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
                            style={{
                                animation: 'fadeSlideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.35s both'
                            }}
                        >
                            {game.name}
                        </h2>

                        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border"
                             style={{
                                 animation: 'fadeSlideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both'
                             }}
                        >
                            <div className="flex items-center gap-2">
                                <Tag className="w-5 h-5 text-primary"/>
                                <span className="text-3xl font-bold text-primary">
                                    {game.price === 0 ? "Free" : `€${game.price.toFixed(2)}`}
                                </span>
                            </div>
                        </div>

                        <div className="space-y-6 mb-8 flex-1"
                             style={{
                                 animation: 'fadeSlideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.45s both'
                             }}
                        >
                            <div>
                                <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                                    <Info className="w-4 h-4 text-primary"/>
                                    Description
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    {game.description}
                                </p>
                            </div>

                            {game.rules && (
                                <div>
                                    <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                                        <Gamepad2 className="w-4 h-4 text-primary"/>
                                        Rules
                                    </h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {game.rules}
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 mt-auto"
                             style={{
                                 animation: 'fadeSlideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.5s both'
                             }}
                        >
                            <button
                                onClick={onAddToCart}
                                disabled={isAddingToCart}
                                className="flex-1 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 disabled:from-primary/50 disabled:to-accent/50 text-primary-foreground px-6 py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 group border-2 border-transparent hover:border-white/10 shadow-lg hover:shadow-primary/30"
                            >
                                <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform"/>
                                {isAddingToCart ? "Adding..." : game.price === 0 ? "Get Free" : "Add to Cart"}
                            </button>
                            <button
                                onClick={onClose}
                                className="px-6 py-4 bg-input border-2 border-border hover:border-primary rounded-xl font-semibold text-foreground transition-all hover:bg-primary/5"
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