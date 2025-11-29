export interface Player {
    id: string;
    name: string;
    email: string;
    avatarUrl: string;
    bio: string;
    role: string;
}

export interface PlayerProfile {
    id: string;
    name: string;
    discriminator: string;
    email: string;
    avatarUrl: string;
    bio: string;
    role: string;
}

export interface CreatePlayerRequest {
    name: string;
    email: string;
    avatarUrl: string;
    bio: string;
}
