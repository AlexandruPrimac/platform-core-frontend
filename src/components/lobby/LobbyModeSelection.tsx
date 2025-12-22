import type {LobbyMode} from "../../model/lobby/lobby.ts"
import {ModeCard} from "./ModeCard.tsx"

interface LobbyModeSelectionProps {
    mode: LobbyMode
    onSelectMode: (mode: LobbyMode) => void
}

export function LobbyModeSelection({mode, onSelectMode}: LobbyModeSelectionProps) {
    return (
        <div>
            <h2 className="text-lg font-semibold mb-3 text-foreground">Select game mode</h2>
            <p className="text-sm text-muted-foreground mb-4">
                Play against an AI opponent or invite a friend for multiplayer.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ModeCard
                    title="Play vs AI"
                    description="Instant match against an AI with adjustable difficulty."
                    selected={mode === "AI"}
                    onClick={() => onSelectMode("AI")}
                />
                <ModeCard
                    title="Multiplayer"
                    description="Create a lobby, share your invite link, and wait for a friend."
                    selected={mode === "MULTIPLAYER"}
                    onClick={() => onSelectMode("MULTIPLAYER")}
                />
            </div>
        </div>
    )
}