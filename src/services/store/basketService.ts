import {api} from "../api.ts"
import type {Basket} from "../../model/store/basket.ts";

/**
 * Service for managing shopping basket operations.
 * Matches backend: be.kdg.platform.platformcorebackend.store.adapater.in.BasketController
 */
export const basketService = {
    /** * Creates a new basket.
     * Backend: @PostMapping("/api/store")
     */
    createBasket: async (): Promise<Basket> => {
        const res = await api.post("/api/store");
        return res.data;
    },

    /** * Fetches basket by ID.
     * Backend: @GetMapping("/api/store/{basketId}")
     */
    getBasket: async (basketId: string): Promise<Basket> => {
        const res = await api.get(`/api/store/${basketId}`);
        return res.data;
    },

    /** * Adds a game to the basket.
     * Backend: @PostMapping("/api/store/{basketId}/items")
     * Body: { "gameId": "..." }
     */
    addItem: async (basketId: string, gameId: string): Promise<void> => {
        // Payload must match 'AddToBasketRequest' DTO in backend
        const body = {gameId};
        await api.post(`/api/store/${basketId}/items`, body);
    },

    /** * Removes a game from the basket.
     * Backend: @DeleteMapping("/api/store/{basketId}/items/{gameId}")
     */
    removeItem: async (basketId: string, gameId: string): Promise<void> => {
        await api.delete(`/api/store/${basketId}/items/${gameId}`);
    },

    /** * Clears all items from the basket.
     * Backend: @DeleteMapping("/api/store/{basketId}/items")
     */
    clearBasket: async (basketId: string): Promise<void> => {
        await api.delete(`/api/store/${basketId}/items`);
    },
};