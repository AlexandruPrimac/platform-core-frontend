/**
 * Represents a game in the store catalog
 */
export interface StoreCatalogEntry {
    id: string;
    name: string;
    description: string;
    price: number;
    genre: string;
    rules?: string;
    iconUrl?: string;
    developerId?: string;
    externalAcl: boolean;
}

/**
 * Request to add a game to basket
 */
export interface AddToBasketRequest {
    gameId: string;
}