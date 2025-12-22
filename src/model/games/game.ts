/**
 * Represents a game owned by a player
 */
export interface Game {
    gameId: string;
    name: string;
    description: string;
    iconUrl: string;
    favourite: boolean;
    purchasedAt: string;
    externalAcl: boolean;
}