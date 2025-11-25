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
    ownerPlayerId: string;
    opponentPlayerId: string | null;
    redirectUrlForOwner: string | null;
    redirectUrlForOpponent: string | null;
}

export type LobbyMode = "UNDECIDED" | "AI" | "MULTIPLAYER";
export type Difficulty = "EASY" | "NORMAL" | "HARD";
