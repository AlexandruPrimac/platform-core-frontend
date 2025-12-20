import {useQuery} from '@tanstack/react-query'
import {achievementService} from '../../services/game/achievementService.ts'
import type {PlayerAchievement} from '../../model/games/achievement.ts'

export function usePlayerAchievements(
    playerId?: string | null,
    gameId?: string
) {
    return useQuery<PlayerAchievement[], Error>({
        queryKey: ['playerAchievements', playerId, gameId],
        queryFn: () =>
            achievementService.getPlayerAchievements(
                playerId as string,
                gameId as string
            ),
        enabled: !!playerId && !!gameId,
        staleTime: 1000 * 60, // 1 minute
        retry: 1,
    })
}
