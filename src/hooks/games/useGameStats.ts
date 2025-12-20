import {useQuery} from "@tanstack/react-query";
import {gameStatsApi} from "../../services/game/gameStatsService.ts";
import type {GameStats} from "../../model/games/gameStats.ts";

export const useGameStats = (playerId: string) =>
    useQuery<GameStats[]>({
        queryKey: ["gameStats", playerId],
        queryFn: () => gameStatsApi.getAllStats(playerId),
        enabled: !!playerId,
    });

export const useGameStatsByMostPlayed = (playerId: string) =>
    useQuery<GameStats[]>({
        queryKey: ["gameStats", "mostPlayed", playerId],
        queryFn: () => gameStatsApi.getStatsByMostPlayed(playerId),
        enabled: !!playerId,
    });

export const useGameStatsByMostPlaytime = (playerId: string) =>
    useQuery<GameStats[]>({
        queryKey: ["gameStats", "mostPlaytime", playerId],
        queryFn: () => gameStatsApi.getStatsByMostPlaytime(playerId),
        enabled: !!playerId,
    });
