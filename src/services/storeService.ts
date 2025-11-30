import {api} from "./api"
import type {StoreCatalogEntry} from "../model/store.ts";

/**
 * Service for store catalog operations
 */
export const storeService = {
    /** Fetches all games from the store catalog */
    getAllGames: async (): Promise<StoreCatalogEntry[]> => {
        const res = await api.get("/api/store/games");
        return res.data;
    },

    /** Fetches a specific game by ID */
    getGameById: async (gameId: string): Promise<StoreCatalogEntry> => {
        const res = await api.get(`/api/store/games/${gameId}`);
        return res.data;
    },
};