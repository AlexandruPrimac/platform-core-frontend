"use client"

import {useState} from "react"
import {Play, Star, X} from "lucide-react"
import type {Game} from "../../services/gameService.ts";


interface GameModalProps {
    game: Game
    onClose: () => void
    onPlay: () => void
}

export default function GameModal({game, onClose, onPlay}: GameModalProps) {
    const [isFavorite, setIsFavorite] = useState(game.favourite)

    return (
        <>
            {/* Blurred background */}
            <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div className="animate-in fade-in zoom-in duration-300 w-full max-w-2xl">
                    <div className="glass-effect rounded-2xl overflow-hidden border border-primary/30">
                        {/* Image section */}
                        <div className="relative h-64 md:h-80 overflow-hidden">
                            <img src={game.iconUrl || "/placeholder.svg"} alt={game.name}
                                 className="w-full h-full object-cover"/>
                            <div
                                className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"/>

                            {/* Close button */}
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 bg-destructive/80 hover:bg-destructive rounded-full p-2 transition-colors"
                            >
                                <X className="w-5 h-5"/>
                            </button>

                            {/* Favorite button */}
                            <button
                                onClick={() => setIsFavorite(!isFavorite)}
                                className="absolute top-4 left-4 bg-secondary/80 hover:bg-secondary rounded-full p-2 transition-colors"
                            >
                                <Star
                                    className={`w-5 h-5 ${isFavorite ? "fill-yellow-400 text-yellow-400" : "text-foreground"}`}/>
                            </button>
                        </div>

                        {/* Content section */}
                        <div className="p-6 md:p-8 space-y-6">
                            {/* Title */}
                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{game.name}</h2>
                                <p className="text-sm text-muted-foreground">
                                    Purchased on {new Date(game.purchasedAt).toLocaleDateString()}
                                </p>
                            </div>

                            {/* Description */}
                            <p className="text-foreground/90 leading-relaxed text-lg">{game.description}</p>

                            {/* Stats */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-secondary/20 rounded-lg p-4 border border-secondary/30">
                                    <p className="text-muted-foreground text-sm mb-1">Players</p>
                                    <p className="text-2xl font-bold text-primary">2-4</p>
                                </div>
                                <div className="bg-accent/20 rounded-lg p-4 border border-accent/30">
                                    <p className="text-muted-foreground text-sm mb-1">Duration</p>
                                    <p className="text-2xl font-bold text-accent">15-45 min</p>
                                </div>
                            </div>

                            {/* Play button */}
                            <button
                                onClick={onPlay}
                                className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold py-3 px-6 rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 flex items-center justify-center gap-2 text-lg"
                            >
                                <Play className="w-5 h-5"/>
                                Play Game
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
