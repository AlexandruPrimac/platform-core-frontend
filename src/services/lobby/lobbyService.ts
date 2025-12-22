import {api} from "../api.ts"
import type {LobbyResponse} from "../../model/lobby/lobbyResponse.ts";


/**
 * Create a new lobby for the authenticated player and given game.
 *
 * Backend:
 *  POST /api/lobbies
 *  Body: { "gameId": "<gameId>" }
 *  Auth: Bearer token (handled by api.ts / Axios interceptors)
 */
export async function createLobby(gameId: string): Promise<LobbyResponse> {
    const response = await api.post<LobbyResponse>("/api/lobbies", {gameId})
    return response.data
}


/**
 * Get lobby details by ID.
 */
export async function getLobbyById(lobbyId: string): Promise<LobbyResponse> {
    const response = await api.get<LobbyResponse>(`/api/lobbies/${lobbyId}`)
    return response.data
}