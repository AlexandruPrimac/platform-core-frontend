import {useQuery} from "@tanstack/react-query";
import {gameStatsApi} from "../../services/game/gameStatsService.ts";
import type {GameStats} from "../../model/games/gameStats.ts";

/**
 * Fetch aggregated game statistics for a player
 */
export const useGameStats = (playerId: string) =>
    useQuery<GameStats[]>({
        queryKey: ["gameStats", playerId],
        queryFn: () => gameStatsApi.getAllStats(playerId),
        enabled: !!playerId,
    });

/**
 * Fetch aggregated game statistics for a player
 */
export const useGameStatsByMostPlayed = (playerId: string) =>
    useQuery<GameStats[]>({
        queryKey: ["gameStats", "mostPlayed", playerId],
        queryFn: () => gameStatsApi.getStatsByMostPlayed(playerId),
        enabled: !!playerId,
    });

/**
 * Fetch game statistics sorted by total playtime
 */
export const useGameStatsByMostPlaytime = (playerId: string) =>
    useQuery<GameStats[]>({
        queryKey: ["gameStats", "mostPlaytime", playerId],
        queryFn: () => gameStatsApi.getStatsByMostPlaytime(playerId),
        enabled: !!playerId,
    });
