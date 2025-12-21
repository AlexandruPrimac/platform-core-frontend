import {api} from "../api.ts"
import type {Game, GameStatus, RegisterGameRequest, UpdateGameStatusRequest,} from "../../model/games/gameRegistry.ts"

/**
 * Base API path for game registry endpoints
 */
const API_BASE = "/api/game-registry"

/**
 * Register a new game in the platform registry
 * Used by developers and internal admin tools
 */
export async function registerGame(
    data: RegisterGameRequest
): Promise<Game> {
    const response = await api.post<Game>(
        `${API_BASE}/games`,
        data
    )
    return response.data
}

/**
 * Fetch games registered by the currently authenticated developer
 */
export async function getMyGames(): Promise<Game[]> {
    const response = await api.get<Game[]>(
        `${API_BASE}/my-games`
    )
    return response.data
}

/**
 * Fetch all registered games (admin access)
 */
export async function getAllGames(): Promise<Game[]> {
    const response = await api.get<Game[]>(
        `${API_BASE}/games`
    )
    return response.data
}

/**
 * Fetch only ACTIVE games (used for store / public listings)
 */
export async function getActiveGames(): Promise<Game[]> {
    const response = await api.get<Game[]>(
        `${API_BASE}/active`
    )
    return response.data
}

/**
 * Update the status of a registered game (approve / disable / maintenance)
 */
export async function updateGameStatus(
    gameId: string,
    status: GameStatus
): Promise<Game> {
    const payload: UpdateGameStatusRequest = {status}
    const response = await api.put<Game>(
        `${API_BASE}/games/${gameId}/status`,
        payload
    )
    return response.data
}
