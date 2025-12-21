import type {Difficulty, LobbyMode} from "../../model/lobby/lobby.ts"

interface LobbyStartSectionProps {
    mode: LobbyMode
    difficulty: Difficulty | null
    isOpponentJoined: boolean
    isAiReady: boolean
    isMultiReady: boolean
    onStartGame: () => void
}

export function LobbyStartSection({
                                      mode,
                                      difficulty,
                                      isOpponentJoined,
                                      isAiReady,
                                      isMultiReady,
                                      onStartGame
                                  }: LobbyStartSectionProps) {

    return (
        <div className="border-t border-border pt-4 flex items-center justify-between gap-4">
            <div className="text-xs text-muted-foreground">
                {mode === "AI" && !isAiReady && (
                    <span>Select a difficulty to start.</span>
                )}
                {mode === "AI" && isAiReady && (
                    <span>
            You are ready to play vs{" "}
                        <span className="font-semibold text-foreground">{difficulty}</span> AI.
          </span>
                )}
                {mode === "MULTIPLAYER" && !isOpponentJoined && (
                    <span>Waiting for a second player to join your lobby…</span>
                )}
                {mode === "MULTIPLAYER" && isOpponentJoined && (
                    <span>
            Opponent found! Start the match when you&apos;re ready.
          </span>
                )}
                {mode === "UNDECIDED" && (
                    <span>Select a mode to prepare your game.</span>
                )}
            </div>

            <button
                type="button"
                disabled={!(isAiReady || isMultiReady)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isAiReady || isMultiReady
                        ? "bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-primary/50"
                        : "bg-muted text-muted-foreground cursor-not-allowed opacity-50"
                }`}
                onClick={onStartGame}
            >
                Start game
            </button>
        </div>
    )
}