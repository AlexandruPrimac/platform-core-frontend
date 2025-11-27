// src/models/Basket.ts

export interface BasketItem {
    gameId: string;      // UUID of the game
    name: string;        // Game name
    price: number;       // Game price (from catalog)
    iconUrl?: string;    // Optional: icon image URL
}

export interface Basket {
    basketId: string;  // Change from "id" to "basketId"
    items: BasketItem[];
    totalPrice: number;
    status?: "OPEN" | "CHECKED_OUT";
}
