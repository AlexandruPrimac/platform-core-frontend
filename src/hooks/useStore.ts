import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useEnsureBasket} from "./useEnsureBasket.ts";
import {storeService} from "../services/storeService.ts";
import {basketService} from "../services/basketService.ts";

/**
 * Fetches all available games from the store catalog
 */
export const useGames = () =>
    useQuery({
        queryKey: ["games"],
        queryFn: storeService.getAllGames,
    });

/**
 * Fetches basket details by ID
 */
export const useBasket = (basketId: string) =>
    useQuery({
        queryKey: ["basket", basketId],
        queryFn: () => basketService.getBasket(basketId),
        enabled: !!basketId,
    });

/**
 * Adds a game to the basket. Creates basket if it doesn't exist.
 */
export const useAddToBasket = () => {
    const qc = useQueryClient();
    const ensureBasket = useEnsureBasket();

    return useMutation({
        mutationFn: async (gameId: string) => {
            try {
                // Ensure basket exists and get the ID
                const realBasketId = await ensureBasket();
                console.log("Adding game to basket:", gameId, "basketId:", realBasketId);

                // Make sure we have a valid basketId
                if (!realBasketId) {
                    throw new Error("Failed to get basket ID");
                }

                await basketService.addItem(realBasketId, gameId);
            } catch (error) {
                console.error("Failed to add item:", error);
                throw error;
            }
        },
        onSuccess: () => {
            qc.invalidateQueries({queryKey: ["basket"]});
        },
    });
};

/**
 * Removes a game from the basket
 */
export const useRemoveFromBasket = (basketId: string) => {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: (gameId: string) =>
            basketService.removeItem(basketId, gameId),
        onSuccess: () => {
            qc.invalidateQueries({
                queryKey: ["basket", basketId],
            });
        },
    });
};

/**
 * Clears all items from the basket
 */
export const useClearBasket = (basketId: string) => {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: () => basketService.clearBasket(basketId),
        onSuccess: () => {
            qc.invalidateQueries({
                queryKey: ["basket", basketId],
            });
        },
    });
};