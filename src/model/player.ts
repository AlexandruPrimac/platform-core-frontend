/**
 * Represents a player in the system
 */
export interface Player {
    id: string;
    name: string;
    email: string;
    avatarUrl: string;
    bio: string;
    role: string;
    discriminator?: string;
}

/**
 * Player profile with optional discriminator (for profile page)
 */
export interface PlayerProfile extends Player {
    discriminator?: string;
}

/**
 * Data needed to create a new player
 */
export interface CreatePlayerRequest {
    name: string;
    email: string;
    avatarUrl: string;
    bio: string;
}