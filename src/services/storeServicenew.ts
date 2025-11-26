import {api} from "./api.ts";
import type {AddToBasketRequest, StoreCatalogEntry} from "../model/store.ts";
import type {Basket} from "../model/basket.ts";


export const StoreApi = {
    getAllGames: async (): Promise<StoreCatalogEntry[]> => {
        const res = await api.get("/api/store/games");
        return res.data;
    },

    getGameById: async (gameId: string): Promise<StoreCatalogEntry> => {
        const res = await api.get(`/api/store/games/${gameId}`);
        return res.data;
    },

    createBasket: async (): Promise<Basket> => {
        const res = await api.post("/api/store");
        return res.data;
    },

    getBasket: async (basketId: string): Promise<Basket> => {
        const res = await api.get(`/api/store/${basketId}`);
        return res.data;
    },

    addItem: async (basketId: string, gameId: string): Promise<void> => {
        const body: AddToBasketRequest = {gameId};
        await api.post(`/api/store/${basketId}/items`, body);
    },

    removeItem: async (basketId: string, gameId: string): Promise<void> => {
        await api.delete(`/api/store/${basketId}/items/${gameId}`);
    },

    clearBasket: async (basketId: string): Promise<void> => {
        await api.delete(`/api/store/${basketId}/items`);
    }
};
