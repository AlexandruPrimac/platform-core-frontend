import {useQuery, type UseQueryResult} from "@tanstack/react-query"
import type {Game} from "../../model/games/game.ts";
import {fetchPlayerGames} from "../../services/game/gameService.ts";

/**
 * Fetches all games available to the player
 */
export function useGames(): UseQueryResult<Game[], Error> {
    return useQuery({
        queryKey: ["playerGames"],
        queryFn: fetchPlayerGames,
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    })
}