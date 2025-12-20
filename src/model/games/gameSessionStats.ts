export interface GameSessionStats {
    matchId: string;
    gameId: string;
    status: "COMPLETED" | "IN_PROGRESS" | "ABANDONED";
    outcome: "WIN" | "LOSS" | "DRAW";
    stats: {
        total_moves: number;
        player_1_moves: number;
        player_2_moves: number;
        game_duration_seconds: number;
        final_board?: number[][];
    };
    winner: {
        playerId: string;
        playerName: string;
    };
    achievements: Achievement[];
}

export interface Achievement {
    achievementId: string;
    achievementName: string;
    playerId: string;
    timestamp: string;
    progress?: number;
    metadata: {
        points: number;
        category: string;
        icon_url: string;
        completed: boolean;
        achievement_type: "binary" | "cumulative";
        progress?: number;
        target?: number;
        percentage?: number;
        [key: string]: any;
    };
}
