import {api} from "./api"
import type {StoreCatalogEntry} from "../model/store.ts";


export const storeService = {
    getAllGames: async (): Promise<StoreCatalogEntry[]> => {
        const res = await api.get("/api/store/games");
        return res.data;
    },

    getGameById: async (gameId: string): Promise<StoreCatalogEntry> => {
        const res = await api.get(`/api/store/games/${gameId}`);
        return res.data;
    },
};
