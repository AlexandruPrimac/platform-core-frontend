import {api} from "../api.ts"
import type {PlayerAchievement} from "../../model/games/achievement.ts"

/**
 * Service for retrieving achievement data
 */
export const achievementService = {
    /**
     * Fetch achievements for a specific player and game
     * Includes unlocked, locked, and in-progress achievements
     */
    async getPlayerAchievements(
        playerId: string,
        gameId: string
    ): Promise<PlayerAchievement[]> {
        const response = await api.get<PlayerAchievement[]>(
            `/api/players/${playerId}/games/${gameId}/achievements`
        )
        return response.data
    },
}
