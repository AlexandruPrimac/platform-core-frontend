interface LobbyHeaderProps {
    isOwner: boolean
    isConnected: boolean
    lobbyStatus: string | null
}

export function LobbyHeader({isOwner, isConnected, lobbyStatus}: LobbyHeaderProps) {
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

            {/* WebSocket status */}
            <div className="inline-flex flex-col items-center gap-1 text-sm text-muted-foreground">
        <span>
          WebSocket:{" "}
            <span className={isConnected ? "text-green-400" : "text-red-400"}>
            {isConnected ? "Connected" : "Disconnected"}
          </span>
        </span>

                {lobbyStatus && (
                    <span>
            Lobby status:{" "}
                        <span className="font-semibold text-foreground">{lobbyStatus}</span>
          </span>
                )}

                <span>
          Role:{" "}
                    <span className="font-semibold text-foreground">
            {isOwner ? "Host (Player 1)" : "Guest (Player 2)"}
          </span>
        </span>
            </div>
        </div>
    )
}