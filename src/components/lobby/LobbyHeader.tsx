interface LobbyHeaderProps {
    isOwner: boolean
    isConnected: boolean
    lobbyStatus: string | null
}

export function LobbyHeader({isOwner}: LobbyHeaderProps) {
    return (
        <div className="text-center mb-10">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-balance">
                        <span
                            className="bg-gradient-to-r from-purple-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
                            Find Your Opponent
                        </span>
            </h1>
            <p className="text-muted-foreground mb-4">
                {isOwner
                    ? "Play against an AI opponent or invite a friend to this lobby."
                    : "You've joined the lobby! Waiting for the host to start the game."}
            </p>
        </div>
    )
}