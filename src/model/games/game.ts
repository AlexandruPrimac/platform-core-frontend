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

/**
 * Detailed information about a game
 */
export interface GameInfo {
    id: string;
    title: string;
    description: string;
    thumbnailUrl?: string;
    genre: string;
    estimatedDuration: string;
    minPlayers: number;
    maxPlayers: number;
}