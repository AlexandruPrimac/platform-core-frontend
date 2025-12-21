import {useQuery} from '@tanstack/react-query'
import type {Game} from '../../model/games/game.ts'
import {fetchPlayerGame} from '../../services/game/gameService.ts'

/**
 * Fetch game for a player, for the game overview page
 */
export function usePlayerGame(gameId?: string) {
    return useQuery<Game, Error>({
        queryKey: ['playerGame', gameId],
        queryFn: () => fetchPlayerGame(gameId as string),
        enabled: !!gameId,
        staleTime: 1000 * 60, // 1 minute
    })
}
