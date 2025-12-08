import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {storeService} from "../services/storeService";
import {basketService} from "../services/basketService";
import {useBasketContext} from "../context/BasketContext";
import {toast} from "sonner";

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
export const useBasket = (basketId: string) => {
    const { resetBasket } = useBasketContext();

    return useQuery({
        queryKey: ["basket", basketId],
        queryFn: async () => {
            try {
                return await basketService.getBasket(basketId);
            } catch (error: any) {
                // FIX: If backend says 404 (ID invalid), create a new basket immediately
                if (error.response?.status === 404) {
                    console.warn("Stale basket detected. Creating new session...");
                    resetBasket();
                }
                throw error;
            }
        },
        enabled: !!basketId,
        retry: false, // Fail fast on 404 so we can reset
    });
};

/**
 * Adds a game to the basket. Creates basket if it doesn't exist.
 */
export const useAddToBasket = () => {
    const qc = useQueryClient();
    const { basketId, resetBasket } = useBasketContext(); // Use shared Context ID

    return useMutation({
        mutationFn: async (gameId: string) => {
            // Guard: If no ID exists locally, try to create one first
            let activeBasketId = basketId;
            if (!activeBasketId) {
                console.log("No basket ID found. Creating new basket...");
                const newBasket = await basketService.createBasket();
                activeBasketId = newBasket.basketId; // Use the new ID immediately
            }

            console.log("Adding game to basket:", gameId, "basketId:", activeBasketId);
            await basketService.addItem(activeBasketId, gameId);
        },
        onSuccess: () => {
            // Refresh UI immediately
            qc.invalidateQueries({queryKey: ["basket"]});
            toast.success("Added to cart");
        },
        onError: async (error: any) => {
            console.error("Failed to add item:", error);

            // FIX: If backend rejected the ID (404), make a new one for next time
            if (error.response?.status === 404) {
                await resetBasket();
                toast.warning("Session refreshed. Please click 'Add' again.");
            }
            else if (error.response?.status === 409) {
                toast.info("Item is already in your cart");
            }
            else {
                toast.error("Failed to add item. Ensure you are logged in.");
            }
        }
    });
};

/**
 * Removes a game from the basket
 */
export const useRemoveFromBasket = () => {
    const qc = useQueryClient();
    const { basketId } = useBasketContext();

    return useMutation({
        mutationFn: (gameId: string) =>
            basketService.removeItem(basketId || "", gameId),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["basket"] });
            toast.success("Item removed");
        },
    });
};

/**
 * Clears all items from the basket
 */
export const useClearBasket = () => {
    const qc = useQueryClient();
    const { basketId } = useBasketContext();

    return useMutation({
        mutationFn: () => basketService.clearBasket(basketId || ""),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["basket"] });
            toast.success("Basket cleared");
        },
    });
};