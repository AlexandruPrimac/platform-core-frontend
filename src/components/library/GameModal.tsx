"use client"

import { useEffect, useState } from "react"
import { Star, X } from "lucide-react"
import type { Game } from "../../model/game.ts"
import { useNavigate } from "react-router-dom"
import { useGameFavourite } from "../../hooks/useGameFavorite.ts"
import { useCreateLobby } from "../../hooks/useCreateLobby.ts"
import { launchGameDirectly } from "../../services/gameService.ts"

interface GameModalProps {
    game: Game
    onClose: () => void
    onPlay: () => void
}

export default function GameModal({ game, onClose, onPlay }: GameModalProps) {
    const [isFavorite, setIsFavorite] = useState(game.favourite)
    const [isVisible, setIsVisible] = useState(false)
    const [isLaunching, setIsLaunching] = useState(false)
    const [launchError, setLaunchError] = useState<string | null>(null)
    const { toggleFavourite, isLoading } = useGameFavourite(game.gameId)

    const navigate = useNavigate()
    const {
        createLobbyForGame,
        isLoading: isCreatingLobby,
        error: createLobbyError
    } = useCreateLobby(game.gameId)

    const handleViewAchievements = () => {
        onClose()
        navigate(`/achievements/${game.gameId}`)
    }

    useEffect(() => {
        // Trigger animation after mount
        const timeout = setTimeout(() => setIsVisible(true), 10)
        return () => clearTimeout(timeout)
    }, [])

    useEffect(() => {
        // Sync local state with game prop
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsFavorite(game.favourite)
    }, [game.favourite])

    const handleClose = () => {
        setIsVisible(false)
        setTimeout(onClose, 300) // Wait for animation to complete
    }

    const handleToggleFavourite = () => {
        const newFavouriteState = !isFavorite
        setIsFavorite(newFavouriteState) // Optimistic update
        toggleFavourite(newFavouriteState)
    }

    const handlePlayNow = async () => {
        // Reset error state
        setLaunchError(null)

        // Debug logging to check externalAcl value
        console.log("Game data:", game)
        console.log("externalAcl value:", game.externalAcl)
        console.log("externalAcl type:", typeof game.externalAcl)

        // Check if game supports direct launch (externalAcl)
        if (game.externalAcl) {
            // Direct launch flow (no lobby)
            console.log("Using direct launch flow")
            try {
                setIsLaunching(true)
                const { redirectUrl } = await launchGameDirectly(game.gameId)

                // Let parent know game was launched
                onPlay()

                // Navigate directly to game
                navigate(redirectUrl)
            } catch (error) {
                console.error("Error launching game:", error)
                setLaunchError("Failed to launch game. Please try again.")
            } finally {
                setIsLaunching(false)
            }
        } else {
            // Lobby flow (existing behavior)
            console.log("Using lobby flow, externalAcl is:", game.externalAcl)
            const lobby = await createLobbyForGame()
            if (!lobby) {
                return
            }

            // Let parent know something was played
            onPlay()

            // Navigate to /lobby/{id}
            navigate(`/lobby/${lobby.id}`)
        }
    }

    return (
        <>
            {/* Blurred background */}
            <div
                className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 ${
                    isVisible ? "opacity-100" : "opacity-0"
                }`}
                onClick={handleClose}
            />

            {/* Modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
                <div
                    className={`w-full max-w-2xl pointer-events-auto transition-all duration-500 ${
                        isVisible
                            ? "opacity-100 scale-100 translate-y-0"
                            : "opacity-0 scale-90 translate-y-8"
                    }`}
                    style={{
                        transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)"
                    }}
                >
                    <div className="glass-effect rounded-2xl overflow-hidden border border-primary/30">
                        {/* Image section */}
                        <div className="relative h-64 md:h-80 overflow-hidden">
                            <img
                                src={game.iconUrl || "/placeholder.svg"}
                                alt={game.name}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

                            {/* Close button */}
                            <button
                                onClick={handleClose}
                                className="absolute top-4 right-4 bg-destructive/80 hover:bg-destructive rounded-full p-2 transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            {/* Favorite button */}
                            <button
                                onClick={handleToggleFavourite}
                                disabled={isLoading}
                                className="absolute top-4 left-4 bg-secondary/80 hover:bg-secondary rounded-full p-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Star
                                    className={`w-5 h-5 transition-all ${
                                        isFavorite ? "fill-yellow-400 text-yellow-400" : "text-foreground"
                                    } ${isLoading ? "animate-pulse" : ""}`}
                                />
                            </button>
                        </div>

                        {/* Content section */}
                        <div className="p-6 md:p-8 space-y-6">
                            {/* Title */}
                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                                    {game.name}
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    Purchased on {new Date(game.purchasedAt).toLocaleDateString()}
                                </p>
                            </div>

                            {/* Description */}
                            <p className="text-foreground/90 leading-relaxed text-lg">
                                {game.description}
                            </p>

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

                            {/* Action buttons */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {/* Play button */}
                                <button
                                    type="button"
                                    onClick={handlePlayNow}
                                    disabled={isCreatingLobby || isLaunching}
                                    className="w-full py-2 bg-purple-500/20 border border-purple-400/50 text-purple-300 rounded-lg font-semibold hover:bg-purple-500 hover:text-white transition-all flex justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    {isLaunching ? "Launching game..." : isCreatingLobby ? "Creating lobby..." : "Play Now"}
                                </button>

                                {/* Achievements button */}
                                <button
                                    type="button"
                                    onClick={handleViewAchievements}
                                    className="w-full py-2 bg-blue-500/20 border border-blue-400/50 text-blue-300 rounded-lg font-semibold hover:bg-blue-500 hover:text-white transition-all flex justify-center"
                                >
                                    Overview
                                </button>
                            </div>

                            {(createLobbyError || launchError) && (
                                <p className="mt-2 text-sm text-red-400 text-center">
                                    {launchError || createLobbyError}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}