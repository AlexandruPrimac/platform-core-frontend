export interface StoreCatalogEntry {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    genre: string;
    rules?: string; // Optional field for game rules
    iconUrl?: string; // Optional icon URL
    developerId?: string; // Optional developer ID
}

export interface AddToBasketRequest {
    gameId: string;
}

export interface BasketItem {
    gameId: string;      // UUID of the game
    name: string;        // Game name
    price: number;       // Game price (from catalog)
    iconUrl?: string;    // Optional: icon image URL
}

export interface Basket {
    basketId: string;           // Changed from "id" to "basketId" to match backend
    items: BasketItem[];        // List of items
    totalPrice: number;         // Total price (sum of items)
    status?: "OPEN" | "CHECKED_OUT"; // Optional status
}