"use client"

import {Star} from "lucide-react"
import type {Game} from "../../services/gameService.ts";


interface GameCardProps {
    game: Game
    onClick: () => void
}

export default function GameCard({game, onClick}: GameCardProps) {
    return (
        <div
            onClick={onClick}
            className="group relative cursor-pointer h-64 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105"
        >
            {/* Background image with overlay */}
            <div className="absolute inset-0">
                <img
                    src={game.iconUrl || "/placeholder.svg"}
                    alt={game.name}
                    className="w-full h-full object-cover group-hover:brightness-75 transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"/>
            </div>

            {/* Glass effect overlay */}
            <div
                className="absolute inset-0 glass-effect opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-between p-4">
                {/* Favorite star */}
                {game.favourite && (
                    <div className="flex justify-end">
                        <div className="bg-secondary/80 rounded-full p-2 backdrop-blur-sm">
                            <Star className="w-5 h-5 text-yellow-400 fill-yellow-400"/>
                        </div>
                    </div>
                )}

                {/* Game name */}
                <div>
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                        {game.name}
                    </h3>
                </div>
            </div>

            {/* Glow effect on hover */}
            <div
                className="absolute inset-0 border-2 border-primary opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300 glow-animation"/>
        </div>
    )
}
