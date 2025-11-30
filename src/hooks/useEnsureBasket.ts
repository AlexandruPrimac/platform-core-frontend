import {useBasketContext} from "../context/BasketContext";
import {basketService} from "../services/basketService.ts";

/**
 * Ensures a basket exists for the user. Creates one if needed.
 */
export const useEnsureBasket = () => {
    const {basketId, setBasketId} = useBasketContext();

    return async () => {
        if (basketId && basketId !== 'undefined' && basketId !== 'null') {
            console.log("Using existing basket:", basketId);
            return basketId;
        }

        console.log("Creating new basket...");
        try {
            const basket = await basketService.createBasket();
            console.log("Basket created:", basket);

            setBasketId(basket.basketId);
            return basket.basketId;
        } catch (error) {
            console.error("Failed to create basket:", error);
            throw error;
        }
    };
};