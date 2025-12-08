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
export const useBasket = (basketId: string | null) => { 
    const { resetBasket } = useBasketContext();

    return useQuery({
        queryKey: ["basket", basketId],
        queryFn: async () => {
            if (!basketId) return null; // Don't fetch if no ID
            try {
                return await basketService.getBasket(basketId);
            } catch (error: any) {
                if (error.response?.status === 404) {
                    console.warn("Stale basket detected. Creating new session...");
                    resetBasket();
                }
                throw error;
            }
        },
        enabled: !!basketId, // Only fetch when ID exists
        retry: false,
    });
};

/**
 * Adds a game to the basket. Creates basket if it doesn't exist.
 */
export const useAddToBasket = () => {
    const qc = useQueryClient();
    // 1. Get setBasketId from context
    const { basketId, setBasketId, resetBasket } = useBasketContext();

    return useMutation({
        mutationFn: async (gameId: string) => {
            let activeBasketId = basketId;

            // Guard: If no ID exists locally, create one AND SAVE IT
            if (!activeBasketId) {
                console.log("No basket ID found. Creating new basket...");
                const newBasket = await basketService.createBasket();
                activeBasketId = newBasket.basketId;

                // 2. CRITICAL FIX: Update the global context immediately
                setBasketId(activeBasketId);
            }

            console.log("Adding game to basket:", gameId, "basketId:", activeBasketId);
            await basketService.addItem(activeBasketId, gameId);

            return activeBasketId; // Return ID to use in onSuccess
        },
        onSuccess: (activeBasketId) => {
            // 3. Invalidate specific basket query
            qc.invalidateQueries({ queryKey: ["basket", activeBasketId] });
            qc.invalidateQueries({ queryKey: ["basket"] }); // General invalidation just in case
            toast.success("Added to cart");
        },
        onError: async (error: any) => {
            console.error("Failed to add item:", error);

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