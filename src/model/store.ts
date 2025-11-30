/**
 * Represents a game in the store catalog
 */
export interface StoreCatalogEntry {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    genre: string;
    rules?: string;
    iconUrl?: string;
    developerId?: string;
}

/**
 * Request to add a game to basket
 */
export interface AddToBasketRequest {
    gameId: string;
}