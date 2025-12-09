export interface GameStats {
    playerId: string;
    gameId: string;
    gamesPlayed: number;
    totalPlaytimeSeconds: number;
    totalPlaytimeHours: number;
    wins: number;
    losses: number;
    draws: number;
    winRate: number;
    averagePlaytimeMinutes: number;
    lastPlayedAt: string;
    aggregatedStats: Record<string, number>;
}
