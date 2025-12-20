import {api} from "../api.ts"
import type {StoreCatalogEntry} from "../../model/store/store.ts";

/**
 * Service for store catalog operations
 */
export const storeService = {
    /** Fetches all games from the store catalog */
    getAllGames: async (): Promise<StoreCatalogEntry[]> => {
        const res = await api.get("/api/store/games");
        return res.data;
    }
};