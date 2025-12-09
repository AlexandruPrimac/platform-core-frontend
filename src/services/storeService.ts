import {api} from "./api"
import type {StoreCatalogEntry} from "../model/store.ts";

/**
 * Service for store catalog operations
 */
export const storeService = {
    /** Fetches all games from the store catalog */
    getAllGames: async (): Promise<StoreCatalogEntry[]> => {
        const res = await api.get("/api/game-registry/active");
        return res.data;
    },

    /** Fetches a specific game by ID */
    getGameById: async (gameId: string): Promise<StoreCatalogEntry> => {
        const res = await api.get(`/api/game-registry/games/${gameId}`);
        return res.data;
    },
};