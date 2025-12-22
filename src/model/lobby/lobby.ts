/**
 * Mirrors the Java LobbyStatus enum.
 * Adjust if you add/remove states server-side.
 */
export type LobbyStatus =
    | "OPEN"
    | "WAITING_FOR_PLAYER"
    | "READY_TO_START"
    | "STARTED"
    | "CANCELLED";

/**
 * Type-safe representation of the LobbyEvent record sent by the backend.
 *
 * Java:
 *   record LobbyEvent(
 *       String lobbyId,
 *       LobbyStatus status,
 *       UUID ownerPlayerId,
 *       UUID opponentPlayerId,
 *       String redirectUrlForOwner,
 *       String redirectUrlForOpponent
 *   )
 */
export interface LobbyEvent {
    lobbyId: string;
    status: LobbyStatus;
    lobbyMode: LobbyMode;
    aiDifficulty: Difficulty
    ownerPlayerId: string;
    opponentPlayerId: string | null;
    redirectUrlForOwner: string | null;
    redirectUrlForOpponent: string | null;
    matchId?: string; // Added to receive matchId when game starts
}

/**
 * Event sent by backend when the game instance is ready.
 * Sent to: /topic/game-sessions/{matchId}
 */
export interface GameReadyEvent {
    type: "GAME_READY";
    matchId: string;
    gameId: string;
    status: "READY";
    players: Array<{
        playerId: string;
        playerUrl: string;
    }>;
}

export type LobbyMode = "UNDECIDED" | "AI" | "MULTIPLAYER";
export type Difficulty = "EASY" | "MEDIUM" | "HARD" | "VERY_HARD" | "NON";
