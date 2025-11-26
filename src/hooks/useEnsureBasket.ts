import {useBasketContext} from "../context/BasketContext";
import {basketService} from "../services/basketService.ts";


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

            setBasketId(basket.basketId); // Use basketId instead of id
            return basket.basketId; // Use basketId instead of id
        } catch (error) {
            console.error("Failed to create basket:", error);
            throw error;
        }
    };
};