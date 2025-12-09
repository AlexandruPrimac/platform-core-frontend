import {api} from "./api";
import type {GameStats} from "../model/gameStats";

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
};
