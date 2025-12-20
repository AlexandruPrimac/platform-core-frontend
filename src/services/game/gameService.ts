import {keycloak} from "../../context/security/SecurityContextProvider.tsx"
import type {Game} from "../../model/games/game.ts"
import {api} from "../api.ts";

/**
 * Get the current player ID from the Keycloak token
 */
function getPlayerId(): string {
    if (!keycloak.tokenParsed?.sub) {
        throw new Error("Player ID not found in token")
    }
    return keycloak.tokenParsed.sub
}

/**
 * Fetch all games for the current player
 */
export async function fetchPlayerGames(): Promise<Game[]> {
    const playerId = getPlayerId()
    const response = await api.get(`/api/players/${playerId}/games`)
    return response.data.games
}

/**
 * Mark a game as favourite for the authenticated player
 */
export async function addGameToFavourites(gameId: string): Promise<void> {
    await api.post(`/api/players/me/favourites/${gameId}`)
}

/**
 * Remove a game from favourites for the authenticated player
 */
export async function removeGameFromFavourites(gameId: string): Promise<void> {
    await api.delete(`/api/players/me/favourites/${gameId}`)
}

/**
 * Toggle favourite status for a game
 */
export async function toggleGameFavourite(gameId: string, favourite: boolean): Promise<void> {
    if (favourite) {
        await addGameToFavourites(gameId)
    } else {
        await removeGameFromFavourites(gameId)
    }
}

/**
 * Response from direct game launch API
 */
export interface DirectLaunchResponse {
    matchId: string;
    redirectUrl: string;
}

/**
 * Launch a game directly without lobby (for games with externalAcl enabled)
 */
export async function launchGameDirectly(gameId: string): Promise<DirectLaunchResponse> {
    const response = await api.post<DirectLaunchResponse>(`/api/games/${gameId}/play`)
    return response.data
}

/**
 * Fetch a specific game for the authenticated player
 */
export async function fetchPlayerGame(gameId: string): Promise<Game> {
    const playerId = getPlayerId()

    const response = await api.get<Game>(
        `/api/players/${playerId}/games/${gameId}`
    )

    return response.data
}