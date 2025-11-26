import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {StoreApi} from "../services/storeServicenew.ts";
import {useEnsureBasket} from "./useEnsureBasket.ts";


export const useGames = () =>
    useQuery({
        queryKey: ["games"],
        queryFn: StoreApi.getAllGames,
    });

export const useGame = (gameId: string) =>
    useQuery({
        queryKey: ["game", gameId],
        queryFn: () => StoreApi.getGameById(gameId),
        enabled: !!gameId,
    });

export const useBasket = (basketId: string) =>
    useQuery({
        queryKey: ["basket", basketId],
        queryFn: () => StoreApi.getBasket(basketId),
        enabled: !!basketId,
    });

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

                await StoreApi.addItem(realBasketId, gameId);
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


export const useRemoveFromBasket = (basketId: string) => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (gameId: string) => StoreApi.removeItem(basketId, gameId),
        onSuccess: () => qc.invalidateQueries(["basket", basketId]),
    });
};

export const useClearBasket = (basketId: string) => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: () => StoreApi.clearBasket(basketId),
        onSuccess: () => qc.invalidateQueries(["basket", basketId]),
    });
};
