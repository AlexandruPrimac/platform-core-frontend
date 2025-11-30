import {api} from "./api"
import type {Basket} from "../model/basket.ts";
import type {AddToBasketRequest} from "../model/store.ts";

/**
 * Service for managing shopping basket operations
 */
export const basketService = {
    /** Creates a new basket */
    createBasket: async (): Promise<Basket> => {
        const res = await api.post("/api/store");
        return res.data;
    },

    /** Fetches basket by ID */
    getBasket: async (basketId: string): Promise<Basket> => {
        const res = await api.get(`/api/store/${basketId}`);
        return res.data;
    },

    /** Adds a game to the basket */
    addItem: async (basketId: string, gameId: string): Promise<void> => {
        const body: AddToBasketRequest = {gameId};
        await api.post(`/api/store/${basketId}/items`, body);
    },

    /** Removes a game from the basket */
    removeItem: async (basketId: string, gameId: string): Promise<void> => {
        await api.delete(`/api/store/${basketId}/items/${gameId}`);
    },

    /** Clears all items from the basket */
    clearBasket: async (basketId: string): Promise<void> => {
        await api.delete(`/api/store/${basketId}/items`);
    },
};
