import {api} from './api'
import type {PlayerAchievement} from '../model/achievement'

export const achievementService = {
    async getPlayerAchievements(
        playerId: string,
        gameId: string
    ): Promise<PlayerAchievement[]> {
        const response = await api.get<PlayerAchievement[]>(
            `/api/players/${playerId}/games/${gameId}/achievements`
        )
        return response.data
    }
}
