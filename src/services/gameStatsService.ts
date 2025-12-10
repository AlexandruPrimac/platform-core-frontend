import {api} from "./api";
import type {GameStats} from "../model/gameStats";
import type {GameSessionStats} from "../model/gameSessionStats";

export const gameStatsApi = {
    getAllStats: async (playerId: string): Promise<GameStats[]> => {
        const response = await api.get<GameStats[]>(`/api/players/${playerId}/stats`);
        return response.data;
    },

    getStatsByMostPlayed: async (playerId: string): Promise<GameStats[]> => {
        const response = await api.get<GameStats[]>(`/api/players/${playerId}/stats/most-played`);
        return response.data;
    },

    getStatsByMostPlaytime: async (playerId: string): Promise<GameStats[]> => {
        const response = await api.get<GameStats[]>(`/api/players/${playerId}/stats/most-playtime`);
        return response.data;
    },

    getGameSessionStats: async (matchId: string): Promise<GameSessionStats> => {
        const response = await api.get<GameSessionStats>(`/api/game-sessions/${matchId}/stats`);
        return response.data;
    },
};
