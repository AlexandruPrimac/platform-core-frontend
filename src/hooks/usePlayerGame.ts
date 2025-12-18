import {useQuery} from '@tanstack/react-query'
import type {Game} from '../model/game'
import {fetchPlayerGame} from '../services/gameService'

export function usePlayerGame(gameId?: string) {
    return useQuery<Game, Error>({
        queryKey: ['playerGame', gameId],
        queryFn: () => fetchPlayerGame(gameId as string),
        enabled: !!gameId,
        staleTime: 1000 * 60, // 1 minute
    })
}
