import {api} from "../api.ts"
import type {GameStats} from "../../model/games/gameStats.ts"
import type {GameSessionStats} from "../../model/games/gameSessionStats.ts"

/**
 * Service for retrieving player and game statistics
 * Used by profile, dashboard, and game summary pages
 */
export const gameStatsApi = {
    /**
     * Fetch all aggregated statistics for a player
     */
    getAllStats: async (playerId: string): Promise<GameStats[]> => {
        const response = await api.get<GameStats[]>(
            `/api/players/${playerId}/stats`
        )
        return response.data
    },

    /**
     * Fetch player stats sorted by most played games
     */
    getStatsByMostPlayed: async (playerId: string): Promise<GameStats[]> => {
        const response = await api.get<GameStats[]>(
            `/api/players/${playerId}/stats/most-played`
        )
        return response.data
    },

    /**
     * Fetch player stats sorted by total playtime
     */
    getStatsByMostPlaytime: async (playerId: string): Promise<GameStats[]> => {
        const response = await api.get<GameStats[]>(
            `/api/players/${playerId}/stats/most-playtime`
        )
        return response.data
    },

    /**
     * Fetch detailed statistics for a specific game session (match)
     */
    getGameSessionStats: async (
        matchId: string
    ): Promise<GameSessionStats> => {
        const response = await api.get<GameSessionStats>(
            `/api/game-sessions/${matchId}/stats`
        )
        return response.data
    },
}
