/**
 * Shape of the lobby DTO returned by /api/lobbies.
 * Adjust field names if your backend uses different ones.
 */
export interface LobbyResponse {
    id: string
    gameId: string
    ownerPlayerId: string
    opponentPlayerId: string | null
    inviteCode: string
    mode: string
    status: string
    createdAt: string
    updatedAt: string
}