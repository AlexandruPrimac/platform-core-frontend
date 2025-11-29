export interface Player {
    id: string;
    name: string;
    email: string;
    avatarUrl: string;
    bio: string;
    role: string;
    discriminator?: string;
}

export interface PlayerProfile extends Player {
    discriminator?: string;
}

export interface CreatePlayerRequest {
    name: string;
    email: string;
    avatarUrl: string;
    bio: string;
}
