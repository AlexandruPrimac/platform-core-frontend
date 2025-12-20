import type {LobbyMode} from "../../model/lobby/lobby.ts"

interface LobbyPlayerWaitingProps {
    mode: LobbyMode
}

export function LobbyPlayerWaiting({mode}: LobbyPlayerWaitingProps) {
    return (
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">
            <div className="text-6xl">⏳</div>
            <h2 className="text-2xl font-semibold text-foreground">
                You've Joined the Lobby!
            </h2>
            <p className="text-muted-foreground max-w-md">
                {mode === "UNDECIDED"
                    ? "Waiting for the host to select a game mode..."
                    : `Game mode selected: ${mode}. Waiting for the host to start the game...`}
            </p>
            <div className="mt-4 px-4 py-2 rounded-xl glass-effect border border-primary/30 text-primary text-sm">
                Connected as Player 2
            </div>
        </div>
    )
}