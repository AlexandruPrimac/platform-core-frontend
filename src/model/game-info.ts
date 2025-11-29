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
