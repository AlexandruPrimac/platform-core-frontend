import {useQuery, type UseQueryResult} from "@tanstack/react-query"
import {fetchPlayerGames, type Game} from "../services/gameService"

export function useGames(): UseQueryResult<Game[], Error> {
    return useQuery({
        queryKey: ["playerGames"],
        queryFn: fetchPlayerGames,
        staleTime: 5 * 60 * 1000, // 5 minutes
        gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
    })
}
