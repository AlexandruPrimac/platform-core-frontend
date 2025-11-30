/**
 * Represents a single item in the shopping basket
 */
export interface BasketItem {
    gameId: string;
    name: string;
    price: number;
    iconUrl?: string;
}

/**
 * Represents the user's shopping basket
 */
export interface Basket {
    basketId: string;
    items: BasketItem[];
    totalPrice: number;
    status?: "OPEN" | "CHECKED_OUT";
}